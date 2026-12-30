/**
 * Unit tests for `SteamClient` state machine, login flows, automatic reconnect, persona, and game tracking.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";
import { EMsg, EResult, steamEnums } from "@/common/steam-language";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { ConnectionError } from "@/connection/error";
import {
  classifyEResult,
  classifyFailure,
  createMachineId,
  createMachineName,
  EPersonaState,
} from "@/index";
import { defaultCMDiscovery } from "@/steam-client/cm-discovery";
import {
  ConnectionCoordinator,
  defaultConnectionCoordinator,
} from "@/steam-client/connection-coordinator";
import { SteamClientError } from "@/steam-client/error";
import { NON_STEAM_GAME_ID } from "@/steam-client/games-played-tracker";
import { computeReconnectDelayMs, resolveReconnectConfig } from "@/steam-client/reconnect-helpers";
import { SteamClient } from "@/steam-client/steam-client";
import { SteamProtocolEResultError, SteamProtocolError } from "@/steam-protocol/error";
import type { SteamProtocolHooks } from "@/steam-protocol/types";

vi.mock("@/steam-protocol/proto-manager", () => ({
  ProtoManager: vi.fn(),
}));
vi.mock("@/steam-protocol/steam-protocol", () => ({
  SteamProtocol: vi.fn(),
}));
vi.mock("@/steam-client/services", () => ({
  initiateServices: vi.fn(),
}));
vi.mock("@/steam-client/games-played-tracker", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/steam-client/games-played-tracker")>();
  return {
    ...actual,
    GamesPlayedTracker: vi.fn(),
  };
});
vi.mock("@/steam-client/login-flow", () => ({
  authenticateWithQr: vi.fn(),
  authenticateWithCredentials: vi.fn(),
  extractSteamIdFromRefreshToken: vi.fn(() => 76561197960265729n),
}));

import { GamesPlayedTracker } from "@/steam-client/games-played-tracker";
import {
  authenticateWithCredentials,
  authenticateWithQr,
  extractSteamIdFromRefreshToken,
} from "@/steam-client/login-flow";
import { initiateServices } from "@/steam-client/services";
import { ProtoManager } from "@/steam-protocol/proto-manager";
import { SteamProtocol } from "@/steam-protocol/steam-protocol";

describe("SteamClient", () => {
  const options = {
    steamCM: { host: "127.0.0.1", port: 27017 },
    timeout: 5000,
  };

  let trackedGames: { game_id: bigint }[];
  let trackedCustomGame: string | null;

  const steamProtocol = {
    connect: vi.fn(),
    disconnect: vi.fn(),
    sendWithResponse: vi.fn(),
    send: vi.fn(),
    sendServiceCall: vi.fn(),
    sendServiceCallWithRes: vi.fn(),
    getSession: vi.fn(() => ({ steamId: 76561197960265729n })),
    isLoggedIn: vi.fn(() => true),
    isConnected: vi.fn(() => false),
    hasActiveConnection: vi.fn(() => false),
    setSteamId: vi.fn(),
    addMessageHandler: vi.fn(),
  };
  const tracker = {
    replace: vi.fn((ids: bigint | number | string | (bigint | number | string)[]) => {
      const list = Array.isArray(ids) ? ids : [ids];
      trackedGames = list.map((id) => ({ game_id: BigInt(id) }));
      return trackedGames;
    }),
    untrack: vi.fn(() => {
      trackedGames = [{ game_id: 730n }];
      return trackedGames;
    }),
    getCurrentlyPlayingGames: vi.fn(() => trackedGames),
    getPlayingGameIds: vi.fn(() => trackedGames.map((entry) => String(entry.game_id))),
    getCustomGame: vi.fn(() => trackedCustomGame),
    clear: vi.fn(() => {
      trackedGames = [];
      trackedCustomGame = null;
    }),
    restore: vi.fn(),
  };
  const authService = {
    kind: "auth-service",
    GenerateAccessTokenForApp: vi.fn(),
  };

  const makeWebAccessToken = (expOffsetSeconds = 3600, aud: string[] = ["client", "web"]) => {
    const now = Math.floor(Date.now() / 1000);
    const header = Buffer.from(JSON.stringify({ typ: "JWT", alg: "EdDSA" })).toString("base64url");
    const payload = Buffer.from(
      JSON.stringify({
        iss: "steam",
        sub: "76561197960265729",
        aud,
        nbf: now - 10,
        exp: now + expOffsetSeconds,
      }),
    ).toString("base64url");
    return `${header}.${payload}.sig`;
  };
  const makeRefreshToken = (
    expOffsetSeconds = 3600,
    sub = "76561197960265729",
    extra: Record<string, unknown> = {},
  ) => {
    const now = Math.floor(Date.now() / 1000);
    const header = Buffer.from(JSON.stringify({ typ: "JWT", alg: "EdDSA" })).toString("base64url");
    const payload = Buffer.from(
      JSON.stringify({
        iss: "steam",
        per: 1,
        sub,
        aud: ["client"],
        nbf: now - 10,
        exp: now + expOffsetSeconds,
        ...extra,
      }),
    ).toString("base64url");
    return `${header}.${payload}.sig`;
  };
  let coordinator: ConnectionCoordinator;
  let capturedProtocolHooks: SteamProtocolHooks | undefined;

  beforeEach(() => {
    vi.clearAllMocks();
    defaultConnectionCoordinator.reset();
    coordinator = new ConnectionCoordinator({
      minSpacingMs: 0,
      spacingJitterMs: 0,
      failureThreshold: 10,
    });
    vi.spyOn(defaultCMDiscovery, "refresh").mockResolvedValue([]);
    vi.spyOn(defaultCMDiscovery, "markSuccess").mockImplementation(() => {});
    vi.spyOn(defaultCMDiscovery, "markFailure").mockImplementation(() => {});
    trackedGames = [];
    trackedCustomGame = null;
    capturedProtocolHooks = undefined;
    steamProtocol.connect.mockReset().mockResolvedValue(undefined);
    steamProtocol.disconnect.mockReset().mockImplementation(() => {
      steamProtocol.isConnected.mockReturnValue(false);
      steamProtocol.hasActiveConnection.mockReturnValue(false);
    });
    steamProtocol.send.mockReset();
    steamProtocol.sendWithResponse.mockReset();
    steamProtocol.isLoggedIn.mockReset().mockReturnValue(true);
    steamProtocol.isConnected.mockReset().mockReturnValue(false);
    steamProtocol.hasActiveConnection.mockReset().mockReturnValue(false);
    steamProtocol.connect.mockReset().mockImplementation(async () => {
      steamProtocol.isConnected.mockReturnValue(true);
      steamProtocol.hasActiveConnection.mockReturnValue(true);
    });
    vi.mocked(extractSteamIdFromRefreshToken).mockReturnValue(76561197960265729n);
    vi.mocked(SteamProtocol).mockImplementation(
      function SteamProtocolMock(_opts, _instances, hooks) {
        capturedProtocolHooks = hooks;
        return steamProtocol as never;
      },
    );
    vi.mocked(GamesPlayedTracker).mockImplementation(function GamesPlayedTrackerMock() {
      return tracker as never;
    });
    vi.mocked(initiateServices).mockReturnValue({
      authentication: authService,
      player: {},
    } as never);
  });

  const captureError = async (action: () => unknown) => {
    try {
      await action();
    } catch (err) {
      return err;
    }
    throw new Error("Expected action to throw");
  };

  it("extends TypedEventEmitter directly, exposes lifecycle state, and uses provided context or defaults", async () => {
    const providedProtos = { provided: true };
    const clientWithContext = new SteamClient(options as never, {
      protos: providedProtos as never,
      coordinator,
    });

    expect(clientWithContext).toBeInstanceOf(TypedEventEmitter);
    expect(clientWithContext.state).toBe("disconnected");
    expect(clientWithContext.isConnected).toBe(false);
    expect(clientWithContext.isLoggedIn).toBe(false);
    expect(ProtoManager).not.toHaveBeenCalled();

    const defaultClient = new SteamClient(options as never, { coordinator });
    expect(defaultClient).toBeInstanceOf(TypedEventEmitter);
    expect(ProtoManager).toHaveBeenCalledWith("steam");
    expect(SteamProtocol).toHaveBeenLastCalledWith(
      expect.objectContaining({ timeout: 5000 }),
      expect.objectContaining({
        emitter: defaultClient,
      }),
      expect.objectContaining({
        onDisconnected: expect.any(Function),
      }),
    );

    const transitions: string[] = [];
    defaultClient.on("stateChange", ({ previous, current }) => {
      transitions.push(`${previous}->${current}`);
    });

    steamProtocol.sendWithResponse.mockResolvedValue({ eresult: 1 });
    await defaultClient.connect();
    expect(defaultClient.state).toBe("connected");
    expect(defaultClient.isConnected).toBe(true);

    await defaultClient.login({ refreshToken: makeRefreshToken() });
    expect(defaultClient.state).toBe("loggedIn");
    expect(defaultClient.isLoggedIn).toBe(true);
    expect(defaultClient.steamId).toBe(76561197960265729n);

    defaultClient.disconnect();
    expect(defaultClient.state).toBe("disconnected");
    expect(transitions).toEqual([
      "disconnected->connecting",
      "connecting->connected",
      "connected->loggingIn",
      "loggingIn->loggedIn",
      "loggedIn->disconnected",
    ]);
  });

  it("can reconnect cleanly on the same instance after disconnect even if listeners were removed", async () => {
    steamProtocol.sendWithResponse.mockResolvedValue({ eresult: 1 });
    const client = new SteamClient(options as never, { coordinator });

    await client.connect();
    await client.login({ refreshToken: makeRefreshToken() });
    client.disconnect();
    client.removeAllListeners();

    expect(client.state).toBe("disconnected");

    await client.connect();
    await client.login({ refreshToken: makeRefreshToken(3600, "76561197960265729", { jti: "2" }) });

    expect(client.state).toBe("loggedIn");
    expect(steamProtocol.connect).toHaveBeenCalledTimes(2);
  });

  const triggerPlayingBlocked = (blocked: boolean) => {
    const registeredHandlers = steamProtocol.addMessageHandler.mock.calls.flat() as {
      canHandle?: (msg: { eMsg: EMsg }) => boolean;
      handle?: (msg: { eMsg: EMsg; body: { playing_blocked: boolean } }) => unknown;
    }[];
    const playingHandler = registeredHandlers.find(
      (h) =>
        typeof h?.canHandle === "function" &&
        h.canHandle({ eMsg: EMsg.k_EMsgClientPlayingSessionState }),
    );
    playingHandler?.handle?.({
      eMsg: EMsg.k_EMsgClientPlayingSessionState,
      body: { playing_blocked: blocked },
    });
  };

  it("rejects setPlayingGames when blocked by default and kicks only when allowKick is true", async () => {
    const client = new SteamClient(options as never, { coordinator });
    triggerPlayingBlocked(true);

    await expect(client.setPlayingGames(730)).rejects.toMatchObject({
      message: "Playing session is blocked by another client",
      subsystem: "gameplay",
    });
    expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();

    steamProtocol.sendWithResponse.mockResolvedValueOnce({});
    const result = await client.setPlayingGames(730, { allowKick: true });

    expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientKickPlayingSession,
      eMsgRes: EMsg.k_EMsgClientPlayingSessionState,
      payload: { only_stop_game: false },
    });
    expect(tracker.replace).toHaveBeenCalledWith([730n], 76561197960265729n);
    expect(client.playingGames).toEqual(["730"]);
    expect(steamProtocol.send).toHaveBeenCalledWith(
      expect.objectContaining({ eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob }),
    );
    expect(result).toEqual(["730"]);
  });

  it("atomically replaces playing games with setPlayingGames and clears without kicking", async () => {
    const client = new SteamClient(options as never, { coordinator });

    const updated = await client.setPlayingGames([730, 570]);
    expect(tracker.replace).toHaveBeenCalledWith([730n, 570n], 76561197960265729n);
    expect(steamProtocol.send).toHaveBeenCalledTimes(1);
    expect(steamProtocol.send).toHaveBeenCalledWith(
      expect.objectContaining({ eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob }),
    );
    expect(updated).toEqual(["730", "570"]);

    // Empty array stops all games even when playingBlocked is true, without kicking
    triggerPlayingBlocked(true);
    steamProtocol.sendWithResponse.mockClear();
    await expect(client.setPlayingGames([])).resolves.toEqual([]);
    expect(tracker.clear).toHaveBeenCalled();
    expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();
  });

  it("lazily fetches, caches, deduplicates, and invalidates web access tokens", async () => {
    steamProtocol.sendWithResponse.mockResolvedValue({ eresult: 1 });
    const client = new SteamClient(options as never, { coordinator });

    // Rejects when not logged in
    await expect(client.getWebAccessToken()).rejects.toMatchObject({
      message: "Not logged in",
      subsystem: "session",
    });

    await client.connect();
    // QR/credential login seeds the cached web access token (0 extra RPCs)
    const seededToken = makeWebAccessToken(3600);
    vi.mocked(authenticateWithQr).mockResolvedValueOnce({
      steamId: 76561197960265729n,
      tokens: { accessToken: seededToken, refreshToken: "refresh-qr" },
    });
    await client.login({ qr: { onChallenge: vi.fn() } });
    await expect(client.getWebAccessToken()).resolves.toBe(seededToken);
    expect(authService.GenerateAccessTokenForApp).not.toHaveBeenCalled();

    // forceRefresh bypasses cache and fetches a fresh token
    const refreshedToken = makeWebAccessToken(7200);
    authService.GenerateAccessTokenForApp.mockResolvedValueOnce({ access_token: refreshedToken });
    await expect(client.getWebAccessToken({ forceRefresh: true })).resolves.toBe(refreshedToken);
    expect(authService.GenerateAccessTokenForApp).toHaveBeenCalledWith(
      {
        refresh_token: "refresh-qr",
        steamid: 76561197960265729n,
        renewal_type: 0,
      },
      undefined,
    );
    expect(await client.getWebAccessToken()).toBe(refreshedToken);
    expect(authService.GenerateAccessTokenForApp).toHaveBeenCalledTimes(1);

    // Disconnect clears cached token
    client.disconnect();
    await client.connect();
    await client.login({ refreshToken: makeRefreshToken() });

    // Deduplicates concurrent calls and isolates caller AbortSignal
    const sharedToken = makeWebAccessToken(3600);
    let resolveRpc: ((value: { access_token: string }) => void) | undefined;
    authService.GenerateAccessTokenForApp.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveRpc = resolve;
        }),
    );

    const callerAbort = new AbortController();
    const p1 = client.getWebAccessToken();
    const p2 = client.getWebAccessToken({ signal: callerAbort.signal });
    const p3 = client.getWebAccessToken();
    expect(authService.GenerateAccessTokenForApp).toHaveBeenCalledTimes(2);

    callerAbort.abort(new Error("caller cancelled"));
    await expect(p2).rejects.toMatchObject({
      message: "Web access token request cancelled: caller cancelled",
      subsystem: "session",
    });

    resolveRpc?.({ access_token: sharedToken });
    await expect(Promise.all([p1, p3])).resolves.toEqual([sharedToken, sharedToken]);

    // Pre-aborted signal rejects immediately
    const preAborted = new AbortController();
    preAborted.abort();
    await expect(client.getWebAccessToken({ signal: preAborted.signal })).rejects.toMatchObject({
      message: expect.stringContaining("Web access token request cancelled"),
      subsystem: "session",
    });

    // Rejects invalid/missing access tokens from Steam
    authService.GenerateAccessTokenForApp.mockResolvedValueOnce({
      access_token: makeWebAccessToken(3600, ["client", "renew"]),
    });
    await expect(client.getWebAccessToken({ forceRefresh: true })).rejects.toMatchObject({
      message: "Steam returned an invalid or missing web access token",
      subsystem: "services",
    });

    // loggedOff clears cached token
    const loggedOffHandler = steamProtocol.addMessageHandler.mock.calls[0]?.[1] as {
      handle: (msg: { eMsg: EMsg; body: { eresult: EResult } }) => void;
    };
    loggedOffHandler?.handle({
      eMsg: EMsg.k_EMsgClientLoggedOff,
      body: { eresult: EResult.InvalidPassword },
    });
    await expect(client.getWebAccessToken()).rejects.toMatchObject({
      message: "Not logged in",
      subsystem: "session",
    });
  });

  it("starts playing without kick when not blocked", async () => {
    const client = new SteamClient(options as never, { coordinator });

    await client.setPlayingGames(730);

    expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();
  });

  it("stops playing and sends games played data blob message", () => {
    const client = new SteamClient(options as never, { coordinator });

    const result = client.stopPlaying(730);

    expect(tracker.untrack).toHaveBeenCalledWith(730);
    expect(steamProtocol.send).toHaveBeenCalledWith(
      expect.objectContaining({ eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob }),
    );
    expect(result).toEqual(["730"]);
  });

  it("throws validation error if refreshToken login receives an empty token", async () => {
    const client = new SteamClient(options as never, { coordinator });
    await client.connect();

    await expect(client.login({ refreshToken: "" })).rejects.toMatchObject({
      message: "refreshToken is required",
      subsystem: "validation",
    });
  });

  it("logs in with a refresh token, QR, and account credentials", async () => {
    steamProtocol.sendWithResponse.mockResolvedValue({ eresult: 1, cell_id: 12 });
    const client = new SteamClient(options as never, { coordinator });
    await client.connect();

    const refreshJwt = makeRefreshToken(3600, "76561197960265729", { jti: "refresh-jwt" });
    const tokenResult = await client.login({ refreshToken: refreshJwt });
    expect(extractSteamIdFromRefreshToken).toHaveBeenCalledWith(refreshJwt);
    expect(steamProtocol.setSteamId).toHaveBeenCalledWith(76561197960265729n);
    expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith(
      expect.objectContaining({
        eMsg: EMsg.k_EMsgClientLogon,
        payload: expect.objectContaining({ access_token: refreshJwt }),
      }),
      { signal: expect.any(AbortSignal) },
    );
    expect(steamProtocol.send).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientChangeStatus,
      payload: { persona_state: 1 },
    });
    expect(tokenResult).toEqual({
      logon: { eresult: 1, cell_id: 12 },
      tokens: undefined,
    });

    // Rejects login() while already logged in
    await expect(client.login({ refreshToken: makeRefreshToken() })).rejects.toMatchObject({
      message: "Already logged in",
      subsystem: "session",
    });

    // Disconnect and reconnect before logging in with a different flow
    client.disconnect();
    await client.connect();

    const qrTokens = { accessToken: "access-qr", refreshToken: "refresh-qr" };
    vi.mocked(authenticateWithQr).mockResolvedValue({
      steamId: 76561197960265730n,
      tokens: qrTokens,
    });
    const onChallenge = vi.fn();
    const qrResult = await client.login({ qr: { onChallenge } });
    expect(qrResult.tokens).toEqual(qrTokens);

    // Disconnect and reconnect before credential login
    client.disconnect();
    await client.connect();

    const credTokens = {
      accessToken: "access-cred",
      refreshToken: "refresh-cred",
      guardData: "guard-xyz",
    };
    vi.mocked(authenticateWithCredentials).mockResolvedValue({
      steamId: 76561197960265731n,
      tokens: credTokens,
    });
    const credResult = await client.login({ accountName: "alice", password: "secret" });
    expect(credResult.tokens).toEqual(credTokens);
  });

  it("supports custom personaState, skipping ClientChangeStatus, and logonOverrides", async () => {
    steamProtocol.sendWithResponse.mockResolvedValue({ eresult: 1 });
    const client = new SteamClient(options as never, { coordinator });
    await client.connect();
    const refreshToken = makeRefreshToken();

    await client.login(
      { refreshToken },
      { personaState: 7, logonOverrides: { protocol_version: 65581 } },
    );

    expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith(
      expect.objectContaining({
        payload: expect.objectContaining({
          access_token: refreshToken,
          protocol_version: 65581,
        }),
      }),
      { signal: expect.any(AbortSignal) },
    );
    expect(steamProtocol.send).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientChangeStatus,
      payload: { persona_state: 7 },
    });

    client.disconnect();
    await client.connect();
    steamProtocol.send.mockClear();
    await client.login({ refreshToken }, { personaState: null });
    expect(steamProtocol.send).not.toHaveBeenCalledWith(
      expect.objectContaining({ eMsg: EMsg.k_EMsgClientChangeStatus }),
    );
  });

  it("rejects concurrent login calls while a login is already in progress", async () => {
    let resolveAuth: ((value: unknown) => void) | undefined;
    vi.mocked(authenticateWithQr).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveAuth = resolve;
        }) as never,
    );

    const client = new SteamClient(options as never, { coordinator });
    await client.connect();
    const firstLogin = client.login({ qr: { onChallenge: vi.fn() } });

    await expect(client.login({ refreshToken: makeRefreshToken() })).rejects.toMatchObject({
      message: "There's an ongoing login request.",
      subsystem: "session",
    });

    resolveAuth?.({
      steamId: 76561197960265729n,
      tokens: { accessToken: "a", refreshToken: "r" },
    });
    steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: 1 });
    await firstLogin;
  });

  it("aborts in-flight login auth polling when disconnected event fires", async () => {
    let capturedSignal: AbortSignal | undefined;
    let rejectAuth: ((reason?: unknown) => void) | undefined;
    vi.mocked(authenticateWithQr).mockImplementation((_auth, _creds, signal) => {
      capturedSignal = signal;
      return new Promise((_, reject) => {
        rejectAuth = reject;
      }) as never;
    });

    const client = new SteamClient(options as never, { coordinator });
    await client.connect();
    const pending = client.login({ qr: { onChallenge: vi.fn() } });

    expect(capturedSignal?.aborted).toBe(false);
    client.emit("disconnected", {
      source: "socket",
      error: new ConnectionError("disconnect", "pipeline"),
    });
    expect(capturedSignal?.aborted).toBe(true);

    rejectAuth?.(new SteamClientError("Polling aborted", "session"));
    await expect(pending).rejects.toMatchObject({
      subsystem: "session",
    });
  });

  it("rotates automatically to another CM when initial logon hits EResult.TryAnotherCM", async () => {
    const cm1 = { host: "cm1.steam.net", port: 27019 };
    const cm2 = { host: "cm2.steam.net", port: 27019 };
    const cmDiscovery = {
      resolve: vi.fn().mockResolvedValueOnce(cm1).mockResolvedValueOnce(cm2),
      refresh: vi.fn().mockResolvedValue([cm1, cm2]),
      markFailure: vi.fn(),
      markSuccess: vi.fn(),
    };

    const client = new SteamClient(
      { timeout: 5000 },
      { cmDiscovery: cmDiscovery as never, coordinator },
    );
    await client.connect();

    steamProtocol.sendWithResponse
      .mockRejectedValueOnce(
        new SteamProtocolEResultError({
          protoName: "CMsgClientLogOnResponse",
          eresultCode: EResult.TryAnotherCM,
        }),
      )
      .mockResolvedValueOnce({ eresult: EResult.OK, cell_id: 5 });

    const res = await client.login({ refreshToken: makeRefreshToken() });

    expect(res.logon.eresult).toBe(EResult.OK);
    expect(cmDiscovery.markFailure).toHaveBeenCalledWith(cm1, undefined);
    expect(cmDiscovery.resolve).toHaveBeenLastCalledWith(expect.objectContaining({ exclude: cm1 }));
    expect(cmDiscovery.markSuccess).toHaveBeenCalledWith(cm2, undefined);
  });

  it("auto-reconnects by default on unexpected disconnect, restores personaState, and leaves games to the app layer", async () => {
    vi.useFakeTimers();
    try {
      const randomSpy = vi.spyOn(Math, "random").mockReturnValue(0);
      const cm1 = { host: "cm1.steam.net", port: 27019 };
      const cm2 = { host: "cm2.steam.net", port: 27019 };
      const cmDiscovery = {
        resolve: vi.fn().mockResolvedValueOnce(cm1).mockResolvedValueOnce(cm2),
        refresh: vi.fn().mockResolvedValue([cm1, cm2]),
        markFailure: vi.fn(),
        markSuccess: vi.fn(),
      };

      steamProtocol.sendWithResponse.mockResolvedValue({ eresult: EResult.OK });
      const client = new SteamClient(
        { timeout: 5000 },
        { cmDiscovery: cmDiscovery as never, coordinator },
      );

      await client.connect();
      await client.login({ refreshToken: makeRefreshToken() }, { personaState: 3 });
      await client.setPlayingGames([730, 440]);
      tracker.replace.mockClear();

      const reconnecting = vi.fn();
      const reconnected = vi.fn();
      client.on("reconnecting", reconnecting);
      client.on("reconnected", reconnected);

      steamProtocol.send.mockClear();
      steamProtocol.sendWithResponse.mockClear();
      steamProtocol.sendWithResponse.mockResolvedValue({ eresult: EResult.OK });

      // Simulate unexpected socket drop via internal SteamProtocol hook
      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("reset", "transport"),
      });

      expect(client.state).toBe("reconnecting");
      expect(tracker.clear).toHaveBeenCalled();

      await vi.runAllTimersAsync();

      expect(reconnecting).toHaveBeenCalledTimes(1);
      expect(reconnected).toHaveBeenCalledTimes(1);
      expect(client.state).toBe("loggedIn");
      expect(steamProtocol.send).toHaveBeenCalledWith({
        eMsg: EMsg.k_EMsgClientChangeStatus,
        payload: { persona_state: 3 },
      });
      expect(tracker.replace).not.toHaveBeenCalled();
      expect(client.playingGames).toEqual([]);

      randomSpy.mockRestore();
    } finally {
      vi.useRealTimers();
    }
  });

  it("auto-reconnects on transient k_EMsgClientLoggedOff but stops on LoggedInElsewhere or reconnect: false", async () => {
    vi.useFakeTimers();
    try {
      vi.spyOn(Math, "random").mockReturnValue(0);
      steamProtocol.sendWithResponse.mockResolvedValue({ eresult: EResult.OK });

      const client = new SteamClient(options as never, { coordinator });
      await client.connect();
      await client.login({ refreshToken: makeRefreshToken() });
      await client.setPlayingGames(730);
      tracker.replace.mockClear();

      const loggedOffListener = vi.fn();
      const reconnectedListener = vi.fn();
      client.on("loggedOff", loggedOffListener);
      client.on("reconnected", reconnectedListener);

      const registeredHandlers = steamProtocol.addMessageHandler.mock.calls[0] as {
        canHandle?: (msg: { eMsg: EMsg }) => boolean;
        handle?: (msg: { eMsg: EMsg; body: { eresult: number } }) => unknown;
      }[];
      const loggedOffHandler = registeredHandlers.find(
        (h) =>
          typeof h?.canHandle === "function" && h.canHandle({ eMsg: EMsg.k_EMsgClientLoggedOff }),
      );

      // Transient ServiceUnavailable triggers automatic reconnect
      loggedOffHandler?.handle?.({
        eMsg: EMsg.k_EMsgClientLoggedOff,
        body: { eresult: EResult.ServiceUnavailable },
      });
      expect(loggedOffListener).toHaveBeenCalledWith({ eresult: EResult.ServiceUnavailable });
      expect(client.state).toBe("reconnecting");

      await vi.runAllTimersAsync();
      expect(reconnectedListener).toHaveBeenCalledTimes(1);
      expect(client.state).toBe("loggedIn");
      expect(tracker.replace).not.toHaveBeenCalled();
      expect(client.playingGames).toEqual([]);

      // Fatal LoggedInElsewhere clears retained credentials and does NOT kick back
      steamProtocol.hasActiveConnection.mockReturnValue(false);
      loggedOffHandler?.handle?.({
        eMsg: EMsg.k_EMsgClientLoggedOff,
        body: { eresult: EResult.LoggedInElsewhere },
      });
      expect(client.state).toBe("disconnected");

      // reconnect: false disables auto-reconnect cleanly
      const manualClient = new SteamClient({ ...options, reconnect: false } as never, {
        coordinator,
      });
      await manualClient.connect();
      await manualClient.login({ refreshToken: makeRefreshToken() });
      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("drop", "transport"),
      });
      expect(manualClient.state).toBe("disconnected");
    } finally {
      vi.useRealTimers();
      vi.restoreAllMocks();
    }
  });

  it("coordinates multiple SteamClient instances through shared outage breaker cleanly", async () => {
    vi.useFakeTimers();
    try {
      vi.spyOn(Math, "random").mockReturnValue(0);
      const sharedCoordinator = new ConnectionCoordinator({
        minSpacingMs: 0,
        spacingJitterMs: 0,
        failureThreshold: 2,
        baseOutageDelayMs: 5_000,
        maxOutageDelayMs: 20_000,
        now: () => Date.now(),
        random: () => 0,
      });

      const clients: SteamClient[] = [];
      const hooksByClient: Array<SteamProtocolHooks | undefined> = [];

      for (let i = 0; i < 3; i++) {
        steamProtocol.hasActiveConnection.mockReturnValue(false);
        steamProtocol.isConnected.mockReturnValue(false);
        const c = new SteamClient(options as never, { coordinator: sharedCoordinator });
        hooksByClient.push(capturedProtocolHooks);
        steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
        await c.connect();
        await c.login({ refreshToken: makeRefreshToken(3600, "76561197960265729", { idx: i }) });
        clients.push(c);
      }

      // First make subsequent connects fail (simulating Steam outage), then succeed after canary probe fails
      steamProtocol.connect.mockClear();
      steamProtocol.isConnected.mockReturnValue(false);
      steamProtocol.hasActiveConnection.mockReturnValue(false);
      let allowSuccess = false;
      steamProtocol.connect.mockImplementation(async () => {
        if (!allowSuccess) {
          throw new ConnectionError("ECONNREFUSED", "connector");
        }
        steamProtocol.isConnected.mockReturnValue(true);
        steamProtocol.hasActiveConnection.mockReturnValue(true);
      });
      steamProtocol.sendWithResponse.mockResolvedValue({ eresult: EResult.OK });

      // Drop all 3 clients at the same time -> outage wave opens breaker immediately with 0 wasted dials
      for (const hook of hooksByClient) {
        hook?.onDisconnected?.({
          source: "socket",
          error: new ConnectionError("dropped", "transport"),
        });
      }

      expect(sharedCoordinator.getSnapshot().scopeState).toBe("OPEN");
      await vi.advanceTimersByTimeAsync(4_900);
      expect(steamProtocol.connect).toHaveBeenCalledTimes(0);

      // At 5_000ms -> HALF_OPEN releases ONLY 1 canary probe (the other 2 wait silently)
      await vi.advanceTimersByTimeAsync(200);
      expect(steamProtocol.connect).toHaveBeenCalledTimes(1);
      expect(sharedCoordinator.getSnapshot().scopeState).toBe("OPEN");

      // While back in OPEN (+10_000ms backoff), still zero extra dials before recovery
      await vi.advanceTimersByTimeAsync(9_000);
      expect(steamProtocol.connect).toHaveBeenCalledTimes(1);

      // Steam recovers -> next canary succeeds and drains remaining 2 clients
      allowSuccess = true;
      await vi.advanceTimersByTimeAsync(3_000);

      for (const c of clients) {
        expect(c.state).toBe("loggedIn");
        c.disconnect();
      }
    } finally {
      vi.useRealTimers();
      vi.restoreAllMocks();
    }
  });

  it("marks playingBlocked and clears tracked games on ClientPlayingSessionState", async () => {
    steamProtocol.sendWithResponse.mockResolvedValue({ eresult: EResult.OK });
    const client = new SteamClient(options as never, { coordinator });

    await client.connect();
    await client.login({ refreshToken: makeRefreshToken() });
    await client.setPlayingGames(730);
    tracker.clear.mockClear();

    const registeredHandlers = steamProtocol.addMessageHandler.mock.calls[0] as {
      canHandle?: (msg: { eMsg: EMsg }) => boolean;
      handle?: (msg: { eMsg: EMsg; body: { playing_blocked: boolean } }) => unknown;
    }[];
    const playingHandler = registeredHandlers.find(
      (h) =>
        typeof h?.canHandle === "function" &&
        h.canHandle({ eMsg: EMsg.k_EMsgClientPlayingSessionState }),
    );
    playingHandler?.handle?.({
      eMsg: EMsg.k_EMsgClientPlayingSessionState,
      body: { playing_blocked: true },
    });

    expect(client.playingBlocked).toBe(true);
    expect(tracker.clear).toHaveBeenCalled();
    client.disconnect();
  });

  it("adds custom message handlers to protocol", () => {
    const client = new SteamClient(options as never, { coordinator });
    const customHandler = { canHandle: vi.fn(), handle: vi.fn() };

    client.addMsgHandler(customHandler as never);

    expect(steamProtocol.addMessageHandler).toHaveBeenCalledWith(customHandler);
  });

  it.each<{
    operation: string;
    subsystem: SteamClientError["subsystem"];
    mockFailure: (err: unknown) => void;
    invoke: (client: SteamClient) => unknown;
  }>([
    {
      operation: "connect",
      subsystem: "client",
      mockFailure: (err) => {
        steamProtocol.connect.mockRejectedValueOnce(err);
      },
      invoke: (client) => client.connect(),
    },
    {
      operation: "disconnect",
      subsystem: "client",
      mockFailure: (err) => {
        steamProtocol.disconnect.mockImplementationOnce(() => {
          throw err;
        });
      },
      invoke: (client) => client.disconnect(),
    },
    {
      operation: "login",
      subsystem: "services",
      mockFailure: (err) => {
        steamProtocol.sendWithResponse.mockRejectedValueOnce(err);
      },
      invoke: async (client) => {
        await client.connect();
        return client.login({ refreshToken: makeRefreshToken() });
      },
    },
    {
      operation: "addMsgHandler",
      subsystem: "client",
      mockFailure: (err) => {
        steamProtocol.addMessageHandler
          .mockImplementationOnce(() => {})
          .mockImplementationOnce(() => {
            throw err;
          });
      },
      invoke: (client) => client.addMsgHandler({ canHandle: vi.fn(), handle: vi.fn() } as never),
    },
    {
      operation: "setPlayingGames",
      subsystem: "gameplay",
      mockFailure: (err) => {
        tracker.replace.mockImplementationOnce(() => {
          throw err;
        });
      },
      invoke: (client) => client.setPlayingGames(730),
    },
    {
      operation: "stopPlaying",
      subsystem: "gameplay",
      mockFailure: (err) => {
        tracker.untrack.mockImplementationOnce(() => {
          throw err;
        });
      },
      invoke: (client) => client.stopPlaying(730),
    },
  ])(
    "wraps $operation failures as $subsystem errors and preserves SteamClientError",
    async ({ subsystem, mockFailure, invoke }) => {
      const cause = new SteamProtocolError("underlying failure", "protocol");
      mockFailure(cause);
      const client = new SteamClient(options as never, { coordinator });

      const wrapped = await captureError(() => invoke(client));
      expect(wrapped).toBeInstanceOf(SteamClientError);
      expect(wrapped).toMatchObject({ subsystem, cause });

      const original = new SteamClientError("already wrapped", subsystem);
      mockFailure(original);
      steamProtocol.hasActiveConnection.mockReturnValue(false);
      steamProtocol.isConnected.mockReturnValue(false);
      const clientForRethrow = new SteamClient(options as never, { coordinator });

      const rethrown = await captureError(() => invoke(clientForRethrow));
      expect(rethrown).toBe(original);
    },
  );

  it("rejects setPlayingGames when not logged in or when session remains blocked after kick", async () => {
    steamProtocol.isLoggedIn.mockReturnValueOnce(false);
    const client = new SteamClient(options as never, { coordinator });

    await expect(client.setPlayingGames(730)).rejects.toMatchObject({
      message: "Not logged in",
      subsystem: "session",
    });

    triggerPlayingBlocked(true);
    steamProtocol.sendWithResponse.mockResolvedValueOnce({ playing_blocked: true });
    await expect(client.setPlayingGames(730, { allowKick: true })).rejects.toMatchObject({
      message: "Playing session is still blocked by another client",
      subsystem: "gameplay",
    });
  });

  it("rolls back tracker state when setPlayingGames or stopPlaying send fails", async () => {
    steamProtocol.send.mockImplementationOnce(() => {
      throw new Error("send failed");
    });
    const client = new SteamClient(options as never, { coordinator });

    await expect(client.setPlayingGames(730)).rejects.toThrow("Failed to set playing games");
    expect(tracker.restore).toHaveBeenCalledTimes(1);

    steamProtocol.send.mockImplementationOnce(() => {
      throw new Error("send failed");
    });
    expect(() => client.stopPlaying(730)).toThrow("Failed to stop playing");
    expect(tracker.restore).toHaveBeenCalledTimes(2);
  });

  it("discovers CM server on connect when steamCM is omitted and passes last cell_id on next resolve", async () => {
    const discoveredCM = { host: "discovered.steam.net", port: 27019 };
    const cmDiscovery = {
      resolve: vi.fn().mockResolvedValue(discoveredCM),
      refresh: vi.fn().mockResolvedValue([discoveredCM]),
      markFailure: vi.fn(),
      markSuccess: vi.fn(),
    };

    const client = new SteamClient(
      { timeout: 5000, proxy: { protocol: "socks5", host: "127.0.0.1", port: 1080 } },
      { cmDiscovery: cmDiscovery as never, coordinator },
    );

    await client.connect();
    expect(cmDiscovery.resolve).toHaveBeenCalledWith(
      expect.objectContaining({
        proxy: { protocol: "socks5", host: "127.0.0.1", port: 1080 },
        timeout: 5000,
      }),
    );
    expect(steamProtocol.connect).toHaveBeenCalledWith(
      { steamCM: discoveredCM },
      expect.any(AbortSignal),
    );

    steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: 1, cell_id: 99 });
    await client.login({ refreshToken: makeRefreshToken() });

    expect(cmDiscovery.refresh).not.toHaveBeenCalled();

    client.disconnect();
    await client.connect();
    expect(cmDiscovery.resolve).toHaveBeenLastCalledWith(
      expect.objectContaining({
        proxy: { protocol: "socks5", host: "127.0.0.1", port: 1080 },
        timeout: 5000,
        cellId: 99,
      }),
    );
  });

  it("waitForMessage resolves with matching message and cleans up listeners", async () => {
    const client = new SteamClient(options as never, { coordinator });
    const promise = client.waitForMessage("ClientAccountInfo", {
      filter: (msg) => msg.body.persona_name === "alice",
    });

    client.emit("ClientAccountInfo", {
      eMsg: EMsg.k_EMsgClientAccountInfo,
      msgName: "ClientAccountInfo",
      isProto: true as const,
      header: {} as never,
      body: { persona_name: "bob" } as never,
      rawBody: Buffer.alloc(0),
    });
    expect(client.listenerCount("ClientAccountInfo")).toBe(1);

    const matching = {
      eMsg: EMsg.k_EMsgClientAccountInfo,
      msgName: "ClientAccountInfo" as const,
      isProto: true as const,
      header: {} as never,
      body: { persona_name: "alice" } as never,
      rawBody: Buffer.alloc(0),
    };
    client.emit("ClientAccountInfo", matching);

    await expect(promise).resolves.toBe(matching);
    expect(client.listenerCount("ClientAccountInfo")).toBe(0);
    expect(client.listenerCount("disconnected")).toBe(0);
  });

  it("waitForMessage rejects on timeout, disconnect, or AbortSignal and cleans up listeners", async () => {
    vi.useFakeTimers();
    try {
      const client = new SteamClient(options as never, { coordinator });

      const timedOut = client.waitForMessage("ClientAccountInfo", { timeoutMs: 250 });
      const timeoutCheck = expect(timedOut).rejects.toMatchObject({
        subsystem: "client",
      });
      await vi.advanceTimersByTimeAsync(250);
      await timeoutCheck;
      expect(client.listenerCount("ClientAccountInfo")).toBe(0);

      const disconnected = client.waitForMessage("ClientAccountInfo");
      client.emit("disconnected", {
        source: "socket",
        error: new ConnectionError("disconnect", "pipeline"),
      });
      await expect(disconnected).rejects.toMatchObject({
        subsystem: "session",
      });
      expect(client.listenerCount("ClientAccountInfo")).toBe(0);

      const controller = new AbortController();
      const aborted = client.waitForMessage("ClientAccountInfo", { signal: controller.signal });
      controller.abort();
      await expect(aborted).rejects.toMatchObject({
        subsystem: "client",
      });
      expect(client.listenerCount("ClientAccountInfo")).toBe(0);

      const preAbortedController = new AbortController();
      preAbortedController.abort();
      await expect(
        client.waitForMessage("ClientAccountInfo", { signal: preAbortedController.signal }),
      ).rejects.toMatchObject({
        subsystem: "client",
      });
    } finally {
      vi.useRealTimers();
    }
  });

  it("cleans up protocol on connect failure, preserving active connections", async () => {
    const cmDiscovery = {
      resolve: vi.fn().mockRejectedValueOnce(new SteamClientError("No CMs", "client")),
      refresh: vi.fn().mockResolvedValue([]),
      markFailure: vi.fn(),
      markSuccess: vi.fn(),
    };

    const client = new SteamClient(
      { timeout: 5000 },
      { cmDiscovery: cmDiscovery as never, coordinator },
    );

    await expect(client.connect()).rejects.toMatchObject({ message: "No CMs" });
    expect(steamProtocol.disconnect).toHaveBeenCalled();
    expect(client.state).toBe("disconnected");

    steamProtocol.hasActiveConnection.mockReturnValueOnce(true);
    steamProtocol.disconnect.mockClear();

    const activeClient = new SteamClient(options as never, { coordinator });
    await expect(activeClient.connect()).rejects.toMatchObject({
      message: "There's an active connection",
      subsystem: "session",
    });
    expect(steamProtocol.disconnect).not.toHaveBeenCalled();
  });

  it("handles reconnect maxAttempts, tokenProvider errors, and manual cancel", async () => {
    vi.useFakeTimers();
    try {
      vi.spyOn(Math, "random").mockReturnValue(0);
      const reconnectFailed = vi.fn();
      const tokenProvider = vi
        .fn<() => Promise<string>>()
        .mockRejectedValueOnce(new Error("transient token store blip"))
        .mockResolvedValue(makeRefreshToken());

      steamProtocol.sendWithResponse.mockResolvedValue({ eresult: EResult.OK });
      const client = new SteamClient(
        {
          ...options,
          reconnect: {
            maxAttempts: 3,
            baseDelayMs: 50,
            maxDelayMs: 100,
            tokenProvider,
          },
        } as never,
        { coordinator },
      );
      client.on("reconnectFailed", reconnectFailed);

      await client.connect();
      await client.login({ refreshToken: makeRefreshToken() }, { personaState: null });
      steamProtocol.send.mockClear();

      steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK }); // logon OK
      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("drop", "transport"),
      });

      await vi.runAllTimersAsync();
      expect(client.state).toBe("loggedIn");
      expect(tokenProvider).toHaveBeenCalledTimes(2);
      expect(reconnectFailed).not.toHaveBeenCalled();
      expect(steamProtocol.send).not.toHaveBeenCalledWith(
        expect.objectContaining({ eMsg: EMsg.k_EMsgClientChangeStatus }),
      );

      // Fatal auth error stops reconnect immediately and emits reconnectFailed
      const cappedClient = new SteamClient(
        {
          ...options,
          reconnect: { maxAttempts: 1, baseDelayMs: 50 },
        } as never,
        { coordinator },
      );
      const cappedFailed = vi.fn();
      cappedClient.on("reconnectFailed", cappedFailed);
      steamProtocol.hasActiveConnection.mockReturnValue(false);
      steamProtocol.isConnected.mockReturnValue(false);
      steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
      await cappedClient.connect();
      await cappedClient.login({ refreshToken: makeRefreshToken() });

      steamProtocol.sendWithResponse.mockRejectedValueOnce(
        new SteamProtocolEResultError({
          protoName: "CMsgClientLogOnResponse",
          eresultCode: EResult.InvalidPassword,
        }),
      );
      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("drop", "transport"),
      });
      await vi.runAllTimersAsync();
      expect(cappedFailed).toHaveBeenCalledTimes(1);
      expect(cappedClient.state).toBe("disconnected");

      // Manual disconnect during sleeping reconnect aborts cleanly without reconnectFailed
      const cancelClient = new SteamClient(
        { ...options, reconnect: { baseDelayMs: 5_000, maxDelayMs: 10_000 } } as never,
        { coordinator },
      );
      const cancelFailed = vi.fn();
      cancelClient.on("reconnectFailed", cancelFailed);
      steamProtocol.hasActiveConnection.mockReturnValue(false);
      steamProtocol.isConnected.mockReturnValue(false);
      steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
      await cancelClient.connect();
      await cancelClient.login({ refreshToken: makeRefreshToken() });
      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("drop", "transport"),
      });
      expect(cancelClient.state).toBe("reconnecting");
      cancelClient.disconnect();
      expect(cancelClient.state).toBe("disconnected");
      await vi.runAllTimersAsync();
      expect(cancelFailed).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
      vi.restoreAllMocks();
    }
  });

  it("fails fast on reconnect when saved JWT refreshToken is expired without tokenProvider, but still allows tokenProvider recovery", async () => {
    const encodeJwt = (payload: Record<string, unknown>) => {
      const header = Buffer.from(JSON.stringify({ typ: "JWT", alg: "EdDSA" })).toString(
        "base64url",
      );
      const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
      return `${header}.${body}.sig`;
    };

    vi.useFakeTimers();
    try {
      vi.spyOn(Math, "random").mockReturnValue(0);
      const nowSec = Math.floor(Date.now() / 1000);
      const soonExpiredToken = encodeJwt({
        iss: "steam",
        per: 1,
        aud: ["client"],
        sub: "76561197960265729",
        nbf: nowSec - 60,
        exp: nowSec + 10,
      });

      // Without tokenProvider: advancing past exp causes immediate non-retryable failReconnect
      const noProviderClient = new SteamClient(
        { ...options, reconnect: { baseDelayMs: 5_000, maxDelayMs: 10_000 } } as never,
        { coordinator },
      );
      const reconnectingSpy = vi.fn();
      const reconnectFailedSpy = vi.fn();
      noProviderClient.on("reconnecting", reconnectingSpy);
      noProviderClient.on("reconnectFailed", reconnectFailedSpy);

      steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
      await noProviderClient.connect();
      await noProviderClient.login({ refreshToken: soonExpiredToken });

      steamProtocol.connect.mockClear();
      steamProtocol.sendWithResponse.mockClear();
      steamProtocol.hasActiveConnection.mockReturnValue(false);
      steamProtocol.isConnected.mockReturnValue(false);

      vi.advanceTimersByTime(15_000);
      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("drop", "transport"),
      });

      // Fails synchronously before emitting reconnecting, sleeping, or dialing CMs
      expect(noProviderClient.state).toBe("disconnected");
      expect(reconnectingSpy).not.toHaveBeenCalled();
      expect(steamProtocol.connect).not.toHaveBeenCalled();
      expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();
      expect(reconnectFailedSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "SteamClientError",
          subsystem: "validation",
          message: "Saved refresh token has expired and cannot be used to reconnect",
        }),
      );

      // With tokenProvider: still sleeps, fetches fresh token, and reconnects cleanly
      const freshToken = encodeJwt({
        iss: "steam",
        per: 1,
        aud: ["client"],
        sub: "76561197960265729",
        nbf: nowSec,
        exp: nowSec + 3600,
      });
      const tokenProvider = vi.fn<() => Promise<string>>().mockResolvedValue(freshToken);
      const providerClient = new SteamClient(
        {
          ...options,
          reconnect: { baseDelayMs: 50, maxDelayMs: 100, tokenProvider },
        } as never,
        { coordinator },
      );
      steamProtocol.sendWithResponse.mockResolvedValue({ eresult: EResult.OK });
      const soonExpiredToken2 = encodeJwt({
        iss: "steam",
        per: 1,
        aud: ["client"],
        sub: "76561197960265729",
        nbf: nowSec - 60,
        exp: nowSec + 30,
      });
      await providerClient.connect();
      await providerClient.login({ refreshToken: soonExpiredToken2 });
      vi.advanceTimersByTime(35_000);

      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("drop", "transport"),
      });
      await vi.runAllTimersAsync();

      expect(tokenProvider).toHaveBeenCalledTimes(1);
      expect(providerClient.state).toBe("loggedIn");
    } finally {
      vi.useRealTimers();
      vi.restoreAllMocks();
    }
  });

  it("aborts in-flight connect() and login() cleanly when disconnect() is called", async () => {
    // 1. In-flight connect() waiting on coordinator/protocol aborts when disconnect() is called
    let releaseConnect!: () => void;
    steamProtocol.connect.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          releaseConnect = resolve;
        }),
    );

    const connectClient = new SteamClient(options as never, { coordinator });
    const connectPromise = connectClient.connect();
    await Promise.resolve();
    await Promise.resolve();
    connectClient.disconnect();
    releaseConnect();

    await expect(connectPromise).rejects.toMatchObject({
      name: "SteamClientError",
      subsystem: "session",
    });
    expect(connectClient.state).toBe("disconnected");

    // 2. In-flight login() polling aborts immediately when disconnect() is called
    let receivedSignal: AbortSignal | undefined;
    vi.mocked(authenticateWithQr).mockImplementationOnce(
      (_auth, _creds, signal) =>
        new Promise((_resolve, reject) => {
          receivedSignal = signal;
          signal.addEventListener("abort", () => reject(signal.reason), { once: true });
        }),
    );

    const loginClient = new SteamClient(options as never, { coordinator });
    await loginClient.connect();
    const loginPromise = loginClient.login({ qr: { onChallenge: vi.fn() } });
    await Promise.resolve();
    loginClient.disconnect();

    expect(receivedSignal?.aborted).toBe(true);
    await expect(loginPromise).rejects.toMatchObject({
      name: "SteamClientError",
      subsystem: "session",
    });
    expect(loginClient.state).toBe("disconnected");
  });

  it("supports zero-arg constructor with default 15_000ms timeout and exposes currentCM", async () => {
    const cmDiscovery = {
      resolve: vi.fn().mockResolvedValue({ host: "cm2.steam.test", port: 27019 }),
      refresh: vi.fn().mockResolvedValue([]),
      markSuccess: vi.fn(),
      markFailure: vi.fn(),
    };

    const defaultClient = new SteamClient(undefined, {
      cmDiscovery: cmDiscovery as never,
      coordinator,
    });
    expect(defaultClient.currentCM).toBeUndefined();

    await defaultClient.connect();
    expect(cmDiscovery.resolve).toHaveBeenCalledWith(expect.objectContaining({ timeout: 15_000 }));
    expect(defaultClient.currentCM).toEqual({ host: "cm2.steam.test", port: 27019 });

    const explicitClient = new SteamClient(options, { coordinator });
    expect(explicitClient.currentCM).toEqual({ host: "127.0.0.1", port: 27017 });
  });

  it("setPersonaState validates login, sends ClientChangeStatus, and updates reconnect persona state", async () => {
    const client = new SteamClient(options, { coordinator });

    steamProtocol.isLoggedIn.mockReturnValueOnce(false);
    expect(() => client.setPersonaState(3)).toThrow(SteamClientError);

    steamProtocol.isLoggedIn.mockReturnValue(true);
    client.setPersonaState(7);
    expect(steamProtocol.send).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientChangeStatus,
      payload: { persona_state: 7 },
    });
  });

  it("stopPlaying() with no arguments clears all tracked games", async () => {
    const client = new SteamClient(options, { coordinator });
    await client.setPlayingGames([730, 570]);
    expect(client.playingGames).toEqual(["730", "570"]);

    steamProtocol.send.mockClear();
    const remaining = client.stopPlaying();

    expect(remaining).toEqual([]);
    expect(tracker.clear).toHaveBeenCalled();
    expect(steamProtocol.send).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
      payload: expect.objectContaining({
        games_played: undefined,
      }),
    });
  });

  it("delegates send, sendWithResponse, sendServiceCall, and sendServiceCallWithResponse to SteamProtocol", async () => {
    const client = new SteamClient(options, { coordinator });
    steamProtocol.sendWithResponse.mockResolvedValueOnce({ ok: true });
    steamProtocol.sendServiceCallWithRes.mockResolvedValueOnce({ nicknames: [] });

    client.send({
      eMsg: EMsg.k_EMsgClientChangeStatus,
      payload: { persona_state: 1 },
    });
    expect(steamProtocol.send).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientChangeStatus,
      payload: { persona_state: 1 },
    });

    const protoRes = await client.sendWithResponse(
      {
        eMsg: EMsg.k_EMsgClientLogon,
        payload: { access_token: "tok" },
      },
      { timeoutMs: 5_000 },
    );
    expect(protoRes).toEqual({ ok: true });
    expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith(
      {
        eMsg: EMsg.k_EMsgClientLogon,
        payload: { access_token: "tok" },
      },
      { timeoutMs: 5_000 },
    );

    client.sendServiceCall({
      message: "CAuthentication_NotifyRiskQuizResults_Notification",
      payload: { client_id: 1n },
    });
    expect(steamProtocol.sendServiceCall).toHaveBeenCalledWith({
      message: "CAuthentication_NotifyRiskQuizResults_Notification",
      payload: { client_id: 1n },
    });

    const svcRes = await client.sendServiceCallWithResponse(
      {
        message: "CPlayer_GetNicknameList_Request",
        payload: {},
      },
      { timeoutMs: 3_000 },
    );
    expect(svcRes).toEqual({ nicknames: [] });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenCalledWith(
      {
        message: "CPlayer_GetNicknameList_Request",
        payload: {},
      },
      { timeoutMs: 3_000 },
    );
  });

  it("does not auto-reconnect with tokenProvider before login or after fatal logoff", async () => {
    const tokenProvider = vi.fn().mockResolvedValue("fresh-token");
    const client = new SteamClient(
      {
        ...options,
        reconnect: { enabled: true, tokenProvider, baseDelayMs: 50, maxDelayMs: 50 },
      } as never,
      { coordinator },
    );
    const reconnecting = vi.fn();
    client.on("reconnecting", reconnecting);

    // Pre-login unexpected disconnect should NOT trigger tokenProvider reconnect
    capturedProtocolHooks?.onDisconnected?.({
      source: "socket",
      error: new ConnectionError("drop before login", "transport"),
    });
    expect(reconnecting).not.toHaveBeenCalled();
    expect(tokenProvider).not.toHaveBeenCalled();

    // After login + fatal LoggedInElsewhere, subsequent socket close must NOT trigger reconnect
    steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
    await client.connect();
    await client.login({ refreshToken: makeRefreshToken() });
    const handlers = steamProtocol.addMessageHandler.mock.calls.flat();
    const loggedOffHandler = handlers.find((h: { canHandle: (m: { eMsg: EMsg }) => boolean }) =>
      h.canHandle({ eMsg: EMsg.k_EMsgClientLoggedOff }),
    ) as { handle: (m: unknown) => void };
    loggedOffHandler.handle({
      eMsg: EMsg.k_EMsgClientLoggedOff,
      body: { eresult: EResult.LoggedInElsewhere },
    });
    capturedProtocolHooks?.onDisconnected?.({
      source: "socket",
      error: new ConnectionError("closed after kick", "transport"),
    });

    expect(reconnecting).not.toHaveBeenCalled();
    expect(tokenProvider).not.toHaveBeenCalled();
  });

  it("preserves personaState: null across auto-reconnect and rejects stopPlaying when logged out", async () => {
    vi.useFakeTimers();
    try {
      const client = new SteamClient(
        {
          ...options,
          reconnect: { enabled: true, baseDelayMs: 50, maxDelayMs: 50 },
        } as never,
        { coordinator },
      );

      steamProtocol.isLoggedIn.mockReturnValueOnce(false);
      expect(() => client.stopPlaying(730)).toThrow("Not logged in");

      steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
      await client.connect();
      await client.login({ refreshToken: makeRefreshToken() }, { personaState: null });

      steamProtocol.send.mockClear();
      steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("drop", "transport"),
      });
      await vi.runAllTimersAsync();

      expect(steamProtocol.send).not.toHaveBeenCalledWith(
        expect.objectContaining({ eMsg: EMsg.k_EMsgClientChangeStatus }),
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it("rejects logon when CMsgClientLogOnResponse returns non-OK or omitted eresult", async () => {
    const client = new SteamClient(options as never, { coordinator });
    await client.connect();
    steamProtocol.sendWithResponse.mockResolvedValueOnce({});

    await expect(client.login({ refreshToken: makeRefreshToken() })).rejects.toMatchObject({
      eresultCode: EResult.Fail,
      eresultName: "Fail",
    });
    expect(client.state).toBe("connected");
  });

  it("records rate_limit cooldown and stops auto-reconnect on RateLimitExceeded loggedOff", async () => {
    vi.useFakeTimers();
    try {
      const recordSpy = vi.spyOn(coordinator, "recordOutageSignal");
      const client = new SteamClient(
        { ...options, reconnect: { enabled: true, baseDelayMs: 50, maxDelayMs: 50 } } as never,
        { coordinator },
      );

      steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
      await client.connect();
      await client.login({ refreshToken: makeRefreshToken() });
      await client.setPlayingGames(730);

      const handlers = steamProtocol.addMessageHandler.mock.calls.flat();
      const loggedOffHandler = handlers.find((h: { canHandle: (m: { eMsg: EMsg }) => boolean }) =>
        h.canHandle({ eMsg: EMsg.k_EMsgClientLoggedOff }),
      ) as { handle: (m: unknown) => void };
      steamProtocol.hasActiveConnection.mockReturnValue(false);
      loggedOffHandler.handle({
        eMsg: EMsg.k_EMsgClientLoggedOff,
        body: { eresult: EResult.RateLimitExceeded },
      });

      expect(recordSpy).toHaveBeenCalledWith(undefined, "logon", "rate_limit", undefined);
      expect(client.state).toBe("disconnected");
      await vi.runAllTimersAsync();
      expect(steamProtocol.connect).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("rejects overlapping connect() calls without tearing down the first connection", async () => {
    let resolveAcquire!: (permit: {
      isCanary: boolean;
      reportOutcome: () => void;
      release: () => void;
    }) => void;
    vi.spyOn(coordinator, "acquire").mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveAcquire = resolve;
        }),
    );

    const client = new SteamClient(options, { coordinator });
    const firstConnect = client.connect();

    await expect(client.connect()).rejects.toMatchObject({
      message: "There's an active connection",
      subsystem: "session",
    });
    expect(steamProtocol.disconnect).not.toHaveBeenCalled();

    resolveAcquire({
      isCanary: false,
      reportOutcome: vi.fn(),
      release: vi.fn(),
    });
    await firstConnect;
    expect(client.state).toBe("connected");
  });

  it("settles waitForMessage() immediately on manual disconnect()", async () => {
    const client = new SteamClient(options, { coordinator });
    const waitPromise = client.waitForMessage("ClientAccountInfo");

    client.disconnect();

    await expect(waitPromise).rejects.toMatchObject({
      message: "Disconnected by client",
      subsystem: "session",
    });
  });

  it("exposes playingStateKnown from ClientPlayingSessionState updates", () => {
    const client = new SteamClient(options, { coordinator });
    expect(client.playingStateKnown).toBe(false);

    const registeredHandlers = steamProtocol.addMessageHandler.mock.calls.flat();
    const playingHandler = registeredHandlers.find((h) =>
      h.canHandle({ eMsg: EMsg.k_EMsgClientPlayingSessionState }),
    );
    playingHandler?.handle({
      eMsg: EMsg.k_EMsgClientPlayingSessionState,
      body: { playing_blocked: false },
    });
    expect(client.playingStateKnown).toBe(true);
    expect(client.playingBlocked).toBe(false);
  });

  it("forwards onlyStopGame, kickTimeoutMs, and signal when kicking another playing session", async () => {
    const controller = new AbortController();
    steamProtocol.sendWithResponse.mockResolvedValueOnce({ playing_blocked: false });
    const client = new SteamClient(options, { coordinator });
    const registeredHandlers = steamProtocol.addMessageHandler.mock.calls.flat();
    const playingHandler = registeredHandlers.find((h) =>
      h.canHandle({ eMsg: EMsg.k_EMsgClientPlayingSessionState }),
    );
    playingHandler?.handle({
      eMsg: EMsg.k_EMsgClientPlayingSessionState,
      body: { playing_blocked: true },
    });

    await client.setPlayingGames(730, {
      allowKick: true,
      onlyStopGame: true,
      kickTimeoutMs: 4_000,
      signal: controller.signal,
    });

    expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith(
      {
        eMsg: EMsg.k_EMsgClientKickPlayingSession,
        eMsgRes: EMsg.k_EMsgClientPlayingSessionState,
        payload: { only_stop_game: true },
      },
      { timeoutMs: 4_000, signal: controller.signal },
    );
  });

  it("validates personaState values and allows updating saved reconnect personaState while reconnecting", async () => {
    vi.useFakeTimers();
    try {
      const client = new SteamClient(
        { ...options, reconnect: { enabled: true, baseDelayMs: 500, maxDelayMs: 500 } },
        { coordinator },
      );

      expect(() => client.setPersonaState(-1)).toThrow(SteamClientError);
      expect(() => client.setPersonaState(8)).toThrow(SteamClientError);
      expect(() => client.setPersonaState(1.5)).toThrow(SteamClientError);

      steamProtocol.sendWithResponse.mockResolvedValue({ eresult: EResult.OK });
      await client.connect();
      await client.login(
        { refreshToken: makeRefreshToken() },
        { personaState: EPersonaState.Online },
      );

      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("reset", "transport"),
      });
      expect(client.state).toBe("reconnecting");

      steamProtocol.isLoggedIn.mockReturnValue(false);
      steamProtocol.send.mockClear();
      client.setPersonaState(EPersonaState.Invisible);
      expect(steamProtocol.send).not.toHaveBeenCalled();

      steamProtocol.isLoggedIn.mockReturnValue(true);
      await vi.runAllTimersAsync();

      expect(client.state).toBe("loggedIn");
      expect(steamProtocol.send).toHaveBeenCalledWith({
        eMsg: EMsg.k_EMsgClientChangeStatus,
        payload: { persona_state: EPersonaState.Invisible },
      });
    } finally {
      vi.useRealTimers();
    }
  });

  it("rejects malformed, expired, and wrong-type refresh tokens before opening logon", async () => {
    const client = new SteamClient(options, { coordinator });
    await client.connect();

    await expect(client.login({ refreshToken: "not-a-jwt" })).rejects.toMatchObject({
      message: "Invalid or expired refresh token",
      subsystem: "validation",
    });
    await expect(client.login({ refreshToken: makeRefreshToken(-60) })).rejects.toMatchObject({
      message: "Invalid or expired refresh token",
      subsystem: "validation",
    });
    await expect(client.login({ refreshToken: makeWebAccessToken() })).rejects.toMatchObject({
      message: "Invalid or expired refresh token",
      subsystem: "validation",
    });
    expect(client.state).toBe("connected");
    expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();
  });

  it("supports refresh-token rotation and emits refreshTokenRotated", async () => {
    const initialRefresh = makeRefreshToken(3600, "76561197960265729", { jti: "rt-1" });
    const rotatedRefresh = makeRefreshToken(7200, "76561197960265729", { jti: "rt-2" });
    const webToken = makeWebAccessToken();

    steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
    authService.GenerateAccessTokenForApp.mockResolvedValueOnce({
      access_token: webToken,
      refresh_token: rotatedRefresh,
    });

    const client = new SteamClient(options, { coordinator });
    const rotatedSpy = vi.fn();
    client.on("refreshTokenRotated", rotatedSpy);

    await client.connect();
    await client.login({ refreshToken: initialRefresh });
    await client.getWebAccessToken({
      forceRefresh: true,
      renewalType: steamEnums.ETokenRenewalType.k_ETokenRenewalType_Allow,
    });

    expect(authService.GenerateAccessTokenForApp).toHaveBeenCalledWith(
      {
        refresh_token: initialRefresh,
        steamid: 76561197960265729n,
        renewal_type: steamEnums.ETokenRenewalType.k_ETokenRenewalType_Allow,
      },
      undefined,
    );
    expect(rotatedSpy).toHaveBeenCalledWith({ refreshToken: rotatedRefresh });
  });

  it("stops auto-reconnect on RateLimitExceeded returned during reconnect logon", async () => {
    vi.useFakeTimers();
    try {
      const client = new SteamClient(
        { ...options, reconnect: { enabled: true, baseDelayMs: 50, maxDelayMs: 50 } },
        { coordinator },
      );
      const reconnectFailed = vi.fn();
      client.on("reconnectFailed", reconnectFailed);

      steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
      await client.connect();
      await client.login({ refreshToken: makeRefreshToken() });

      steamProtocol.sendWithResponse.mockRejectedValueOnce(
        new SteamProtocolEResultError({
          protoName: "CMsgClientLogOnResponse",
          eresultCode: EResult.RateLimitExceeded,
        }),
      );
      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("drop", "transport"),
      });
      await vi.runAllTimersAsync();

      expect(reconnectFailed).toHaveBeenCalledTimes(1);
      expect(client.state).toBe("disconnected");
      expect(steamProtocol.sendWithResponse).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it("enforces fast transient default maxAttempts/maxDelayMs, non-zero reconnect delay floor, and re-exported helpers", () => {
    const defaults = resolveReconnectConfig();
    expect(Number.isFinite(defaults.maxAttempts)).toBe(true);
    expect(defaults.maxAttempts).toBe(3);
    expect(defaults.maxDelayMs).toBe(10_000);

    const randomSpy = vi.spyOn(Math, "random").mockReturnValue(0);
    try {
      expect(computeReconnectDelayMs(1, 1_000, 10_000)).toBeGreaterThanOrEqual(500);
      expect(computeReconnectDelayMs(1, 50, 50)).toBe(50);
    } finally {
      randomSpy.mockRestore();
    }

    expect(classifyEResult(EResult.RateLimitExceeded)).toBe("rate_limit");
    expect(classifyFailure(new ConnectionError("reset", "transport"))).toBe("infra");
    expect(createMachineName()).toMatch(/^DESKTOP-[A-Z]{5}$/);
    expect(createMachineId().length).toBe(155);
    expect(EPersonaState.Online).toBe(1);
    expect(EPersonaState.Invisible).toBe(7);
  });

  it("cleans up a transport that finishes opening after disconnect() or caller abort", async () => {
    let resolveProtocolConnect!: () => void;
    steamProtocol.connect.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          resolveProtocolConnect = resolve;
        }),
    );

    const client = new SteamClient(options, { coordinator });
    const connectPromise = client.connect();
    await Promise.resolve();
    await Promise.resolve();

    client.disconnect();
    steamProtocol.disconnect.mockClear();
    steamProtocol.hasActiveConnection.mockReturnValue(true);
    resolveProtocolConnect();

    await expect(connectPromise).rejects.toMatchObject({
      message: expect.stringContaining("Connection cancelled"),
      subsystem: "session",
    });
    expect(steamProtocol.disconnect).toHaveBeenCalledTimes(1);
    expect(client.state).toBe("disconnected");

    steamProtocol.hasActiveConnection.mockReturnValue(false);
    steamProtocol.disconnect.mockClear();
    const controller = new AbortController();
    steamProtocol.connect.mockImplementationOnce(async () => {
      controller.abort(new Error("caller cancelled"));
    });

    await expect(client.connect(controller.signal)).rejects.toMatchObject({
      message: expect.stringContaining("Connection cancelled"),
      subsystem: "session",
    });
    expect(steamProtocol.disconnect).toHaveBeenCalledTimes(1);
    expect(client.state).toBe("disconnected");
  });

  it("applies personaState updated while reconnect logon response is still in flight", async () => {
    vi.useFakeTimers();
    try {
      const client = new SteamClient(
        { ...options, reconnect: { enabled: true, baseDelayMs: 50, maxDelayMs: 50 } },
        { coordinator },
      );

      let resolveReconnectLogon!: (res: { eresult: number }) => void;
      steamProtocol.sendWithResponse
        .mockResolvedValueOnce({ eresult: EResult.OK })
        .mockImplementationOnce(
          () =>
            new Promise((resolve) => {
              resolveReconnectLogon = resolve;
            }),
        );

      await client.connect();
      await client.login(
        { refreshToken: makeRefreshToken() },
        { personaState: EPersonaState.Online },
      );

      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("reset", "transport"),
      });
      expect(client.state).toBe("reconnecting");

      steamProtocol.isLoggedIn.mockReturnValue(false);
      steamProtocol.send.mockClear();

      // Advance past backoff so reconnect logon is in flight, then change persona before logon OK.
      await vi.advanceTimersByTimeAsync(100);
      client.setPersonaState(EPersonaState.Invisible);
      expect(steamProtocol.send).not.toHaveBeenCalled();

      steamProtocol.isLoggedIn.mockReturnValue(true);
      resolveReconnectLogon({ eresult: EResult.OK });
      await vi.runAllTimersAsync();

      expect(client.state).toBe("loggedIn");
      expect(steamProtocol.send).toHaveBeenCalledWith({
        eMsg: EMsg.k_EMsgClientChangeStatus,
        payload: { persona_state: EPersonaState.Invisible },
      });
    } finally {
      vi.useRealTimers();
    }
  });

  it("deduplicates concurrent refreshTokenRotated events and rejects mismatched-sub rotated tokens", async () => {
    const initialRefresh = makeRefreshToken(3600, "76561197960265729", { jti: "rt-1" });
    const rotatedRefresh = makeRefreshToken(7200, "76561197960265729", { jti: "rt-2" });
    const wrongAccountRefresh = makeRefreshToken(7200, "76561198000000000", { jti: "rt-wrong" });
    const webToken = makeWebAccessToken();

    steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
    const client = new SteamClient(options, { coordinator });
    const rotatedSpy = vi.fn();
    client.on("refreshTokenRotated", rotatedSpy);

    await client.connect();
    await client.login({ refreshToken: initialRefresh });

    authService.GenerateAccessTokenForApp.mockResolvedValueOnce({
      access_token: webToken,
      refresh_token: rotatedRefresh,
    }).mockResolvedValueOnce({ access_token: webToken, refresh_token: rotatedRefresh });

    await Promise.all([
      client.getWebAccessToken({
        forceRefresh: true,
        renewalType: steamEnums.ETokenRenewalType.k_ETokenRenewalType_Allow,
      }),
      client.getWebAccessToken({
        forceRefresh: true,
        renewalType: steamEnums.ETokenRenewalType.k_ETokenRenewalType_Allow,
      }),
    ]);

    expect(rotatedSpy).toHaveBeenCalledTimes(1);
    expect(rotatedSpy).toHaveBeenCalledWith({ refreshToken: rotatedRefresh });

    vi.mocked(extractSteamIdFromRefreshToken).mockImplementationOnce(() => 76561198000000000n);
    authService.GenerateAccessTokenForApp.mockResolvedValueOnce({
      access_token: webToken,
      refresh_token: wrongAccountRefresh,
    });
    await client.getWebAccessToken({
      forceRefresh: true,
      renewalType: steamEnums.ETokenRenewalType.k_ETokenRenewalType_Allow,
    });

    expect(rotatedSpy).toHaveBeenCalledTimes(1);
  });

  it("isolates throwing reconnected listeners and rejects waitForMessage on reconnectFailed", async () => {
    vi.useFakeTimers();
    try {
      vi.spyOn(Math, "random").mockReturnValue(0);
      steamProtocol.sendWithResponse.mockResolvedValue({ eresult: EResult.OK });

      const client = new SteamClient(
        { ...options, reconnect: { maxAttempts: 1, baseDelayMs: 50, maxDelayMs: 50 } } as never,
        { coordinator },
      );
      await client.connect();
      await client.login({ refreshToken: makeRefreshToken() });

      client.on("reconnected", () => {
        throw new Error("user listener crash");
      });

      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("drop", "transport"),
      });
      await vi.runAllTimersAsync();
      expect(client.state).toBe("loggedIn");

      // Now test reconnectFailed settling pending waitForMessage waiters
      const waiter = client.waitForMessage("ClientAccountInfo");
      const waiterExpectation = expect(waiter).rejects.toThrow("CMsgClientLogOnResponse failed");
      steamProtocol.sendWithResponse.mockRejectedValueOnce(
        new SteamProtocolEResultError({
          protoName: "CMsgClientLogOnResponse",
          eresultCode: EResult.InvalidPassword,
        }),
      );
      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("drop2", "transport"),
      });
      await vi.runAllTimersAsync();
      await waiterExpectation;
    } finally {
      vi.useRealTimers();
    }
  });

  it("validates gameIds before kicking, strips sensitive logonOverrides, and enforces login state guards", async () => {
    const client = new SteamClient(options, { coordinator });
    await expect(client.login({ refreshToken: makeRefreshToken() })).rejects.toMatchObject({
      message: "Not connected",
      subsystem: "session",
    });

    await client.connect();
    steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });
    const refreshToken = makeRefreshToken();
    await client.login(
      { refreshToken },
      {
        logonOverrides: {
          password: "secret-password",
          access_token: "stale-override",
          login_key: "secret-key",
          protocol_version: 65581,
        },
      },
    );
    expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith(
      expect.objectContaining({
        payload: expect.objectContaining({
          access_token: refreshToken,
          protocol_version: 65581,
        }),
      }),
      { signal: expect.any(AbortSignal) },
    );
    const sentPayload = steamProtocol.sendWithResponse.mock.calls[0]?.[0]?.payload;
    expect(sentPayload.password).toBeUndefined();
    expect(sentPayload.login_key).toBeUndefined();

    // Invalid gameId fails validation BEFORE kicking another playing session
    triggerPlayingBlocked(true);
    steamProtocol.sendWithResponse.mockClear();
    await expect(client.setPlayingGames(-1, { allowKick: true })).rejects.toMatchObject({
      subsystem: "validation",
    });
    expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();
  });

  it("exhausts default maxAttempts (3) on consecutive retryable failures and emits reconnectFailed", async () => {
    vi.useFakeTimers();
    try {
      vi.spyOn(Math, "random").mockReturnValue(0);
      steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: EResult.OK });

      const client = new SteamClient(options, { coordinator });
      const reconnecting = vi.fn();
      const reconnectFailed = vi.fn();
      client.on("reconnecting", reconnecting);
      client.on("reconnectFailed", reconnectFailed);

      await client.connect();
      await client.login({ refreshToken: makeRefreshToken() });

      const finalError = new SteamProtocolEResultError({
        protoName: "CMsgClientLogOnResponse",
        eresultCode: EResult.ServiceUnavailable,
      });
      steamProtocol.sendWithResponse
        .mockRejectedValueOnce(new ConnectionError("attempt 1 failed", "transport"))
        .mockRejectedValueOnce(new ConnectionError("attempt 2 failed", "transport"))
        .mockRejectedValueOnce(finalError);

      capturedProtocolHooks?.onDisconnected?.({
        source: "socket",
        error: new ConnectionError("initial drop", "transport"),
      });

      await vi.runAllTimersAsync();

      expect(reconnecting).toHaveBeenCalledTimes(3);
      expect(reconnecting.mock.calls.map(([event]) => event.attempt)).toEqual([1, 2, 3]);
      expect(reconnectFailed).toHaveBeenCalledTimes(1);
      expect(reconnectFailed).toHaveBeenCalledWith(finalError);
      expect(client.state).toBe("disconnected");
      expect(steamProtocol.sendWithResponse).toHaveBeenCalledTimes(4);
    } finally {
      vi.useRealTimers();
      vi.restoreAllMocks();
    }
  });

  describe("customGame support", () => {
    const triggerLoggedOff = (eresult: EResult) => {
      const registeredHandlers = steamProtocol.addMessageHandler.mock.calls.flat() as {
        canHandle?: (msg: { eMsg: EMsg }) => boolean;
        handle?: (msg: { eMsg: EMsg; body: { eresult: EResult } }) => unknown;
      }[];
      const loggedOffHandler = registeredHandlers.find(
        (h) =>
          typeof h?.canHandle === "function" && h.canHandle({ eMsg: EMsg.k_EMsgClientLoggedOff }),
      );
      loggedOffHandler?.handle?.({
        eMsg: EMsg.k_EMsgClientLoggedOff,
        body: { eresult },
      });
    };

    beforeEach(async () => {
      const { GamesPlayedTracker: ActualGamesPlayedTracker } = await vi.importActual<
        typeof import("@/steam-client/games-played-tracker")
      >("@/steam-client/games-played-tracker");
      vi.mocked(GamesPlayedTracker).mockImplementation(function ActualTrackerMock() {
        return new ActualGamesPlayedTracker() as never;
      });
    });

    it("plays a standalone custom game without leaking the synthetic shortcut game_id", async () => {
      const client = new SteamClient(options, { coordinator });

      const result = await client.setPlayingGames([], { customGame: "  AFK — DM on Discord  " });

      expect(result).toEqual([]);
      expect(client.playingGames).toEqual([]);
      expect(client.customGame).toBe("AFK — DM on Discord");
      expect(steamProtocol.send).toHaveBeenCalledWith({
        eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
        payload: expect.objectContaining({
          games_played: [
            {
              game_id: NON_STEAM_GAME_ID,
              game_extra_info: "AFK — DM on Discord",
            },
          ],
        }),
      });
      const lastCall = steamProtocol.send.mock.calls.at(-1)?.[0] as
        | { payload: { games_played: Record<string, unknown>[] } }
        | undefined;
      expect(lastCall?.payload.games_played[0]).toStrictEqual({
        game_id: NON_STEAM_GAME_ID,
        game_extra_info: "AFK — DM on Discord",
      });
    });

    it("places customGame first alongside Steam AppIDs and returns only numeric AppIDs", async () => {
      const client = new SteamClient(options, { coordinator });

      const result = await client.setPlayingGames([730, 570], {
        customGame: "AFK — DM on Discord",
      });

      expect(result).toEqual(["730", "570"]);
      expect(client.playingGames).toEqual(["730", "570"]);
      expect(client.customGame).toBe("AFK — DM on Discord");

      const sentPayload = steamProtocol.send.mock.calls.at(-1)?.[0] as {
        eMsg: EMsg;
        payload: { games_played: { game_id: bigint; game_extra_info?: string }[] };
      };
      expect(sentPayload.eMsg).toBe(EMsg.k_EMsgClientGamesPlayedWithDataBlob);
      expect(sentPayload.payload.games_played.map((g) => g.game_id)).toEqual([
        NON_STEAM_GAME_ID,
        730n,
        570n,
      ]);
      expect(sentPayload.payload.games_played[0]).toStrictEqual({
        game_id: NON_STEAM_GAME_ID,
        game_extra_info: "AFK — DM on Discord",
      });
    });

    it("enforces the combined 32-entry cap and rejects invalid customGame before kicking", async () => {
      const client = new SteamClient(options, { coordinator });
      const thirtyOneIds = Array.from({ length: 31 }, (_, i) => i + 1);
      const thirtyTwoIds = Array.from({ length: 32 }, (_, i) => i + 1);

      const result = await client.setPlayingGames(thirtyOneIds, { customGame: "AFK" });
      expect(result).toHaveLength(31);
      expect(client.customGame).toBe("AFK");

      triggerPlayingBlocked(true);
      steamProtocol.sendWithResponse.mockClear();

      await expect(
        client.setPlayingGames(thirtyTwoIds, { customGame: "Overflow", allowKick: true }),
      ).rejects.toMatchObject({
        subsystem: "validation",
        message: "Cannot play more than 32 games simultaneously",
      });
      expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();

      for (const invalidTitle of ["", "   ", "AFK\x00", "AFK\nLine2", "x".repeat(129)]) {
        await expect(
          client.setPlayingGames([], { customGame: invalidTitle, allowKick: true }),
        ).rejects.toMatchObject({ subsystem: "validation" });
      }
      expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();
    });

    it("enforces playingBlocked and allowKick for standalone customGame", async () => {
      const client = new SteamClient(options, { coordinator });
      triggerPlayingBlocked(true);

      await expect(client.setPlayingGames([], { customGame: "AFK" })).rejects.toMatchObject({
        message: "Playing session is blocked by another client",
        subsystem: "gameplay",
      });
      expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();
      expect(client.customGame).toBeNull();

      steamProtocol.sendWithResponse.mockResolvedValueOnce({ playing_blocked: false });
      const result = await client.setPlayingGames([], { customGame: "AFK", allowKick: true });

      expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith({
        eMsg: EMsg.k_EMsgClientKickPlayingSession,
        eMsgRes: EMsg.k_EMsgClientPlayingSessionState,
        payload: { only_stop_game: false },
      });
      expect(result).toEqual([]);
      expect(client.customGame).toBe("AFK");
    });

    it("clears both games and customGame with setPlayingGames([]) or customGame: null without kicking", async () => {
      const client = new SteamClient(options, { coordinator });
      await client.setPlayingGames([730], { customGame: "AFK" });

      triggerPlayingBlocked(true);
      steamProtocol.sendWithResponse.mockClear();

      await expect(client.setPlayingGames([])).resolves.toEqual([]);
      expect(client.playingGames).toEqual([]);
      expect(client.customGame).toBeNull();
      expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();

      triggerPlayingBlocked(false);
      await client.setPlayingGames([730], { customGame: "AFK" });
      await expect(client.setPlayingGames([730], { customGame: null })).resolves.toEqual(["730"]);
      expect(client.customGame).toBeNull();
    });

    it("atomically rolls back both playingGames and customGame on send or kick failure", async () => {
      const client = new SteamClient(options, { coordinator });
      await client.setPlayingGames([730], { customGame: "Initial" });

      // Send failure during dirty-session reset (empty packet fails before clearing local state)
      steamProtocol.send.mockImplementationOnce(() => {
        throw new Error("socket write failed");
      });
      await expect(client.setPlayingGames([570], { customGame: "Next" })).rejects.toThrow(
        "Failed to set playing games",
      );
      expect(client.playingGames).toEqual(["730"]);
      expect(client.customGame).toBe("Initial");

      // Send failure during setPlayingGames([]) clear
      steamProtocol.send.mockImplementationOnce(() => {
        throw new Error("socket write failed");
      });
      await expect(client.setPlayingGames([])).rejects.toThrow("Failed to set playing games");
      expect(client.playingGames).toEqual(["730"]);
      expect(client.customGame).toBe("Initial");

      // Send failure during stopPlaying()
      steamProtocol.send.mockImplementationOnce(() => {
        throw new Error("socket write failed");
      });
      expect(() => client.stopPlaying()).toThrow("Failed to stop playing");
      expect(client.playingGames).toEqual(["730"]);
      expect(client.customGame).toBe("Initial");

      // Kick failure during blocked session leaves state untouched
      triggerPlayingBlocked(true);
      steamProtocol.sendWithResponse.mockRejectedValueOnce(new Error("kick failed"));
      await expect(
        client.setPlayingGames([570], { customGame: "Blocked", allowKick: true }),
      ).rejects.toThrow("Failed to set playing games");
      expect(client.playingGames).toEqual([]);
      expect(client.customGame).toBeNull();
    });

    it("stopPlaying(appId) preserves customGame while stopPlaying() and setPlayingGames([appId]) clear it", async () => {
      vi.useFakeTimers();
      try {
        const client = new SteamClient(options, { coordinator });
        await client.setPlayingGames([730, 570], { customGame: "AFK" });

        steamProtocol.send.mockClear();
        const afterPartialStop = client.stopPlaying(730);
        expect(afterPartialStop).toEqual(["570"]);
        expect(client.playingGames).toEqual(["570"]);
        expect(client.customGame).toBe("AFK");
        expect(steamProtocol.send).toHaveBeenCalledWith({
          eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
          payload: expect.objectContaining({
            games_played: [
              { game_id: NON_STEAM_GAME_ID, game_extra_info: "AFK" },
              expect.objectContaining({ game_id: 570n }),
            ],
          }),
        });

        // setPlayingGames([730]) without customGame clears customGame
        await client.setPlayingGames([730]);
        expect(client.playingGames).toEqual(["730"]);
        expect(client.customGame).toBeNull();

        // stopPlaying() clears both Steam AppIDs and customGame
        const pendingReset = client.setPlayingGames([730], { customGame: "AFK" });
        await vi.advanceTimersByTimeAsync(500);
        await pendingReset;
        steamProtocol.send.mockClear();
        expect(client.stopPlaying()).toEqual([]);
        expect(client.playingGames).toEqual([]);
        expect(client.customGame).toBeNull();
        expect(steamProtocol.send).toHaveBeenCalledWith({
          eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
          payload: expect.objectContaining({ games_played: undefined }),
        });
      } finally {
        vi.useRealTimers();
      }
    });

    it("clears customGame on disconnect, loggedOff, and playingBlocked notification", async () => {
      const client = new SteamClient(options, { coordinator });

      await client.setPlayingGames([730], { customGame: "AFK" });
      client.disconnect();
      expect(client.customGame).toBeNull();
      expect(client.playingGames).toEqual([]);

      await client.setPlayingGames([730], { customGame: "AFK" });
      triggerLoggedOff(EResult.LoggedInElsewhere);
      expect(client.customGame).toBeNull();
      expect(client.playingGames).toEqual([]);

      await client.setPlayingGames([730], { customGame: "AFK" });
      triggerPlayingBlocked(true);
      expect(client.customGame).toBeNull();
      expect(client.playingGames).toEqual([]);
    });

    it("skips the reset packet and delay when setting customGame on an idle session", async () => {
      vi.useFakeTimers();
      try {
        const client = new SteamClient(options, { coordinator });

        const result = await client.setPlayingGames([730], { customGame: "AFK" });

        expect(result).toEqual(["730"]);
        expect(client.customGame).toBe("AFK");
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);
        expect(steamProtocol.send).toHaveBeenCalledWith({
          eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
          payload: expect.objectContaining({
            games_played: [
              { game_id: NON_STEAM_GAME_ID, game_extra_info: "AFK" },
              expect.objectContaining({ game_id: 730n }),
            ],
          }),
        });
      } finally {
        vi.useRealTimers();
      }
    });

    it("resets dirty sessions with an empty packet and waits 500ms before sending customGame", async () => {
      vi.useFakeTimers();
      try {
        const client = new SteamClient(options, { coordinator });
        await client.setPlayingGames([730]);
        steamProtocol.send.mockClear();

        const promise = client.setPlayingGames([730], { customGame: "AFK" });
        await Promise.resolve();

        // Reset packet sent immediately and local tracker cleared to match Steam
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);
        expect(steamProtocol.send).toHaveBeenNthCalledWith(1, {
          eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
          payload: expect.objectContaining({ games_played: undefined }),
        });
        expect(client.playingGames).toEqual([]);
        expect(client.customGame).toBeNull();

        await vi.advanceTimersByTimeAsync(499);
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);

        await vi.advanceTimersByTimeAsync(1);
        await expect(promise).resolves.toEqual(["730"]);
        expect(steamProtocol.send).toHaveBeenCalledTimes(2);
        expect(steamProtocol.send).toHaveBeenNthCalledWith(2, {
          eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
          payload: expect.objectContaining({
            games_played: [
              { game_id: NON_STEAM_GAME_ID, game_extra_info: "AFK" },
              expect.objectContaining({ game_id: 730n }),
            ],
          }),
        });
        expect(client.playingGames).toEqual(["730"]);
        expect(client.customGame).toBe("AFK");
      } finally {
        vi.useRealTimers();
      }
    });

    it("handles abort before and during the 500ms customGame reset wait truthfully", async () => {
      vi.useFakeTimers();
      try {
        const client = new SteamClient(options, { coordinator });
        await client.setPlayingGames([730]);
        steamProtocol.send.mockClear();

        // Already-aborted signal rejects before sending any empty reset packet
        const preAborted = new AbortController();
        preAborted.abort(new Error("already cancelled"));
        await expect(
          client.setPlayingGames([730], { customGame: "AFK", signal: preAborted.signal }),
        ).rejects.toThrow("Set playing games cancelled");
        expect(steamProtocol.send).not.toHaveBeenCalled();
        expect(client.playingGames).toEqual(["730"]);

        // Aborting mid-delay cancels final send and leaves state empty to match Steam
        const controller = new AbortController();
        const promise = client.setPlayingGames([730], {
          customGame: "AFK",
          signal: controller.signal,
        });
        await Promise.resolve();
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);

        const rejection = expect(promise).rejects.toThrow("Set playing games cancelled");
        controller.abort(new Error("cancelled"));
        await rejection;
        await vi.advanceTimersByTimeAsync(500);
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);
        expect(client.playingGames).toEqual([]);
        expect(client.customGame).toBeNull();
      } finally {
        vi.useRealTimers();
      }
    });

    it("cancels stale customGame send if superseded during the 500ms reset wait", async () => {
      vi.useFakeTimers();
      try {
        const client = new SteamClient(options, { coordinator });
        await client.setPlayingGames([730]);
        steamProtocol.send.mockClear();

        const firstPromise = client.setPlayingGames([730], { customGame: "Stale" });
        await Promise.resolve();
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);

        client.stopPlaying();
        expect(steamProtocol.send).toHaveBeenCalledTimes(2);

        await vi.advanceTimersByTimeAsync(500);
        await expect(firstPromise).resolves.toEqual([]);
        expect(steamProtocol.send).toHaveBeenCalledTimes(2);
        expect(client.playingGames).toEqual([]);
        expect(client.customGame).toBeNull();
      } finally {
        vi.useRealTimers();
      }
    });

    it("rolls back to empty state if the second send fails after the empty reset packet", async () => {
      vi.useFakeTimers();
      try {
        const client = new SteamClient(options, { coordinator });
        await client.setPlayingGames([730], { customGame: "Initial" });
        steamProtocol.send.mockClear();

        // First send (empty reset) succeeds; second send (replacement) throws
        steamProtocol.send.mockImplementationOnce(() => {});
        steamProtocol.send.mockImplementationOnce(() => {
          throw new Error("socket write failed");
        });

        const promise = client.setPlayingGames([570], { customGame: "Next" });
        const rejection = expect(promise).rejects.toThrow("Failed to set playing games");
        await vi.advanceTimersByTimeAsync(500);
        await rejection;
        expect(client.playingGames).toEqual([]);
        expect(client.customGame).toBeNull();
      } finally {
        vi.useRealTimers();
      }
    });

    it("rejects immediately on disconnect or loggedOff during the 500ms customGame reset wait", async () => {
      vi.useFakeTimers();
      try {
        const client = new SteamClient(options, { coordinator });

        // 1. disconnect() during the 500ms reset wait rejects immediately without waiting
        await client.setPlayingGames([730]);
        steamProtocol.send.mockClear();

        const disconnectPromise = client.setPlayingGames([730], { customGame: "AfterDisconnect" });
        await Promise.resolve();
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);

        const disconnectRejection = expect(disconnectPromise).rejects.toMatchObject({
          name: "SteamClientError",
          subsystem: "session",
        });
        client.disconnect();
        await disconnectRejection;
        await vi.advanceTimersByTimeAsync(500);
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);
        expect(client.playingGames).toEqual([]);
        expect(client.customGame).toBeNull();

        // 2. loggedOff during the 500ms reset wait rejects immediately without waiting
        steamProtocol.isLoggedIn.mockReturnValue(true);
        await client.setPlayingGames([730]);
        steamProtocol.send.mockClear();

        const loggedOffPromise = client.setPlayingGames([730], { customGame: "AfterLogoff" });
        await Promise.resolve();
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);

        const loggedOffRejection = expect(loggedOffPromise).rejects.toThrow("Not logged in");
        steamProtocol.isLoggedIn.mockReturnValue(false);
        triggerLoggedOff(EResult.LoggedInElsewhere);
        await loggedOffRejection;
        await vi.advanceTimersByTimeAsync(500);
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);
        expect(client.playingGames).toEqual([]);
        expect(client.customGame).toBeNull();
      } finally {
        vi.useRealTimers();
      }
    });

    it("rejects without sending if playingBlocked arrives during the 500ms customGame reset wait", async () => {
      vi.useFakeTimers();
      try {
        const client = new SteamClient(options, { coordinator });
        await client.setPlayingGames([730]);
        steamProtocol.send.mockClear();

        const promise = client.setPlayingGames([730], { customGame: "BlockedMidWait" });
        await Promise.resolve();
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);

        triggerPlayingBlocked(true);

        const rejection = expect(promise).rejects.toThrow(
          "Playing session is blocked by another client",
        );
        await vi.advanceTimersByTimeAsync(500);
        await rejection;
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);
        expect(client.playingGames).toEqual([]);
        expect(client.customGame).toBeNull();
      } finally {
        vi.useRealTimers();
      }
    });

    it("rejects NON_STEAM_GAME_ID in setPlayingGames/stopPlaying without cancelling an in-flight reset", async () => {
      vi.useFakeTimers();
      try {
        const client = new SteamClient(options, { coordinator });
        await client.setPlayingGames([730]);
        steamProtocol.send.mockClear();

        const inFlight = client.setPlayingGames([730], { customGame: "KeepMe" });
        await Promise.resolve();
        expect(steamProtocol.send).toHaveBeenCalledTimes(1);

        await expect(client.setPlayingGames(NON_STEAM_GAME_ID)).rejects.toThrow(
          "NON_STEAM_GAME_ID is reserved for customGame; use options.customGame instead",
        );
        expect(() => client.stopPlaying(NON_STEAM_GAME_ID)).toThrow(
          "NON_STEAM_GAME_ID is reserved for customGame; use options.customGame instead",
        );

        await vi.advanceTimersByTimeAsync(500);
        await expect(inFlight).resolves.toEqual(["730"]);
        expect(client.customGame).toBe("KeepMe");
      } finally {
        vi.useRealTimers();
      }
    });
  });
});
