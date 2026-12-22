/**
 * Fetches live WebSocket Steam CM server lists from Steam's Web API directory over direct or proxied TLS sockets.
 */

import { isIP, type Socket } from "node:net";
import type { TLSSocket } from "node:tls";
import { gunzipSync, inflateSync } from "node:zlib";
import {
  HTTP_HEADER_TERMINATOR,
  parseHttpHead,
  readHttpHeadBytes,
} from "@/connection/common/http-response";
import { destroySocketSafely, upgradeSocketToTls } from "@/connection/common/socket-operations";
import { socketRace } from "@/connection/common/socket-race";
import { createConnector } from "@/connection/connectors/factory";
import { validateConnectionOptions } from "@/connection/options-validator";
import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import { SteamClientError } from "@/steam-client/error";
import type { CMDirectoryResponse, CMDirectoryServer, CMDiscoveryOptions } from "./types";

const DEFAULT_STEAM_CM_API_URL =
  "https://api.steampowered.com/ISteamDirectory/GetCMListForConnect/v1/";
const DEFAULT_MAX_COUNT = 20;
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024; // 2 MiB safety cap
const MAX_RESPONSE_HEADER_BYTES = 32 * 1024;
const MAX_TIMER_DELAY_MS = 2_147_483_647;
const HOSTNAME_REGEX =
  /^(?=.{1,253}$)(?!-)[A-Za-z0-9-]{1,63}(?<!-)(\.(?!-)[A-Za-z0-9-]{1,63}(?<!-))*$/;

function isDisallowedInternalIp(host: string): boolean {
  const ipVersion = isIP(host);
  if (ipVersion === 4) {
    const parts = host.split(".").map((part) => Number.parseInt(part, 10));
    const a = parts[0] ?? 0;
    const b = parts[1] ?? 0;
    // Reject 0.0.0.0/8, 127.0.0.0/8 (loopback), 169.254.0.0/16 (link-local/cloud metadata)
    return a === 0 || a === 127 || (a === 169 && b === 254);
  }
  if (ipVersion === 6) {
    const lower = host.toLowerCase();
    // Reject ::, ::1 (loopback), fe80::/10 (link-local), ::ffff:127.x / ::ffff:169.254.x / ::ffff:0.x
    if (lower === "::" || lower === "::1" || /^fe[89ab][0-9a-f]:/.test(lower)) {
      return true;
    }
    if (lower.startsWith("::ffff:")) {
      return isDisallowedInternalIp(lower.slice(7));
    }
  }
  return false;
}

export function buildCMDirectoryUrl(
  apiUrl = DEFAULT_STEAM_CM_API_URL,
  cellId = 0,
  maxCount = DEFAULT_MAX_COUNT,
): URL {
  const url = new URL(apiUrl);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new SteamClientError(`Unsupported CM directory protocol: ${url.protocol}`, "validation");
  }
  url.searchParams.set("cmtype", "websockets");
  url.searchParams.set("cellid", String(cellId));
  url.searchParams.set("maxcount", String(maxCount));
  return url;
}

export function parseEndpoint(endpoint: string): SteamCMServer | null {
  if (typeof endpoint !== "string") {
    return null;
  }
  const trimmed = endpoint.trim();
  if (!trimmed) {
    return null;
  }

  let host: string;
  let portText: string;

  // Bracketed IPv6: [2001:db8::1]:27019
  if (trimmed.startsWith("[")) {
    const closingBracket = trimmed.indexOf("]");
    if (closingBracket === -1 || trimmed[closingBracket + 1] !== ":") {
      return null;
    }
    host = trimmed.slice(1, closingBracket);
    portText = trimmed.slice(closingBracket + 2);
    if (isIP(host) !== 6) {
      return null;
    }
  } else {
    const lastColon = trimmed.lastIndexOf(":");
    if (lastColon <= 0) {
      return null;
    }
    host = trimmed.slice(0, lastColon);
    portText = trimmed.slice(lastColon + 1);
    if (!host || host.includes(":")) {
      return null;
    }
    if (isIP(host) !== 4 && !HOSTNAME_REGEX.test(host)) {
      return null;
    }
  }

  if (!/^\d+$/.test(portText)) {
    return null;
  }

  const port = Number.parseInt(portText, 10);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return null;
  }

  if (isDisallowedInternalIp(host)) {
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

function parseHttpResponseHead(headerText: string): {
  statusCode: number;
  isChunked: boolean;
  contentLength: number | null;
  contentEncoding: string;
} {
  const { statusLine, headers } = parseHttpHead(headerText);

  const statusMatch = /^HTTP\/1\.[01]\s+(\d{3})(?:\s|$)/.exec(statusLine);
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

/**
 * Incremental chunked transfer-encoding state machine so large responses are parsed in O(N) time.
 */
class ChunkedBodyDecoder {
  private readonly decodedChunks: Buffer[] = [];
  private decodedBytes = 0;
  private pending: Buffer = Buffer.alloc(0);
  private state: "size" | "data" | "data_crlf" | "trailers" | "done" = "size";
  private remainingChunkBytes = 0;

  public push(chunk: Buffer): Buffer | null {
    if (chunk.length === 0 || this.state === "done") {
      return null;
    }
    this.pending = this.pending.length === 0 ? chunk : Buffer.concat([this.pending, chunk]);

    while (this.pending.length > 0) {
      if (this.state === "size") {
        const lineEnd = this.pending.indexOf("\r\n");
        if (lineEnd === -1) {
          if (this.pending.length > 1024) {
            throw new SteamClientError("Invalid chunk size in CM directory response", "client");
          }
          return null;
        }
        const sizeToken = this.pending
          .subarray(0, lineEnd)
          .toString("ascii")
          .split(";", 1)[0]
          ?.trim();
        if (!sizeToken || !/^[0-9a-fA-F]+$/.test(sizeToken)) {
          throw new SteamClientError("Invalid chunk size in CM directory response", "client");
        }
        this.remainingChunkBytes = Number.parseInt(sizeToken, 16);
        this.pending = this.pending.subarray(lineEnd + 2);
        if (this.remainingChunkBytes === 0) {
          this.state = "trailers";
        } else {
          if (this.decodedBytes + this.remainingChunkBytes > MAX_RESPONSE_BYTES) {
            throw new SteamClientError("CM directory response exceeded maximum size", "client");
          }
          this.state = "data";
        }
        continue;
      }

      if (this.state === "data") {
        if (this.pending.length < this.remainingChunkBytes) {
          this.decodedChunks.push(this.pending);
          this.decodedBytes += this.pending.length;
          this.remainingChunkBytes -= this.pending.length;
          this.pending = Buffer.alloc(0);
          return null;
        }
        this.decodedChunks.push(this.pending.subarray(0, this.remainingChunkBytes));
        this.decodedBytes += this.remainingChunkBytes;
        this.pending = this.pending.subarray(this.remainingChunkBytes);
        this.remainingChunkBytes = 0;
        this.state = "data_crlf";
        continue;
      }

      if (this.state === "data_crlf") {
        if (this.pending.length < 2) {
          return null;
        }
        if (this.pending[0] !== 0x0d || this.pending[1] !== 0x0a) {
          throw new SteamClientError("Malformed chunked HTTP response from CM directory", "client");
        }
        this.pending = this.pending.subarray(2);
        this.state = "size";
        continue;
      }

      if (this.state === "trailers") {
        if (this.pending.length >= 2 && this.pending[0] === 0x0d && this.pending[1] === 0x0a) {
          this.state = "done";
          return Buffer.concat(this.decodedChunks, this.decodedBytes);
        }
        const trailerEnd = this.pending.indexOf(HTTP_HEADER_TERMINATOR);
        if (trailerEnd !== -1) {
          this.state = "done";
          return Buffer.concat(this.decodedChunks, this.decodedBytes);
        }
        if (this.pending.length > MAX_RESPONSE_HEADER_BYTES) {
          throw new SteamClientError("CM directory trailers exceeded maximum size", "client");
        }
        return null;
      }
    }

    return null;
  }
}

function readHttpJsonBody(
  activeSocket: Socket,
  head: ReturnType<typeof parseHttpResponseHead>,
  initialBody: Buffer,
  socketAlreadyEnded: boolean,
  signal?: AbortSignal,
): Promise<CMDirectoryResponse> {
  return new Promise<CMDirectoryResponse>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBodyLength = 0;
    let settled = false;
    const chunkedDecoder = head.isChunked ? new ChunkedBodyDecoder() : null;

    const cleanup = () => {
      activeSocket.off("data", onData);
      activeSocket.off("end", onEnd);
      activeSocket.off("close", onClose);
      signal?.removeEventListener("abort", onAbort);
    };

    const fail = (err: unknown) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      chunks.length = 0;
      reject(err);
    };

    const finishWithBody = (bodyBuffer: Buffer) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      chunks.length = 0;
      try {
        const decoded = decodeHttpBody(bodyBuffer, head.contentEncoding);
        try {
          resolve(JSON.parse(decoded.toString("utf8")) as CMDirectoryResponse);
        } catch (parseErr) {
          reject(
            new SteamClientError("Invalid JSON response from CM directory", "client", parseErr),
          );
        }
      } catch (err) {
        reject(err);
      }
    };

    const onAbort = () => {
      fail(new SteamClientError("CM directory request aborted", "client", signal?.reason));
    };

    const onData = (chunk: Buffer) => {
      if (settled || chunk.length === 0) {
        return;
      }
      if (chunkedDecoder) {
        try {
          const decoded = chunkedDecoder.push(chunk);
          if (decoded !== null) {
            finishWithBody(decoded);
          }
        } catch (err) {
          fail(err);
        }
        return;
      }

      totalBodyLength += chunk.length;
      if (totalBodyLength > MAX_RESPONSE_BYTES) {
        fail(new SteamClientError("CM directory response exceeded maximum size", "client"));
        return;
      }
      chunks.push(chunk);
      if (head.contentLength !== null && totalBodyLength >= head.contentLength) {
        const combined =
          chunks.length === 1
            ? (chunks[0] ?? Buffer.alloc(0))
            : Buffer.concat(chunks, totalBodyLength);
        finishWithBody(combined.subarray(0, head.contentLength));
      }
    };

    const onEnd = () => {
      if (settled) {
        return;
      }
      if (head.isChunked) {
        fail(new SteamClientError("Malformed chunked HTTP response from CM directory", "client"));
        return;
      }
      const combined =
        chunks.length === 1
          ? (chunks[0] ?? Buffer.alloc(0))
          : Buffer.concat(chunks, totalBodyLength);
      if (head.contentLength !== null && combined.length < head.contentLength) {
        fail(new SteamClientError("Truncated HTTP response from CM directory", "client"));
        return;
      }
      finishWithBody(combined);
    };

    const onClose = () => {
      if (!settled) {
        fail(
          new SteamClientError("Socket closed before CM directory response completed", "client"),
        );
      }
    };

    if (signal?.aborted) {
      onAbort();
      return;
    }

    signal?.addEventListener("abort", onAbort, { once: true });
    activeSocket.on("data", onData);
    activeSocket.once("end", onEnd);
    activeSocket.once("close", onClose);

    if (initialBody.length > 0) {
      onData(initialBody);
    }
    if (!settled && socketAlreadyEnded) {
      onEnd();
      return;
    }
    if (!settled && typeof activeSocket.resume === "function") {
      activeSocket.resume();
    }
  });
}

async function readHttpJsonOverSocket(
  activeSocket: Socket,
  requestText: string,
  signal?: AbortSignal,
): Promise<CMDirectoryResponse> {
  const headController = new AbortController();
  const combinedSignal = signal
    ? AbortSignal.any([signal, headController.signal])
    : headController.signal;

  let socketEnded = false;
  const onEarlyEnd = () => {
    socketEnded = true;
  };
  activeSocket.once("end", onEarlyEnd);

  const headPromise = readHttpHeadBytes(
    activeSocket,
    MAX_RESPONSE_HEADER_BYTES,
    () => new SteamClientError("CM directory response headers exceeded maximum size", "client"),
    "latin1",
    {
      signal: combinedSignal,
      onEndError: () =>
        new SteamClientError("Incomplete HTTP response from CM directory", "client"),
    },
  );

  try {
    await new Promise<void>((resolve, reject) => {
      activeSocket.write(requestText, (err) => {
        if (err) {
          reject(new SteamClientError("Failed to write CM directory request", "client", err));
          return;
        }
        resolve();
      });
    });

    const { headerText, trailing } = await headPromise;
    if (typeof activeSocket.pause === "function") {
      activeSocket.pause();
    }
    const head = parseHttpResponseHead(headerText);
    if (head.statusCode < 200 || head.statusCode >= 300) {
      throw new SteamClientError(
        `CM directory request failed with HTTP ${head.statusCode}`,
        "client",
      );
    }

    return await readHttpJsonBody(activeSocket, head, trailing, socketEnded, signal);
  } catch (err) {
    headController.abort(err);
    headPromise.catch(() => {});
    throw err;
  } finally {
    activeSocket.off("end", onEarlyEnd);
  }
}

async function fetchJsonViaProxy(
  url: URL,
  proxy: ProxyConfiguration,
  timeout: number,
  signal?: AbortSignal,
): Promise<CMDirectoryResponse> {
  const isHttps = url.protocol === "https:";
  const targetHost = url.hostname.replace(/^\[|\]$/g, "");
  const targetPort = url.port ? Number.parseInt(url.port, 10) : isHttps ? 443 : 80;
  const connectionOptions = {
    steamCM: { host: targetHost, port: targetPort },
    proxy,
    timeout,
  };
  validateConnectionOptions(connectionOptions);

  const deadline = Date.now() + timeout;
  const connector = createConnector(connectionOptions);
  const rawSocket = await connector.connect(connectionOptions, signal);

  let activeSocket = rawSocket;
  let tlsSocket: TLSSocket | undefined;

  try {
    if (isHttps) {
      const tlsTimeout = deadline - Date.now();
      if (tlsTimeout <= 0) {
        throw new SteamClientError("CM directory lookup timed out before TLS handshake", "client");
      }
      tlsSocket = await upgradeSocketToTls(rawSocket, targetHost, targetPort, tlsTimeout, signal);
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

    const remainingTimeout = deadline - Date.now();
    if (remainingTimeout <= 0) {
      throw new SteamClientError("CM directory lookup timed out", "client");
    }

    return await socketRace({
      socket: activeSocket,
      timeoutMs: remainingTimeout,
      signal,
      operation: readHttpJsonOverSocket(activeSocket, requestText, signal),
    });
  } finally {
    destroySocketSafely(tlsSocket);
    destroySocketSafely(rawSocket);
  }
}

async function fetchJsonDirect(
  url: URL,
  timeout: number,
  signal?: AbortSignal,
): Promise<CMDirectoryResponse> {
  if (signal?.aborted) {
    throw new SteamClientError("CM directory lookup cancelled", "client", signal.reason);
  }

  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeout);
  timer.unref?.();
  const fetchSignal = signal ? AbortSignal.any([controller.signal, signal]) : controller.signal;

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: fetchSignal,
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

    let text: string;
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

      text = Buffer.concat(bodyChunks, receivedBytes).toString("utf8");
    } else {
      text = await response.text();
      if (Buffer.byteLength(text, "utf8") > MAX_RESPONSE_BYTES) {
        throw new SteamClientError("CM directory response exceeded maximum size", "client");
      }
    }

    try {
      return JSON.parse(text) as CMDirectoryResponse;
    } catch (parseErr) {
      throw new SteamClientError("Invalid JSON response from CM directory", "client", parseErr);
    }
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
  if (
    typeof options.timeout !== "number" ||
    !Number.isFinite(options.timeout) ||
    options.timeout <= 0 ||
    options.timeout > MAX_TIMER_DELAY_MS
  ) {
    throw new SteamClientError(
      `CM discovery timeout must be a positive finite number <= ${MAX_TIMER_DELAY_MS}`,
      "validation",
    );
  }

  const url = buildCMDirectoryUrl(options.apiUrl, options.cellId ?? 0);

  const payload = options.proxy
    ? await fetchJsonViaProxy(url, options.proxy, options.timeout, options.signal)
    : await fetchJsonDirect(url, options.timeout, options.signal);

  const servers = parseCMDirectoryResponse(payload);
  if (servers.length === 0) {
    throw new SteamClientError("Steam CM directory returned no WebSocket servers", "client");
  }

  return servers;
}
