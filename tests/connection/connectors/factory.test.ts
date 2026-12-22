/**
 * Unit tests for `createConnector` proxy protocol selection.
 */

import { describe, expect, it } from "vitest";
import { DirectConnector } from "@/connection/connectors/direct-connector";
import { ConnectorError } from "@/connection/connectors/error";
import { createConnector } from "@/connection/connectors/factory";
import { HttpProxyConnector } from "@/connection/connectors/http-proxy-connector";
import { HttpsProxyConnector } from "@/connection/connectors/https-proxy-connector";
import { Socks5ProxyConnector } from "@/connection/connectors/socks5-proxy-connector";
import type { ConnectionOptions } from "@/connection/types";

describe("createConnector", () => {
  const baseOptions: ConnectionOptions = {
    steamCM: { host: "127.0.0.1", port: 27017 },
    timeout: 5000,
  };

  it("returns DirectConnector when no proxy is configured", () => {
    expect(createConnector(baseOptions)).toBe(DirectConnector);
  });

  it("returns HttpProxyConnector for http proxy", () => {
    expect(
      createConnector({
        ...baseOptions,
        proxy: { protocol: "http", host: "127.0.0.1", port: 8080 },
      }),
    ).toBe(HttpProxyConnector);
  });

  it("returns HttpsProxyConnector for https proxy", () => {
    expect(
      createConnector({
        ...baseOptions,
        proxy: { protocol: "https", host: "127.0.0.1", port: 8443 },
      }),
    ).toBe(HttpsProxyConnector);
  });

  it("returns Socks5ProxyConnector for socks5 proxy", () => {
    expect(
      createConnector({
        ...baseOptions,
        proxy: { protocol: "socks5", host: "127.0.0.1", port: 1080 },
      }),
    ).toBe(Socks5ProxyConnector);
  });

  it("throws ConnectorError for unsupported proxy protocol", () => {
    expect(() =>
      createConnector({
        ...baseOptions,
        proxy: { protocol: "ftp" as never, host: "127.0.0.1", port: 21 },
      }),
    ).toThrow(ConnectorError);
  });
});
