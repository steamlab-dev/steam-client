/**
 * Comprehensive opt-in live integration test suite that authenticates once against real Steam CM
 * servers (via QR scan or cached `.steam-tokens.env` refresh token) and exercises CM discovery,
 * coordinator/lifecycle state transitions, authentication RPCs, services, gameplay state, custom
 * message handlers, `waitForMessage`, session reuse, disposable cleanup, auto-reconnect, and error
 * handling end-to-end.
 *
 * Environment overrides:
 * - `STEAM_FORCE_QR=1` — ignore cached tokens and force a fresh QR scan.
 * - `STEAM_CM_HOST` / `STEAM_CM_PORT` — pin a specific CM server instead of automatic discovery.
 * - `STEAM_ALLOW_KICK_PLAYING=1` — allow gameplay tests even if another client is actively playing.
 */

import { randomInt } from "node:crypto";
import type { Socket } from "node:net";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  CMServerCache,
  CMServerDiscovery,
  ConnectionCoordinator,
  EMsg,
  EResult,
  fetchSteamCMServers,
  isValidRefreshToken,
  isValidWebAccessToken,
  type LoginResult,
  type MsgHandler,
  ProtoManager,
  type ReconnectingEvent,
  type StateChangeEvent,
  SteamClient,
  SteamClientError,
  type SteamClientOptions,
  type SteamCMServer,
  SteamProtocolEResultError,
} from "@/.";
import type { SteamProtos } from "@/common/steam-language";
import { jwtToJson } from "@/common/utils";
import { csgoEnums } from "@/csgo";
import { applyToProcessEnv, loadTokens, saveTokens, TOKEN_ENV_PATH } from "./load-tokens";
import { renderQrTerminal } from "./qr-terminal";

const BOOTSTRAP_TIMEOUT_MS = 180_000;
const LIVE_OP_TIMEOUT_MS = 25_000;
const RECONNECT_TIMEOUT_MS = 45_000;
const CONNECTION_TIMEOUT_MS = 15_000;
const SPACEWAR_APP_ID = 480;
const CS2_APP_ID = 730;

function createBaseOptions(overrides?: Partial<SteamClientOptions>): SteamClientOptions {
  const cmHost = process.env.STEAM_CM_HOST;
  const cmPort = process.env.STEAM_CM_PORT ? Number.parseInt(process.env.STEAM_CM_PORT, 10) : 0;
  return {
    timeout: CONNECTION_TIMEOUT_MS,
    ...(cmHost && Number.isInteger(cmPort) && cmPort > 0
      ? { steamCM: { host: cmHost, port: cmPort } }
      : {}),
    ...overrides,
  };
}

/**
 * Generates a unique Steam logon ID (`obfuscated_private_ip.v4`) so secondary test clients can
 * authenticate concurrently without Steam logging off the primary client (`LoggedInElsewhere`).
 */
function createUniqueLogonOverrides(): Partial<SteamProtos["CMsgClientLogon"]> {
  return {
    obfuscated_private_ip: { v4: randomInt(1, 0x7fff_ffff) },
  };
}

/**
 * Extracts the live underlying socket from a connected `SteamClient` to simulate a genuine
 * unexpected network drop during the live auto-reconnect test.
 */
function getLiveSocket(client: SteamClient): Socket {
  const protocol = Reflect.get(client, "steamProtocol") as object | undefined;
  const protoContext = protocol
    ? (Reflect.get(protocol, "context") as object | undefined)
    : undefined;
  const connection = protoContext
    ? (Reflect.get(protoContext, "connection") as object | undefined)
    : undefined;
  const socket = connection ? (Reflect.get(connection, "socket") as Socket | undefined) : undefined;
  if (!socket) {
    throw new Error("Unable to locate active socket on connected SteamClient");
  }
  return socket;
}

async function authenticateViaQr(steamClient: SteamClient): Promise<LoginResult> {
  const result = await steamClient.login(
    {
      qr: {
        onChallenge: (challengeUrl) => {
          const qrText = renderQrTerminal(challengeUrl);
          process.stdout.write(
            [
              "",
              "--- Steam QR Login (scan with the Steam Mobile App) ---",
              qrText,
              `URL: ${challengeUrl}`,
              `Tokens will be saved to ${TOKEN_ENV_PATH} after login.`,
              "",
            ].join("\n"),
          );
        },
      },
    },
    { logonOverrides: createUniqueLogonOverrides() },
  );

  if (result.logon.eresult === EResult.OK && result.tokens?.refreshToken) {
    saveTokens(result.tokens);
    applyToProcessEnv(result.tokens);
    process.stdout.write(`Saved auth tokens to ${TOKEN_ENV_PATH}\n`);
  }

  return result;
}

describe("Steam-Client Live Integration Suite", () => {
  let primaryClient: SteamClient;
  let primaryLoginRes: SteamProtos["CMsgClientLogOnResponse"];
  let activeRefreshToken = "";
  let primarySteamId = 0n;

  const primaryStateTransitions: StateChangeEvent[] = [];
  const primaryMessageErrors: unknown[] = [];
  const primaryCustomHandlerEMsgs: number[] = [];
  let receivedPlayingSessionState: SteamProtos["CMsgClientPlayingSessionState"] | undefined;
  let receivedAccountInfo: SteamProtos["CMsgClientAccountInfo"] | undefined;

  const secondaryClients: SteamClient[] = [];

  const trackClient = (client: SteamClient): SteamClient => {
    secondaryClients.push(client);
    return client;
  };

  const attachPrimaryObservers = (client: SteamClient) => {
    client.on("stateChange", (evt) => {
      primaryStateTransitions.push(evt);
    });
    client.on("messageError", (err) => {
      primaryMessageErrors.push(err);
    });
    client.on("ClientPlayingSessionState", (msg) => {
      receivedPlayingSessionState = msg.body;
    });
    client.on("ClientAccountInfo", (msg) => {
      receivedAccountInfo = msg.body;
    });

    const observerHandler: MsgHandler = {
      canHandle: () => true,
      handle: (message) => {
        primaryCustomHandlerEMsgs.push(message.eMsg);
        return undefined;
      },
    };
    client.addMsgHandler(observerHandler);
  };

  beforeAll(async () => {
    const forceQr = process.env.STEAM_FORCE_QR === "1";
    const options = createBaseOptions({ reconnect: false });

    primaryClient = new SteamClient(options);
    attachPrimaryObservers(primaryClient);

    await primaryClient.connect();

    const existing = loadTokens();
    let loginResult: LoginResult | undefined;
    let attemptedTokenLogon = false;

    if (!forceQr && existing.refreshToken && isValidRefreshToken(existing.refreshToken)) {
      process.stdout.write(
        `Found valid refresh token in ${TOKEN_ENV_PATH} — skipping QR login (set STEAM_FORCE_QR=1 to force QR).\n`,
      );
      applyToProcessEnv(existing);
      attemptedTokenLogon = true;
      try {
        loginResult = await primaryClient.login(
          { refreshToken: existing.refreshToken },
          { logonOverrides: createUniqueLogonOverrides() },
        );
        if (loginResult.logon.eresult === EResult.OK) {
          activeRefreshToken = existing.refreshToken;
        }
      } catch (err) {
        console.warn("Saved refresh token logon failed; falling back to QR login:", err);
      }
    }

    if (!loginResult || loginResult.logon.eresult !== EResult.OK) {
      if (attemptedTokenLogon) {
        // Re-establish a clean session before falling back to QR authentication.
        primaryClient.disconnect();
        primaryStateTransitions.length = 0;
        primaryCustomHandlerEMsgs.length = 0;
        receivedPlayingSessionState = undefined;
        receivedAccountInfo = undefined;

        primaryClient = new SteamClient(options);
        attachPrimaryObservers(primaryClient);
        await primaryClient.connect();
      }
      loginResult = await authenticateViaQr(primaryClient);
      activeRefreshToken = loginResult.tokens?.refreshToken ?? "";
    }

    expect(loginResult.logon.eresult).toBe(EResult.OK);
    expect(activeRefreshToken).toBeTruthy();
    expect(isValidRefreshToken(activeRefreshToken)).toBe(true);

    primaryLoginRes = loginResult.logon;
    primarySteamId = primaryClient.steamId;

    // Wait briefly for Steam's initial post-logon ClientPlayingSessionState push if not yet received.
    if (!receivedPlayingSessionState) {
      await primaryClient
        .waitForMessage("ClientPlayingSessionState", { timeoutMs: 5_000 })
        .then((msg) => {
          receivedPlayingSessionState = msg.body;
        })
        .catch(() => {
          // Best-effort wait; assertions below handle the observed state.
        });
    }

    process.stdout.write(
      `Live suite authenticated as SteamID ${primarySteamId} (cell_id=${primaryLoginRes.cell_id ?? "unknown"}, playingBlocked=${primaryClient.playingBlocked})\n`,
    );
  }, BOOTSTRAP_TIMEOUT_MS);

  afterEach(() => {
    for (const client of secondaryClients) {
      try {
        client.disconnect();
      } catch {
        // Ignore cleanup errors on already-closed secondary clients.
      }
    }
    secondaryClients.length = 0;
  });

  afterAll(() => {
    try {
      primaryClient?.disconnect();
    } catch {
      // Ignore cleanup errors on shutdown.
    }
  });

  describe("1. CM Discovery & Coordinator", () => {
    it(
      "should fetch a ranked list of live WebSocket CM servers from Steam Directory API",
      async () => {
        const servers = await fetchSteamCMServers({ timeout: CONNECTION_TIMEOUT_MS });
        expect(servers.length).toBeGreaterThan(0);

        for (const server of servers.slice(0, 5)) {
          expect(typeof server.host).toBe("string");
          expect(server.host.length).toBeGreaterThan(0);
          expect(Number.isInteger(server.port)).toBe(true);
          expect(server.port).toBeGreaterThan(0);
          expect(server.port).toBeLessThanOrEqual(65535);
        }
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should resolve, cache, rotate excluded CMs, and track quarantine health via CMServerDiscovery",
      async () => {
        const cache = new CMServerCache();
        const discovery = new CMServerDiscovery(cache);

        const first = await discovery.resolve({ timeout: CONNECTION_TIMEOUT_MS });
        expect(first.host).toBeTruthy();
        expect(first.port).toBeGreaterThan(0);

        const cached = discovery.getCachedServers();
        expect(cached.length).toBeGreaterThan(0);

        if (cached.length > 1) {
          const rotated = await discovery.resolve({
            timeout: CONNECTION_TIMEOUT_MS,
            exclude: first,
          });
          expect(`${rotated.host}:${rotated.port}`).not.toBe(`${first.host}:${first.port}`);
        }

        discovery.markFailure(first);
        expect(cache.isQuarantined(first)).toBe(true);
        discovery.markSuccess(first);
        expect(cache.isQuarantined(first)).toBe(false);
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should connect directly to an explicitly discovered steamCM using a dedicated coordinator",
      async () => {
        const servers = await fetchSteamCMServers({ timeout: CONNECTION_TIMEOUT_MS });
        const targetCM = servers[0] as SteamCMServer;
        const coordinator = new ConnectionCoordinator();
        const client = trackClient(
          new SteamClient(
            { steamCM: targetCM, timeout: CONNECTION_TIMEOUT_MS, reconnect: false },
            { coordinator },
          ),
        );

        await client.connect();
        expect(client.state).toBe("connected");
        expect(client.isConnected).toBe(true);
        expect(client.isLoggedIn).toBe(false);
      },
      LIVE_OP_TIMEOUT_MS,
    );
  });

  describe("2. Authentication, Session State & Server Push Messages", () => {
    it("should have valid authenticated session getters and logon metadata", () => {
      expect(primaryLoginRes.eresult).toBe(EResult.OK);
      expect(primaryClient.state).toBe("loggedIn");
      expect(primaryClient.isConnected).toBe(true);
      expect(primaryClient.isLoggedIn).toBe(true);
      expect(primaryClient.steamId).toBeGreaterThan(0n);

      const decodedJwt = jwtToJson(activeRefreshToken);
      expect(BigInt(decodedJwt.payload.sub)).toBe(primaryClient.steamId);
      expect(isValidRefreshToken(activeRefreshToken)).toBe(true);
      expect(typeof primaryLoginRes.cell_id).toBe("number");
      expect(typeof primaryLoginRes.legacy_out_of_game_heartbeat_seconds).toBe("number");
    });

    it("should have followed the expected stateChange lifecycle during connect and login", () => {
      const states = primaryStateTransitions.map((evt) => evt.current);
      expect(states).toEqual(["connecting", "connected", "loggingIn", "loggedIn"]);
      expect(primaryStateTransitions[0]?.previous).toBe("disconnected");
    });

    it("should receive decoded post-logon server messages with zero messageErrors", () => {
      expect(primaryMessageErrors).toHaveLength(0);
      expect(primaryCustomHandlerEMsgs.length).toBeGreaterThan(0);
      expect(receivedPlayingSessionState !== undefined || receivedAccountInfo !== undefined).toBe(
        true,
      );
    });
  });

  describe("3. Unauthenticated & Pre-Logon Authentication RPCs", () => {
    it(
      "should fetch a real RSA public key via GetPasswordRSAPublicKey",
      async () => {
        const res = await primaryClient.services.authentication.GetPasswordRSAPublicKey({
          account_name: "gaben",
        });

        expect(res.publickey_mod).toBeTruthy();
        expect(res.publickey_exp).toBeTruthy();
        expect(typeof res.timestamp).toBe("bigint");
        expect(res.timestamp).toBeGreaterThan(0n);
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should surface a real SteamProtocolEResultError on invalid GetPasswordRSAPublicKey request",
      async () => {
        let caught: unknown;
        try {
          await primaryClient.services.authentication.GetPasswordRSAPublicKey({
            account_name: "",
          });
        } catch (err) {
          caught = err;
        }

        expect(caught).toBeInstanceOf(SteamProtocolEResultError);
        expect((caught as SteamProtocolEResultError).eresultCode).not.toBe(EResult.OK);
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should start a live QR auth session and cleanly cancel PollAuthSessionStatus via AbortSignal",
      async () => {
        const client = trackClient(new SteamClient(createBaseOptions({ reconnect: false })));
        await client.connect();

        const qrSession = await client.services.authentication.BeginAuthSessionViaQR({
          device_details: { device_friendly_name: "STEAM-CLIENT-LIVE-SUITE" },
        });

        expect(qrSession.challenge_url).toMatch(/^https:\/\/s\.team\//);
        expect(typeof qrSession.client_id).toBe("bigint");
        expect(qrSession.request_id).toBeInstanceOf(Buffer);
        expect((qrSession.request_id as Buffer).length).toBeGreaterThan(0);

        const controller = new AbortController();
        const abortTimer = setTimeout(() => controller.abort(), 300);
        abortTimer.unref?.();

        let caught: unknown;
        try {
          await client.services.authentication.PollAuthSessionStatus(
            { client_id: qrSession.client_id, request_id: qrSession.request_id },
            { intervalMs: 2_000, timeoutMs: 10_000, signal: controller.signal },
          );
        } catch (err) {
          caught = err;
        } finally {
          clearTimeout(abortTimer);
        }

        expect(caught).toBeInstanceOf(SteamClientError);
        expect((caught as SteamClientError).subsystem).toBe("session");
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should correlate concurrent RPCs across services accurately without messageErrors",
      async () => {
        const errorCountBefore = primaryMessageErrors.length;

        const [rsaRes, qrRes, ownedRes] = await Promise.all([
          primaryClient.services.authentication.GetPasswordRSAPublicKey({ account_name: "gaben" }),
          primaryClient.services.authentication.BeginAuthSessionViaQR({
            device_details: { device_friendly_name: "STEAM-CLIENT-CONCURRENT" },
          }),
          primaryClient.services.player.GetOwnedGames({ include_appinfo: false }),
        ]);

        expect(rsaRes.publickey_mod).toBeTruthy();
        expect(qrRes.challenge_url).toMatch(/^https:\/\/s\.team\//);
        expect(typeof ownedRes).toBe("object");
        expect(primaryMessageErrors.length).toBe(errorCountBefore);
      },
      LIVE_OP_TIMEOUT_MS,
    );
  });

  describe("4. Authenticated Services (Player, Authentication, Store)", () => {
    it(
      "should retrieve owned games via PlayerService.GetOwnedGames (default & custom options)",
      async () => {
        const fullRes = await primaryClient.services.player.GetOwnedGames();
        expect(fullRes).toBeDefined();
        expect(typeof fullRes).toBe("object");
        if (fullRes.game_count !== undefined) {
          expect(typeof fullRes.game_count).toBe("number");
        }
        if (fullRes.games) {
          expect(Array.isArray(fullRes.games)).toBe(true);
        }

        const minimalRes = await primaryClient.services.player.GetOwnedGames({
          include_appinfo: false,
          include_played_free_games: false,
        });
        expect(minimalRes).toBeDefined();
        expect(typeof minimalRes).toBe("object");

        process.stdout.write(
          `Owned games count: ${fullRes.game_count ?? fullRes.games?.length ?? 0}\n`,
        );
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should round-trip AuthenticationService.GetAuthSessionInfo for a fresh QR session",
      async () => {
        const qrSession = await primaryClient.services.authentication.BeginAuthSessionViaQR({
          device_details: { device_friendly_name: "STEAM-CLIENT-SESSION-INFO" },
        });
        expect(typeof qrSession.client_id).toBe("bigint");

        try {
          const info = await primaryClient.services.authentication.GetAuthSessionInfo({
            client_id: qrSession.client_id,
          });
          expect(info).toBeDefined();
          expect(typeof info).toBe("object");
        } catch (err) {
          // Steam may restrict GetAuthSessionInfo to mobile-scoped tokens; an explicit EResult proves the RPC round-trip.
          expect(err).toBeInstanceOf(SteamProtocolEResultError);
        }
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should allow calling arbitrary typed unified services via sendServiceCallWithResponse",
      async () => {
        const res = await primaryClient.sendServiceCallWithResponse({
          message: "CPlayer_GetNicknameList_Request",
          payload: {},
        });
        expect(res).toBeDefined();
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should lazily fetch, cache, and refresh a valid web access token via getWebAccessToken()",
      async () => {
        const token1 = await primaryClient.getWebAccessToken();
        expect(isValidWebAccessToken(token1)).toBe(true);

        const token2 = await primaryClient.getWebAccessToken();
        expect(token2).toBe(token1);

        const refreshed = await primaryClient.getWebAccessToken({ forceRefresh: true });
        expect(isValidWebAccessToken(refreshed)).toBe(true);
      },
      LIVE_OP_TIMEOUT_MS,
    );
  });

  describe("5. Gameplay State (setPlayingGames / stopPlaying)", () => {
    it(
      "should reject setPlayingGames when connected but not logged in",
      async () => {
        const client = trackClient(new SteamClient(createBaseOptions({ reconnect: false })));
        await client.connect();

        await expect(client.setPlayingGames(SPACEWAR_APP_ID)).rejects.toSatisfy(
          (err: unknown) => err instanceof SteamClientError && err.subsystem === "session",
        );
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should track, deduplicate, and stop multiple played games when session is not blocked",
      async () => {
        const allowKick = process.env.STEAM_ALLOW_KICK_PLAYING === "1";
        if (primaryClient.playingBlocked && !allowKick) {
          process.stdout.write(
            "Skipping setPlayingGames/stopPlaying live test because another Steam client is currently playing (set STEAM_ALLOW_KICK_PLAYING=1 to override).\n",
          );
          return;
        }

        try {
          const single = await primaryClient.setPlayingGames(SPACEWAR_APP_ID, { allowKick });
          expect(single).toEqual([String(SPACEWAR_APP_ID)]);
          expect(primaryClient.playingGames).toEqual([String(SPACEWAR_APP_ID)]);

          const multi = await primaryClient.setPlayingGames([
            String(CS2_APP_ID),
            BigInt(SPACEWAR_APP_ID),
          ]);
          expect(multi).toContain(String(SPACEWAR_APP_ID));
          expect(multi).toContain(String(CS2_APP_ID));
          expect(new Set(multi).size).toBe(2);

          const afterPartialStop = primaryClient.stopPlaying(CS2_APP_ID);
          expect(afterPartialStop).toEqual([String(SPACEWAR_APP_ID)]);
          expect(primaryClient.playingGames).toEqual([String(SPACEWAR_APP_ID)]);

          const afterFullStop = primaryClient.stopPlaying(SPACEWAR_APP_ID);
          expect(afterFullStop).toEqual([]);
          expect(primaryClient.playingGames).toEqual([]);
        } finally {
          if (primaryClient.playingGames.length > 0) {
            primaryClient.stopPlaying([SPACEWAR_APP_ID, CS2_APP_ID]);
          }
        }
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should support standalone and combined customGame titles and clear cleanly",
      async () => {
        const allowKick = process.env.STEAM_ALLOW_KICK_PLAYING === "1";
        if (primaryClient.playingBlocked && !allowKick) {
          process.stdout.write(
            "Skipping customGame live test because another Steam client is currently playing (set STEAM_ALLOW_KICK_PLAYING=1 to override).\n",
          );
          return;
        }

        const errorCountBefore = primaryMessageErrors.length;
        try {
          const standalone = await primaryClient.setPlayingGames([], {
            customGame: "  steam-client live test  ",
            allowKick,
          });
          expect(standalone).toEqual([]);
          expect(primaryClient.playingGames).toEqual([]);
          expect(primaryClient.customGame).toBe("steam-client live test");

          const combined = await primaryClient.setPlayingGames([SPACEWAR_APP_ID, CS2_APP_ID], {
            customGame: "steam-client live test",
          });
          expect(combined).toEqual([String(SPACEWAR_APP_ID), String(CS2_APP_ID)]);
          expect(primaryClient.playingGames).toEqual([String(SPACEWAR_APP_ID), String(CS2_APP_ID)]);
          expect(primaryClient.customGame).toBe("steam-client live test");

          const afterPartialStop = primaryClient.stopPlaying(CS2_APP_ID);
          expect(afterPartialStop).toEqual([String(SPACEWAR_APP_ID)]);
          expect(primaryClient.playingGames).toEqual([String(SPACEWAR_APP_ID)]);
          expect(primaryClient.customGame).toBe("steam-client live test");

          const afterClearingCustom = await primaryClient.setPlayingGames([SPACEWAR_APP_ID]);
          expect(afterClearingCustom).toEqual([String(SPACEWAR_APP_ID)]);
          expect(primaryClient.playingGames).toEqual([String(SPACEWAR_APP_ID)]);
          expect(primaryClient.customGame).toBeNull();

          await primaryClient.setPlayingGames([SPACEWAR_APP_ID], {
            customGame: "steam-client live test",
          });
          expect(primaryClient.stopPlaying()).toEqual([]);
          expect(primaryClient.playingGames).toEqual([]);
          expect(primaryClient.customGame).toBeNull();

          expect(primaryMessageErrors.length).toBe(errorCountBefore);
          expect(primaryClient.isLoggedIn).toBe(true);
        } finally {
          if (primaryClient.playingGames.length > 0 || primaryClient.customGame !== null) {
            primaryClient.stopPlaying();
          }
        }
      },
      LIVE_OP_TIMEOUT_MS,
    );
  });

  describe("6. Custom Message Handlers & waitForMessage", () => {
    it(
      "should resolve waitForMessage with a filter on real incoming post-logon messages",
      async () => {
        const client = trackClient(new SteamClient(createBaseOptions({ reconnect: false })));
        await client.connect();

        const playingStatePromise = client.waitForMessage("ClientPlayingSessionState", {
          timeoutMs: 10_000,
          filter: (msg) =>
            msg.msgName === "ClientPlayingSessionState" &&
            typeof msg.body === "object" &&
            msg.body !== null,
        });

        const { logon } = await client.login(
          { refreshToken: activeRefreshToken },
          { personaState: null, logonOverrides: createUniqueLogonOverrides() },
        );
        expect(logon.eresult).toBe(EResult.OK);

        const playingState = await playingStatePromise;
        expect(playingState.msgName).toBe("ClientPlayingSessionState");
        expect(playingState.body).toBeDefined();
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it("should reject waitForMessage on timeoutMs and AbortSignal", async () => {
      await expect(
        primaryClient.waitForMessage("ClientLoggedOff", { timeoutMs: 150 }),
      ).rejects.toSatisfy(
        (err: unknown) =>
          err instanceof SteamClientError && err.message.includes("Timed out waiting"),
      );

      const controller = new AbortController();
      const pending = primaryClient.waitForMessage("ClientLoggedOff", {
        signal: controller.signal,
      });
      controller.abort();

      await expect(pending).rejects.toSatisfy(
        (err: unknown) => err instanceof SteamClientError && err.message.includes("cancelled"),
      );
    });

    it(
      "should reject waitForMessage when the client disconnects unexpectedly",
      async () => {
        const client = trackClient(new SteamClient(createBaseOptions({ reconnect: false })));
        await client.connect();

        const socket = getLiveSocket(client);
        const pending = client.waitForMessage("ClientLoggedOff", { timeoutMs: 10_000 });
        socket.destroy(new Error("Simulated drop while waiting for message"));

        await expect(pending).rejects.toSatisfy(
          (err: unknown) => err instanceof SteamClientError && err.subsystem === "session",
        );
      },
      LIVE_OP_TIMEOUT_MS,
    );
  });

  describe("7. Token Login, Persona States, Instance Reuse & Disposable Cleanup", () => {
    it(
      "should support refresh-token login, manual disconnect, same-instance reconnect, and Symbol.dispose",
      async () => {
        const client = trackClient(new SteamClient(createBaseOptions({ reconnect: false })));
        let unexpectedDisconnectCount = 0;
        client.on("disconnected", () => {
          unexpectedDisconnectCount += 1;
        });

        // First connect + login with personaState: null (skip status broadcast)
        await client.connect();
        const firstLogin = await client.login(
          { refreshToken: activeRefreshToken },
          { personaState: null, logonOverrides: createUniqueLogonOverrides() },
        );
        expect(firstLogin.logon.eresult).toBe(EResult.OK);
        expect(client.steamId).toBe(primarySteamId);
        expect(client.isLoggedIn).toBe(true);

        // Manual disconnect should reset state without emitting "disconnected"
        client.disconnect();
        expect(client.state).toBe("disconnected");
        expect(client.isConnected).toBe(false);
        expect(client.isLoggedIn).toBe(false);
        expect(client.steamId).toBe(0n);
        expect(client.playingGames).toEqual([]);
        expect(client.customGame).toBeNull();
        expect(unexpectedDisconnectCount).toBe(0);

        // Reuse the exact same SteamClient instance with personaState: 0 (Offline/Invisible)
        await client.connect();
        const secondLogin = await client.login(
          { refreshToken: activeRefreshToken },
          { personaState: 0, logonOverrides: createUniqueLogonOverrides() },
        );
        expect(secondLogin.logon.eresult).toBe(EResult.OK);
        expect(client.isLoggedIn).toBe(true);

        const games = await client.services.player.GetOwnedGames({ include_appinfo: false });
        expect(typeof games).toBe("object");

        // Explicit resource management via [Symbol.dispose]()
        client[Symbol.dispose]();
        expect(client.state).toBe("disconnected");
        expect(client.isConnected).toBe(false);
      },
      LIVE_OP_TIMEOUT_MS,
    );
  });

  describe("8. Automatic Reconnect & Recovery (Live Network Drop)", () => {
    it(
      "should automatically reconnect, preserve custom handlers, clear local games, and resume RPCs after a live socket drop",
      async () => {
        const client = trackClient(
          new SteamClient(
            createBaseOptions({
              reconnect: {
                enabled: true,
                maxAttempts: 3,
                baseDelayMs: 300,
                maxDelayMs: 2_000,
              },
            }),
          ),
        );

        const reconnectingEvents: ReconnectingEvent[] = [];
        const observedStates: StateChangeEvent["current"][] = [];
        let postReconnectHandlerHits = 0;
        let dropped = false;

        client.on("stateChange", (evt) => {
          observedStates.push(evt.current);
        });
        client.on("reconnecting", (evt) => {
          reconnectingEvents.push(evt);
        });

        client.addMsgHandler({
          canHandle: () => true,
          handle: () => {
            if (dropped) {
              postReconnectHandlerHits += 1;
            }
            return undefined;
          },
        });

        await client.connect();
        const initialLogin = await client.login(
          { refreshToken: activeRefreshToken },
          { personaState: null, logonOverrides: createUniqueLogonOverrides() },
        );
        expect(initialLogin.logon.eresult).toBe(EResult.OK);

        // Wait briefly for initial ClientPlayingSessionState so playingBlocked reflects reality.
        await client
          .waitForMessage("ClientPlayingSessionState", { timeoutMs: 3_000 })
          .catch(() => {});

        const allowKick = process.env.STEAM_ALLOW_KICK_PLAYING === "1";
        const canTestGameClear = !client.playingBlocked || allowKick;
        if (canTestGameClear) {
          await client.setPlayingGames(SPACEWAR_APP_ID, {
            customGame: "steam-client reconnect test",
            allowKick,
          });
          expect(client.playingGames).toEqual([String(SPACEWAR_APP_ID)]);
          expect(client.customGame).toBe("steam-client reconnect test");
        }

        const reconnectedPromise = new Promise<LoginResult>((resolve, reject) => {
          const timer = setTimeout(() => {
            reject(new Error("Timed out waiting for live automatic reconnect"));
          }, RECONNECT_TIMEOUT_MS - 5_000);
          timer.unref?.();

          client.once("reconnected", (result) => {
            clearTimeout(timer);
            resolve(result);
          });
          client.once("reconnectFailed", (err) => {
            clearTimeout(timer);
            reject(err instanceof Error ? err : new Error(String(err)));
          });
        });

        try {
          // Force a real unexpected TLS socket teardown.
          dropped = true;
          const liveSocket = getLiveSocket(client);
          liveSocket.destroy(new Error("Simulated live network drop"));

          const reconnectedResult = await reconnectedPromise;
          expect(reconnectedResult.logon.eresult).toBe(EResult.OK);
          expect(reconnectingEvents.length).toBeGreaterThanOrEqual(1);
          expect(reconnectingEvents[0]?.attempt).toBe(1);
          expect(observedStates).toContain("reconnecting");
          expect(client.state).toBe("loggedIn");
          expect(client.isLoggedIn).toBe(true);
          expect(client.steamId).toBe(primarySteamId);
          expect(postReconnectHandlerHits).toBeGreaterThan(0);

          if (canTestGameClear) {
            expect(client.playingGames).toEqual([]);
            expect(client.customGame).toBeNull();
          }

          // Verify the auto-reconnected session can execute authenticated RPCs.
          const games = await client.services.player.GetOwnedGames({ include_appinfo: false });
          expect(typeof games).toBe("object");
        } finally {
          if (client.playingGames.length > 0 || client.customGame !== null) {
            client.stopPlaying();
          }
          client.disconnect();
        }
      },
      RECONNECT_TIMEOUT_MS,
    );
  });

  describe("9. Abort & Concurrency Edge Cases", () => {
    it(
      "should reject login() with malformed refreshToken without tearing down the connection",
      async () => {
        const client = trackClient(new SteamClient(createBaseOptions({ reconnect: false })));
        await client.connect();

        await expect(client.login({ refreshToken: "not-a-valid-jwt" })).rejects.toBeInstanceOf(
          SteamClientError,
        );
        expect(client.state).toBe("connected");
        expect(client.isConnected).toBe(true);
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should reject login() with an already-aborted AbortSignal",
      async () => {
        const client = trackClient(new SteamClient(createBaseOptions({ reconnect: false })));
        await client.connect();

        const controller = new AbortController();
        controller.abort();

        await expect(
          client.login({ refreshToken: activeRefreshToken }, { signal: controller.signal }),
        ).rejects.toSatisfy(
          (err: unknown) => err instanceof SteamClientError && err.subsystem === "session",
        );
        expect(client.state).toBe("connected");
      },
      LIVE_OP_TIMEOUT_MS,
    );

    it(
      "should reject concurrent login() calls on the same client instance",
      async () => {
        const client = trackClient(new SteamClient(createBaseOptions({ reconnect: false })));
        await client.connect();

        const controller = new AbortController();
        const firstLogin = client.login(
          {
            qr: {
              onChallenge: () => {
                // Cancel once the QR session is active.
              },
            },
          },
          { signal: controller.signal },
        );

        await expect(client.login({ refreshToken: activeRefreshToken })).rejects.toSatisfy(
          (err: unknown) =>
            err instanceof SteamClientError &&
            err.message.includes("There's an ongoing login request."),
        );

        controller.abort();
        await expect(firstLogin).rejects.toBeInstanceOf(SteamClientError);
      },
      LIVE_OP_TIMEOUT_MS,
    );
  });

  describe("10. ProtoManager, Entrypoints & Final Session Health", () => {
    it("should load both steam and csgo protobuf namespaces and expose csgo enums", async () => {
      const steamProtos = new ProtoManager("steam");
      const csgoProtos = new ProtoManager("csgo");
      await Promise.all([steamProtos.loadProtos(), csgoProtos.loadProtos()]);

      expect(steamProtos.isLoaded()).toBe(true);
      expect(csgoProtos.isLoaded()).toBe(true);

      const encodedHello = steamProtos.encode("CMsgClientHello", { protocol_version: 65580 });
      const decodedHello = steamProtos.decode("CMsgClientHello", encodedHello);
      expect(decodedHello.protocol_version).toBe(65580);
      expect(csgoEnums).toBeDefined();
      expect(EMsg.k_EMsgClientLogon).toBeGreaterThan(0);
    });

    it(
      "should keep the primary session healthy with zero messageErrors across the entire suite",
      async () => {
        expect(primaryClient.state).toBe("loggedIn");
        expect(primaryClient.isLoggedIn).toBe(true);
        expect(primaryMessageErrors).toHaveLength(0);

        const finalGames = await primaryClient.services.player.GetOwnedGames({
          include_appinfo: false,
        });
        expect(typeof finalGames).toBe("object");
      },
      LIVE_OP_TIMEOUT_MS,
    );
  });
});
