/**
 * Unit tests for `Socks5ProxyConnector` greeting, username/password auth, and target address negotiation.
 */

import { Socket } from "node:net";
import { PassThrough } from "node:stream";
import { afterEach, beforeEach, describe, expect, it, type Mock, vi } from "vitest";
import type { ConnectorError } from "@/connection/connectors/error";
import { Socks5ProxyConnector } from "@/connection/connectors/socks5-proxy-connector";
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

describe("Socks5ProxyConnector", () => {
  let mockSocket: EventEmitterSocket;
  const options: ConnectionOptions = {
    steamCM: { host: "192.0.2.1", port: 27017 },
    proxy: { host: "proxy.example.com", port: 1080, protocol: "socks5" },
    timeout: 5000,
  };
  const p = options.proxy as { host: string; port: number };
  const optionsWithAuth: ConnectionOptions = {
    ...options,
    proxy: {
      protocol: "socks5",
      host: p.host,
      port: p.port,
      username: "user",
      password: "pass",
    },
  };

  // SOCKS5 Response buffers
  const SOCKS5_METHOD_NO_AUTH_RESPONSE = Buffer.from([0x05, 0x00]);
  const SOCKS5_METHOD_USER_PASS_RESPONSE = Buffer.from([0x05, 0x02]);
  const SOCKS5_METHOD_NO_ACCEPTABLE_RESPONSE = Buffer.from([0x05, 0xff]);
  const SOCKS5_AUTH_SUCCESS_RESPONSE = Buffer.from([0x01, 0x00]);
  const SOCKS5_AUTH_FAILED_RESPONSE = Buffer.from([0x01, 0x01]);
  const SOCKS5_CONNECT_SUCCESS_RESPONSE = Buffer.from([
    0x05, 0x00, 0x00, 0x01, 0xde, 0xad, 0xbe, 0xef, 0x12, 0x34,
  ]);
  const SOCKS5_CONNECT_REJECTED_RESPONSE = Buffer.from([
    0x05, 0x02, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
  ]);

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

  const getWrappedErrorPrefix = (opts: ConnectionOptions) =>
    `Failed to connect via SOCKS5 proxy ${opts.proxy?.host}:${opts.proxy?.port} to ${opts.steamCM.host}:${opts.steamCM.port}`;

  type SocketStep = { event: "data"; payload: Buffer } | { event: "close" };

  const emitSocketSteps = async (...steps: SocketStep[]) => {
    for (const step of steps) {
      await flushMicrotasks();
      if (step.event === "data") {
        mockSocket.emit("data", step.payload);
      } else {
        mockSocket.emit("close");
      }
    }
  };

  const dataStep = (payload: Buffer): SocketStep => ({ event: "data", payload });
  const closeStep: SocketStep = { event: "close" };

  const expectSocks5Failure = async (
    connectPromise: Promise<unknown>,
    opts: ConnectionOptions,
    expectedCauseText: string,
  ) => {
    await expect(connectPromise).rejects.toThrow(getWrappedErrorPrefix(opts));
    await expect(connectPromise).rejects.toSatisfy((e: ConnectorError) =>
      (e.cause as Error).message.includes(expectedCauseText),
    );
  };

  it("should throw ConnectorError if proxy configuration is missing", async () => {
    const optionsWithoutProxy = { ...options, proxy: undefined };
    await expect(Socks5ProxyConnector.connect(optionsWithoutProxy)).rejects.toThrow(
      "Proxy configuration is required for Socks5ProxyConnector.",
    );
  });

  it("should successfully connect without authentication for IPv4 destination", async () => {
    const connectPromise = Socks5ProxyConnector.connect(options);
    await emitSocketSteps(
      dataStep(SOCKS5_METHOD_NO_AUTH_RESPONSE),
      dataStep(SOCKS5_CONNECT_SUCCESS_RESPONSE),
    );

    await expect(connectPromise).resolves.toBe(mockSocket);
    expect((mockSocket.write as Mock).mock.calls.length).toBe(2);
  });

  it("should successfully connect with username/password authentication", async () => {
    const connectPromise = Socks5ProxyConnector.connect(optionsWithAuth);
    await emitSocketSteps(
      dataStep(SOCKS5_METHOD_USER_PASS_RESPONSE),
      dataStep(SOCKS5_AUTH_SUCCESS_RESPONSE),
      dataStep(SOCKS5_CONNECT_SUCCESS_RESPONSE),
    );

    await expect(connectPromise).resolves.toBe(mockSocket);
    expect((mockSocket.write as Mock).mock.calls.length).toBe(3);
  });

  it("should successfully connect to a domain name destination", async () => {
    const domainOptions = {
      ...options,
      steamCM: { host: "example.com", port: 80 },
    };
    const connectPromise = Socks5ProxyConnector.connect(domainOptions);
    await emitSocketSteps(
      dataStep(SOCKS5_METHOD_NO_AUTH_RESPONSE),
      dataStep(SOCKS5_CONNECT_SUCCESS_RESPONSE),
    );

    await expect(connectPromise).resolves.toBe(mockSocket);
    const writeCallArgs = (mockSocket.write as Mock).mock.calls[1];
    if (!writeCallArgs) {
      throw new Error("Expected SOCKS5 connect request write call");
    }
    const connRequest = writeCallArgs[0] as Buffer;
    expect(connRequest[3]).toBe(0x03); // Domain name address type
    expect(connRequest.toString("ascii")).toContain("example.com");
  });

  it("should handle socket error during initial connection to proxy", async () => {
    const connectionError = new Error("ECONNREFUSED");
    vi.mocked(mockSocket.connect).mockImplementation(() => {
      mockSocket.emit("error", connectionError);
      return mockSocket;
    });
    const connectPromise = Socks5ProxyConnector.connect(options);

    await expect(connectPromise).rejects.toThrow(getWrappedErrorPrefix(options));
    await expect(connectPromise).rejects.toSatisfy(
      (e: ConnectorError) => e.cause === connectionError,
    );
  });

  it.each<{
    name: string;
    opts: ConnectionOptions;
    steps: SocketStep[];
    expectedCause: string;
  }>([
    {
      name: "invalid SOCKS version in method selection response",
      opts: options,
      steps: [dataStep(Buffer.from([0x04, 0x00]))],
      expectedCause: "Invalid SOCKS version",
    },
    {
      name: "no acceptable authentication methods",
      opts: options,
      steps: [dataStep(SOCKS5_METHOD_NO_ACCEPTABLE_RESPONSE)],
      expectedCause: "unsupported authentication method",
    },
    {
      name: "mismatch between provided auth and proxy requirements",
      opts: optionsWithAuth,
      steps: [dataStep(SOCKS5_METHOD_NO_AUTH_RESPONSE)],
      expectedCause: "does not support username/password",
    },
    {
      name: "proxy requiring auth with no credentials provided",
      opts: options,
      steps: [dataStep(SOCKS5_METHOD_USER_PASS_RESPONSE)],
      expectedCause: "requires authentication",
    },
    {
      name: "auth version mismatch",
      opts: optionsWithAuth,
      steps: [dataStep(SOCKS5_METHOD_USER_PASS_RESPONSE), dataStep(Buffer.from([0x02, 0x00]))],
      expectedCause: "Invalid SOCKS5 auth version",
    },
    {
      name: "authentication failure",
      opts: optionsWithAuth,
      steps: [dataStep(SOCKS5_METHOD_USER_PASS_RESPONSE), dataStep(SOCKS5_AUTH_FAILED_RESPONSE)],
      expectedCause: "authentication failed",
    },
    {
      name: "generic connection request rejection",
      opts: options,
      steps: [dataStep(SOCKS5_METHOD_NO_AUTH_RESPONSE), dataStep(SOCKS5_CONNECT_REJECTED_RESPONSE)],
      expectedCause: "Connection not allowed by ruleset",
    },
    {
      name: "specific connection rejection reason (Host unreachable)",
      opts: options,
      steps: [
        dataStep(SOCKS5_METHOD_NO_AUTH_RESPONSE),
        dataStep(Buffer.from([0x05, 0x04, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00])),
      ],
      expectedCause: "Host unreachable",
    },
    {
      name: "unknown SOCKS5 status code",
      opts: options,
      steps: [
        dataStep(SOCKS5_METHOD_NO_AUTH_RESPONSE),
        dataStep(Buffer.from([0x05, 0x09, 0x00, 0x01, 0, 0, 0, 0, 0, 0])),
      ],
      expectedCause: "Unknown SOCKS5 error code 0x9",
    },
    {
      name: "unexpectedly large response during method selection",
      opts: options,
      steps: [dataStep(Buffer.alloc(2048))],
      expectedCause: "response unexpectedly large",
    },
    {
      name: "oversized response during authentication",
      opts: optionsWithAuth,
      steps: [dataStep(SOCKS5_METHOD_USER_PASS_RESPONSE), dataStep(Buffer.alloc(2048))],
      expectedCause: "response unexpectedly large",
    },
    {
      name: "socket closing unexpectedly during method selection",
      opts: options,
      steps: [closeStep],
      expectedCause: "Socket closed",
    },
    {
      name: "socket closing unexpectedly during authentication",
      opts: optionsWithAuth,
      steps: [dataStep(SOCKS5_METHOD_USER_PASS_RESPONSE), closeStep],
      expectedCause: "Socket closed",
    },
    {
      name: "socket closing unexpectedly during connection request",
      opts: options,
      steps: [dataStep(SOCKS5_METHOD_NO_AUTH_RESPONSE), closeStep],
      expectedCause: "Socket closed",
    },
  ])("should reject on $name", async ({ opts, steps, expectedCause }) => {
    const connectPromise = Socks5ProxyConnector.connect(opts);
    await emitSocketSteps(...steps);
    await expectSocks5Failure(connectPromise, opts, expectedCause);
  });

  it("should reject on timeout", async () => {
    vi.mocked(mockSocket.connect).mockImplementation(() => mockSocket);
    vi.mocked(mockSocket.write).mockImplementation(() => true);

    const connectPromise = Socks5ProxyConnector.connect(options);
    vi.advanceTimersByTime(options.timeout + 1);

    await expectSocks5Failure(connectPromise, options, "Socket timed out");
  });

  it.each<{
    name: string;
    opts: ConnectionOptions;
    steps: SocketStep[];
  }>([
    {
      name: "method-selection",
      opts: options,
      steps: [
        dataStep(Buffer.from([0x05])),
        dataStep(Buffer.from([0x00])),
        dataStep(SOCKS5_CONNECT_SUCCESS_RESPONSE),
      ],
    },
    {
      name: "auth",
      opts: optionsWithAuth,
      steps: [
        dataStep(SOCKS5_METHOD_USER_PASS_RESPONSE),
        dataStep(Buffer.from([0x01])),
        dataStep(Buffer.from([0x00])),
        dataStep(SOCKS5_CONNECT_SUCCESS_RESPONSE),
      ],
    },
    {
      name: "connection",
      opts: options,
      steps: [
        dataStep(SOCKS5_METHOD_NO_AUTH_RESPONSE),
        dataStep(SOCKS5_CONNECT_SUCCESS_RESPONSE.subarray(0, 4)),
        dataStep(SOCKS5_CONNECT_SUCCESS_RESPONSE.subarray(4)),
      ],
    },
  ])("supports $name response arriving in multiple chunks", async ({ opts, steps }) => {
    const connectPromise = Socks5ProxyConnector.connect(opts);
    await emitSocketSteps(...steps);
    await expect(connectPromise).resolves.toBe(mockSocket);
  });

  it("does not destroy socket again when it is already destroyed", async () => {
    mockSocket.destroyed = true;
    const connectPromise = Socks5ProxyConnector.connect(options);

    await expect(connectPromise).rejects.toThrow(getWrappedErrorPrefix(options));
    expect(mockSocket.destroy).not.toHaveBeenCalled();
  });

  it("rejects partial or empty-password SOCKS5 credentials and socket write failures", async () => {
    const partialCredOpts: ConnectionOptions = {
      ...options,
      proxy: { protocol: "socks5", host: "proxy.example.com", port: 1080, username: "user" },
    };
    await expectSocks5Failure(
      Socks5ProxyConnector.connect(partialCredOpts),
      partialCredOpts,
      "requires both non-empty username and password",
    );

    const writeErr = new Error("EPIPE");
    vi.mocked(mockSocket.write).mockImplementationOnce((...args: unknown[]) => {
      const cb = args.find((a) => typeof a === "function") as ((err?: Error) => void) | undefined;
      cb?.(writeErr);
      return false;
    });
    await expectSocks5Failure(
      Socks5ProxyConnector.connect(options),
      options,
      "Failed to write SOCKS5 request",
    );
  });

  it("pauses socket before unshifting trailing bytes and rejects on premature socket end", async () => {
    const pause = vi.fn();
    let unshiftedBytes = Buffer.alloc(0);
    const unshift = vi.fn((buf: Buffer) => {
      unshiftedBytes = Buffer.concat([buf, unshiftedBytes]);
    });
    (mockSocket as unknown as { pause?: () => void }).pause = pause;
    (mockSocket as unknown as { unshift?: (b: Buffer) => void }).unshift = unshift;

    const connectPromise = Socks5ProxyConnector.connect(options);
    await flushMicrotasks();
    // Coalesce method-selection response with first byte of connect reply
    mockSocket.emit("data", Buffer.from([0x05, 0x00, 0x05]));
    await flushMicrotasks();
    mockSocket.emit(
      "data",
      Buffer.concat([unshiftedBytes, SOCKS5_CONNECT_SUCCESS_RESPONSE.subarray(1)]),
    );

    await expect(connectPromise).resolves.toBe(mockSocket);
    expect(pause).toHaveBeenCalled();
    expect(unshift).toHaveBeenCalledWith(Buffer.from([0x05]));

    const endConnect = Socks5ProxyConnector.connect(options);
    await flushMicrotasks();
    mockSocket.emit("end");
    await expectSocks5Failure(
      endConnect,
      options,
      "Socket ended before SOCKS5 response completed.",
    );
  });

  it("supports IPv6 destination requests and IPv6/domain SOCKS5 bind replies", async () => {
    const ipv6Opts: ConnectionOptions = {
      ...options,
      steamCM: { host: "2001:db8::1", port: 27019 },
    };
    const ipv6Reply = Buffer.from([0x05, 0x00, 0x00, 0x04, ...new Array(16).fill(0), 0x00, 0x00]);
    const ipv6Connect = Socks5ProxyConnector.connect(ipv6Opts);
    await emitSocketSteps(dataStep(SOCKS5_METHOD_NO_AUTH_RESPONSE), dataStep(ipv6Reply));
    await expect(ipv6Connect).resolves.toBe(mockSocket);

    const domainReply = Buffer.from([
      0x05, 0x00, 0x00, 0x03, 0x04, 0x74, 0x65, 0x73, 0x74, 0x00, 0x50,
    ]);
    const domainConnect = Socks5ProxyConnector.connect(options);
    await emitSocketSteps(dataStep(SOCKS5_METHOD_NO_AUTH_RESPONSE), dataStep(domainReply));
    await expect(domainConnect).resolves.toBe(mockSocket);
  });

  it("resumes a real Node stream after pause() across multi-step SOCKS5 auth handshake", async () => {
    const stream = new PassThrough();
    const replies = [
      SOCKS5_METHOD_USER_PASS_RESPONSE,
      SOCKS5_AUTH_SUCCESS_RESPONSE,
      SOCKS5_CONNECT_SUCCESS_RESPONSE,
    ];
    let step = 0;

    (
      stream as unknown as { connect: (_port: number, _host: string, cb: () => void) => Socket }
    ).connect = vi.fn((_port: number, _host: string, cb: () => void) => {
      queueMicrotask(cb);
      return stream as unknown as Socket;
    });
    vi.spyOn(stream, "write").mockImplementation((...args: unknown[]) => {
      const cb = args.find((arg) => typeof arg === "function") as
        | ((err?: Error) => void)
        | undefined;
      const reply = replies[step++];
      cb?.();
      if (reply) {
        queueMicrotask(() => {
          stream.push(reply);
        });
      }
      return true;
    });

    vi.mocked(Socket).mockImplementationOnce(function () {
      return stream as unknown as Socket;
    });

    await expect(Socks5ProxyConnector.connect(optionsWithAuth)).resolves.toBe(stream);
    expect(step).toBe(3);
    stream.destroy();
  });
});
