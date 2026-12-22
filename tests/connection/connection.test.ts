/**
 * Unit tests for `Connection` connect/disconnect lifecycle, validation, abort handling, listener isolation, and cleanup.
 */

import { EventEmitter } from "node:events";
import type { Socket } from "node:net";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Connection } from "@/connection/connection";
import { ConnectionError } from "@/connection/error";
import type { ConnectionDeps, ConnectionOptions, DisconnectMsg } from "@/connection/types";

class MockSocket extends EventEmitter {
  destroyed = false;
  setKeepAlive = vi.fn();
  setTimeout = vi.fn();
  pause = vi.fn();
  resume = vi.fn();
  write = vi.fn().mockReturnValue(true);
  destroy = vi.fn(() => {
    this.destroyed = true;
  });
}

const DEFAULT_OPTIONS: ConnectionOptions = {
  steamCM: { host: "127.0.0.1", port: 27020 },
  timeout: 5000,
};

function createDeps(socket = new MockSocket()) {
  const connector = {
    connect: vi.fn().mockResolvedValue(socket),
  };
  const transport = {
    setupTransport: vi.fn().mockResolvedValue(socket),
  };
  const parser = {
    attach: vi.fn(),
    cleanUp: vi.fn(),
  };
  const sender = {
    attach: vi.fn(),
    send: vi.fn().mockResolvedValue(undefined),
    cleanUp: vi.fn(),
  };
  return { socket, connector, transport, parser, sender };
}

describe("Connection", () => {
  let activeConnections: Connection[] = [];

  beforeEach(() => {
    activeConnections = [];
  });

  afterEach(() => {
    for (const conn of activeConnections) {
      conn.disconnect();
    }
    vi.restoreAllMocks();
  });

  function track(conn: Connection): Connection {
    activeConnections.push(conn);
    return conn;
  }

  it("connects, configures keepAlive/idleTimeout, attaches sender/parser, and updates state", async () => {
    const deps = createDeps();
    const conn = track(
      new Connection({ ...DEFAULT_OPTIONS, idleTimeoutMs: 10_000 }, deps as ConnectionDeps),
    );

    expect(conn.hasActiveConnection()).toBe(false);
    expect(conn.getState()).toEqual({ connecting: false, connected: false });

    const sock = await conn.connect();
    expect(sock).toBe(deps.socket);
    expect(deps.connector.connect).toHaveBeenCalledTimes(1);
    expect(deps.transport.setupTransport).toHaveBeenCalledTimes(1);
    expect(deps.socket.setKeepAlive).toHaveBeenCalledWith(true, 30_000);
    expect(deps.socket.setTimeout).toHaveBeenCalledWith(10_000);
    expect(deps.sender.attach).toHaveBeenCalledWith(deps.socket);
    expect(deps.parser.attach).toHaveBeenCalledWith(deps.socket);
    expect(conn.hasActiveConnection()).toBe(true);
    expect(conn.getState()).toEqual({ connecting: false, connected: true });
  });

  it("validates options on connect() before calling connector and rejects mutated invalid options", async () => {
    const deps = createDeps();
    const mutableOpts: ConnectionOptions = {
      steamCM: { host: "127.0.0.1", port: 0 },
      timeout: 5000,
    };
    const conn = track(new Connection(mutableOpts, deps));

    await expect(conn.connect()).rejects.toThrow(ConnectionError);
    expect(deps.connector.connect).not.toHaveBeenCalled();

    // Mutating caller's options object after construction does not bypass cloned options
    const validOpts: ConnectionOptions = {
      ...DEFAULT_OPTIONS,
      steamCM: { ...DEFAULT_OPTIONS.steamCM },
    };
    const conn2 = track(new Connection(validOpts, deps));
    validOpts.steamCM.port = 999_999;
    await expect(conn2.connect()).resolves.toBe(deps.socket);
  });

  it("rejects concurrent connect() and reuse after disconnect()", async () => {
    const deps = createDeps();
    let resolveConnect!: (s: Socket) => void;
    deps.connector.connect.mockReturnValue(
      new Promise<Socket>((r) => {
        resolveConnect = r;
      }),
    );

    const conn = track(new Connection(DEFAULT_OPTIONS, deps));
    const p1 = conn.connect();
    await expect(conn.connect()).rejects.toThrow("There's an active connection");

    resolveConnect(deps.socket as unknown as Socket);
    await p1;

    conn.disconnect();
    await expect(conn.connect()).rejects.toThrow("cannot be reused");
  });

  it("aborts in-flight connector handshake when disconnect() is called", async () => {
    const deps = createDeps();
    let capturedSignal: AbortSignal | undefined;
    deps.connector.connect.mockImplementation(
      (_opts: ConnectionOptions, signal?: AbortSignal) =>
        new Promise((_resolve, reject) => {
          capturedSignal = signal;
          signal?.addEventListener("abort", () =>
            reject(new ConnectionError("aborted", "connector")),
          );
        }),
    );

    const conn = track(new Connection(DEFAULT_OPTIONS, deps));
    const connectPromise = conn.connect();
    conn.disconnect();

    expect(capturedSignal?.aborted).toBe(true);
    await expect(connectPromise).rejects.toThrow(ConnectionError);
    expect(conn.getState()).toEqual({ connecting: false, connected: false });
  });

  it("cleans up even if user calls connection.removeAllListeners()", async () => {
    const deps = createDeps();
    const conn = track(new Connection(DEFAULT_OPTIONS, deps));
    await conn.connect();

    conn.removeAllListeners();
    deps.socket.emit("close");

    await new Promise((r) => setImmediate(r));
    expect(conn.getState()).toEqual({ connecting: false, connected: false });
    expect(deps.parser.cleanUp).toHaveBeenCalled();
    expect(deps.sender.cleanUp).toHaveBeenCalled();
    expect(deps.socket.destroyed).toBe(true);
  });

  it("emits disconnected once with source='socket' on error/close/timeout and cleans up", async () => {
    const deps = createDeps();
    const conn = track(new Connection(DEFAULT_OPTIONS, deps));
    await conn.connect();

    const events: DisconnectMsg[] = [];
    conn.on("disconnected", (msg) => events.push(msg));

    deps.socket.emit("error", new Error("boom"));
    deps.socket.emit("close");
    deps.socket.emit("timeout");

    await new Promise((r) => setImmediate(r));
    expect(events).toHaveLength(1);
    expect(events[0]?.source).toBe("socket");
    expect(events[0]?.error.message).toContain("boom");
    expect(conn.hasActiveConnection()).toBe(false);
  });

  it("emits disconnected with source='parser' when WebSocketDataParser reports an error", async () => {
    const socket = new MockSocket();
    const conn = track(
      new Connection(DEFAULT_OPTIONS, {
        connector: { connect: vi.fn().mockResolvedValue(socket) },
        transport: { setupTransport: vi.fn().mockResolvedValue(socket) },
      }),
    );
    await conn.connect();

    const events: DisconnectMsg[] = [];
    conn.on("disconnected", (msg) => events.push(msg));

    // Send an invalid masked server frame
    socket.emit("data", Buffer.from([0x82, 0x80, 0x01, 0x02, 0x03, 0x04]));

    await new Promise((r) => setImmediate(r));
    expect(events).toHaveLength(1);
    expect(events[0]?.source).toBe("parser");
    expect(conn.getState().connected).toBe(false);
  });

  it("rejects if socket is already destroyed before transport attachment", async () => {
    const deps = createDeps();
    deps.transport.setupTransport.mockImplementation(async (s: MockSocket) => {
      s.destroyed = true;
      return s;
    });

    const conn = track(new Connection(DEFAULT_OPTIONS, deps));
    await expect(conn.connect()).rejects.toThrow("Transport socket destroyed");
    expect(conn.getState()).toEqual({ connecting: false, connected: false });
  });

  it("sends buffers when connected and rejects when disconnected", async () => {
    const deps = createDeps();
    const conn = track(new Connection(DEFAULT_OPTIONS, deps));

    await expect(conn.send(Buffer.from("hi"))).rejects.toThrow("Connection is not active");

    await conn.connect();
    await conn.send(Buffer.from("hi"));
    expect(deps.sender.send).toHaveBeenCalledWith(Buffer.from("hi"));

    conn[Symbol.dispose]();
    expect(conn.hasActiveConnection()).toBe(false);
  });
});
