/**
 * Shared HTTP `CONNECT` tunnel request builder and response validator used by both HTTP and HTTPS proxy connectors.
 */

import type { Socket } from "node:net";
import { readHttpHeadBytes } from "../common/http-response";
import { formatHostPort } from "../common/socket-operations";
import type { ProxyConfiguration } from "../types";
import { ConnectorError } from "./error";

// biome-ignore lint/suspicious/noControlCharactersInRegex: Explicitly rejects ASCII control chars for CRLF/header injection defense
const INVALID_HOST_CHARS = /[\x00-\x20\x7f]/;

/**
 * Constructs an HTTP CONNECT request with optional Basic proxy auth.
 */
export function buildConnectRequest(
  host: string,
  port: number,
  proxy: Pick<ProxyConfiguration, "username" | "password">,
): string {
  if (!host || INVALID_HOST_CHARS.test(host)) {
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
    if (!proxy.username || proxy.password === undefined) {
      throw new ConnectorError(
        "HTTP proxy authentication requires a non-empty username and a password",
      );
    }
    const credentials = Buffer.from(`${proxy.username}:${proxy.password}`).toString("base64");
    request += `Proxy-Authorization: Basic ${credentials}\r\n`;
  }

  request += "Connection: Keep-Alive\r\n\r\n";
  return request;
}

/**
 * Reads incoming proxy response headers until the HTTP header terminator is received.
 * Preserves any trailing bytes after `\r\n\r\n` by unshifting them back onto the socket.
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
  if (trailing.length > 0) {
    if (typeof socket.pause === "function") {
      socket.pause();
    }
    if (typeof socket.unshift === "function") {
      socket.unshift(trailing);
    }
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
): Promise<void> {
  const connectRequest = buildConnectRequest(targetHost, targetPort, proxy);
  const abortController = new AbortController();
  const responsePromise = readHttpHeadersUntilTerminator(
    socket,
    maxHeaderSize,
    abortController.signal,
  );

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
  const match = statusLine.match(/^HTTP\/\d\.\d\s+(\d{3})/);

  if (!match) {
    throw new ConnectorError(`Invalid HTTP response from proxy: ${statusLine}`);
  }

  const statusCode = match[1];
  if (!statusCode) {
    throw new ConnectorError(`Invalid HTTP response from proxy: ${statusLine}`);
  }

  return statusCode;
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

  const statusLine = response.split("\r\n")[0] || "No status line found";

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
