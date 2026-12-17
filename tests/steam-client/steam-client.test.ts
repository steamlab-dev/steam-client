import { beforeEach, describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { defaultCMDiscovery } from "@/steam-client/cm-discovery";
import SteamClientError from "@/steam-client/error";
import SteamClient from "@/steam-client/steam-client";
import type { SteamClientEvents } from "@/steam-client/types";
import { SteamProtocolEResultError, SteamProtocolError } from "@/steam-protocol/error";

vi.mock("@/steam-protocol/proto-manager", () => ({
  default: vi.fn(),
}));
vi.mock("@/steam-protocol/steam-protocol", () => ({
  default: vi.fn(),
}));
vi.mock("@/steam-client/services", () => ({
  default: vi.fn(),
}));
vi.mock("@/steam-client/games-played-tracker", () => ({
  default: vi.fn(),
}));
vi.mock("@/steam-client/session-manager", () => ({
  default: vi.fn(),
}));
vi.mock("@/steam-client/message-handlers/ClientPlayingSessionState", () => ({
  default: vi.fn(),
}));
vi.mock("@/common/utils", async (importOriginal) => {
  const mod = await importOriginal<typeof import("@/common/utils")>();
  return {
    ...mod,
    jwtToJson: vi.fn(() => ({ payload: { sub: "76561197960265729" } })),
  };
});

import GamesPlayedTracker from "@/steam-client/games-played-tracker";
import initiateServices from "@/steam-client/services";
import SessionManager from "@/steam-client/session-manager";
import ProtoManager from "@/steam-protocol/proto-manager";
import SteamProtocol from "@/steam-protocol/steam-protocol";

describe("SteamClient", () => {
  const options = {
    steamCM: { host: "127.0.0.1", port: 27017 },
    timeout: 5000,
  };

  const steamProtocol = {
    connect: vi.fn(),
    disconnect: vi.fn(),
    sendWithResponse: vi.fn(),
    send: vi.fn(),
    getSession: vi.fn(() => ({ steamId: 76561197960265729n })),
    isLoggedIn: vi.fn(() => true),
    setSteamId: vi.fn(),
    addMessageHandler: vi.fn(),
  };
  const tracker = {
    track: vi.fn(() => [{ game_id: 730n }]),
    untrack: vi.fn(() => [{ game_id: 730n }]),
    getCurrentlyPlayingGames: vi.fn(() => []),
    clear: vi.fn(),
    restore: vi.fn(),
  };
  const session = {
    playingBlocked: false,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(defaultCMDiscovery, "refresh").mockResolvedValue([]);
    session.playingBlocked = false;
    vi.mocked(SteamProtocol).mockImplementation(function SteamProtocolMock() {
      return steamProtocol as never;
    });
    vi.mocked(GamesPlayedTracker).mockImplementation(function GamesPlayedTrackerMock() {
      return tracker as never;
    });
    vi.mocked(SessionManager).mockImplementation(function SessionManagerMock() {
      return session as never;
    });
    vi.mocked(initiateServices).mockReturnValue({ authentication: {}, player: {} } as never);
  });

  const captureError = async (action: () => unknown) => {
    try {
      await action();
    } catch (err) {
      return err;
    }
    throw new Error("Expected action to throw");
  };

  it("uses provided context or defaults for proto manager and emitter", () => {
    const providedProtos = { provided: true };
    const providedEmitter = new TypedEventEmitter<SteamClientEvents>();
    const client = new SteamClient(options as never, {
      protos: providedProtos as never,
      emitter: providedEmitter,
    });

    expect(client.emitter).toBe(providedEmitter);
    expect(ProtoManager).not.toHaveBeenCalled();

    const defaultClient = new SteamClient(options as never);
    expect(defaultClient.emitter).toBeInstanceOf(TypedEventEmitter);
    expect(ProtoManager).toHaveBeenCalledWith("steam");
  });

  it("connects/disconnects through protocol", async () => {
    const client = new SteamClient(options as never);
    await client.connect();
    await client.disconnect();

    expect(steamProtocol.connect).toHaveBeenCalledTimes(1);
    expect(steamProtocol.disconnect).toHaveBeenCalledTimes(1);
  });

  it("starts playing and kicks existing playing sessions when blocked", async () => {
    session.playingBlocked = true;
    steamProtocol.sendWithResponse.mockResolvedValue({});
    const client = new SteamClient(options as never);

    const result = await client.startPlaying(730);

    expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientKickPlayingSession,
      eMsgRes: EMsg.k_EMsgClientPlayingSessionState,
      payload: { only_stop_game: false },
    });
    expect(tracker.track).toHaveBeenCalled();
    expect(steamProtocol.send).toHaveBeenCalledWith(
      expect.objectContaining({ eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob }),
    );
    expect(result).toEqual(["730"]);
  });

  it("starts playing without kick when not blocked", async () => {
    session.playingBlocked = false;
    const client = new SteamClient(options as never);

    await client.startPlaying(730);

    expect(steamProtocol.sendWithResponse).not.toHaveBeenCalled();
  });

  it("stops playing and sends games played data blob message", () => {
    const client = new SteamClient(options as never);

    const result = client.stopPlaying(730);

    expect(tracker.untrack).toHaveBeenCalledWith(730);
    expect(steamProtocol.send).toHaveBeenCalledWith(
      expect.objectContaining({ eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob }),
    );
    expect(result).toEqual(["730"]);
  });

  it("throws SteamClientError if logonRequest is missing access_token", async () => {
    const client = new SteamClient(options as never);

    await expect(client.logonRequest({} as never)).rejects.toMatchObject({
      message: "access_token is required",
      subsystem: "validation",
    });
  });

  it("sends logon and status messages when access token exists", async () => {
    steamProtocol.sendWithResponse.mockResolvedValue({ ok: true });
    const client = new SteamClient(options as never);

    const result = await client.logonRequest({
      access_token: "token",
    } as never);

    expect(steamProtocol.setSteamId).toHaveBeenCalledWith(76561197960265729n);
    expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith(
      expect.objectContaining({
        eMsg: EMsg.k_EMsgClientLogon,
        payload: expect.objectContaining({ access_token: "token" }),
      }),
    );
    expect(steamProtocol.send).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientChangeStatus,
      payload: { persona_state: 1 },
    });
    expect(result).toEqual({ ok: true });
  });

  it("adds custom message handlers to protocol", () => {
    const client = new SteamClient(options as never);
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
      operation: "logonRequest",
      subsystem: "protocol",
      mockFailure: (err) => {
        steamProtocol.sendWithResponse.mockRejectedValueOnce(err);
      },
      invoke: (client) => client.logonRequest({ access_token: "token" } as never),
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
      operation: "startPlaying",
      subsystem: "gameplay",
      mockFailure: (err) => {
        tracker.track.mockImplementationOnce(() => {
          throw err;
        });
      },
      invoke: (client) => client.startPlaying(730),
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
      const client = new SteamClient(options as never);

      const wrapped = await captureError(() => invoke(client));
      expect(wrapped).toBeInstanceOf(SteamClientError);
      expect(wrapped).toMatchObject({ subsystem, cause });

      const original = new SteamClientError("already wrapped", subsystem);
      mockFailure(original);
      const clientForRethrow = new SteamClient(options as never);

      const rethrown = await captureError(() => invoke(clientForRethrow));
      expect(rethrown).toBe(original);
    },
  );

  it("rejects startPlaying when not logged in or when session remains blocked after kick", async () => {
    steamProtocol.isLoggedIn.mockReturnValueOnce(false);
    const client = new SteamClient(options as never);

    await expect(client.startPlaying(730)).rejects.toMatchObject({
      message: "Not logged in",
      subsystem: "session",
    });

    session.playingBlocked = true;
    steamProtocol.sendWithResponse.mockResolvedValueOnce({ playing_blocked: true });
    await expect(client.startPlaying(730)).rejects.toMatchObject({
      message: "Playing session is still blocked by another client",
      subsystem: "gameplay",
    });
  });

  it("rolls back tracker state when startPlaying or stopPlaying send fails", async () => {
    session.playingBlocked = false;
    steamProtocol.send.mockImplementationOnce(() => {
      throw new Error("send failed");
    });
    const client = new SteamClient(options as never);

    await expect(client.startPlaying(730)).rejects.toThrow("Failed to start playing");
    expect(tracker.untrack).toHaveBeenCalledWith(730);

    steamProtocol.send.mockImplementationOnce(() => {
      throw new Error("send failed");
    });
    expect(() => client.stopPlaying(730)).toThrow("Failed to stop playing");
    expect(tracker.restore).toHaveBeenCalled();
  });

  it("discovers CM server on connect when steamCM is omitted and refreshes cache after logon", async () => {
    const discoveredCM = { host: "discovered.steam.net", port: 27019 };
    const cmDiscovery = {
      resolve: vi.fn().mockResolvedValue(discoveredCM),
      refresh: vi.fn().mockResolvedValue([discoveredCM]),
    };

    const client = new SteamClient(
      { timeout: 5000, proxy: { protocol: "socks5", host: "127.0.0.1", port: 1080 } },
      { cmDiscovery: cmDiscovery as never },
    );

    await client.connect();
    expect(cmDiscovery.resolve).toHaveBeenCalledWith({
      proxy: { protocol: "socks5", host: "127.0.0.1", port: 1080 },
      timeout: 5000,
    });
    expect(steamProtocol.connect).toHaveBeenCalledOnce();

    steamProtocol.sendWithResponse.mockResolvedValueOnce({ eresult: 1, cell_id: 99 });
    await client.logonRequest({ access_token: "token" });

    expect(cmDiscovery.refresh).toHaveBeenCalledWith({
      proxy: { protocol: "socks5", host: "127.0.0.1", port: 1080 },
      timeout: 5000,
      cellId: 99,
    });
  });

  it("supports custom personaState or skipping ClientChangeStatus on logonRequest, and propagates SteamProtocolEResultError", async () => {
    steamProtocol.sendWithResponse.mockResolvedValue({ eresult: 1 });
    const client = new SteamClient(options as never);

    await client.logonRequest({ access_token: "token" }, { personaState: 7 });
    expect(steamProtocol.send).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientChangeStatus,
      payload: { persona_state: 7 },
    });

    vi.clearAllMocks();
    steamProtocol.sendWithResponse.mockResolvedValue({ eresult: 1 });
    await client.logonRequest({ access_token: "token" }, { personaState: null });
    expect(steamProtocol.send).not.toHaveBeenCalledWith(
      expect.objectContaining({ eMsg: EMsg.k_EMsgClientChangeStatus }),
    );

    const eresultError = new SteamProtocolEResultError({
      protoName: "CMsgClientLogOnResponse",
      eresultCode: 5,
    });
    steamProtocol.sendWithResponse.mockRejectedValueOnce(eresultError);
    await expect(client.logonRequest({ access_token: "token" })).rejects.toBe(eresultError);
  });

  it("resets client state when k_EMsgClientLoggedOff is handled", () => {
    new SteamClient(options as never);
    const registeredHandlers = steamProtocol.addMessageHandler.mock.calls[0] as {
      canHandle?: (msg: { eMsg: EMsg }) => boolean;
      handle?: (msg: { eMsg: EMsg }) => unknown;
    }[];
    const loggedOffHandler = registeredHandlers.find(
      (h) =>
        typeof h?.canHandle === "function" && h.canHandle({ eMsg: EMsg.k_EMsgClientLoggedOff }),
    );
    expect(loggedOffHandler).toBeDefined();

    session.playingBlocked = false;
    loggedOffHandler?.handle?.({ eMsg: EMsg.k_EMsgClientLoggedOff });

    expect(tracker.clear).toHaveBeenCalled();
    expect(session.playingBlocked).toBe(true);
  });
});
