import { EMsg, EResult, type SteamProtos } from "@/common/steam-language";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { jwtToJson } from "@/common/utils";
import type { ConnectionOptions } from "@/connection/types";
import type CMServerDiscovery from "@/steam-client/cm-discovery";
import { defaultCMDiscovery } from "@/steam-client/cm-discovery";
import initiateServices, { type Services } from "@/steam-client/services";
import SteamProtoConstants from "@/steam-protocol/constants";
import ProtoManager from "@/steam-protocol/proto-manager";
import SteamProtocol from "@/steam-protocol/steam-protocol";
import type { MsgHandler } from "@/steam-protocol/types";
import SteamClientError from "./error";
import GamesPlayedTracker from "./games-played-tracker";
import ClientPlayingSessionState from "./message-handlers/ClientPlayingSessionState";
import SessionManager from "./session-manager";
import type { SteamClientEvents, SteamClientOptions } from "./types";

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
  readonly emitter: TypedEventEmitter<SteamClientEvents>;
  readonly services: Services;

  constructor(
    options: SteamClientOptions,
    context?: {
      protos?: ProtoManager;
      emitter?: TypedEventEmitter<SteamClientEvents>;
      cmDiscovery?: CMServerDiscovery;
    },
  ) {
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
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed to start playing", "gameplay", err);
    }
  }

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

  async logonRequest(
    req: SteamProtos["CMsgClientLogon"],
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
        payload: {
          protocol_version: SteamProtoConstants.ProtocolVersion,
          cell_id: 4294967295,
          client_package_version: 1751405894,
          client_language: "english",
          client_os_type: SteamProtoConstants.Win11,
          should_remember_password: true,
          qos_level: 2,
          supports_rate_limit_response: true,
          priority_reason: 11,
          ...req,
        },
      });

      this.steamProtocol.send({
        eMsg: EMsg.k_EMsgClientChangeStatus,
        payload: { persona_state: 1 },
      });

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
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed logon request", "protocol", err);
    }
  }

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
    this.addMsgHandler(new ClientPlayingSessionState(this.session));
  }

  private resetClientState() {
    this.gamesPlayedTracker.clear();
    this.session.playingBlocked = true;
    this.recentReauthentication = true;
  }
}
