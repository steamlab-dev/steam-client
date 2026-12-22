/**
 * Integration test suite verifying `SteamClient` connectivity over direct TLS, HTTP, HTTPS, and SOCKS5 proxies.
 */

import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { defaultConnectionCoordinator, SteamClient, type SteamMessagesByName } from "@/.";
import type { ConnectionOptions } from "@/connection/types";
import { type HttpsProxyHarness, startHttpsProxyHarness } from "../helpers/https-proxy-harness";
import {
  acquireIntegrationDockerServices,
  restartProxyContainer,
} from "../helpers/integration-docker";
import {
  MOCK_CM_PERSONA_NAME,
  type SecureSteamCmServer,
  startSecureSteamCmServer,
} from "../helpers/secure-steam-cm-server";

const SOCKS5_PROXY_PORT = 19080;
const HTTP_PROXY_PORT = 19128;
const HTTP_PROXY_AUTH_PORT = 19129;
const PROXY_USERNAME = "integration_user";
const PROXY_PASSWORD = "integration_pass";

const CM_HOST_DIRECT = "localhost";
const CM_HOST_DOCKER = "host.docker.internal";

describe("SteamClient secure CM integration (direct + proxies)", () => {
  let secureCmServer: SecureSteamCmServer | undefined;
  let httpsProxyHarnessOpen: HttpsProxyHarness | undefined;
  let httpsProxyHarnessAuth: HttpsProxyHarness | undefined;
  const activeClients: SteamClient[] = [];

  beforeAll(async () => {
    await acquireIntegrationDockerServices(["proxy"]);
    secureCmServer = await startSecureSteamCmServer({ host: "0.0.0.0" });
    httpsProxyHarnessOpen = await startHttpsProxyHarness({ host: "127.0.0.1" });
    httpsProxyHarnessAuth = await startHttpsProxyHarness({
      host: "127.0.0.1",
      requiredUsername: PROXY_USERNAME,
      requiredPassword: PROXY_PASSWORD,
    });
  });

  beforeEach(() => {
    vi.clearAllMocks();
    defaultConnectionCoordinator.reset();
    activeClients.length = 0;
  });

  afterEach(() => {
    for (const client of activeClients) {
      try {
        client.disconnect();
      } catch {
        // Best-effort cleanup for integration sockets.
      }
    }

    defaultConnectionCoordinator.reset();
    activeClients.length = 0;
  });

  afterAll(async () => {
    if (httpsProxyHarnessOpen) {
      await httpsProxyHarnessOpen.close();
    }
    if (httpsProxyHarnessAuth) {
      await httpsProxyHarnessAuth.close();
    }
    if (secureCmServer) {
      await secureCmServer.close();
    }
  });

  const waitForServerReply = (
    client: SteamClient,
    timeoutMs = 10_000,
  ): {
    promise: Promise<SteamMessagesByName["ClientAccountInfo"]>;
    cancel: () => void;
  } => {
    let cancel = () => {};
    const promise = new Promise<SteamMessagesByName["ClientAccountInfo"]>((resolve, reject) => {
      const cleanup = () => {
        clearTimeout(timer);
        client.off("ClientAccountInfo", onAccountInfo);
        client.off("messageError", onMessageError);
      };

      const timer = setTimeout(() => {
        cleanup();
        reject(new Error("Timed out waiting for Steam server reply"));
      }, timeoutMs);

      const onAccountInfo = (message: SteamMessagesByName["ClientAccountInfo"]) => {
        cleanup();
        resolve(message);
      };

      const onMessageError = (err: Error) => {
        cleanup();
        reject(err);
      };

      cancel = () => {
        cleanup();
      };

      client.once("ClientAccountInfo", onAccountInfo);
      client.once("messageError", onMessageError);
    });

    promise.catch(() => {});

    return { promise, cancel };
  };

  const connectAndAssertHandshake = async (options: ConnectionOptions): Promise<SteamClient> => {
    if (!secureCmServer) {
      throw new Error("Secure CM test server is not initialized");
    }

    const beforeHandshakes = secureCmServer.getStats().successfulHandshakes;
    const beforeFrames = secureCmServer.getStats().receivedFrames;
    const client = new SteamClient(options);
    activeClients.push(client);

    const reply = waitForServerReply(client);
    try {
      await client.connect();
      await secureCmServer.waitForFrames(beforeFrames + 1);
      const accountInfo = await reply.promise;

      const after = secureCmServer.getStats();
      expect(after.successfulHandshakes).toBe(beforeHandshakes + 1);
      expect(after.receivedFrames).toBeGreaterThanOrEqual(beforeFrames + 1);
      expect(accountInfo.body.persona_name).toBe(MOCK_CM_PERSONA_NAME);
      return client;
    } catch (error) {
      reply.cancel();
      throw error;
    }
  };

  const connectAndAssertFailure = async (
    options: ConnectionOptions,
    expectedError?: RegExp,
  ): Promise<void> => {
    if (!secureCmServer) {
      throw new Error("Secure CM test server is not initialized");
    }

    const before = secureCmServer.getStats().successfulHandshakes;
    const client = new SteamClient(options);
    activeClients.push(client);

    await expect(client.connect()).rejects.toThrow(expectedError ?? /Failed to connect/);

    const after = secureCmServer.getStats().successfulHandshakes;
    expect(after).toBe(before);
  };

  const requireSecureCmServer = (): SecureSteamCmServer => {
    if (!secureCmServer) {
      throw new Error("Secure CM test server is not initialized");
    }

    return secureCmServer;
  };

  it("connects directly to the local secure Steam CM helper", async () => {
    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DIRECT, port: cmServer.port },
      timeout: 15_000,
    };

    await connectAndAssertHandshake(options);
  });

  it("connects through an authenticated SOCKS5 proxy to the local secure Steam CM helper", async () => {
    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DOCKER, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "socks5",
        host: "127.0.0.1",
        port: SOCKS5_PROXY_PORT,
        username: PROXY_USERNAME,
        password: PROXY_PASSWORD,
      },
    };

    await connectAndAssertHandshake(options);
  });

  it("fails through an authenticated SOCKS5 proxy when credentials are missing", async () => {
    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DOCKER, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "socks5",
        host: "127.0.0.1",
        port: SOCKS5_PROXY_PORT,
      },
    };

    await connectAndAssertFailure(options);
  });

  it("connects through an HTTP proxy to the local secure Steam CM helper", async () => {
    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DOCKER, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "http",
        host: "127.0.0.1",
        port: HTTP_PROXY_PORT,
      },
    };

    await connectAndAssertHandshake(options);
  });

  it("connects through an authenticated HTTP proxy with valid credentials", async () => {
    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DOCKER, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "http",
        host: "127.0.0.1",
        port: HTTP_PROXY_AUTH_PORT,
        username: PROXY_USERNAME,
        password: PROXY_PASSWORD,
      },
    };

    await connectAndAssertHandshake(options);
  });

  it("fails through an authenticated HTTP proxy when credentials are missing", async () => {
    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DOCKER, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "http",
        host: "127.0.0.1",
        port: HTTP_PROXY_AUTH_PORT,
      },
    };

    await connectAndAssertFailure(options);
  });

  it("connects through an HTTPS proxy to the local secure Steam CM helper", async () => {
    if (!httpsProxyHarnessOpen) {
      throw new Error("HTTPS proxy harness is not initialized");
    }

    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DIRECT, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "https",
        host: "127.0.0.1",
        port: httpsProxyHarnessOpen.port,
      },
    };

    await connectAndAssertHandshake(options);
  });

  it("connects through an authenticated HTTPS proxy with valid credentials", async () => {
    if (!httpsProxyHarnessAuth) {
      throw new Error("Authenticated HTTPS proxy harness is not initialized");
    }

    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DIRECT, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "https",
        host: "127.0.0.1",
        port: httpsProxyHarnessAuth.port,
        username: PROXY_USERNAME,
        password: PROXY_PASSWORD,
      },
    };

    await connectAndAssertHandshake(options);
  });

  it("fails through an authenticated HTTPS proxy when credentials are missing", async () => {
    if (!httpsProxyHarnessAuth) {
      throw new Error("Authenticated HTTPS proxy harness is not initialized");
    }

    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DIRECT, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "https",
        host: "127.0.0.1",
        port: httpsProxyHarnessAuth.port,
      },
    };

    await connectAndAssertFailure(options, /407|authentication failed/i);
  });

  it("fails through containerized SOCKS5 proxy when credentials are wrong", async () => {
    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DOCKER, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "socks5",
        host: "127.0.0.1",
        port: SOCKS5_PROXY_PORT,
        username: PROXY_USERNAME,
        password: "wrong_password",
      },
    };

    await connectAndAssertFailure(options, /SOCKS5 authentication failed/i);
  });

  it("fails through containerized HTTP auth proxy when credentials are wrong", async () => {
    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DOCKER, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "http",
        host: "127.0.0.1",
        port: HTTP_PROXY_AUTH_PORT,
        username: PROXY_USERNAME,
        password: "wrong_password",
      },
    };

    await connectAndAssertFailure(options, /407|authentication failed/i);
  });

  it("supports concurrent SteamClient connections through containerized SOCKS5 and HTTP proxies", async () => {
    const cmServer = requireSecureCmServer();
    const beforeHandshakes = cmServer.getStats().successfulHandshakes;
    const beforeFrames = cmServer.getStats().receivedFrames;

    const socksClient = new SteamClient({
      steamCM: { host: CM_HOST_DOCKER, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "socks5",
        host: "127.0.0.1",
        port: SOCKS5_PROXY_PORT,
        username: PROXY_USERNAME,
        password: PROXY_PASSWORD,
      },
    });
    const httpClient = new SteamClient({
      steamCM: { host: CM_HOST_DOCKER, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "http",
        host: "127.0.0.1",
        port: HTTP_PROXY_PORT,
      },
    });
    activeClients.push(socksClient, httpClient);

    const socksReply = waitForServerReply(socksClient);
    const httpReply = waitForServerReply(httpClient);
    try {
      await Promise.all([socksClient.connect(), httpClient.connect()]);
      await cmServer.waitForFrames(beforeFrames + 2);
      const [socksAccountInfo, httpAccountInfo] = await Promise.all([
        socksReply.promise,
        httpReply.promise,
      ]);

      const after = cmServer.getStats();
      expect(after.successfulHandshakes).toBe(beforeHandshakes + 2);
      expect(after.receivedFrames).toBeGreaterThanOrEqual(beforeFrames + 2);
      expect(socksAccountInfo.body.persona_name).toBe(MOCK_CM_PERSONA_NAME);
      expect(httpAccountInfo.body.persona_name).toBe(MOCK_CM_PERSONA_NAME);
    } catch (error) {
      socksReply.cancel();
      httpReply.cancel();
      throw error;
    }
  });

  it("emits disconnected when containerized HTTP proxy restarts mid-session and reconnects cleanly", async () => {
    const cmServer = requireSecureCmServer();
    const options: ConnectionOptions = {
      steamCM: { host: CM_HOST_DOCKER, port: cmServer.port },
      timeout: 15_000,
      proxy: {
        protocol: "http",
        host: "127.0.0.1",
        port: HTTP_PROXY_PORT,
      },
    };

    const client = await connectAndAssertHandshake(options);
    const disconnectedPromise = new Promise<void>((resolve) => {
      client.once("disconnected", () => resolve());
    });

    await restartProxyContainer("squid");
    await disconnectedPromise;

    // A fresh client reconnects cleanly after the proxy container recovers
    await connectAndAssertHandshake(options);
  });
});
