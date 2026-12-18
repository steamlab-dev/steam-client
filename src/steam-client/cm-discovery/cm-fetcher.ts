/**
 * Fetches live WebSocket Steam CM server lists from Steam's Web API directory over direct or proxied TLS sockets.
 */

import {
  type TLSSocket,
  type ConnectionOptions as TlsConnectionOptions,
  connect as tlsConnect,
} from "node:tls";
import { gunzipSync, inflateSync } from "node:zlib";
import { HTTP_HEADER_TERMINATOR, parseHttpHead } from "@/connection/common/http-response";
import {
  destroySocketSafely,
  isIpLiteral,
  waitForTlsSecureConnect,
} from "@/connection/common/socket-operations";
import { socketRace } from "@/connection/common/socket-race";
import { ConnectorFactory } from "@/connection/connectors/factory";
import { ConnectionOptionsValidator } from "@/connection/options-validator";
import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import { SteamClientError } from "@/steam-client/error";
import type { CMDirectoryResponse, CMDirectoryServer, CMDiscoveryOptions } from "./types";

const DEFAULT_STEAM_CM_API_URL =
  "https://api.steampowered.com/ISteamDirectory/GetCMListForConnect/v1/";
const DEFAULT_MAX_COUNT = 20;
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024; // 2 MiB safety cap
const MAX_RESPONSE_HEADER_BYTES = 32 * 1024;

export function buildCMDirectoryUrl(
  apiUrl = DEFAULT_STEAM_CM_API_URL,
  cellId = 0,
  maxCount = DEFAULT_MAX_COUNT,
): URL {
  const url = new URL(apiUrl);
  url.searchParams.set("cmtype", "websockets");
  url.searchParams.set("cellid", String(cellId));
  url.searchParams.set("maxcount", String(maxCount));
  return url;
}

export function parseEndpoint(endpoint: string): SteamCMServer | null {
  const trimmed = endpoint.trim();
  if (!trimmed) {
    return null;
  }

  // Bracketed IPv6: [2001:db8::1]:27019
  if (trimmed.startsWith("[")) {
    const closingBracket = trimmed.indexOf("]");
    if (closingBracket === -1 || trimmed[closingBracket + 1] !== ":") {
      return null;
    }
    const host = trimmed.slice(1, closingBracket);
    const port = Number.parseInt(trimmed.slice(closingBracket + 2), 10);
    if (!host || !Number.isInteger(port) || port < 1 || port > 65535) {
      return null;
    }
    return { host, port };
  }

  const lastColon = trimmed.lastIndexOf(":");
  if (lastColon <= 0) {
    return null;
  }

  const host = trimmed.slice(0, lastColon);
  const portText = trimmed.slice(lastColon + 1);
  if (!host || host.includes(":") || !/^\d+$/.test(portText)) {
    return null;
  }

  const port = Number.parseInt(portText, 10);
  if (!host || port < 1 || port > 65535) {
    return null;
  }

  return { host, port };
}

function getServerLoadScore(server: CMDirectoryServer): number {
  if (typeof server.wtd_load === "number" && Number.isFinite(server.wtd_load)) {
    return server.wtd_load;
  }
  if (typeof server.load === "number" && Number.isFinite(server.load)) {
    return server.load;
  }
  return Number.POSITIVE_INFINITY;
}

export function parseCMDirectoryResponse(payload: CMDirectoryResponse): SteamCMServer[] {
  const list = payload?.response?.serverlist;
  if (!Array.isArray(list) || list.length === 0) {
    return [];
  }

  const ranked: { server: SteamCMServer; score: number }[] = [];
  for (let i = 0; i < list.length; i++) {
    const entry = list[i];
    if (entry?.type !== "websockets" || typeof entry.endpoint !== "string") {
      continue;
    }
    const server = parseEndpoint(entry.endpoint);
    if (server !== null) {
      ranked.push({ server, score: getServerLoadScore(entry) });
    }
  }

  ranked.sort((a, b) => a.score - b.score);
  const result = new Array<SteamCMServer>(ranked.length);
  for (let i = 0; i < ranked.length; i++) {
    result[i] = (ranked[i] as { server: SteamCMServer; score: number }).server;
  }
  return result;
}

/**
 * Incrementally checks whether `rawBody` contains a complete HTTP chunked stream.
 * Returns the decoded body Buffer when complete, `null` when more bytes are needed,
 * or throws on malformed chunk framing.
 */
function tryDecodeChunkedBody(rawBody: Buffer): Buffer | null {
  const chunks: Buffer[] = [];
  let totalLength = 0;
  let offset = 0;

  while (offset < rawBody.length) {
    const lineEnd = rawBody.indexOf("\r\n", offset);
    if (lineEnd === -1) {
      return null;
    }

    const sizeToken = rawBody.subarray(offset, lineEnd).toString("ascii").split(";", 1)[0]?.trim();
    if (!sizeToken || !/^[0-9a-fA-F]+$/.test(sizeToken)) {
      throw new SteamClientError("Invalid chunk size in CM directory response", "client");
    }

    const chunkSize = Number.parseInt(sizeToken, 16);
    offset = lineEnd + 2;

    if (chunkSize === 0) {
      // Final chunk: wait for trailing CRLF (or optional trailers ending in \r\n\r\n).
      if (
        offset + 2 <= rawBody.length &&
        rawBody[offset] === 0x0d &&
        rawBody[offset + 1] === 0x0a
      ) {
        return Buffer.concat(chunks, totalLength);
      }
      const trailerEnd = rawBody.indexOf(HTTP_HEADER_TERMINATOR, offset - 2);
      if (trailerEnd === -1) {
        return null;
      }
      return Buffer.concat(chunks, totalLength);
    }

    if (offset + chunkSize + 2 > rawBody.length) {
      return null;
    }

    if (rawBody[offset + chunkSize] !== 0x0d || rawBody[offset + chunkSize + 1] !== 0x0a) {
      throw new SteamClientError("Malformed chunked HTTP response from CM directory", "client");
    }

    chunks.push(rawBody.subarray(offset, offset + chunkSize));
    totalLength += chunkSize;
    offset += chunkSize + 2;
  }

  return null;
}

function parseHttpResponseHead(headerText: string): {
  statusCode: number;
  isChunked: boolean;
  contentLength: number | null;
  contentEncoding: string;
} {
  const { statusLine, headers } = parseHttpHead(headerText);

  const statusMatch = /^HTTP\/1\.[01]\s+(\d{3})/.exec(statusLine);
  const statusCode = statusMatch?.[1] ? Number.parseInt(statusMatch[1], 10) : Number.NaN;
  if (!Number.isInteger(statusCode)) {
    throw new SteamClientError(`Invalid HTTP status from CM directory: ${statusLine}`, "client");
  }

  const transferEncoding = headers.get("transfer-encoding")?.toLowerCase() ?? "";
  const isChunked = transferEncoding.includes("chunked");
  const contentEncoding = headers.get("content-encoding")?.trim().toLowerCase() ?? "";

  let contentLength: number | null = null;
  const contentLengthHeader = headers.get("content-length");
  if (!isChunked && contentLengthHeader !== undefined) {
    if (!/^\d+$/.test(contentLengthHeader)) {
      throw new SteamClientError("Invalid Content-Length header from CM directory", "client");
    }
    contentLength = Number.parseInt(contentLengthHeader, 10);
    if (contentLength > MAX_RESPONSE_BYTES) {
      throw new SteamClientError("CM directory response exceeded maximum size", "client");
    }
  }

  return { statusCode, isChunked, contentLength, contentEncoding };
}

function decodeHttpBody(bodyBuffer: Buffer, contentEncoding: string): Buffer {
  if (!contentEncoding || contentEncoding === "identity") {
    return bodyBuffer;
  }

  if (contentEncoding === "gzip" || contentEncoding === "x-gzip") {
    try {
      return gunzipSync(bodyBuffer, { maxOutputLength: MAX_RESPONSE_BYTES });
    } catch (err) {
      if ((err as NodeJS.ErrnoException)?.code === "ERR_BUFFER_TOO_LARGE") {
        throw new SteamClientError("CM directory response exceeded maximum size", "client", err);
      }
      throw new SteamClientError("Failed to decompress CM directory response", "client", err);
    }
  }

  if (contentEncoding === "deflate") {
    try {
      return inflateSync(bodyBuffer, { maxOutputLength: MAX_RESPONSE_BYTES });
    } catch (err) {
      if ((err as NodeJS.ErrnoException)?.code === "ERR_BUFFER_TOO_LARGE") {
        throw new SteamClientError("CM directory response exceeded maximum size", "client", err);
      }
      throw new SteamClientError("Failed to decompress CM directory response", "client", err);
    }
  }

  throw new SteamClientError(
    `Unsupported Content-Encoding from CM directory: ${contentEncoding}`,
    "client",
  );
}

function readHttpJsonOverSocket(
  activeSocket: import("node:net").Socket,
  requestText: string,
): Promise<CMDirectoryResponse> {
  return new Promise<CMDirectoryResponse>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalLength = 0;
    let settled = false;
    let head: ReturnType<typeof parseHttpResponseHead> | null = null;
    let headerByteLength = 0;

    const cleanup = () => {
      activeSocket.off("data", onData);
      activeSocket.off("end", onEnd);
    };

    const fail = (err: unknown) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      reject(err);
    };

    const finishWithBody = (bodyBuffer: Buffer) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      try {
        const decoded = decodeHttpBody(bodyBuffer, head?.contentEncoding ?? "");
        resolve(JSON.parse(decoded.toString("utf8")) as CMDirectoryResponse);
      } catch (err) {
        reject(err);
      }
    };

    const checkComplete = () => {
      const combined =
        chunks.length === 1 ? (chunks[0] ?? Buffer.alloc(0)) : Buffer.concat(chunks, totalLength);

      if (!head) {
        const headerEnd = combined.indexOf(HTTP_HEADER_TERMINATOR);
        if (headerEnd === -1) {
          if (totalLength > MAX_RESPONSE_HEADER_BYTES) {
            fail(
              new SteamClientError("CM directory response headers exceeded maximum size", "client"),
            );
          }
          return;
        }

        if (headerEnd > MAX_RESPONSE_HEADER_BYTES) {
          fail(
            new SteamClientError("CM directory response headers exceeded maximum size", "client"),
          );
          return;
        }

        headerByteLength = headerEnd + HTTP_HEADER_TERMINATOR.length;
        const headerText = combined.subarray(0, headerEnd).toString("latin1");
        try {
          head = parseHttpResponseHead(headerText);
        } catch (err) {
          fail(err);
          return;
        }

        if (head.statusCode < 200 || head.statusCode >= 300) {
          fail(
            new SteamClientError(
              `CM directory request failed with HTTP ${head.statusCode}`,
              "client",
            ),
          );
          return;
        }
      }

      const rawBody = combined.subarray(headerByteLength);
      if (head.isChunked) {
        try {
          const decoded = tryDecodeChunkedBody(rawBody);
          if (decoded !== null) {
            finishWithBody(decoded);
          }
        } catch (err) {
          fail(err);
        }
        return;
      }

      if (head.contentLength !== null && rawBody.length >= head.contentLength) {
        finishWithBody(rawBody.subarray(0, head.contentLength));
      }
    };

    const onData = (chunk: Buffer) => {
      totalLength += chunk.length;
      if (totalLength > MAX_RESPONSE_BYTES + MAX_RESPONSE_HEADER_BYTES) {
        fail(new SteamClientError("CM directory response exceeded maximum size", "client"));
        return;
      }
      chunks.push(chunk);
      checkComplete();
    };

    const onEnd = () => {
      if (settled) {
        return;
      }
      const combined =
        chunks.length === 1 ? (chunks[0] ?? Buffer.alloc(0)) : Buffer.concat(chunks, totalLength);

      if (!head) {
        fail(new SteamClientError("Incomplete HTTP response from CM directory", "client"));
        return;
      }

      const rawBody = combined.subarray(headerByteLength);
      if (head.isChunked) {
        fail(new SteamClientError("Malformed chunked HTTP response from CM directory", "client"));
        return;
      }

      if (head.contentLength !== null && rawBody.length < head.contentLength) {
        fail(new SteamClientError("Truncated HTTP response from CM directory", "client"));
        return;
      }

      finishWithBody(rawBody);
    };

    activeSocket.on("data", onData);
    activeSocket.once("end", onEnd);
    activeSocket.write(requestText, (err) => {
      if (err) {
        fail(new SteamClientError("Failed to write CM directory request", "client", err));
      }
    });
  });
}

async function fetchJsonViaProxy(
  url: URL,
  proxy: ProxyConfiguration,
  timeout: number,
): Promise<CMDirectoryResponse> {
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new SteamClientError(`Unsupported CM directory protocol: ${url.protocol}`, "client");
  }
  const isHttps = url.protocol === "https:";
  const targetHost = url.hostname.replace(/^\[|\]$/g, "");
  const targetPort = url.port ? Number.parseInt(url.port, 10) : isHttps ? 443 : 80;
  const connectionOptions = {
    steamCM: { host: targetHost, port: targetPort },
    proxy,
    timeout,
  };
  ConnectionOptionsValidator.validate(connectionOptions);

  const deadline = Date.now() + timeout;
  const connector = ConnectorFactory.create(connectionOptions);
  const rawSocket = await connector.connect(connectionOptions);

  let activeSocket = rawSocket;
  let tlsSocket: TLSSocket | undefined;

  try {
    if (isHttps) {
      const tlsOptions: TlsConnectionOptions = {
        socket: rawSocket,
        host: targetHost,
        port: targetPort,
        servername: isIpLiteral(targetHost) ? undefined : targetHost,
        minVersion: "TLSv1.2",
        maxVersion: "TLSv1.3",
        rejectUnauthorized: true,
      };
      tlsSocket = tlsConnect(tlsOptions);
      await socketRace({
        socket: rawSocket,
        operation: waitForTlsSecureConnect(tlsSocket),
        timeoutMs: Math.max(1, deadline - Date.now()),
      });
      activeSocket = tlsSocket;
    }

    const requestText = [
      `GET ${url.pathname}${url.search} HTTP/1.1`,
      `Host: ${url.host}`,
      "Accept: application/json",
      "Accept-Encoding: gzip",
      "Connection: close",
      "",
      "",
    ].join("\r\n");

    return await socketRace({
      socket: activeSocket,
      timeoutMs: Math.max(1, deadline - Date.now()),
      operation: readHttpJsonOverSocket(activeSocket, requestText),
    });
  } finally {
    destroySocketSafely(tlsSocket);
    destroySocketSafely(rawSocket);
  }
}

async function fetchJsonDirect(url: URL, timeout: number): Promise<CMDirectoryResponse> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeout);
  timer.unref?.();

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    if (!response.ok) {
      await response.body?.cancel().catch(() => {});
      throw new SteamClientError(
        `CM directory request failed with HTTP ${response.status}`,
        "client",
      );
    }

    const contentLengthHeader = response.headers?.get("content-length");
    if (contentLengthHeader) {
      const contentLength = Number.parseInt(contentLengthHeader, 10);
      if (Number.isFinite(contentLength) && contentLength > MAX_RESPONSE_BYTES) {
        await response.body?.cancel().catch(() => {});
        throw new SteamClientError("CM directory response exceeded maximum size", "client");
      }
    }

    if (typeof response.body?.getReader === "function") {
      const reader = response.body.getReader();
      const bodyChunks: Uint8Array[] = [];
      let receivedBytes = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        if (value) {
          receivedBytes += value.byteLength;
          if (receivedBytes > MAX_RESPONSE_BYTES) {
            await reader.cancel().catch(() => {});
            throw new SteamClientError("CM directory response exceeded maximum size", "client");
          }
          bodyChunks.push(value);
        }
      }

      const text = Buffer.concat(bodyChunks, receivedBytes).toString("utf8");
      return JSON.parse(text) as CMDirectoryResponse;
    }

    const text = await response.text();
    if (Buffer.byteLength(text, "utf8") > MAX_RESPONSE_BYTES) {
      throw new SteamClientError("CM directory response exceeded maximum size", "client");
    }

    return JSON.parse(text) as CMDirectoryResponse;
  } finally {
    globalThis.clearTimeout(timer);
  }
}

/**
 * Fetches and ranks Steam WebSocket CM servers from Steam's Directory API.
 * When `options.proxy` is provided, routes the request through that proxy so Steam
 * returns regional CMs nearest to the proxy.
 */
export async function fetchSteamCMServers(options: CMDiscoveryOptions): Promise<SteamCMServer[]> {
  const url = buildCMDirectoryUrl(options.apiUrl, options.cellId ?? 0);

  const payload = options.proxy
    ? await fetchJsonViaProxy(url, options.proxy, options.timeout)
    : await fetchJsonDirect(url, options.timeout);

  const servers = parseCMDirectoryResponse(payload);
  if (servers.length === 0) {
    throw new SteamClientError("Steam CM directory returned no WebSocket servers", "client");
  }

  return servers;
}
