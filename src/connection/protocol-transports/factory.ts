/**
 * Selects the transport-upgrade handler (such as WebSocket over TLS) for a given `TransportType`.
 */

import type { TransportType } from "../types";
import { TransportError } from "./error";
import type { Transport } from "./types";
import { WebSocketTransport } from "./websocket-transport";

const TRANSPORT_MAP: Record<TransportType, Transport> = {
  ws: WebSocketTransport,
};

/**
 * Creates and returns a transport handler based on the specified type.
 * @throws {TransportError} If the requested transport type is unsupported.
 */
export function createTransport(type: TransportType): Transport {
  if (!Object.hasOwn(TRANSPORT_MAP, type)) {
    throw new TransportError(`Unsupported transport: ${type}`);
  }

  return TRANSPORT_MAP[type];
}

const TransportFactory = {
  create: createTransport,
};

export { TransportFactory };
