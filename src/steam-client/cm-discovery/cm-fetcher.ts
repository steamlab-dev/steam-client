import {
  type TLSSocket,
  type ConnectionOptions as TlsConnectionOptions,
  connect as tlsConnect,
} from "node:tls";
import {
  destroySocketSafely,
  isIpLiteral,
  waitForTlsSecureConnect,
} from "@/connection/common/socket-operations";
import socketRace from "@/connection/common/socket-race";
import ConnectorFactory from "@/connection/connectors/factory";
import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import SteamClientError from "@/steam-client/error";
import type { CMDirectoryResponse, CMDirectoryServer, CMDiscoveryOptions } from "./types";

const DEFAULT_STEAM_CM_API_URL =
  "https://api.steampowered.com/ISteamDirectory/GetCMListForConnect/v1/";
const HEADER_TERMINATOR = Buffer.from("\r\n\r\n");
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024; // 2 MiB safety cap

export function buildCMDirectoryUrl(apiUrl = DEFAULT_STEAM_CM_API_URL, cellId = 0): URL {
  const url = new URL(apiUrl);
  url.searchParams.set("cmtype", "websockets");
  url.searchParams.set("cellid", String(cellId));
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
  if (!/^\d+$/.test(portText)) {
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

function decodeChunkedBody(rawBody: Buffer): Buffer {
  const chunks: Buffer[] = [];
  let totalLength = 0;
  let offset = 0;

  while (offset < rawBody.length) {
    const lineEnd = rawBody.indexOf("\r\n", offset);
    if (lineEnd === -1) {
      throw new SteamClientError("Malformed chunked HTTP response from CM directory", "client");
    }

    const sizeToken = rawBody.subarray(offset, lineEnd).toString("ascii").split(";", 1)[0]?.trim();
    if (!sizeToken || !/^[0-9a-fA-F]+$/.test(sizeToken)) {
      throw new SteamClientError("Invalid chunk size in CM directory response", "client");
    }

    const chunkSize = Number.parseInt(sizeToken, 16);
    offset = lineEnd + 2;

    if (chunkSize === 0) {
      break;
    }

    if (offset + chunkSize > rawBody.length) {
      throw new SteamClientError("Truncated chunked HTTP response from CM directory", "client");
    }

    chunks.push(rawBody.subarray(offset, offset + chunkSize));
    totalLength += chunkSize;
    offset += chunkSize + 2; // Skip trailing \r\n
  }

  return Buffer.concat(chunks, totalLength);
}

function parseRawHttpResponse(rawResponse: Buffer): { statusCode: number; body: string } {
  const headerEnd = rawResponse.indexOf(HEADER_TERMINATOR);
  if (headerEnd === -1) {
    throw new SteamClientError("Incomplete HTTP response from CM directory", "client");
  }

  const headerText = rawResponse.subarray(0, headerEnd).toString("latin1");
  const rawBody = rawResponse.subarray(headerEnd + HEADER_TERMINATOR.length);
  const [statusLine = "", ...headerLines] = headerText.split("\r\n");

  const statusMatch = /^HTTP\/1\.[01]\s+(\d{3})/.exec(statusLine);
  const statusCode = statusMatch?.[1] ? Number.parseInt(statusMatch[1], 10) : Number.NaN;
  if (!Number.isInteger(statusCode)) {
    throw new SteamClientError(`Invalid HTTP status from CM directory: ${statusLine}`, "client");
  }

  const headers = new Map<string, string>();
  for (const line of headerLines) {
    const sep = line.indexOf(":");
    if (sep > 0) {
      headers.set(line.slice(0, sep).trim().toLowerCase(), line.slice(sep + 1).trim());
    }
  }

  const transferEncoding = headers.get("transfer-encoding")?.toLowerCase() ?? "";
  const bodyBuffer = transferEncoding.includes("chunked") ? decodeChunkedBody(rawBody) : rawBody;
  return { statusCode, body: bodyBuffer.toString("utf8") };
}

async function fetchJsonViaProxy(
  url: URL,
  proxy: ProxyConfiguration,
  timeout: number,
): Promise<CMDirectoryResponse> {
  const isHttps = url.protocol === "https:";
  const targetHost = url.hostname.replace(/^\[|\]$/g, "");
  const targetPort = url.port ? Number.parseInt(url.port, 10) : isHttps ? 443 : 80;
  const deadline = Date.now() + timeout;

  const connector = ConnectorFactory.create({
    steamCM: { host: targetHost, port: targetPort },
    proxy,
    timeout,
  });

  const rawSocket = await connector.connect({
    steamCM: { host: targetHost, port: targetPort },
    proxy,
    timeout,
  });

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
      "Connection: close",
      "",
      "",
    ].join("\r\n");

    const responseBuffer = await socketRace({
      socket: activeSocket,
      timeoutMs: Math.max(1, deadline - Date.now()),
      operation: new Promise<Buffer>((resolve, reject) => {
        const chunks: Buffer[] = [];
        let totalLength = 0;

        const onData = (chunk: Buffer) => {
          totalLength += chunk.length;
          if (totalLength > MAX_RESPONSE_BYTES) {
            cleanup();
            reject(new SteamClientError("CM directory response exceeded maximum size", "client"));
            return;
          }
          chunks.push(chunk);
        };

        const onEnd = () => {
          cleanup();
          resolve(Buffer.concat(chunks, totalLength));
        };

        const cleanup = () => {
          activeSocket.off("data", onData);
          activeSocket.off("end", onEnd);
        };

        activeSocket.on("data", onData);
        activeSocket.once("end", onEnd);
        activeSocket.write(requestText, (err) => {
          if (err) {
            cleanup();
            reject(new SteamClientError("Failed to write CM directory request", "client", err));
          }
        });
      }),
    });

    const { statusCode, body } = parseRawHttpResponse(responseBuffer);
    if (statusCode < 200 || statusCode >= 300) {
      throw new SteamClientError(`CM directory request failed with HTTP ${statusCode}`, "client");
    }

    return JSON.parse(body) as CMDirectoryResponse;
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
