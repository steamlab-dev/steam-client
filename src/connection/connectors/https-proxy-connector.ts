/**
 * Opens a tunneled socket to a Steam CM server over a TLS-secured HTTPS proxy via `CONNECT`.
 */

import { Socket } from "node:net";
import type { TLSSocket } from "node:tls";
import {
  connectSocket,
  destroySocketSafely,
  upgradeSocketToTls,
} from "@/connection/common/socket-operations";
import { socketRace } from "@/connection/common/socket-race";
import type { ConnectionOptions } from "@/connection/types";
import { ConnectorError } from "./error";
import { performHttpConnect } from "./http-connect-shared";
import type { Connector } from "./types";

const MAX_HEADER_SIZE = 8192;

/**
 * Handles establishing a TCP connection through an HTTPS proxy
 * (HTTP CONNECT over a TLS session with the proxy endpoint).
 */
const HttpsProxyConnector: Connector = {
  async connect(options: ConnectionOptions, signal?: AbortSignal): Promise<Socket> {
    if (!options.proxy) {
      throw new ConnectorError("Proxy configuration is required for HttpsProxyConnector");
    }

    const socket = new Socket();
    const { host, port } = options.steamCM;
    const proxy = options.proxy;
    const deadline = Date.now() + options.timeout;
    let tlsSocket: TLSSocket | undefined;

    try {
      await socketRace({
        socket,
        operation: connectSocket(socket, proxy.host, proxy.port),
        timeoutMs: options.timeout,
        signal,
      });

      const tlsTimeout = deadline - Date.now();
      if (tlsTimeout <= 0) {
        throw new ConnectorError("HTTPS proxy connection timed out before TLS handshake");
      }

      tlsSocket = await upgradeSocketToTls(socket, proxy.host, proxy.port, tlsTimeout, signal);

      const remainingTimeout = deadline - Date.now();
      if (remainingTimeout <= 0) {
        throw new ConnectorError("HTTPS proxy connection timed out before CONNECT");
      }

      await socketRace({
        socket: tlsSocket,
        operation: performHttpConnect(
          tlsSocket,
          host,
          port,
          proxy,
          "HTTPS",
          MAX_HEADER_SIZE,
          signal,
        ),
        timeoutMs: remainingTimeout,
        signal,
      });
    } catch (error) {
      destroySocketSafely(tlsSocket);
      destroySocketSafely(socket);

      throw new ConnectorError(
        `Failed to connect via HTTPS proxy ${options.proxy.host}:${options.proxy.port} to ${options.steamCM.host}:${options.steamCM.port}`,
        error,
      );
    }

    return tlsSocket;
  },
};

export { HttpsProxyConnector };
