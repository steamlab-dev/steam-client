import type { ConnectionOptions } from "../types";
import DirectConnector from "./direct-connector";
import ConnectorError from "./error";
import HttpProxyConnector from "./http-proxy-connector";
import HttpsProxyConnector from "./https-proxy-connector";
import Socks5ProxyConnector from "./Socks5-proxy-connector";
import type { Connector } from "./types";

/**
 * A static factory for creating a connector instance based on the provided connection options.
 * This class cannot be instantiated.
 */
export default class ConnectorFactory {
  private constructor() {}

  private static readonly PROXY_CONNECTOR_MAP = {
    http: HttpProxyConnector,
    https: HttpsProxyConnector,
    socks5: Socks5ProxyConnector,
  } as const;

  /**
   * Creates and returns a connector instance. It returns a direct connector
   * if no proxy is specified, or the appropriate proxy connector otherwise.
   * @throws {ConnectorError} If an unsupported proxy protocol is specified.
   */
  public static create(options: ConnectionOptions): Connector {
    if (!options.proxy) {
      return DirectConnector;
    }

    const protocol = options.proxy.protocol;
    if (!Object.hasOwn(ConnectorFactory.PROXY_CONNECTOR_MAP, protocol)) {
      throw new ConnectorError(`Unsupported proxy protocol: ${protocol}`);
    }

    return ConnectorFactory.PROXY_CONNECTOR_MAP[protocol];
  }
}
