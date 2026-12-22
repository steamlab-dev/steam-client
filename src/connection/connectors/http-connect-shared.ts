/**
 * Shared HTTP `CONNECT` tunnel request builder and response validator used by both HTTP and HTTPS proxy connectors.
 */

import type { Socket } from "node:net";
import { readHttpHeadBytes, sanitizeRemoteText } from "@/connection/common/http-response";
import { formatHostPort } from "@/connection/common/socket-operations";
import type { ProxyConfiguration } from "@/connection/types";
import { ConnectorError } from "./error";

// biome-ignore lint/suspicious/noControlCharactersInRegex: Explicitly rejects ASCII control chars and URI delimiters for CRLF/authority injection defense
const INVALID_HOST_CHARS = /[\x00-\x20\x7f/@?#\\]/;

/**
 * Constructs an HTTP CONNECT request with optional Basic proxy auth.
 */
export function buildConnectRequest(
  host: string,
  port: number,
  proxy: Pick<ProxyConfiguration, "username" | "password">,
): string {
  if (typeof host !== "string" || !host || INVALID_HOST_CHARS.test(host)) {
    throw new ConnectorError("Invalid target host for HTTP CONNECT request");
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new ConnectorError("Invalid target port for HTTP CONNECT request");
  }

  const authority = formatHostPort(host, port);
  let request = `CONNECT ${authority} HTTP/1.1\r\nHost: ${authority}\r\n`;

  const hasUsername = proxy.username !== undefined;
  const hasPassword = proxy.password !== undefined;
  if (hasUsername || hasPassword) {
    if (
      typeof proxy.username !== "string" ||
      !proxy.username ||
      typeof proxy.password !== "string"
    ) {
      throw new ConnectorError(
        "HTTP proxy authentication requires a non-empty username and a password",
      );
    }
    if (proxy.username.includes(":")) {
      throw new ConnectorError("HTTP proxy username cannot contain ':'");
    }
    const credentials = Buffer.from(`${proxy.username}:${proxy.password}`).toString("base64");
    request += `Proxy-Authorization: Basic ${credentials}\r\n`;
  }

  request += "Connection: Keep-Alive\r\n\r\n";
  return request;
}

/**
 * Reads incoming proxy response headers until the HTTP header terminator is received.
 * Pauses the socket and preserves any trailing bytes after `\r\n\r\n` by unshifting them back.
 */
export async function readHttpHeadersUntilTerminator(
  socket: Socket,
  maxHeaderSize: number,
  signal?: AbortSignal,
): Promise<string> {
  const { headerText, trailing } = await readHttpHeadBytes(
    socket,
    maxHeaderSize,
    () => new ConnectorError("Proxy response headers too large or malformed."),
    "latin1",
    {
      signal,
      onEndError: () => new ConnectorError("Socket closed before proxy CONNECT headers completed."),
    },
  );
  if (typeof socket.pause === "function") {
    socket.pause();
  }
  if (trailing.length > 0 && typeof socket.unshift === "function") {
    socket.unshift(trailing);
  }
  return headerText;
}

/**
 * Performs an HTTP CONNECT handshake over a connected socket.
 * Registers the response listener before writing to avoid missing immediate responses.
 */
export async function performHttpConnect(
  socket: Socket,
  targetHost: string,
  targetPort: number,
  proxy: Pick<ProxyConfiguration, "username" | "password">,
  protocolName: "HTTP" | "HTTPS",
  maxHeaderSize: number,
  signal?: AbortSignal,
): Promise<void> {
  const connectRequest = buildConnectRequest(targetHost, targetPort, proxy);
  const abortController = new AbortController();
  const combinedSignal = signal
    ? AbortSignal.any([signal, abortController.signal])
    : abortController.signal;
  const responsePromise = readHttpHeadersUntilTerminator(socket, maxHeaderSize, combinedSignal);

  try {
    await new Promise<void>((resolve, reject) => {
      socket.write(connectRequest, (error) => {
        if (error) {
          reject(new ConnectorError("Failed to write CONNECT request to proxy", error));
          return;
        }
        resolve();
      });
    });
  } catch (error) {
    abortController.abort(error);
    // Prevent unhandled rejection from responsePromise when write fails
    responsePromise.catch(() => {});
    throw error;
  }

  const responseStr = await responsePromise;
  const statusCode = parseHttpStatusCode(responseStr);
  validateProxyConnectStatus(statusCode, responseStr, protocolName);
}

/**
 * Parses the HTTP status code from a proxy response status line.
 */
export function parseHttpStatusCode(response: string): string {
  const statusLine = response.split("\r\n")[0] ?? "";
  const match = statusLine.match(/^HTTP\/1\.[01]\s+(\d{3})(?:\s|$)/);

  if (!match?.[1]) {
    throw new ConnectorError(`Invalid HTTP response from proxy: ${sanitizeRemoteText(statusLine)}`);
  }

  return match[1];
}

/**
 * Validates HTTP CONNECT status and throws protocol-specific errors for non-2xx statuses.
 */
export function validateProxyConnectStatus(
  statusCode: string,
  response: string,
  protocolName: "HTTP" | "HTTPS",
): void {
  if (statusCode.startsWith("2")) {
    return;
  }

  const statusLine = sanitizeRemoteText(response.split("\r\n")[0] || "No status line found");

  switch (statusCode) {
    case "400":
      throw new ConnectorError(`${protocolName} proxy bad request: ${statusLine}`);
    case "403":
      throw new ConnectorError(`${protocolName} proxy forbidden: ${statusLine}`);
    case "407":
      throw new ConnectorError(`${protocolName} proxy authentication failed: ${statusLine}`);
    default:
      throw new ConnectorError(
        `${protocolName} proxy CONNECT failed with status ${statusCode}: ${statusLine}`,
      );
  }
}
