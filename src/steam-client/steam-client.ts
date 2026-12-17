import { EMsg, EResult, type SteamProtos } from "@/common/steam-language";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { jwtToJson } from "@/common/utils";
import type { ConnectionOptions } from "@/connection/types";
import type CMServerDiscovery from "@/steam-client/cm-discovery";
import { defaultCMDiscovery } from "@/steam-client/cm-discovery";
import initiateServices, { type Services } from "@/steam-client/services";
import { buildClientLogonPayload } from "@/steam-client/services/utils";
import SteamProtoConstants from "@/steam-protocol/constants";
import { SteamProtocolEResultError } from "@/steam-protocol/error";
import ProtoManager from "@/steam-protocol/proto-manager";
import SteamProtocol from "@/steam-protocol/steam-protocol";
import type { MsgHandler } from "@/steam-protocol/types";
import SteamClientError from "./error";
import GamesPlayedTracker from "./games-played-tracker";
import ClientPlayingSessionState from "./message-handlers/ClientPlayingSessionState";
import SessionManager from "./session-manager";
import type { LogonRequestOptions, SteamClientEvents, SteamClientOptions } from "./types";

/**
 * Optional dependency overrides injected into a {@link SteamClient} instance.
 *
 * Primarily used to share heavyweight or stateful resources across multiple client
 * instances (e.g. a bot farm running many accounts in one process) or to inject
 * custom/mocked dependencies in tests.
 */
export interface SteamClientContext {
  /**
   * Optional protobuf registry override.
   *
   * Parsed protobuf schemas are cached and shared across `ProtoManager` instances per
   * namespace automatically. Pass a shared `ProtoManager` if you also want to share the
   * manager wrapper and its `MessageParser` instance (or pass a custom one for tests).
   */
  protos?: ProtoManager;

  /**
   * Event emitter for client, protocol, and authentication lifecycle events
   * (`"steam-messages"`, `"steam-message-error"`, `"disconnected"`, `"authentication-qr"`,
   * `"authentication-2fa-required"`).
   *
   * When omitted, a dedicated `TypedEventEmitter` is created for this client. Pass an
   * external emitter if you want to attach listeners before construction or route events
   * through a shared bus.
   */
  emitter?: TypedEventEmitter<SteamClientEvents>;

  /**
   * CM server discovery coordinator used when `options.steamCM` is omitted.
   *
   * Defaults to the process-wide `defaultCMDiscovery` singleton (which caches the top-5
   * WebSocket CMs per direct/proxy scope and deduplicates concurrent refreshes). Pass a
   * custom instance to isolate CM caches, customize cache size, or inject a custom fetcher.
   */
  cmDiscovery?: CMServerDiscovery;
}

/**
 * High-level Steam client managing connection lifecycle, CM server discovery,
 * authentication, logon, game-playing state, and Steam protocol services.
 */
export default class SteamClient {
  private readonly gamesPlayedTracker: GamesPlayedTracker;
  private readonly protos: ProtoManager;
  private readonly steamProtocol: SteamProtocol;
  private readonly session: SessionManager;
  private readonly cmDiscovery: CMServerDiscovery;
  private readonly options: SteamClientOptions;
  private readonly resolvedConnectionOptions: ConnectionOptions;
  private recentReauthentication = true;
  private readonly onDisconnected = () => {
    this.resetClientState();
  };
  /** Typed event emitter for protocol, session, and authentication events. */
  readonly emitter: TypedEventEmitter<SteamClientEvents>;
  /** Steam RPC service wrappers (e.g. `authentication`, `player`). */
  readonly services: Services;

  /**
   * Creates a new `SteamClient`.
   *
   * @param options Connection and proxy configuration. If `options.steamCM` is omitted,
   * a WebSocket CM server is discovered automatically on {@link connect}.
   * @param context Optional injected dependencies (`protos`, `emitter`, `cmDiscovery`)
   * for sharing resources across multiple clients or customizing behavior.
   */
  constructor(options: SteamClientOptions, context?: SteamClientContext) {
    this.options = options;
    this.cmDiscovery = context?.cmDiscovery ?? defaultCMDiscovery;
    this.resolvedConnectionOptions = {
      ...options,
      steamCM: options.steamCM ?? { host: "", port: 0 },
    };
    this.protos = context?.protos ?? new ProtoManager("steam");
    this.emitter = context?.emitter ?? new TypedEventEmitter<SteamClientEvents>();
    this.steamProtocol = new SteamProtocol(this.resolvedConnectionOptions, {
      emitter: this.emitter,
      protos: this.protos,
    });

    this.services = initiateServices(
      this.steamProtocol,
      this.emitter,
      this.logonRequest.bind(this),
    );
    this.gamesPlayedTracker = new GamesPlayedTracker();
    this.session = new SessionManager();

    this.emitter.once("disconnected", this.onDisconnected);
    this.addDefaultMsgHandlers();
  }

  /**
   * Connects to a Steam CM server.
   *
   * If `options.steamCM` was not provided, resolves a random server from the cached
   * top-5 CM list (fetching via `options.proxy` when configured) before connecting.
   *
   * @throws {SteamClientError} If CM discovery or the protocol connection fails.
   */
  async connect() {
    try {
      if (!this.options.steamCM) {
        this.resolvedConnectionOptions.steamCM = await this.cmDiscovery.resolve({
          proxy: this.options.proxy,
          timeout: this.options.timeout,
        });
      }
      return await this.steamProtocol.connect();
    } catch (err) {
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed to connect", "client", err);
    }
  }

  /**
   * Disconnects from Steam, detaches the internal disconnect listener, and resets client state.
   *
   * @throws {SteamClientError} If disconnecting the underlying protocol fails.
   */
  disconnect() {
    try {
      this.steamProtocol.disconnect();
    } catch (err) {
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed to disconnect", "client", err);
    } finally {
      this.emitter.off("disconnected", this.onDisconnected);
      this.resetClientState();
    }
  }

  /**
   * Marks one or more Steam AppIDs as currently being played.
   *
   * If another client is currently blocking gameplay on this account, kicks the other
   * playing session first before sending `CMsgClientGamesPlayedWithDataBlob`.
   *
   * @param gameId Single AppID or array of AppIDs to start playing.
   * @returns List of all currently tracked AppIDs as strings.
   * @throws {SteamClientError} If not logged in, session remains blocked, or tracking/sending fails.
   */
  async startPlaying(
    gameId: bigint | number | string | (bigint | number | string)[],
  ): Promise<string[]> {
    let tracked = false;
    try {
      if (!this.steamProtocol.isLoggedIn()) {
        throw new SteamClientError("Not logged in", "session");
      }

      // 1. kick other playing sessions
      if (this.session.playingBlocked) {
        const kickRes = await this.steamProtocol.sendWithResponse({
          eMsg: EMsg.k_EMsgClientKickPlayingSession,
          eMsgRes: EMsg.k_EMsgClientPlayingSessionState,
          payload: { only_stop_game: false },
        });
        if (kickRes?.playing_blocked) {
          throw new SteamClientError(
            "Playing session is still blocked by another client",
            "gameplay",
          );
        }
      }

      const games_played = this.gamesPlayedTracker.track(
        gameId,
        this.steamProtocol.getSession().steamId,
      );
      tracked = true;

      const payload: SteamProtos["CMsgClientGamesPlayed"] = {
        games_played,
        client_os_type: SteamProtoConstants.Win11,
        cloud_gaming_platform: 0,
        recent_reauthentication: false,
      };

      this.steamProtocol.send({ eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob, payload });

      return games_played.map((game) => String(game.game_id));
    } catch (err) {
      if (tracked) {
        this.gamesPlayedTracker.untrack(gameId);
      }
      if (err instanceof SteamClientError || err instanceof SteamProtocolEResultError) {
        throw err;
      }
      throw new SteamClientError("Failed to start playing", "gameplay", err);
    }
  }

  /**
   * Stops playing one or more tracked Steam AppIDs and updates Steam with the remaining list.
   * Restores the previous tracked state if sending fails.
   *
   * @param gameId Single AppID or array of AppIDs to stop playing.
   * @returns List of remaining tracked AppIDs as strings.
   * @throws {SteamClientError} If untracking or sending fails.
   */
  stopPlaying(gameId: bigint | number | string | (bigint | number | string)[]): string[] {
    const previousSnapshot = this.gamesPlayedTracker.getCurrentlyPlayingGames();
    let untracked = false;
    try {
      const games_played = this.gamesPlayedTracker.untrack(gameId);
      untracked = true;

      const payload: SteamProtos["CMsgClientGamesPlayed"] = {
        games_played: games_played.length > 0 ? games_played : undefined,
        client_os_type: SteamProtoConstants.Win11,
        cloud_gaming_platform: 0,
        recent_reauthentication: false,
      };

      this.steamProtocol.send({
        eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
        payload,
      });

      return games_played.map((game) => String(game.game_id));
    } catch (err) {
      if (untracked) {
        this.gamesPlayedTracker.restore(previousSnapshot);
      }
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed to stop playing", "gameplay", err);
    }
  }

  /**
   * Logs onto Steam using a refresh/access JWT (`req.access_token`), sets persona state to
   * online, and triggers a best-effort background CM cache refresh when using CM discovery.
   *
   * @param req Logon request payload (must include `access_token`).
   * @returns Steam's `CMsgClientLogOnResponse`.
   * @throws {SteamClientError} If `access_token` is missing/invalid or the logon RPC fails.
   */
  async logonRequest(
    req: SteamProtos["CMsgClientLogon"],
    logonOptions?: LogonRequestOptions,
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
    if (!req.access_token) {
      throw new SteamClientError("access_token is required", "validation");
    }

    try {
      const token = jwtToJson(req.access_token);
      if (typeof token.payload.sub !== "string" || !/^\d+$/.test(token.payload.sub)) {
        throw new SteamClientError("Invalid access_token subject (sub)", "validation");
      }
      const steamId = BigInt(token.payload.sub);
      this.steamProtocol.setSteamId(steamId);

      const res = await this.steamProtocol.sendWithResponse({
        eMsg: EMsg.k_EMsgClientLogon,
        payload: buildClientLogonPayload(req),
      });

      const personaState = logonOptions?.personaState === undefined ? 1 : logonOptions.personaState;
      if (personaState !== null) {
        this.steamProtocol.send({
          eMsg: EMsg.k_EMsgClientChangeStatus,
          payload: { persona_state: personaState },
        });
      }

      // Steam sends this message after logon
      if (this.recentReauthentication) {
        const payload: SteamProtos["CMsgClientGamesPlayed"] = {
          client_os_type: SteamProtoConstants.Win11,
          cloud_gaming_platform: 0,
          recent_reauthentication: this.recentReauthentication,
        };
        this.steamProtocol.send({ eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob, payload });
        this.recentReauthentication = false;
      }

      // Refresh top-5 CM cache in the background after a successful logon when using CM discovery.
      if (!this.options.steamCM && (res.eresult === undefined || res.eresult === EResult.OK)) {
        void this.cmDiscovery
          .refresh({
            proxy: this.options.proxy,
            timeout: this.options.timeout,
            cellId: res.cell_id,
          })
          .catch(() => {
            // Best-effort refresh; never fail logon on transient directory errors.
          });
      }

      return res;
    } catch (err) {
      if (err instanceof SteamClientError || err instanceof SteamProtocolEResultError) {
        throw err;
      }
      throw new SteamClientError("Failed logon request", "protocol", err);
    }
  }

  /**
   * Registers one or more custom Steam protocol message handlers on the active protocol pipeline.
   *
   * @throws {SteamClientError} If registering the handler(s) fails.
   */
  addMsgHandler(...msgHandler: MsgHandler[]) {
    try {
      this.steamProtocol.addMessageHandler(...msgHandler);
    } catch (err) {
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed to add message handler", "client", err);
    }
  }

  private addDefaultMsgHandlers() {
    const loggedOffHandler: MsgHandler = {
      canHandle: (message) => message.eMsg === EMsg.k_EMsgClientLoggedOff,
      handle: () => {
        this.resetClientState();
        return undefined;
      },
    };
    this.addMsgHandler(
      new ClientPlayingSessionState(this.session, this.gamesPlayedTracker),
      loggedOffHandler,
    );
  }

  private resetClientState() {
    this.gamesPlayedTracker.clear();
    this.session.playingBlocked = true;
    this.recentReauthentication = true;
  }
}
