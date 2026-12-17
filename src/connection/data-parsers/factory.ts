/**
 * Instantiates the inbound frame/packet parser matching the active connection transport type.
 */

import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type { TransportType } from "../types";
import { DataParserError } from "./error";
import type { DataParser, DataParserEvents } from "./types";
import { WebSocketDataParser } from "./websocket-parser";

/**
 * Creates a data parser instance for the specified transport type.
 * @throws {DataParserError} If the requested transport type is unsupported.
 */
export function createDataParser(
  type: TransportType,
  emitter: TypedEventEmitter<DataParserEvents>,
): DataParser {
  switch (type) {
    case "ws":
      return new WebSocketDataParser(emitter);
    default:
      throw new DataParserError(`Unsupported data parser: ${type}`);
  }
}

const DataParserFactory = {
  create: createDataParser,
};

export { DataParserFactory };
