/**
 * Unit tests for `HttpProxyConnector` TCP tunneling and HTTP `CONNECT` error handling.
 */

import { Socket } from "node:net";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ConnectorError } from "@/connection/connectors/error";
import { HttpProxyConnector } from "@/connection/connectors/http-proxy-connector";
import type { ConnectionOptions } from "@/connection/types";
import {
  createEventEmitterSocket,
  type EventEmitterSocket,
  flushMicrotasks,
  mockConnectSuccess,
  mockWriteSuccess,
} from "../../helpers/socket-mocks";

// Mock the entire 'net' module. This is hoisted by Vitest to the top of the file.
vi.mock("net");

describe("HttpProxyConnector", () => {
  let mockSocket: EventEmitterSocket;
  const options: ConnectionOptions = {
    steamCM: { host: "steam.example.com", port: 27017 },
    proxy: {
      protocol: "http",
      host: "proxy.example.com",
      port: 8080,
      username: "user",
      password: "password",
    },
    timeout: 5000,
  };

  beforeEach(() => {
    mockSocket = createEventEmitterSocket();
    mockConnectSuccess(mockSocket);
    mockWriteSuccess(mockSocket);

    vi.mocked(Socket).mockImplementation(function () {
      return mockSocket as unknown as Socket;
    });
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  const wrappedErrorPrefix = `Failed to connect via HTTP proxy ${options.proxy?.host}:${options.proxy?.port} to ${options.steamCM.host}:${options.steamCM.port}`;

  const expectHttpProxyError = async (
    connectPromise: Promise<unknown>,
    expectedCauseMessage: string,
  ) => {
    await expect(connectPromise).rejects.toThrow(wrappedErrorPrefix);
    await expect(connectPromise).rejects.toSatisfy((e: ConnectorError) =>
      (e.cause as Error).message.includes(expectedCauseMessage),
    );
  };

  it("should throw ConnectorError if proxy configuration is missing", async () => {
    const optionsWithoutProxy = { ...options, proxy: undefined };
    await expect(HttpProxyConnector.connect(optionsWithoutProxy)).rejects.toThrow(
      "Proxy configuration is required for HttpProxyConnector",
    );
  });

  it("should successfully connect with proxy authentication", async () => {
    const connectPromise = HttpProxyConnector.connect(options);
    await flushMicrotasks();
    mockSocket.emit("data", Buffer.from("HTTP/1.1 200 OK\r\n\r\n"));

    await expect(connectPromise).resolves.toBe(mockSocket);
    expect(mockSocket.connect).toHaveBeenCalledWith(
      options.proxy?.port,
      options.proxy?.host,
      expect.any(Function),
    );
    const writeCallArgs = vi.mocked(mockSocket.write).mock.calls[0];
    if (!writeCallArgs) {
      throw new Error("Expected proxy CONNECT write call");
    }
    const writeCall = writeCallArgs[0];
    expect(writeCall).toContain("CONNECT steam.example.com:27017 HTTP/1.1");
    expect(writeCall).toContain("Proxy-Authorization: Basic");
  });

  it("should successfully connect without proxy authentication", async () => {
    const optionsWithoutAuth: ConnectionOptions = {
      ...options,
      proxy: {
        protocol: "http",
        host: "proxy.example.com",
        port: 8080,
      },
    };
    const connectPromise = HttpProxyConnector.connect(optionsWithoutAuth);
    await flushMicrotasks();
    mockSocket.emit("data", Buffer.from("HTTP/1.1 200 OK\r\n\r\n"));

    await expect(connectPromise).resolves.toBe(mockSocket);
    const writeCallArgs = vi.mocked(mockSocket.write).mock.calls[0];
    if (!writeCallArgs) {
      throw new Error("Expected proxy CONNECT write call");
    }
    const writeCall = writeCallArgs[0];
    expect(writeCall).not.toContain("Proxy-Authorization");
  });

  it("should succeed when the proxy response arrives in multiple chunks", async () => {
    const connectPromise = HttpProxyConnector.connect(options);
    await flushMicrotasks();

    mockSocket.emit("data", Buffer.from("HTTP/1.1 20"));
    mockSocket.emit("data", Buffer.from("0 OK\r\n\r\n"));

    await expect(connectPromise).resolves.toBe(mockSocket);
    expect(mockSocket.removeListener).toHaveBeenCalledWith("data", expect.any(Function));
  });

  it("should handle a socket error during connection to proxy", async () => {
    const connectionError = new Error("ECONNREFUSED");
    vi.mocked(mockSocket.connect).mockImplementation(() => {
      mockSocket.emit("error", connectionError);
      return mockSocket;
    });

    const connectPromise = HttpProxyConnector.connect(options);

    await expect(connectPromise).rejects.toThrow(wrappedErrorPrefix);
    await expect(connectPromise).rejects.toSatisfy(
      (e: ConnectorError) => e.cause === connectionError,
    );
    expect(mockSocket.destroy).toHaveBeenCalled();
  });

  it("should handle a socket error during HTTP CONNECT write", async () => {
    const writeError = new Error("EPIPE");
    vi.mocked(mockSocket.write).mockImplementation((...args: unknown[]) => {
      const callback = args.find((arg) => typeof arg === "function");
      if (callback) {
        callback(writeError);
      }
      return false;
    });

    const connectPromise = HttpProxyConnector.connect(options);

    await expect(connectPromise).rejects.toThrow(wrappedErrorPrefix);
    await expect(connectPromise).rejects.toSatisfy(
      (e: ConnectorError) => (e.cause as ConnectorError).cause === writeError,
    );
    expect(mockSocket.destroy).toHaveBeenCalled();
  });

  it.each([
    {
      name: "non-2xx status code from proxy",
      payload: Buffer.from("HTTP/1.1 407 Proxy Authentication Required\r\n\r\n"),
      expectedCause: "HTTP proxy authentication failed",
      expectDestroyed: true,
    },
    {
      name: "malformed HTTP response",
      payload: Buffer.from("This is not a valid HTTP response\r\n\r\n"),
      expectedCause: "Invalid HTTP response from proxy",
      expectDestroyed: false,
    },
    {
      name: "unexpectedly large proxy response",
      payload: Buffer.alloc(9000),
      expectedCause: "Proxy response headers too large",
      expectDestroyed: false,
    },
  ])("should reject on $name", async ({ payload, expectedCause, expectDestroyed }) => {
    const connectPromise = HttpProxyConnector.connect(options);
    await flushMicrotasks();
    mockSocket.emit("data", payload);

    await expectHttpProxyError(connectPromise, expectedCause);
    if (expectDestroyed) {
      expect(mockSocket.destroy).toHaveBeenCalled();
    }
  });

  it("should handle the socket closing unexpectedly during the handshake", async () => {
    const connectPromise = HttpProxyConnector.connect(options);
    await flushMicrotasks();
    mockSocket.emit("close");

    await expectHttpProxyError(connectPromise, "Socket closed");
  });

  it("should reject on timeout", async () => {
    vi.mocked(mockSocket.connect).mockImplementation(() => mockSocket);
    vi.mocked(mockSocket.write).mockImplementation(() => true);

    const connectPromise = HttpProxyConnector.connect(options);
    vi.advanceTimersByTime(options.timeout + 1);

    await expectHttpProxyError(connectPromise, "Socket timed out");
    expect(mockSocket.destroy).toHaveBeenCalled();
  });

  it("should not destroy socket again if it is already destroyed", async () => {
    mockSocket.destroyed = true;
    const connectPromise = HttpProxyConnector.connect(options);
    await flushMicrotasks();
    mockSocket.emit("error", new Error("proxy down"));

    await expect(connectPromise).rejects.toThrow(wrappedErrorPrefix);
    expect(mockSocket.destroy).not.toHaveBeenCalled();
  });
});
