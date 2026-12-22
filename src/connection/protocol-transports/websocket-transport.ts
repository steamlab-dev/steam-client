/**
 * Upgrades a raw TCP socket to TLS and completes the Steam `wss://.../cmsocket/` WebSocket HTTP 101 handshake.
 */

import { createHash, randomBytes } from "node:crypto";
import type { Socket } from "node:net";
import type { TLSSocket } from "node:tls";
import {
  parseHttpHead,
  readHttpHeadBytes,
  sanitizeRemoteText,
} from "@/connection/common/http-response";
import {
  destroySocketSafely,
  formatHostPort,
  upgradeSocketToTls,
} from "@/connection/common/socket-operations";
import { socketRace } from "@/connection/common/socket-race";
import type { ConnectionOptions } from "@/connection/types";
import { TransportError } from "./error";
import type { Transport } from "./types";

const WS_MAGIC_STRING = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
const DEFAULT_WS_VERSION = "13";
const HTTP_SWITCHING_PROTOCOLS = 101;
const MAX_HEADER_SIZE = 16384;

function generateHandshakeKey(): string {
  return randomBytes(16).toString("base64");
}

function calculateExpectedAccept(handshakeKey: string): string {
  return createHash("sha1")
    .update(handshakeKey + WS_MAGIC_STRING)
    .digest("base64");
}

function buildHandshakeRequest(wsUrl: URL, handshakeKey: string): string {
  return `${[
    `GET ${wsUrl.pathname} HTTP/1.1`,
    `Host: ${wsUrl.host}`,
    "Upgrade: websocket",
    "Connection: Upgrade",
    `Sec-WebSocket-Key: ${handshakeKey}`,
    `Sec-WebSocket-Version: ${DEFAULT_WS_VERSION}`,
    "",
  ].join("\r\n")}\r\n`;
}

function validateHandshakeHeaders(headers: Map<string, string>, expectedAccept: string): void {
  const acceptHeader = headers.get("sec-websocket-accept");
  if (!acceptHeader) {
    throw new TransportError("Server response missing Sec-WebSocket-Accept header");
  }

  if (acceptHeader !== expectedAccept) {
    throw new TransportError(
      `Invalid Sec-WebSocket-Accept header value (got: "${sanitizeRemoteText(acceptHeader)}")`,
    );
  }

  const upgradeHeader = headers.get("upgrade");
  if (upgradeHeader?.toLowerCase() !== "websocket") {
    throw new TransportError("Invalid or missing Upgrade header");
  }

  const connectionHeader = headers.get("connection");
  const hasUpgradeToken =
    connectionHeader?.split(",").some((token) => token.trim().toLowerCase() === "upgrade") ?? false;
  if (!hasUpgradeToken) {
    throw new TransportError("Invalid or missing Connection header");
  }

  const versionHeader = headers.get("sec-websocket-version");
  if (versionHeader && versionHeader !== DEFAULT_WS_VERSION) {
    throw new TransportError(
      `Unexpected Sec-WebSocket-Version header value (expected: "${DEFAULT_WS_VERSION}", got: "${sanitizeRemoteText(versionHeader)}")`,
    );
  }

  const extensionsHeader = headers.get("sec-websocket-extensions");
  if (extensionsHeader && extensionsHeader.trim().length > 0) {
    throw new TransportError(
      `Unexpected Sec-WebSocket-Extensions header: "${sanitizeRemoteText(extensionsHeader)}"`,
    );
  }
}

function validateHandshakeResponse(headerText: string, expectedAccept: string): void {
  const { statusLine, headers } = parseHttpHead(headerText);

  const statusMatch = statusLine.match(/^HTTP\/1\.1\s+(\d{3})(?:\s|$)/);
  const statusText = statusMatch?.[1];
  if (!statusText) {
    throw new TransportError(
      `Invalid HTTP response during WebSocket handshake: ${sanitizeRemoteText(statusLine)}`,
    );
  }

  const statusCode = Number.parseInt(statusText, 10);
  if (statusCode !== HTTP_SWITCHING_PROTOCOLS) {
    throw new TransportError(
      `WebSocket handshake failed with status: ${sanitizeRemoteText(statusLine)}`,
    );
  }

  validateHandshakeHeaders(headers, expectedAccept);
}

async function performWebSocketHandshake(
  socket: Socket,
  wsUrl: URL,
  signal?: AbortSignal,
): Promise<void> {
  const handshakeKey = generateHandshakeKey();
  const expectedAccept = calculateExpectedAccept(handshakeKey);
  const request = buildHandshakeRequest(wsUrl, handshakeKey);
  const abortController = new AbortController();
  const combinedSignal = signal
    ? AbortSignal.any([signal, abortController.signal])
    : abortController.signal;

  const responsePromise = readHttpHeadBytes(
    socket,
    MAX_HEADER_SIZE,
    () => new TransportError("WebSocket handshake response headers too large"),
    "latin1",
    {
      signal: combinedSignal,
      onEndError: () => new TransportError("Socket ended before WebSocket handshake completed"),
    },
  );

  try {
    await new Promise<void>((resolve, reject) => {
      socket.write(request, (error) => {
        if (error) {
          reject(new TransportError("Failed to write WebSocket handshake request", error));
          return;
        }
        resolve();
      });
    });
  } catch (error) {
    abortController.abort(error);
    responsePromise.catch(() => {});
    throw error;
  }

  const { headerText, trailing } = await responsePromise;
  validateHandshakeResponse(headerText, expectedAccept);

  // Pause before resolving so data arriving before parser attachment is buffered,
  // and push back any trailing WebSocket frame bytes received in the same TLS record.
  if (typeof socket.pause === "function") {
    socket.pause();
  }
  if (trailing.length > 0 && typeof socket.unshift === "function") {
    socket.unshift(trailing);
  }
}

/**
 * Upgrades a TCP socket to TLS and completes the WebSocket opening handshake.
 */
const WebSocketTransport: Transport = {
  async setupTransport(
    socket: Socket,
    options: ConnectionOptions,
    signal?: AbortSignal,
  ): Promise<Socket> {
    const { host, port } = options.steamCM;
    const deadline = Date.now() + options.timeout;
    let tlsSocket: TLSSocket | undefined;

    try {
      const wsUrl = new URL(`wss://${formatHostPort(host, port)}/cmsocket/`);
      tlsSocket = await upgradeSocketToTls(socket, host, port, options.timeout, signal);

      const remainingTimeout = deadline - Date.now();
      if (remainingTimeout <= 0) {
        throw new TransportError("WebSocket transport timed out before handshake");
      }

      await socketRace({
        socket: tlsSocket,
        operation: performWebSocketHandshake(tlsSocket, wsUrl, signal),
        timeoutMs: remainingTimeout,
        signal,
      });
    } catch (error) {
      destroySocketSafely(tlsSocket);
      destroySocketSafely(socket);

      throw new TransportError(
        `Failed to establish websocket transport to ${options.steamCM.host}:${options.steamCM.port}`,
        error,
      );
    }

    return tlsSocket;
  },
};

export { WebSocketTransport };
