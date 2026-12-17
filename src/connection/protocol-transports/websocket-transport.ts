import { createHash, randomBytes } from "node:crypto";
import type { Socket } from "node:net";
import {
  type TLSSocket,
  type ConnectionOptions as TlsConnectionOptions,
  connect as tlsConnect,
} from "node:tls";
import { HTTP_HEADER_TERMINATOR, parseHttpHead } from "../common/http-response";
import {
  destroySocketSafely,
  formatHostPort,
  isIpLiteral,
  waitForTlsSecureConnect,
} from "../common/socket-operations";
import socketRace from "../common/socket-race";
import type { ConnectionOptions } from "../types";
import TransportError from "./error";
import type { Transport } from "./types";

/**
 * A static utility class to handle WebSocket connections over a given socket.
 * It provides methods to upgrade a socket to TLS and perform a WebSocket
 * handshake. It does not manage the socket's lifecycle or data framing.
 */
const WebSocketTransport: Transport = class WebSocketTransport {
  private static readonly WS_MAGIC_STRING = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
  private static readonly DEFAULT_WS_VERSION = "13";
  private static readonly DEFAULT_WS_PROTOCOL = "steam";
  private static readonly HTTP_SWITCHING_PROTOCOLS = 101;
  private static readonly MAX_HEADER_SIZE = 16384;

  private constructor() {}

  /**
   * Establishes a WebSocket connection by upgrading a TCP socket to TLS
   * and then performing the WebSocket handshake.
   * @throws {TransportError} If the TLS upgrade or WebSocket handshake fails.
   */
  public static async setupTransport(socket: Socket, options: ConnectionOptions): Promise<Socket> {
    const { host, port } = options.steamCM;
    const wsUrl = new URL(`wss://${formatHostPort(host, port)}/cmsocket/`);
    const deadline = Date.now() + options.timeout;
    let tlsSocket: TLSSocket | undefined;

    try {
      const servername = isIpLiteral(host) ? undefined : host;
      const tlsOptions: TlsConnectionOptions = {
        socket,
        host,
        port,
        servername,
        minVersion: "TLSv1.2",
        maxVersion: "TLSv1.3",
        rejectUnauthorized: true,
      };

      tlsSocket = tlsConnect(tlsOptions);
      await socketRace({
        socket,
        operation: waitForTlsSecureConnect(tlsSocket),
        timeoutMs: options.timeout,
      });

      const remainingTimeout = Math.max(1, deadline - Date.now());
      await socketRace({
        socket: tlsSocket,
        operation: WebSocketTransport.performWebSocketHandshake(tlsSocket, wsUrl),
        timeoutMs: remainingTimeout,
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
  }

  /**
   * Executes the WebSocket opening handshake over a secure socket.
   * @throws {TransportError} If the handshake fails, is rejected by the server, or times out.
   */
  private static performWebSocketHandshake(socket: Socket, wsUrl: URL): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      const handshakeKey = WebSocketTransport.generateHandshakeKey();
      const expectedAccept = WebSocketTransport.calculateExpectedAccept(handshakeKey);
      const chunks: Buffer[] = [];
      let totalLength = 0;
      let cleanedUp = false;

      const cleanup = () => {
        if (cleanedUp) {
          return;
        }
        cleanedUp = true;
        socket.off("data", handleData);
        socket.off("error", onError);
        socket.off("end", onEnd);
      };

      const handleData = (data: Buffer) => {
        chunks.push(data);
        totalLength += data.length;

        const responseBuffer =
          chunks.length === 1 ? (chunks[0] ?? Buffer.alloc(0)) : Buffer.concat(chunks, totalLength);
        const headerEnd = responseBuffer.indexOf(HTTP_HEADER_TERMINATOR);

        if (headerEnd !== -1) {
          cleanup();

          try {
            const headerByteLength = headerEnd + HTTP_HEADER_TERMINATOR.length;
            if (headerByteLength > WebSocketTransport.MAX_HEADER_SIZE) {
              throw new TransportError("WebSocket handshake response headers too large");
            }
            const headersOnly = responseBuffer.subarray(0, headerByteLength);
            WebSocketTransport.validateHandshakeResponse(headersOnly, expectedAccept);

            // Pause before resolving so data arriving before parser attachment is buffered,
            // and push back any trailing WebSocket frame bytes received in the same TLS record.
            if (typeof socket.pause === "function") {
              socket.pause();
            }
            if (headerByteLength < responseBuffer.length && typeof socket.unshift === "function") {
              socket.unshift(responseBuffer.subarray(headerByteLength));
            }
            resolve();
          } catch (error) {
            reject(error);
          }
          return;
        }

        if (totalLength > WebSocketTransport.MAX_HEADER_SIZE) {
          cleanup();
          reject(new TransportError("WebSocket handshake response headers too large"));
        }
      };

      const onError = (err: Error) => {
        cleanup();
        reject(err);
      };

      const onEnd = () => {
        cleanup();
        reject(new TransportError("Socket ended before WebSocket handshake completed"));
      };

      socket.on("data", handleData);
      socket.once("error", onError);
      socket.once("end", onEnd);

      const request = WebSocketTransport.buildHandshakeRequest(wsUrl, handshakeKey);

      socket.write(request, (error) => {
        if (error) {
          cleanup();
          reject(new TransportError("Failed to write WebSocket handshake request", error));
        }
      });
    });
  }

  /**
   * Generates a random base64-encoded key for the Sec-WebSocket-Key header.
   */
  private static generateHandshakeKey(): string {
    return randomBytes(16).toString("base64");
  }

  /**
   * Calculates the expected Sec-WebSocket-Accept value for handshake validation.
   */
  private static calculateExpectedAccept(handshakeKey: string): string {
    return createHash("sha1")
      .update(handshakeKey + WebSocketTransport.WS_MAGIC_STRING)
      .digest("base64");
  }

  /**
   * Constructs the HTTP GET request for the WebSocket handshake.
   */
  private static buildHandshakeRequest(wsUrl: URL, handshakeKey: string): string {
    const protocol = WebSocketTransport.DEFAULT_WS_PROTOCOL;
    const version = WebSocketTransport.DEFAULT_WS_VERSION;

    return `${[
      `GET ${wsUrl.pathname} HTTP/1.1`,
      `Host: ${wsUrl.host}`,
      "Upgrade: websocket",
      "Connection: Upgrade",
      `Sec-WebSocket-Key: ${handshakeKey}`,
      `Sec-WebSocket-Version: ${version}`,
      `Sec-WebSocket-Protocol: ${protocol}`,
      "",
    ].join("\r\n")}\r\n`;
  }

  /**
   * Validates the server's HTTP response to the handshake request.
   * @throws {TransportError} If the status code or headers are invalid.
   */
  private static validateHandshakeResponse(responseBuffer: Buffer, expectedAccept: string): void {
    const { statusLine, headers } = parseHttpHead(responseBuffer.toString("utf8"));

    const statusMatch = statusLine.match(/^HTTP\/1\.1 (\d{3})/);
    const statusText = statusMatch?.[1];
    if (!statusText) {
      throw new TransportError("Invalid HTTP response during WebSocket handshake");
    }

    const statusCode = Number.parseInt(statusText, 10);
    if (statusCode !== WebSocketTransport.HTTP_SWITCHING_PROTOCOLS) {
      throw new TransportError(`WebSocket handshake failed with status: ${statusLine}`);
    }

    WebSocketTransport.validateHandshakeHeaders(headers, expectedAccept);
  }

  /**
   * Validates that the required headers are present and correct in the handshake response.
   * @throws {TransportError} If any required header is missing or has an invalid value.
   */
  private static validateHandshakeHeaders(
    headers: Map<string, string>,
    expectedAccept: string,
  ): void {
    const acceptHeader = headers.get("sec-websocket-accept");
    if (!acceptHeader) {
      throw new TransportError("Server response missing Sec-WebSocket-Accept header");
    }

    if (acceptHeader !== expectedAccept) {
      throw new TransportError(
        `Invalid Sec-WebSocket-Accept header value (got: "${acceptHeader}")`,
      );
    }

    const upgradeHeader = headers.get("upgrade");
    if (upgradeHeader?.toLowerCase() !== "websocket") {
      throw new TransportError("Invalid or missing Upgrade header");
    }

    const connectionHeader = headers.get("connection");
    const hasUpgradeToken =
      connectionHeader?.split(",").some((token) => token.trim().toLowerCase() === "upgrade") ??
      false;
    if (!hasUpgradeToken) {
      throw new TransportError("Invalid or missing Connection header");
    }

    const versionHeader = headers.get("sec-websocket-version");
    if (versionHeader && versionHeader !== WebSocketTransport.DEFAULT_WS_VERSION) {
      throw new TransportError(
        `Unexpected Sec-WebSocket-Version header value (expected: "${WebSocketTransport.DEFAULT_WS_VERSION}", got: "${versionHeader}")`,
      );
    }
  }
};

export default WebSocketTransport;
