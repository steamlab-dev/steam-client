import { Socket } from "node:net";
import {
  type ConnectionOptions as NodeTlsConnectionOptions,
  type TLSSocket,
  connect as tlsConnect,
} from "node:tls";
import {
  connectSocket,
  destroySocketSafely,
  isIpLiteral,
  waitForTlsSecureConnect,
} from "../common/socket-operations";
import socketRace from "../common/socket-race";
import type { ConnectionOptions, ProxyConfiguration } from "../types";
import ConnectorError from "./error";
import { performHttpConnect } from "./http-connect-shared";
import type { Connector } from "./types";

/**
 * Handles establishing a TCP connection through an HTTPS proxy
 * (HTTP CONNECT over a TLS session with the proxy endpoint).
 */
const HttpsProxyConnector: Connector = class HttpsProxyConnector {
  private static readonly MAX_HEADER_SIZE = 8192;

  private constructor() {}

  /**
   * Establishes a connection to a target host through an HTTPS proxy by:
   * 1) opening TCP to the proxy,
   * 2) upgrading to TLS,
   * 3) issuing an HTTP CONNECT tunnel request.
   */
  public static async connect(options: ConnectionOptions): Promise<Socket> {
    if (!options.proxy) {
      throw new ConnectorError("Proxy configuration is required for HttpsProxyConnector");
    }

    const socket = new Socket();
    const { host, port } = options.steamCM;
    const proxy = options.proxy;
    const deadline = Date.now() + options.timeout;
    let tlsSocket: TLSSocket | undefined;

    const connectAndUpgradeOperation = async () => {
      await connectSocket(socket, proxy.host, proxy.port);
      tlsSocket = await HttpsProxyConnector.performProxyTlsUpgrade(socket, proxy, (created) => {
        tlsSocket = created;
      });
    };

    try {
      await socketRace({
        socket,
        operation: connectAndUpgradeOperation(),
        timeoutMs: options.timeout,
      });

      if (!tlsSocket) {
        throw new ConnectorError("HTTPS proxy TLS socket is unavailable");
      }

      const remainingTimeout = Math.max(1, deadline - Date.now());
      await socketRace({
        socket: tlsSocket,
        operation: performHttpConnect(
          tlsSocket,
          host,
          port,
          proxy,
          "HTTPS",
          HttpsProxyConnector.MAX_HEADER_SIZE,
        ),
        timeoutMs: remainingTimeout,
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
  }

  /**
   * Upgrades a connected TCP socket to TLS for the proxy endpoint.
   */
  private static performProxyTlsUpgrade(
    socket: Socket,
    proxy: ProxyConfiguration,
    onSocketCreated?: (tlsSocket: TLSSocket) => void,
  ): Promise<TLSSocket> {
    const servername = isIpLiteral(proxy.host) ? undefined : proxy.host;
    const tlsOptions: NodeTlsConnectionOptions = {
      socket,
      host: proxy.host,
      port: proxy.port,
      servername,
      minVersion: "TLSv1.2",
      maxVersion: "TLSv1.3",
      rejectUnauthorized: true,
    };
    const created = tlsConnect(tlsOptions);
    onSocketCreated?.(created);
    return waitForTlsSecureConnect(created);
  }
};

export default HttpsProxyConnector;
