import { Socket } from "node:net";
import { connectSocket, destroySocketSafely } from "../common/socket-operations";
import socketRace from "../common/socket-race";
import type { ConnectionOptions } from "../types";
import ConnectorError from "./error";
import { performHttpConnect } from "./http-connect-shared";
import type { Connector } from "./types";

/**
 * Handles establishing a TCP connection through an HTTP proxy
 */
const HttpProxyConnector: Connector = class HttpProxyConnector {
  private static readonly MAX_HEADER_SIZE = 8192;

  private constructor() {}

  /**
   * Establishes a connection to a target host through an HTTP proxy by sending a
   * CONNECT request and validating the response.
   * @throws {ConnectorError} If proxy configuration is missing or if any stage of the connection fails.
   */
  public static async connect(options: ConnectionOptions): Promise<Socket> {
    if (!options.proxy) {
      throw new ConnectorError("Proxy configuration is required for HttpProxyConnector");
    }

    const socket = new Socket();
    const { host, port } = options.steamCM;
    const proxy = options.proxy;

    const startOperation = async () => {
      await connectSocket(socket, proxy.host, proxy.port);
      await performHttpConnect(
        socket,
        host,
        port,
        proxy,
        "HTTP",
        HttpProxyConnector.MAX_HEADER_SIZE,
      );
    };

    try {
      await socketRace({
        socket,
        operation: startOperation(),
        timeoutMs: options.timeout,
      });
    } catch (error) {
      destroySocketSafely(socket);
      throw new ConnectorError(
        `Failed to connect via HTTP proxy ${options.proxy.host}:${options.proxy.port} to ${options.steamCM.host}:${options.steamCM.port}`,
        error,
      );
    }

    return socket;
  }
};

export default HttpProxyConnector;
