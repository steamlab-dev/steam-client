/**
 * Shared TypeScript interfaces and event contracts for the `connection` module and its pipeline context.
 */

import type { Socket } from "node:net";
import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type { Connector } from "./connectors/types";
import type { DataParser, DataParserEvents } from "./data-parsers/types";
import type { DataSender } from "./data-senders/types";
import type { ConnectionError } from "./error";
import type { EventManager } from "./event-manager";
import type { ConnectionOptionsValidator } from "./options-validator";
import type { Transport } from "./protocol-transports/types";
import type { StateManager } from "./state-manager";

/**
 * Defines the structure of the message emitted on a 'disconnected' event.
 */
export interface DisconnectMsg {
  error: ConnectionError;
  source: "socket" | "parser";
}

/**
 * Defines the flags that represent the various stages of a connection.
 */
export interface ConnectionState {
  connecting: boolean;
  connected: boolean;
  steamConnected: boolean;
  proxyConnected: boolean;
  transportReady: boolean;
}

/** Parsed HTTP response header status line and lower-cased header map. */
export interface ParsedHttpHead {
  statusLine: string;
  headers: Map<string, string>;
}

/**
 * Represents a SteamCM server (host/port pair).
 */
export interface SteamCMServer {
  host: string;
  port: number;
}

/**
 * Represents proxy configuration options.
 */
export interface ProxyConfiguration {
  protocol: "http" | "https" | "socks5";
  host: string;
  port: number;
  username?: string;
  password?: string;
}

/**
 * Represents the options for initializing a connection.
 */
export interface ConnectionOptions {
  steamCM: SteamCMServer;
  proxy?: ProxyConfiguration;
  timeout: number;
  /** Optional socket idle timeout in milliseconds (`>= 1000`). */
  idleTimeoutMs?: number;
}

/**
 * Defines the available transport protocols for the connection.
 */
export type TransportType = "ws";

/**
 * Defines the events that a Connection instance can emit.
 */
export interface ConnectionEvents extends DataParserEvents {
  disconnected(message: DisconnectMsg): void;
}

// Connection context
export interface ConnectionContext {
  readonly options: ConnectionOptions;
  socket?: Socket; // set by transports and/or connectors. Passing socket to connection has no effect
  readonly connectionOptionsValidator: typeof ConnectionOptionsValidator;
  readonly stateManager: StateManager;
  readonly connector: Connector;
  readonly transport: Transport;
  readonly eventManager: EventManager;
  readonly sender: DataSender;
  readonly parser: DataParser;
  readonly emitter: TypedEventEmitter<ConnectionEvents>;
}

export type ConnectionContextImps = Partial<Omit<ConnectionContext, "options" | "emitter">>;
