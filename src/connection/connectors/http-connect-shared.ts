import type { Socket } from "node:net";
import { formatHostPort } from "../common/socket-operations";
import ConnectorError from "./error";

const HEADER_TERMINATOR = Buffer.from("\r\n\r\n");
// biome-ignore lint/suspicious/noControlCharactersInRegex: Explicitly rejects ASCII control chars for CRLF/header injection defense
const INVALID_HOST_CHARS = /[\x00-\x20\x7f]/;

export interface ProxyConnectAuth {
  username?: string;
  password?: string;
}

export interface ProxyResponseReadOptions {
  maxHeaderSize: number;
}

/**
 * Constructs an HTTP CONNECT request with optional Basic proxy auth.
 */
export function buildConnectRequest(host: string, port: number, proxy: ProxyConnectAuth): string {
  if (!host || INVALID_HOST_CHARS.test(host)) {
    throw new ConnectorError("Invalid target host for HTTP CONNECT request");
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new ConnectorError("Invalid target port for HTTP CONNECT request");
  }

  const authority = formatHostPort(host, port);
  let request = `CONNECT ${authority} HTTP/1.1\r\nHost: ${authority}\r\n`;

  if (proxy.username && proxy.password) {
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
export function readHttpHeadersUntilTerminator(
  socket: Socket,
  options: ProxyResponseReadOptions,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalLength = 0;

    const cleanup = () => {
      socket.removeListener("data", onData);
    };

    const onData = (chunk: Buffer) => {
      chunks.push(chunk);
      totalLength += chunk.length;

      if (totalLength > options.maxHeaderSize) {
        cleanup();
        reject(new ConnectorError("Proxy response headers too large or malformed."));
        return;
      }

      const receivedBuffer =
        chunks.length === 1 ? (chunks[0] ?? Buffer.alloc(0)) : Buffer.concat(chunks, totalLength);
      const headerEnd = receivedBuffer.indexOf(HEADER_TERMINATOR);
      if (headerEnd !== -1) {
        cleanup();
        const headerByteLength = headerEnd + HEADER_TERMINATOR.length;
        const headerStr = receivedBuffer.subarray(0, headerByteLength).toString("latin1");
        if (headerByteLength < receivedBuffer.length && typeof socket.unshift === "function") {
          socket.unshift(receivedBuffer.subarray(headerByteLength));
        }
        resolve(headerStr);
      }
    };

    socket.on("data", onData);
  });
}

/**
 * Performs an HTTP CONNECT handshake over a connected socket.
 * Registers the response listener before writing to avoid missing immediate responses.
 */
export async function performHttpConnect(
  socket: Socket,
  targetHost: string,
  targetPort: number,
  proxy: ProxyConnectAuth,
  protocolName: "HTTP" | "HTTPS",
  maxHeaderSize: number,
): Promise<void> {
  const connectRequest = buildConnectRequest(targetHost, targetPort, proxy);
  const responsePromise = readHttpHeadersUntilTerminator(socket, { maxHeaderSize });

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
