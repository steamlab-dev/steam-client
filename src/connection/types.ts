/**
 * Shared TypeScript interfaces and event contracts for the `connection` module.
 */

import type { Connector } from "./connectors/types";
import type { DataParser, DataParserEvents } from "./data-parsers/types";
import type { DataSender } from "./data-senders/types";
import type { ConnectionError } from "./error";
import type { Transport } from "./protocol-transports/types";

/**
 * Defines the structure of the message emitted on a 'disconnected' event.
 */
export interface DisconnectMsg {
  error: ConnectionError;
  source: "socket" | "parser";
}

/**
 * Represents the lifecycle state of a `Connection`.
 */
export interface ConnectionState {
  connecting: boolean;
  connected: boolean;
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
 * Defines the events that a Connection instance can emit.
 */
export interface ConnectionEvents extends DataParserEvents {
  disconnected(message: DisconnectMsg): void;
}

/**
 * Optional dependency overrides for `Connection` (primarily for unit tests).
 */
export interface ConnectionDeps {
  connector?: Connector;
  transport?: Transport;
  parser?: DataParser;
  sender?: DataSender;
}
