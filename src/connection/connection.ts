/**
 * Orchestrates the connection lifecycle (validation, TCP/proxy connect, TLS+WebSocket upgrade, send, and teardown).
 */

import type { Socket } from "node:net";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { destroySocketSafely } from "@/connection/common/socket-operations";
import { createConnector } from "@/connection/connectors/factory";
import type { DataParser } from "@/connection/data-parsers/types";
import { WebSocketDataParser } from "@/connection/data-parsers/websocket-parser";
import type { DataSender } from "@/connection/data-senders/types";
import { WebSocketDataSender } from "@/connection/data-senders/websocket-sender";
import { ConnectionError } from "@/connection/error";
import { validateConnectionOptions } from "@/connection/options-validator";
import { WebSocketTransport } from "@/connection/protocol-transports/websocket-transport";
import type {
  ConnectionDeps,
  ConnectionEvents,
  ConnectionOptions,
  ConnectionState,
  DisconnectMsg,
} from "@/connection/types";

function cloneConnectionOptions(options: ConnectionOptions): ConnectionOptions {
  if (!options || typeof options !== "object") {
    return options;
  }
  return {
    ...options,
    steamCM:
      options.steamCM && typeof options.steamCM === "object"
        ? { ...options.steamCM }
        : options.steamCM,
    ...(options.proxy && typeof options.proxy === "object" ? { proxy: { ...options.proxy } } : {}),
  };
}

/**
 * High-level transport lifecycle manager used by the Steam protocol layer.
 */
export class Connection extends TypedEventEmitter<ConnectionEvents> {
  private readonly options: ConnectionOptions;
  private readonly deps?: ConnectionDeps;
  private status: "disconnected" | "connecting" | "connected" = "disconnected";
  private used = false;
  private cleaningUp = false;
  private disconnectedFired = false;
  private connectController?: AbortController;
  private disconnectImmediate?: NodeJS.Immediate;
  private socket?: Socket;
  private parser?: DataParser;
  private sender?: DataSender;
  private errorHandler?: (error: Error) => void;
  private closeHandler?: () => void;
  private timeoutHandler?: () => void;
  private idleTimeoutConfigured = false;

  constructor(options: ConnectionOptions, deps?: ConnectionDeps) {
    super();
    this.options = cloneConnectionOptions(options);
    this.deps = deps;
  }

  /**
   * Establishes a connection to the server, validating options and upgrading through connector + WebSocket transport.
   * @throws {ConnectionError} If a connection is already active, already used, or if any setup stage fails.
   */
  async connect(): Promise<Socket> {
    if (this.status !== "disconnected") {
      throw new ConnectionError("There's an active connection", "pipeline");
    }
    if (this.used) {
      throw new ConnectionError(
        "Connection has already been disconnected and cannot be reused",
        "pipeline",
      );
    }

    validateConnectionOptions(this.options);

    const controller = new AbortController();
    this.connectController = controller;
    this.status = "connecting";
    this.used = true;

    const connector = this.deps?.connector ?? createConnector(this.options);
    const transport = this.deps?.transport ?? WebSocketTransport;
    const sender = this.deps?.sender ?? new WebSocketDataSender();
    const parser =
      this.deps?.parser ??
      new WebSocketDataParser({
        onData: (payload) => this.emit("data", payload),
        onError: (error) => this.triggerDisconnect({ error, source: "parser" }),
      });

    let rawSocket: Socket | undefined;
    let transportSocket: Socket | undefined;
    const handoverErrorGuard = () => {};

    try {
      rawSocket = await connector.connect(this.options, controller.signal);
      if (typeof rawSocket.on === "function") {
        rawSocket.on("error", handoverErrorGuard);
      }

      if (controller.signal.aborted || this.connectController !== controller) {
        throw new ConnectionError("Connection was disconnected while connecting", "pipeline");
      }
      if (rawSocket.destroyed) {
        throw new ConnectionError("Socket destroyed before transport setup", "transport");
      }

      transportSocket = await transport.setupTransport(rawSocket, this.options, controller.signal);
      if (typeof rawSocket.off === "function") {
        rawSocket.off("error", handoverErrorGuard);
      }

      if (controller.signal.aborted || this.connectController !== controller) {
        throw new ConnectionError("Connection was disconnected while connecting", "pipeline");
      }
      if (!transportSocket || transportSocket.destroyed) {
        throw new ConnectionError("Transport socket destroyed before attachment", "transport");
      }

      this.socket = transportSocket;
      this.sender = sender;
      this.parser = parser;

      if (typeof transportSocket.setKeepAlive === "function") {
        transportSocket.setKeepAlive(true, 30_000);
      }
      if (
        this.options.idleTimeoutMs !== undefined &&
        typeof transportSocket.setTimeout === "function"
      ) {
        transportSocket.setTimeout(this.options.idleTimeoutMs);
        this.idleTimeoutConfigured = true;
      }

      sender.attach(transportSocket);
      this.attachSocketEvents(transportSocket);
      parser.attach(transportSocket);

      this.status = "connected";
      return transportSocket;
    } catch (err) {
      if (rawSocket && typeof rawSocket.off === "function") {
        rawSocket.off("error", handoverErrorGuard);
      }
      destroySocketSafely(transportSocket);
      destroySocketSafely(rawSocket);
      this.cleanUp();
      if (err instanceof ConnectionError) {
        throw err;
      }
      throw new ConnectionError("Failed to establish connection", "pipeline", err);
    } finally {
      if (this.connectController === controller) {
        this.connectController = undefined;
      }
    }
  }

  /**
   * Tears down the active or in-flight connection and cleans up all resources
   * without emitting a 'disconnected' event.
   */
  disconnect(): void {
    if (this.connectController) {
      this.connectController.abort(new ConnectionError("Disconnected by client", "pipeline"));
      this.connectController = undefined;
    }
    if (this.disconnectImmediate) {
      clearImmediate(this.disconnectImmediate);
      this.disconnectImmediate = undefined;
    }
    this.cleanUp();
  }

  /**
   * Checks if the connection is currently in an active or connecting state.
   */
  hasActiveConnection(): boolean {
    return this.status !== "disconnected";
  }

  /**
   * Returns a read-only snapshot of the current connection state.
   */
  getState(): Readonly<ConnectionState> {
    return {
      connecting: this.status === "connecting",
      connected: this.status === "connected",
    };
  }

  /**
   * Sends a data buffer over the active connection.
   * @throws {ConnectionError} If the connection is not connected.
   */
  send(data: Buffer): Promise<void> {
    if (this.status !== "connected" || !this.sender) {
      return Promise.reject(new ConnectionError("Connection is not active", "sender"));
    }
    return this.sender.send(data);
  }

  /** Disconnects and tears down socket/parser/sender resources for `using` cleanup. */
  [Symbol.dispose](): void {
    this.disconnect();
  }

  private attachSocketEvents(socket: Socket): void {
    this.errorHandler = (error: Error) => {
      this.triggerDisconnect({
        error: new ConnectionError("Socket error", "transport", error),
        source: "socket",
      });
    };
    this.closeHandler = () => {
      this.triggerDisconnect({
        error: new ConnectionError("Socket closed unexpectedly.", "transport"),
        source: "socket",
      });
    };
    this.timeoutHandler = () => {
      this.triggerDisconnect({
        error: new ConnectionError("Socket timeout", "transport"),
        source: "socket",
      });
    };

    socket.on("error", this.errorHandler);
    socket.on("close", this.closeHandler);
    socket.on("timeout", this.timeoutHandler);
  }

  private triggerDisconnect(message: DisconnectMsg): void {
    if (this.disconnectedFired || this.status === "disconnected") {
      return;
    }
    this.disconnectedFired = true;

    // Immediately stop parsing/reading so no further frames flow during setImmediate deferral.
    try {
      this.parser?.cleanUp();
    } catch {
      // Best-effort parser cleanup.
    }
    if (typeof this.socket?.pause === "function") {
      this.socket.pause();
    }

    this.disconnectImmediate = setImmediate(() => {
      this.disconnectImmediate = undefined;
      this.cleanUp();
      this.emit("disconnected", message);
    });
    this.disconnectImmediate.unref?.();
  }

  private cleanUp(): void {
    if (this.cleaningUp) {
      return;
    }
    this.cleaningUp = true;
    this.status = "disconnected";

    try {
      const socket = this.socket;
      if (socket) {
        if (this.errorHandler) {
          socket.off("error", this.errorHandler);
        }
        if (this.closeHandler) {
          socket.off("close", this.closeHandler);
        }
        if (this.timeoutHandler) {
          socket.off("timeout", this.timeoutHandler);
        }
        if (this.idleTimeoutConfigured && typeof socket.setTimeout === "function") {
          socket.setTimeout(0);
        }
      }

      try {
        this.parser?.cleanUp();
      } finally {
        try {
          this.sender?.cleanUp();
        } finally {
          destroySocketSafely(socket);
        }
      }
    } finally {
      this.errorHandler = undefined;
      this.closeHandler = undefined;
      this.timeoutHandler = undefined;
      this.idleTimeoutConfigured = false;
      this.socket = undefined;
      this.parser = undefined;
      this.sender = undefined;
      this.cleaningUp = false;
    }
  }
}
