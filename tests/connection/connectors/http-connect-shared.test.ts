/**
 * Unit tests for shared HTTP `CONNECT` request construction, auth headers, and status validation.
 */

import type { Socket } from "node:net";
import { describe, expect, it, vi } from "vitest";
import { ConnectorError } from "@/connection/connectors/error";
import {
  buildConnectRequest,
  parseHttpStatusCode,
  performHttpConnect,
  readHttpHeadersUntilTerminator,
  validateProxyConnectStatus,
} from "@/connection/connectors/http-connect-shared";
import { createEventEmitterSocket, type EventEmitterSocket } from "../../helpers/socket-mocks";

describe("http-connect-shared", () => {
  it("builds CONNECT request with Proxy-Authorization when credentials are provided", () => {
    const request = buildConnectRequest("steam.example.com", 27017, {
      username: "user",
      password: "password",
    });

    expect(request).toContain("CONNECT steam.example.com:27017 HTTP/1.1");
    expect(request).toContain("Host: steam.example.com:27017");
    expect(request).toContain("Proxy-Authorization: Basic dXNlcjpwYXNzd29yZA==");
    expect(request).toContain("Connection: Keep-Alive");
  });

  it("builds CONNECT request without Proxy-Authorization when credentials are absent", () => {
    const request = buildConnectRequest("steam.example.com", 27017, {});

    expect(request).not.toContain("Proxy-Authorization");
    expect(request).toContain("CONNECT steam.example.com:27017 HTTP/1.1");
  });

  it("supports empty password and rejects partial/empty-username proxy credentials", () => {
    const emptyPassReq = buildConnectRequest("steam.example.com", 27017, {
      username: "user",
      password: "",
    });
    expect(emptyPassReq).toContain("Proxy-Authorization: Basic dXNlcjo=");

    expect(() => buildConnectRequest("steam.example.com", 27017, { username: "user" })).toThrow(
      "HTTP proxy authentication requires a non-empty username and a password",
    );

    expect(() =>
      buildConnectRequest("steam.example.com", 27017, { username: "", password: "pw" }),
    ).toThrow("HTTP proxy authentication requires a non-empty username and a password");
  });

  it("reads response headers that arrive in multiple chunks", async () => {
    const socket = createEventEmitterSocket() as unknown as Socket & EventEmitterSocket;

    const responsePromise = readHttpHeadersUntilTerminator(socket, 8192);
    socket.emit("data", Buffer.from("HTTP/1.1 200"));
    socket.emit("data", Buffer.from(" OK\r\n\r\n"));

    await expect(responsePromise).resolves.toBe("HTTP/1.1 200 OK\r\n\r\n");
    expect(socket.removeListener).toHaveBeenCalledWith("data", expect.any(Function));
  });

  it("rejects when proxy response headers exceed max size", async () => {
    const socket = createEventEmitterSocket() as unknown as Socket;

    const responsePromise = readHttpHeadersUntilTerminator(socket, 16);
    socket.emit("data", Buffer.from("HTTP/1.1 200 OK\r\nHeader: very-large-value\r\n\r\n"));

    await expect(responsePromise).rejects.toThrow(ConnectorError);
    await expect(responsePromise).rejects.toThrow("Proxy response headers too large or malformed.");
  });

  it("parses HTTP status code from valid response", () => {
    expect(parseHttpStatusCode("HTTP/1.1 407 Proxy Authentication Required\r\n\r\n")).toBe("407");
  });

  it("throws on malformed HTTP response status line", () => {
    expect(() => parseHttpStatusCode("Not HTTP\r\n\r\n")).toThrow(
      "Invalid HTTP response from proxy",
    );
  });

  it("accepts 2xx status code during CONNECT validation", () => {
    expect(() =>
      validateProxyConnectStatus("200", "HTTP/1.1 200 OK\r\n\r\n", "HTTP"),
    ).not.toThrow();
  });

  it("maps 407 status to protocol-specific auth error", () => {
    expect(() =>
      validateProxyConnectStatus(
        "407",
        "HTTP/1.1 407 Proxy Authentication Required\r\n\r\n",
        "HTTP",
      ),
    ).toThrow("HTTP proxy authentication failed");

    expect(() =>
      validateProxyConnectStatus(
        "407",
        "HTTP/1.1 407 Proxy Authentication Required\r\n\r\n",
        "HTTPS",
      ),
    ).toThrow("HTTPS proxy authentication failed");
  });

  it("includes status code and status line for unhandled failure statuses", () => {
    expect(() =>
      validateProxyConnectStatus("502", "HTTP/1.1 502 Bad Gateway\r\n\r\n", "HTTP"),
    ).toThrow("HTTP proxy CONNECT failed with status 502: HTTP/1.1 502 Bad Gateway");
  });

  it("maps 400 and 403 statuses to protocol-specific errors", () => {
    expect(() =>
      validateProxyConnectStatus("400", "HTTP/1.1 400 Bad Request\r\n\r\n", "HTTP"),
    ).toThrow("HTTP proxy bad request: HTTP/1.1 400 Bad Request");

    expect(() =>
      validateProxyConnectStatus("403", "HTTP/1.1 403 Forbidden\r\n\r\n", "HTTPS"),
    ).toThrow("HTTPS proxy forbidden: HTTP/1.1 403 Forbidden");
  });

  it("uses fallback status line text when response has no status line", () => {
    expect(() => validateProxyConnectStatus("500", "", "HTTP")).toThrow(
      "HTTP proxy CONNECT failed with status 500: No status line found",
    );
  });

  it("handles undefined first split segment via status-line fallback", () => {
    const fakeResponse = {
      split: () => [],
    } as unknown as string;

    expect(() => parseHttpStatusCode(fakeResponse)).toThrow("Invalid HTTP response from proxy");
  });

  it("pauses socket before unshifting trailing bytes and allows trailing bytes past maxHeaderSize", async () => {
    const pause = vi.fn();
    const unshift = vi.fn();
    const socket = createEventEmitterSocket() as unknown as Socket &
      EventEmitterSocket & { pause: () => void; unshift: (b: Buffer) => void };
    socket.pause = pause;
    socket.unshift = unshift;

    const responsePromise = readHttpHeadersUntilTerminator(socket, 25);
    const trailing = Buffer.from("TRAILING_BYTES_LONGER_THAN_HEADER_CAP");
    socket.emit("data", Buffer.concat([Buffer.from("HTTP/1.1 200 OK\r\n\r\n"), trailing]));

    await expect(responsePromise).resolves.toBe("HTTP/1.1 200 OK\r\n\r\n");
    expect(pause).toHaveBeenCalledOnce();
    expect(unshift).toHaveBeenCalledWith(trailing);
  });

  it("cleans up listeners on write failure in performHttpConnect and premature end", async () => {
    const socket = createEventEmitterSocket() as unknown as Socket & EventEmitterSocket;
    socket.write.mockImplementation((...args: unknown[]) => {
      const cb = args.find((a) => typeof a === "function") as ((err?: Error) => void) | undefined;
      cb?.(new Error("write error"));
      return false;
    });

    await expect(
      performHttpConnect(socket, "steam.example.com", 27017, {}, "HTTP", 8192),
    ).rejects.toThrow("Failed to write CONNECT request to proxy");
    expect(socket.removeListener).toHaveBeenCalledWith("data", expect.any(Function));
    expect(socket.removeListener).toHaveBeenCalledWith("end", expect.any(Function));

    const socket2 = createEventEmitterSocket() as unknown as Socket & EventEmitterSocket;
    const endPromise = readHttpHeadersUntilTerminator(socket2, 8192);
    socket2.emit("end");
    await expect(endPromise).rejects.toThrow(
      "Socket closed before proxy CONNECT headers completed.",
    );
  });
});
