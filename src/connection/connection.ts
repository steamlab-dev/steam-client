/**
 * Orchestrates the connection lifecycle (connect, send, event forwarding, and teardown) on top of the connection pipeline.
 */

import type { Socket } from "node:net";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { destroySocketSafely } from "./common/socket-operations";
import { ConnectionError } from "./error";
import { ConnectionFactory } from "./factory";
import type { ConnectionPipeline } from "./pipeline/pipeline";
import type { StateManager as ConnectionStateManager } from "./state-manager";
import type {
  ConnectionContext,
  ConnectionContextImps,
  ConnectionEvents,
  ConnectionOptions,
  ConnectionState,
} from "./types";

export { ConnectionError } from "./error";

// Omit dataParserError event from consumer since it's handled internally
type ConnEventsForConsumer = Omit<ConnectionEvents, "dataParseError">;

/**
 * High-level transport lifecycle manager used by the Steam protocol layer.
 */
export class Connection extends TypedEventEmitter<ConnEventsForConsumer> {
  private pipeline?: ConnectionPipeline;
  private context?: ConnectionContext;
  private cleaningUp = false;
  private connectInProgress = false;
  private readonly state: ConnectionStateManager;
  private eventsAttached = false;

  constructor(options: ConnectionOptions, implementations?: ConnectionContextImps) {
    super();
    this.context = ConnectionFactory.createConnection(options, {
      ...implementations,
      emitter: this as unknown as TypedEventEmitter<ConnectionEvents>,
    });
    this.pipeline = ConnectionFactory.createPipeline();
    // State manager must be persistent
    this.state = this.context.stateManager;
  }

  /**
   * Establishes a connection to the server by executing the connection pipeline.
   * @throws {ConnectionError} If a connection is already active or if the pipeline execution fails.
   */
  async connect(): Promise<Socket> {
    if (this.connectInProgress || this.state.hasActiveConnection()) {
      throw new ConnectionError("There's an active connection", "pipeline");
    }

    const context = this.requireContext();
    const pipeline = this.pipeline;
    this.connectInProgress = true;

    try {
      if (pipeline) {
        await pipeline.execute(context);
      }
      // Guard against disconnect() having torn down the connection mid-pipeline.
      if (this.context !== context) {
        this.cleanUpContext(context);
        throw new ConnectionError("Connection was disconnected while connecting", "pipeline");
      }
      this.pipeline = undefined;
      this.handleEvents();
      if (!context.socket) {
        throw new ConnectionError("Connection socket is undefined", "pipeline");
      }
      return context.socket;
    } catch (err) {
      if (this.context === context) {
        this.cleanUp();
      } else {
        this.cleanUpContext(context);
      }
      if (err instanceof ConnectionError) {
        throw err;
      }
      throw new ConnectionError("Failed to establish connection", "pipeline", err);
    } finally {
      this.connectInProgress = false;
    }
  }

  /**
   * Tears down the active connection and cleans up all resources
   * without emitting a 'disconnected' event.
   */
  disconnect(): void {
    this.cleanUp();
  }

  /**
   * Checks if the connection is currently in an active or connecting state.
   */
  hasActiveConnection() {
    return this.connectInProgress || this.state.hasActiveConnection();
  }

  /**
   * Returns a read-only snapshot of the current connection state.
   */
  getState(): Readonly<ConnectionState> {
    return this.state.getState();
  }

  /**
   * Sends a data buffer over the active connection.
   * @throws {ConnectionError} If the connection context is not available.
   */
  send(data: Buffer): Promise<void> {
    const context = this.context;
    if (!context) {
      return Promise.reject(new ConnectionError("Connection context is undefined", "pipeline"));
    }
    return context.sender.send(data);
  }

  /**
   * Binds handlers to the internal EventManager to propagate events externally.
   * @throws {ConnectionError} If the connection context is not available.
   */
  private handleEvents() {
    this.requireContext();

    if (this.eventsAttached) {
      return;
    }
    this.eventsAttached = true;

    this.once("disconnected", () => {
      this.cleanUp();
    });
  }

  /**
   * Performs a full teardown of the connection, releasing all resources and resetting state.
   */
  private cleanUp(): void {
    const context = this.context;
    if (this.cleaningUp || !context) {
      return;
    }

    this.cleaningUp = true;

    try {
      // Reset state first so any in-flight logic observes disconnected status.
      this.state.setDisconnected();
      this.cleanUpContext(context);
    } finally {
      this.pipeline = undefined;
      this.context = undefined;
      this.cleaningUp = false;
    }
  }

  private cleanUpContext(context: ConnectionContext): void {
    // Detach listeners and parser/sender hooks before closing the socket.
    try {
      context.eventManager.cleanUp();
    } finally {
      try {
        context.parser.cleanUp();
      } finally {
        try {
          context.sender.cleanUp();
        } finally {
          destroySocketSafely(context.socket);
        }
      }
    }
  }

  private requireContext(): ConnectionContext {
    const context = this.context;
    if (!context) {
      throw new ConnectionError("Connection context is undefined", "pipeline");
    }
    return context;
  }

  /** Disconnects and tears down socket/parser/sender resources for `using` cleanup. */
  [Symbol.dispose](): void {
    this.disconnect();
  }
}
