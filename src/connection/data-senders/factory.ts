/**
 * Instantiates the outbound frame/packet sender matching the active connection transport type.
 */

import type { TransportType } from "../types";
import { DataSenderError } from "./error";
import type { DataSender } from "./types";
import { WebSocketDataSender } from "./websocket-sender";

const DATA_SENDER_MAP: Record<TransportType, () => DataSender> = {
  ws: () => new WebSocketDataSender(),
};

/**
 * Creates a data sender instance for the specified transport type.
 * @throws {DataSenderError} If the requested transport type is unsupported.
 */
export function createDataSender(type: TransportType): DataSender {
  if (!Object.hasOwn(DATA_SENDER_MAP, type)) {
    throw new DataSenderError(`Unsupported data sender: ${type}`);
  }

  return DATA_SENDER_MAP[type]();
}

const DataSenderFactory = {
  create: createDataSender,
};

export { DataSenderFactory };
