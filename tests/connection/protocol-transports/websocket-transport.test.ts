/**
 * Unit tests for `WebSocketTransport` TLS upgrade and HTTP 101 WebSocket handshake validation.
 */

import { createHash, randomBytes } from "node:crypto";
import { EventEmitter } from "node:events";
import type { Socket } from "node:net";
import { connect, type TLSSocket } from "node:tls";
import { afterEach, beforeEach, describe, expect, it, type Mock, vi } from "vitest";
import { TransportError } from "@/connection/protocol-transports/error";
import { WebSocketTransport } from "@/connection/protocol-transports/websocket-transport";
import type { ConnectionOptions, SteamCMServer } from "@/connection/types";

// --- Mocks ---
vi.mock("net");
vi.mock("tls", () => ({ connect: vi.fn() }));
vi.mock("crypto", () => ({ randomBytes: vi.fn(), createHash: vi.fn() }));
vi.mock("@/connection/protocol-transports/error", () => {
  class MockTransportError extends Error {
    public override cause: unknown;
    constructor(message: string, cause?: unknown) {
      super(message);
      this.name = "TransportError";
      this.cause = cause;
    }
  }
  return { TransportError: MockTransportError };
});

describe("WebSocketTransport", () => {
  let mockInitialSocket: Socket & EventEmitter;
  let mockTlsSocket: Socket & EventEmitter;
  let mockConnectionOptions: ConnectionOptions;

  const mockTlsConnect = connect as Mock;
  const mockRandomBytes = randomBytes as Mock;
  const mockCreateHash = createHash as Mock;

  const FAKE_ACCEPT_KEY = "s3pPLMBiTxaQ9kYGzzhZRbK+xOo=";
  const STEAM_CM_SERVER: SteamCMServer = {
    host: "testhost.steam.com",
    port: 27019,
  };
  const SUCCESSFUL_HANDSHAKE_RESPONSE = [
    "HTTP/1.1 101 Switching Protocols",
    "Upgrade: websocket",
    "Connection: Upgrade",
    `Sec-WebSocket-Accept: ${FAKE_ACCEPT_KEY}`,
    "\r\n",
  ].join("\r\n");

  const getWrappedErrorPrefix = () =>
    `Failed to establish websocket transport to ${STEAM_CM_SERVER.host}:${STEAM_CM_SERVER.port}`;

  beforeEach(() => {
    vi.useFakeTimers();
    const removeListenerSpy = vi.fn();

    mockInitialSocket = Object.assign(new EventEmitter(), {
      destroy: vi.fn(),
      off: removeListenerSpy,
      removeListener: removeListenerSpy,
    }) as unknown as Socket & EventEmitter;

    mockTlsSocket = Object.assign(new EventEmitter(), {
      write: vi.fn((_data, cb?: (err?: Error) => void) => {
        if (cb) {
          cb();
        }
      }),
      destroy: vi.fn(),
      off: removeListenerSpy,
      removeListener: removeListenerSpy,
    }) as unknown as Socket & EventEmitter;

    mockTlsConnect.mockReturnValue(mockTlsSocket as unknown as TLSSocket);
    mockRandomBytes.mockReturnValue(Buffer.from("the sample nonce"));

    const mockSha1 = {
      update: vi.fn().mockReturnThis(),
      digest: vi.fn(),
    };
    mockSha1.digest.mockImplementation((encoding?: "base64" | "hex" | "binary") => {
      const rawDigest = Buffer.from(FAKE_ACCEPT_KEY, "base64");
      return encoding ? rawDigest.toString(encoding) : rawDigest;
    });
    mockCreateHash.mockReturnValue(mockSha1);

    mockConnectionOptions = {
      steamCM: STEAM_CM_SERVER,
      timeout: 5000,
    };
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  describe("setupTransport", () => {
    it("should successfully perform TLS upgrade and WebSocket handshake", async () => {
      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("secureConnect");

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("data", Buffer.from(SUCCESSFUL_HANDSHAKE_RESPONSE));

      await expect(setupPromise).resolves.toBe(mockTlsSocket);
    });

    it("uses strict default TLS options for the CM upgrade", async () => {
      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );

      await vi.advanceTimersByTimeAsync(0);
      expect(mockTlsConnect).toHaveBeenCalledWith(
        expect.objectContaining({
          host: STEAM_CM_SERVER.host,
          port: STEAM_CM_SERVER.port,
          servername: STEAM_CM_SERVER.host,
          rejectUnauthorized: true,
          socket: mockInitialSocket,
        }),
      );

      mockTlsSocket.emit("secureConnect");
      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("data", Buffer.from(SUCCESSFUL_HANDSHAKE_RESPONSE));

      await expect(setupPromise).resolves.toBe(mockTlsSocket);
    });

    it("should throw TransportError if TLS upgrade fails", async () => {
      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );
      const tlsError = new Error("TLS connection failed");

      // Attach the handler BEFORE the action that causes rejection.
      const assertion = expect(setupPromise).rejects.toSatisfy((e: TransportError) => {
        expect(e).toBeInstanceOf(TransportError);
        expect(e.message).toBe(getWrappedErrorPrefix());
        expect(e.cause).toBe(tlsError);
        return true;
      });

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("error", tlsError);

      await assertion;
    });

    it("should throw TransportError if the socket closes during handshake", async () => {
      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );

      const assertion = expect(setupPromise).rejects.toSatisfy((e: TransportError) => {
        expect(e.message).toBe(getWrappedErrorPrefix());
        expect((e.cause as Error).message).toBe("Socket closed by remote end");
        return true;
      });

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("secureConnect");
      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("close");

      await assertion;
    });

    it("should throw TransportError on timeout", async () => {
      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );

      const assertion = expect(setupPromise).rejects.toSatisfy((e: TransportError) => {
        expect(e.message).toBe(getWrappedErrorPrefix());
        expect((e.cause as Error).message).toBe(
          `Socket timed out after ${mockConnectionOptions.timeout} ms`,
        );
        return true;
      });

      await vi.advanceTimersByTimeAsync(mockConnectionOptions.timeout + 1);

      await assertion;
    });

    it("does not destroy TLS socket twice if it is already destroyed", async () => {
      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );
      const assertion = expect(setupPromise).rejects.toThrow(getWrappedErrorPrefix());

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("secureConnect");
      await vi.advanceTimersByTimeAsync(0);
      (mockTlsSocket as unknown as { destroyed?: boolean }).destroyed = true;
      mockTlsSocket.emit("data", Buffer.from("HTTP/1.1 500 Internal Server Error\r\n\r\n"));

      await assertion;
      expect(mockTlsSocket.destroy).not.toHaveBeenCalled();
      expect(mockInitialSocket.destroy).toHaveBeenCalled();
    });
  });

  describe("WebSocket Handshake Failures", () => {
    const testHandshakeFailure = async (response: string, expectedCauseMessage: string) => {
      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );

      const assertion = expect(setupPromise).rejects.toSatisfy((e: TransportError) => {
        expect(e.message).toBe(getWrappedErrorPrefix());
        expect((e.cause as Error).message).toContain(expectedCauseMessage);
        return true;
      });

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("secureConnect");
      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("data", Buffer.from(response));

      await assertion;
    };

    it.each([
      {
        name: "invalid HTTP status code",
        response: "HTTP/1.1 500 Internal Server Error\r\n\r\n",
        expectedCause: "failed with status: HTTP/1.1 500",
      },
      {
        name: "missing Sec-WebSocket-Accept header",
        response: "HTTP/1.1 101 Switching Protocols\r\n\r\n",
        expectedCause: "missing Sec-WebSocket-Accept header",
      },
      {
        name: "incorrect Sec-WebSocket-Accept header",
        response:
          "HTTP/1.1 101 Switching Protocols\r\nSec-WebSocket-Accept: incorrectValue\r\n\r\n",
        expectedCause: "Invalid Sec-WebSocket-Accept header value",
      },
      {
        name: "invalid Upgrade header",
        response: `HTTP/1.1 101 Switching Protocols\r\nUpgrade: not-websocket\r\nSec-WebSocket-Accept: ${FAKE_ACCEPT_KEY}\r\n\r\n`,
        expectedCause: "Invalid or missing Upgrade header",
      },
      {
        name: "invalid Connection header",
        response: [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: keep-alive",
          `Sec-WebSocket-Accept: ${FAKE_ACCEPT_KEY}`,
          "\r\n",
        ].join("\r\n"),
        expectedCause: "Invalid or missing Connection header",
      },
      {
        name: "malformed HTTP status line",
        response: "NOT_HTTP\r\n\r\n",
        expectedCause: "Invalid HTTP response during WebSocket handshake",
      },
      {
        name: "unexpected Sec-WebSocket-Version header",
        response: [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${FAKE_ACCEPT_KEY}`,
          "Sec-WebSocket-Version: 12",
          "\r\n",
        ].join("\r\n"),
        expectedCause: "Unexpected Sec-WebSocket-Version header value",
      },
    ])("should fail on $name", async ({ response, expectedCause }) => {
      await testHandshakeFailure(response, expectedCause);
    });

    it("should handle partial handshake response chunks before completion", async () => {
      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("secureConnect");
      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit(
        "data",
        Buffer.from("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket"),
      );
      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit(
        "data",
        Buffer.from(`\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${FAKE_ACCEPT_KEY}\r\n\r\n`),
      );

      await expect(setupPromise).resolves.toBe(mockTlsSocket);
    });

    it("wraps handshake request write failures", async () => {
      mockTlsSocket.write = vi.fn((_data, cb?: (err?: Error) => void) => {
        cb?.(new Error("write failed"));
      }) as never;

      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("secureConnect");

      await expect(setupPromise).rejects.toThrow(getWrappedErrorPrefix());
      await expect(setupPromise).rejects.toSatisfy((e: TransportError) =>
        (e.cause as Error).message.includes("Failed to write WebSocket handshake request"),
      );
    });

    it("keeps handshake cleanup idempotent when multiple failures race", async () => {
      mockTlsSocket.write = vi.fn((_data, cb?: (err?: Error) => void) => {
        queueMicrotask(() => cb?.(new Error("write failed")));
      }) as never;

      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("secureConnect");
      mockTlsSocket.emit("error", new Error("socket failure"));

      await expect(setupPromise).rejects.toThrow(getWrappedErrorPrefix());
    });

    it("rejects immediately when socket ends before WebSocket handshake headers complete", async () => {
      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("secureConnect");
      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("end");

      await expect(setupPromise).rejects.toSatisfy((e: TransportError) =>
        (e.cause as Error).message.includes("Socket ended before WebSocket handshake completed"),
      );
    });

    it("rejects Sec-WebSocket-Extensions header and pre-aborted AbortSignal", async () => {
      const extResponse = [
        "HTTP/1.1 101 Switching Protocols",
        "Upgrade: websocket",
        "Connection: Upgrade",
        `Sec-WebSocket-Accept: ${FAKE_ACCEPT_KEY}`,
        "Sec-WebSocket-Extensions: permessage-deflate",
        "\r\n",
      ].join("\r\n");
      await testHandshakeFailure(extResponse, "Unexpected Sec-WebSocket-Extensions header");

      const controller = new AbortController();
      controller.abort(new Error("user cancelled"));
      await expect(
        WebSocketTransport.setupTransport(
          mockInitialSocket,
          mockConnectionOptions,
          controller.signal,
        ),
      ).rejects.toThrow(getWrappedErrorPrefix());
    });

    it("pauses socket and unshifts trailing WebSocket bytes received with 101 response", async () => {
      const pause = vi.fn();
      const unshift = vi.fn();
      Object.assign(mockTlsSocket, { pause, unshift });

      const setupPromise = WebSocketTransport.setupTransport(
        mockInitialSocket,
        mockConnectionOptions,
      );

      await vi.advanceTimersByTimeAsync(0);
      mockTlsSocket.emit("secureConnect");
      await vi.advanceTimersByTimeAsync(0);
      const trailing = Buffer.from([0x82, 0x02, 0xaa, 0xbb]);
      mockTlsSocket.emit(
        "data",
        Buffer.concat([Buffer.from(SUCCESSFUL_HANDSHAKE_RESPONSE), trailing]),
      );

      await expect(setupPromise).resolves.toBe(mockTlsSocket);
      expect(pause).toHaveBeenCalledTimes(1);
      expect(unshift).toHaveBeenCalledWith(trailing);
    });
  });
});
