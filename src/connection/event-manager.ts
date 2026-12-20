/**
 * Normalizes raw Node socket and parser events into single `data` and `disconnected` lifecycle events with leak-free cleanup.
 */

import type { Socket } from "node:net";
import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import { ConnectionError, EventManagerError } from "./error";
import type { ConnectionContext, ConnectionEvents, DisconnectMsg } from "./types";

/**
 * Manages and unifies events from a network socket and a data parser.
 * It abstracts lower-level events like 'close', 'error', and 'timeout'
 * into a simplified interface emitting 'data' and 'disconnected' events.
 */
export class EventManager {
  private disconnectedFired = false;
  private disconnectImmediate?: NodeJS.Immediate;
  private isAttached = false;
  private idleTimeoutConfigured = false;
  private socket?: Socket;
  private errorHandler?: (error: Error) => void;
  private closeHandler?: (hadError: boolean) => void;
  private timeoutHandler?: () => void;
  private dataParseErrorHandler?: (error: Error) => void;
  private readonly emitter: TypedEventEmitter<ConnectionEvents>;

  constructor(emitter: TypedEventEmitter<ConnectionEvents>) {
    this.emitter = emitter;
  }

  /**
   * Attaches event listeners to the provided socket and parser from the connection context.
   * @throws {EventManagerError} If the manager is already attached or if the context is invalid.
   */
  public attachEvents(context: ConnectionContext): void {
    if (this.isAttached) {
      throw new EventManagerError(
        "EventManager is already attached. Call cleanUp() before attaching again.",
      );
    }

    if (!context?.socket || !context.parser) {
      throw new EventManagerError(
        "A valid ConnectionContext with a socket and parser is required.",
      );
    }

    this.socket = context.socket;
    this.isAttached = true;
    this.disconnectedFired = false;
    this.idleTimeoutConfigured = false;
    if (typeof context.socket.setKeepAlive === "function") {
      context.socket.setKeepAlive(true, 30_000);
    }
    if (
      context.options?.idleTimeoutMs !== undefined &&
      typeof context.socket.setTimeout === "function"
    ) {
      context.socket.setTimeout(context.options.idleTimeoutMs);
      this.idleTimeoutConfigured = true;
    }
    this.attachSocketEvents();
    this.attachDataParseErrorListener();
  }

  /**
   * Removes all attached event listeners to prevent memory leaks.
   */
  public cleanUp(): void {
    if (!this.isAttached) {
      return;
    }

    if (this.disconnectImmediate) {
      clearImmediate(this.disconnectImmediate);
      this.disconnectImmediate = undefined;
    }

    this.detachSocketEvents();
    this.detachDataParseErrorListener();

    if (this.idleTimeoutConfigured && typeof this.socket?.setTimeout === "function") {
      this.socket.setTimeout(0);
    }

    // Reset state
    this.errorHandler = undefined;
    this.closeHandler = undefined;
    this.timeoutHandler = undefined;
    this.dataParseErrorHandler = undefined;
    this.socket = undefined;
    this.disconnectedFired = false;
    this.idleTimeoutConfigured = false;
    this.isAttached = false;
  }

  /** Detaches socket and parser listeners for `using` cleanup. */
  public [Symbol.dispose](): void {
    this.cleanUp();
  }

  /**
   * Emits the 'disconnected' event if it has not already been fired.
   */
  private emitDisconnected(message: DisconnectMsg): void {
    if (this.disconnectedFired) {
      return;
    }
    this.disconnectedFired = true;
    // Defer emission so listeners can still receive any en-route messages.
    this.disconnectImmediate = setImmediate(() => {
      this.disconnectImmediate = undefined;
      this.emitter.emit("disconnected", message);
    });
  }

  /**
   * Binds handlers to the core socket events ('error', 'close', 'timeout').
   */
  private attachSocketEvents(): void {
    const socket = this.socket;
    if (!socket) {
      return;
    }

    this.errorHandler = (error) =>
      this.emitDisconnected({
        error: this.toTransportDisconnectError("Socket error", error),
        source: "socket",
      });

    this.closeHandler = () =>
      this.emitDisconnected({
        error: this.toTransportDisconnectError("Socket closed unexpectedly."),
        source: "socket",
      });

    this.timeoutHandler = () =>
      this.emitDisconnected({
        error: this.toTransportDisconnectError("Socket timeout"),
        source: "socket",
      });

    socket.on("error", this.errorHandler);
    socket.on("close", this.closeHandler);
    socket.on("timeout", this.timeoutHandler);
  }

  /**
   * Detaches all previously registered socket listeners.
   */
  private detachSocketEvents(): void {
    if (!this.socket || !this.errorHandler || !this.closeHandler || !this.timeoutHandler) {
      return;
    }

    this.socket.off("error", this.errorHandler);
    this.socket.off("close", this.closeHandler);
    this.socket.off("timeout", this.timeoutHandler);
  }

  /**
   * Attaches listener for data parse errors from the parser.
   */
  private attachDataParseErrorListener(): void {
    this.dataParseErrorHandler = (err: Error) => {
      const parserError =
        err instanceof ConnectionError
          ? err
          : new ConnectionError("Data parser error", "parser", err);
      this.emitDisconnected({
        error: parserError,
        source: "parser",
      });
    };

    this.emitter.on("dataParseError", this.dataParseErrorHandler);
  }

  /**
   * Detaches parser-originated error listener from the shared emitter.
   */
  private detachDataParseErrorListener(): void {
    if (!this.dataParseErrorHandler) {
      return;
    }
    this.emitter.off("dataParseError", this.dataParseErrorHandler);
  }

  private toTransportDisconnectError(message: string, cause?: unknown): ConnectionError {
    return new ConnectionError(message, "transport", cause);
  }
}
