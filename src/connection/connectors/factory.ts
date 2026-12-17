/**
 * Selects the direct or proxy socket connector matching the caller's `ConnectionOptions`.
 */

import type { ConnectionOptions } from "../types";
import { DirectConnector } from "./direct-connector";
import { ConnectorError } from "./error";
import { HttpProxyConnector } from "./http-proxy-connector";
import { HttpsProxyConnector } from "./https-proxy-connector";
import { Socks5ProxyConnector } from "./socks5-proxy-connector";
import type { Connector } from "./types";

const PROXY_CONNECTOR_MAP = {
  http: HttpProxyConnector,
  https: HttpsProxyConnector,
  socks5: Socks5ProxyConnector,
} as const;

/**
 * Selects and returns a connector matching the provided connection options.
 * @throws {ConnectorError} If an unsupported proxy protocol is specified.
 */
export function createConnector(options: ConnectionOptions): Connector {
  if (!options.proxy) {
    return DirectConnector;
  }

  const protocol = options.proxy.protocol;
  if (!Object.hasOwn(PROXY_CONNECTOR_MAP, protocol)) {
    throw new ConnectorError(`Unsupported proxy protocol: ${protocol}`);
  }

  return PROXY_CONNECTOR_MAP[protocol];
}

const ConnectorFactory = {
  create: createConnector,
};

export { ConnectorFactory };
