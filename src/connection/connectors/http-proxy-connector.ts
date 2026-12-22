/**
 * Opens a tunneled TCP socket to a Steam CM server through a plaintext HTTP proxy via `CONNECT`.
 */

import { Socket } from "node:net";
import { connectSocket, destroySocketSafely } from "@/connection/common/socket-operations";
import { socketRace } from "@/connection/common/socket-race";
import type { ConnectionOptions } from "@/connection/types";
import { ConnectorError } from "./error";
import { performHttpConnect } from "./http-connect-shared";
import type { Connector } from "./types";

const MAX_HEADER_SIZE = 8192;

/**
 * Handles establishing a TCP connection through an HTTP proxy.
 */
const HttpProxyConnector: Connector = {
  async connect(options: ConnectionOptions, signal?: AbortSignal): Promise<Socket> {
    if (!options.proxy) {
      throw new ConnectorError("Proxy configuration is required for HttpProxyConnector");
    }

    const socket = new Socket();
    const { host, port } = options.steamCM;
    const proxy = options.proxy;

    const startOperation = async () => {
      await connectSocket(socket, proxy.host, proxy.port);
      await performHttpConnect(socket, host, port, proxy, "HTTP", MAX_HEADER_SIZE, signal);
    };

    try {
      await socketRace({
        socket,
        operation: startOperation(),
        timeoutMs: options.timeout,
        signal,
      });
    } catch (error) {
      destroySocketSafely(socket);
      throw new ConnectorError(
        `Failed to connect via HTTP proxy ${options.proxy.host}:${options.proxy.port} to ${options.steamCM.host}:${options.steamCM.port}`,
        error,
      );
    }

    return socket;
  },
};

export { HttpProxyConnector };
