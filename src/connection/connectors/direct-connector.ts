/**
 * Establishes a plain TCP socket directly to the target Steam CM server when no proxy is configured.
 */

import { Socket } from "node:net";
import { connectSocket, destroySocketSafely } from "@/connection/common/socket-operations";
import { socketRace } from "@/connection/common/socket-race";
import type { ConnectionOptions } from "@/connection/types";
import { ConnectorError } from "./error";
import type { Connector } from "./types";

/**
 * Handles establishing a direct TCP connection to a target host and port,
 * bypassing any proxy.
 */
const DirectConnector: Connector = {
  async connect(options: ConnectionOptions, signal?: AbortSignal): Promise<Socket> {
    const socket = new Socket();
    const { host, port } = options.steamCM;

    try {
      await socketRace({
        socket,
        operation: connectSocket(socket, host, port),
        timeoutMs: options.timeout,
        signal,
      });
    } catch (error) {
      destroySocketSafely(socket);

      throw new ConnectorError(
        `Failed to connect directly to ${options.steamCM.host}:${options.steamCM.port}`,
        error,
      );
    }

    return socket;
  },
};

export { DirectConnector };
