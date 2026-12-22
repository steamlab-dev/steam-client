/**
 * Interface contract for upgrading a raw TCP socket into a framed protocol transport.
 */

import type { Socket } from "node:net";
import type { ConnectionOptions } from "@/connection/types";

export type Transport = {
  setupTransport(socket: Socket, options: ConnectionOptions, signal?: AbortSignal): Promise<Socket>;
};
