import type { TransportType } from "../types";
import TransportError from "./error";
import type { Transport } from "./types";
import WebSocketTransport from "./websocket-transport";

/**
 * A static factory for creating transport protocol handlers.
 * This class cannot be instantiated.
 */
export default class TransportFactory {
  private constructor() {}

  private static readonly TRANSPORT_MAP: Record<TransportType, Transport> = {
    ws: WebSocketTransport,
  } as const;

  /**
   * Creates and returns a transport handler based on the specified type.
   * @throws {TransportError} If the requested transport type is unsupported.
   */
  public static create(type: TransportType): Transport {
    if (!Object.hasOwn(TransportFactory.TRANSPORT_MAP, type)) {
      throw new TransportError(`Unsupported transport: ${type}`);
    }

    return TransportFactory.TRANSPORT_MAP[type];
  }
}
