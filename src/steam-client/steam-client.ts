import { EMsg, EResult, type SteamProtos } from "@/common/steam-language";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import type { ConnectionOptions, DisconnectMsg, SteamCMServer } from "@/connection/types";
import type CMServerDiscovery from "@/steam-client/cm-discovery";
import { defaultCMDiscovery } from "@/steam-client/cm-discovery";
import type ConnectionCoordinator from "@/steam-client/connection-coordinator";
import {
  type CoordinatorPermit,
  defaultConnectionCoordinator,
} from "@/steam-client/connection-coordinator";
import SteamClientError from "@/steam-client/error";
import {
  classifyFailure,
  classifyLoggedOffEResult,
  type FailureCategory,
} from "@/steam-client/failure-classifier";
import GamesPlayedTracker from "@/steam-client/games-played-tracker";
import {
  authenticateWithCredentials,
  authenticateWithQr,
  extractSteamIdFromRefreshToken,
} from "@/steam-client/login-flow";
import ClientPlayingSessionState from "@/steam-client/message-handlers/ClientPlayingSessionState";
import initiateServices, { type Services } from "@/steam-client/services";
import { buildClientLogonPayload } from "@/steam-client/services/utils";
import SessionManager from "@/steam-client/session-manager";
import type {
  ClientState,
  LoginCredentials,
  LoginOptions,
  LoginResult,
  ReconnectOptions,
  SteamClientEvents,
  SteamClientOptions,
  WaitForMessageOptions,
} from "@/steam-client/types";
import SteamProtoConstants from "@/steam-protocol/constants";
import { SteamProtocolEResultError } from "@/steam-protocol/error";
import ProtoManager from "@/steam-protocol/proto-manager";
import SteamProtocol from "@/steam-protocol/steam-protocol";
import type {
  MsgHandler,
  SteamMessageName,
  SteamMessagesByName,
  SteamProtocolEvents,
} from "@/steam-protocol/types";

export interface SteamClientContext {
  protos?: ProtoManager;
  cmDiscovery?: CMServerDiscovery;
  coordinator?: ConnectionCoordinator;
}

type ResolvedReconnectConfig = {
  enabled: boolean;
  maxAttempts: number;
  baseDelayMs: number;
  maxDelayMs: number;
  restorePersonaState: boolean;
  restoreGamesPlayed: boolean;
  tokenProvider?: () => Promise<string> | string;
};

type SavedReconnectSession = {
  refreshToken?: string;
  machineName?: string;
  machineId?: Buffer;
  personaState: number | null;
  logonOverrides?: Partial<SteamProtos["CMsgClientLogon"]>;
};

const MAX_CM_ROTATION_ATTEMPTS = 2;

const resolveReconnectConfig = (option?: boolean | ReconnectOptions): ResolvedReconnectConfig => {
  if (option === false) {
    return {
      enabled: false,
      maxAttempts: 0,
      baseDelayMs: 1_000,
      maxDelayMs: 30_000,
      restorePersonaState: false,
      restoreGamesPlayed: false,
    };
  }
  const opts = typeof option === "object" && option !== null ? option : {};
  return {
    enabled: opts.enabled ?? true,
    maxAttempts: opts.maxAttempts ?? Number.POSITIVE_INFINITY,
    baseDelayMs: Math.max(50, opts.baseDelayMs ?? 1_000),
    maxDelayMs: Math.max(100, opts.maxDelayMs ?? 30_000),
    restorePersonaState: opts.restorePersonaState ?? true,
    restoreGamesPlayed: opts.restoreGamesPlayed ?? true,
    tokenProvider: opts.tokenProvider,
  };
};

const mapCategoryToOutcome = (
  category: FailureCategory,
): "infra_failure" | "cm_failure" | "rate_limit" | "neutral" => {
  switch (category) {
    case "infra":
      return "infra_failure";
    case "cm_rotate":
      return "cm_failure";
    case "rate_limit":
      return "rate_limit";
    case "fatal":
    case "cancelled":
      return "neutral";
  }
};

const sleepWithSignal = (ms: number, signal: AbortSignal): Promise<void> => {
  if (ms <= 0 || signal.aborted) {
    return Promise.resolve();
  }
  return new Promise<void>((resolve) => {
    const onAbort = () => {
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    timer.unref?.();
    signal.addEventListener("abort", onAbort, { once: true });
  });
};

/**
 * Reusable high-level Steam client managing transport, CM discovery, shared outage coordination,
 * authentication, unified login/logon, gameplay tracking, and opt-out automatic reconnection.
 */
export default class SteamClient extends TypedEventEmitter<SteamClientEvents> {
  private readonly options: SteamClientOptions;
  private readonly resolvedConnectionOptions: ConnectionOptions;
  private readonly cmDiscovery: CMServerDiscovery;
  private readonly coordinator: ConnectionCoordinator;
  private readonly reconnectConfig: ResolvedReconnectConfig;
  private readonly protos: ProtoManager;
  private readonly steamProtocol: SteamProtocol;
  private readonly gamesPlayedTracker: GamesPlayedTracker;
  private readonly session: SessionManager;

  private _state: ClientState = "disconnected";
  private recentReauthentication = true;
  private loginLock = false;
  private manualDisconnect = false;
  private lastCellId?: number;
  private savedReconnectSession?: SavedReconnectSession;
  private pendingGamesToRestore?: bigint[];
  private reconnectAbortController?: AbortController;
  private reconnectLoopPromise?: Promise<void>;

  /** Steam RPC service wrappers (e.g. `authentication`, `player`, `store`). */
  readonly services: Services;

  constructor(options: SteamClientOptions, context?: SteamClientContext) {
    super();
    this.options = options;
    this.cmDiscovery = context?.cmDiscovery ?? defaultCMDiscovery;
    this.coordinator = context?.coordinator ?? defaultConnectionCoordinator;
    this.reconnectConfig = resolveReconnectConfig(options.reconnect);
    this.resolvedConnectionOptions = {
      ...options,
      steamCM: options.steamCM ?? { host: "", port: 0 },
    };
    this.protos = context?.protos ?? new ProtoManager("steam");
    this.steamProtocol = new SteamProtocol(
      this.resolvedConnectionOptions,
      {
        emitter: this as unknown as TypedEventEmitter<SteamProtocolEvents>,
        protos: this.protos,
      },
      {
        onDisconnected: (msg) => this.handleUnexpectedDisconnect(msg),
      },
    );

    this.services = initiateServices(this.steamProtocol);
    this.gamesPlayedTracker = new GamesPlayedTracker();
    this.session = new SessionManager();

    this.addDefaultMsgHandlers();
  }

  /** Current high-level lifecycle state of this `SteamClient`. */
  get state(): ClientState {
    return this._state;
  }

  /** Whether the underlying protocol transport is currently connected or connecting. */
  get isConnected(): boolean {
    return (
      this._state === "connected" ||
      this._state === "loggingIn" ||
      this._state === "loggedIn" ||
      this.steamProtocol.hasActiveConnection()
    );
  }

  /** Whether an authenticated Steam session is currently active. */
  get isLoggedIn(): boolean {
    return this._state === "loggedIn" && this.steamProtocol.isLoggedIn();
  }

  /** Authenticated 64-bit SteamID for the current session (`0n` when not logged in). */
  get steamId(): bigint {
    return this.steamProtocol.getSession().steamId;
  }

  /** Currently tracked AppIDs being played as strings. */
  get playingGames(): string[] {
    return this.gamesPlayedTracker.getCurrentlyPlayingGames().map((entry) => String(entry.game_id));
  }

  /** Whether playing is currently blocked by another logged-in client on this account. */
  get playingBlocked(): boolean {
    return this.session.playingBlocked;
  }

  /**
   * Connects to a Steam CM server through the shared CM health discovery and outage coordinator.
   * Safe to call again on the same instance after disconnects or failures.
   *
   * @throws {SteamClientError} If CM discovery or the protocol connection fails.
   */
  async connect(signal?: AbortSignal): Promise<void> {
    this.manualDisconnect = false;
    this.cancelReconnectLoop();

    if (this.steamProtocol.hasActiveConnection()) {
      return await this.steamProtocol.connect();
    }

    this.setState("connecting", "connect requested");

    try {
      await this.connectWithCoordinator({ signal });
      this.setState("connected", "transport ready");
    } catch (err) {
      this.bestEffortProtocolCleanup();
      this.resetClientState();
      this.setState("disconnected", err instanceof Error ? err.message : "connection failed");
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed to connect", "client", err);
    }
  }

  /**
   * Disconnects from Steam, cancels any active or queued auto-reconnect attempt, clears
   * retained reconnect session data, and transitions state to `"disconnected"`.
   *
   * @throws {SteamClientError} If disconnecting the underlying protocol fails.
   */
  disconnect(): void {
    this.manualDisconnect = true;
    this.cancelReconnectLoop();
    this.clearReconnectSession();

    try {
      this.steamProtocol.disconnect();
    } catch (err) {
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed to disconnect", "client", err);
    } finally {
      this.resetClientState();
      this.setState("disconnected", "manual disconnect");
    }
  }

  /**
   * Authenticates (if needed) and logs onto Steam using one unified entrypoint.
   *
   * Supports refresh-token, QR code, and credential + Steam Guard flows, returning both
   * Steam's `CMsgClientLogOnResponse` and any newly issued auth tokens.
   *
   * @throws {SteamClientError | SteamProtocolEResultError} If validation, auth, or logon fails.
   */
  async login(credentials: LoginCredentials, options?: LoginOptions): Promise<LoginResult> {
    if (options?.signal?.aborted) {
      throw new SteamClientError("Login cancelled", "session", options.signal.reason);
    }
    if (this.loginLock) {
      throw new SteamClientError("There's an ongoing login request.", "session");
    }

    this.manualDisconnect = false;
    this.loginLock = true;
    const previousState = this._state;
    this.setState("loggingIn", "login started");

    const disconnectController = new AbortController();
    let disconnectedDuringLogin = false;
    const onDisconnectAbort = () => {
      disconnectedDuringLogin = true;
      disconnectController.abort(new SteamClientError("Disconnected while logging in", "session"));
    };
    this.once("disconnected", onDisconnectAbort);

    const pollSignal = options?.signal
      ? AbortSignal.any([options.signal, disconnectController.signal])
      : disconnectController.signal;

    try {
      if ("refreshToken" in credentials) {
        if (!credentials.refreshToken) {
          throw new SteamClientError("refreshToken is required", "validation");
        }
        const steamId = extractSteamIdFromRefreshToken(credentials.refreshToken);
        const logon = await this.performLogonWithRotation(
          steamId,
          {
            access_token: credentials.refreshToken,
            ...(credentials.machineName !== undefined
              ? { machine_name: credentials.machineName }
              : {}),
            ...(credentials.machineId !== undefined ? { machine_id: credentials.machineId } : {}),
            ...(options?.logonOverrides ?? {}),
          },
          options,
        );

        this.captureReconnectSession({
          refreshToken: credentials.refreshToken,
          machineName: credentials.machineName,
          machineId: credentials.machineId,
          personaState: options?.personaState === undefined ? 1 : options.personaState,
          logonOverrides: options?.logonOverrides,
        });
        this.setState("loggedIn", "login succeeded");
        return { logon };
      }

      const authSession =
        "qr" in credentials
          ? await authenticateWithQr(this.services.authentication, credentials, pollSignal, options)
          : await authenticateWithCredentials(
              this.services.authentication,
              credentials,
              pollSignal,
              options,
            );

      const logon = await this.performLogonWithRotation(
        authSession.steamId,
        {
          machine_name: authSession.machineName,
          machine_id: authSession.machineId,
          access_token: authSession.tokens.refreshToken,
          ...(options?.logonOverrides ?? {}),
        },
        options,
      );

      this.captureReconnectSession({
        refreshToken: authSession.tokens.refreshToken,
        machineName: authSession.machineName,
        machineId: authSession.machineId,
        personaState: options?.personaState === undefined ? 1 : options.personaState,
        logonOverrides: options?.logonOverrides,
      });
      this.setState("loggedIn", "login succeeded");
      return { logon, tokens: authSession.tokens };
    } catch (err) {
      if (this._state === "loggingIn") {
        const nextState =
          disconnectedDuringLogin || !this.steamProtocol.hasActiveConnection()
            ? "disconnected"
            : previousState === "connected"
              ? "connected"
              : "disconnected";
        this.setState(nextState, err instanceof Error ? err.message : "login failed");
      }

      if (err instanceof SteamClientError || err instanceof SteamProtocolEResultError) {
        throw err;
      }
      throw new SteamClientError("Failed to login", "services", err);
    } finally {
      this.off("disconnected", onDisconnectAbort);
      this.loginLock = false;
    }
  }

  /**
   * Waits for the next incoming Steam message matching `msgName` (and optional `filter`).
   * Rejects immediately if the client disconnects, times out, or `signal` aborts.
   */
  waitForMessage<K extends SteamMessageName>(
    msgName: K,
    options?: WaitForMessageOptions<SteamMessagesByName[K]>,
  ): Promise<SteamMessagesByName[K]> {
    if (options?.signal?.aborted) {
      return Promise.reject(
        new SteamClientError(`Waiting for ${msgName} cancelled`, "client", options.signal.reason),
      );
    }

    if (
      options?.timeoutMs !== undefined &&
      (typeof options.timeoutMs !== "number" ||
        !Number.isFinite(options.timeoutMs) ||
        options.timeoutMs <= 0)
    ) {
      return Promise.reject(
        new SteamClientError("timeoutMs must be a positive finite number", "validation"),
      );
    }

    return new Promise<SteamMessagesByName[K]>((resolve, reject) => {
      let timer: NodeJS.Timeout | undefined;

      const cleanup = () => {
        if (timer) {
          clearTimeout(timer);
        }
        this.off(msgName, onMessage);
        this.off("disconnected", onDisconnected);
        options?.signal?.removeEventListener("abort", onAbort);
      };

      const onMessage = ((message: SteamMessagesByName[K]) => {
        try {
          if (options?.filter && !options.filter(message)) {
            return;
          }
        } catch (err) {
          cleanup();
          reject(
            err instanceof SteamClientError
              ? err
              : new SteamClientError(`Filter failed while waiting for ${msgName}`, "client", err),
          );
          return;
        }

        cleanup();
        resolve(message);
      }) as SteamClientEvents[K];

      const onDisconnected = (msg: DisconnectMsg) => {
        cleanup();
        reject(
          new SteamClientError(`Disconnected while waiting for ${msgName}`, "session", msg.error),
        );
      };

      const onAbort = () => {
        cleanup();
        reject(
          new SteamClientError(
            `Waiting for ${msgName} cancelled`,
            "client",
            options?.signal?.reason,
          ),
        );
      };

      if (options?.timeoutMs !== undefined) {
        timer = setTimeout(() => {
          cleanup();
          reject(
            new SteamClientError(
              `Timed out waiting for ${msgName} after ${options.timeoutMs}ms`,
              "client",
            ),
          );
        }, options.timeoutMs);
        timer.unref?.();
      }

      options?.signal?.addEventListener("abort", onAbort, { once: true });
      this.on(msgName, onMessage);
      this.once("disconnected", onDisconnected);
    });
  }

  /**
   * Marks one or more Steam AppIDs as currently being played.
   */
  async startPlaying(
    gameId: bigint | number | string | (bigint | number | string)[],
  ): Promise<string[]> {
    let tracked = false;
    try {
      if (!this.steamProtocol.isLoggedIn()) {
        throw new SteamClientError("Not logged in", "session");
      }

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
   * Registers one or more custom Steam protocol message handlers on the protocol pipeline.
   * Registered handlers survive reconnects automatically.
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

  private async connectWithCoordinator(opts?: {
    signal?: AbortSignal;
    excludeCM?: SteamCMServer;
    existingPermit?: CoordinatorPermit;
  }): Promise<SteamCMServer | undefined> {
    const permit =
      opts?.existingPermit ??
      (await this.coordinator.acquire({
        proxy: this.options.proxy,
        signal: opts?.signal,
        phase: "connect",
      }));

    let targetCM: SteamCMServer | undefined = this.options.steamCM;

    try {
      if (!this.options.steamCM) {
        targetCM = await this.cmDiscovery.resolve({
          proxy: this.options.proxy,
          timeout: this.options.timeout,
          cellId: this.lastCellId,
          exclude: opts?.excludeCM,
        });
        this.resolvedConnectionOptions.steamCM = targetCM;
        await this.steamProtocol.connect({ steamCM: targetCM });
      } else {
        this.resolvedConnectionOptions.steamCM = this.options.steamCM;
        await this.steamProtocol.connect();
      }

      if (targetCM && !this.options.steamCM) {
        this.cmDiscovery.markSuccess(targetCM, this.options.proxy);
      }
      permit.reportOutcome("connect", "success");
      return targetCM;
    } catch (err) {
      if (targetCM && !this.options.steamCM) {
        this.cmDiscovery.markFailure(targetCM, this.options.proxy);
      }
      const category = classifyFailure(err);
      permit.reportOutcome("connect", mapCategoryToOutcome(category));
      throw err;
    } finally {
      if (!opts?.existingPermit) {
        permit.release();
      }
    }
  }

  private async performLogonWithRotation(
    steamId: bigint,
    req: SteamProtos["CMsgClientLogon"],
    options?: LoginOptions,
    existingPermit?: CoordinatorPermit,
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
    const canRotateCM = !this.options.steamCM && !existingPermit;
    const maxAttempts = canRotateCM ? MAX_CM_ROTATION_ATTEMPTS : 1;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        return await this.performSingleLogon(steamId, req, options, existingPermit);
      } catch (err) {
        const category = classifyFailure(err);
        if (!canRotateCM || category !== "cm_rotate" || attempt + 1 >= maxAttempts) {
          throw err;
        }

        const failedCM = this.resolvedConnectionOptions.steamCM;
        this.bestEffortProtocolCleanup();
        this.resetClientState();
        await this.connectWithCoordinator({
          signal: options?.signal,
          excludeCM: failedCM,
        });
      }
    }

    throw new SteamClientError("Failed to login", "services");
  }

  private async performSingleLogon(
    steamId: bigint,
    req: SteamProtos["CMsgClientLogon"],
    options?: LoginOptions,
    existingPermit?: CoordinatorPermit,
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
    const permit =
      existingPermit ??
      (await this.coordinator.acquire({
        proxy: this.options.proxy,
        signal: options?.signal,
        phase: "logon",
      }));

    try {
      this.steamProtocol.setSteamId(steamId);

      const logonReq = {
        eMsg: EMsg.k_EMsgClientLogon,
        payload: buildClientLogonPayload(req),
      };
      const res = options?.signal
        ? await this.steamProtocol.sendWithResponse(logonReq, { signal: options.signal })
        : await this.steamProtocol.sendWithResponse(logonReq);

      const currentCM = this.resolvedConnectionOptions.steamCM;
      if (currentCM?.host && currentCM.port > 0 && !this.options.steamCM) {
        this.cmDiscovery.markSuccess(currentCM, this.options.proxy);
      }
      permit.reportOutcome("logon", "success");

      if (typeof res.cell_id === "number") {
        this.lastCellId = res.cell_id;
      }

      const personaState = options?.personaState === undefined ? 1 : options.personaState;
      if (personaState !== null) {
        this.steamProtocol.send({
          eMsg: EMsg.k_EMsgClientChangeStatus,
          payload: { persona_state: personaState },
        });
      }

      if (this.recentReauthentication) {
        const payload: SteamProtos["CMsgClientGamesPlayed"] = {
          client_os_type: SteamProtoConstants.Win11,
          cloud_gaming_platform: 0,
          recent_reauthentication: this.recentReauthentication,
        };
        this.steamProtocol.send({ eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob, payload });
        this.recentReauthentication = false;
      }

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
      const currentCM = this.resolvedConnectionOptions.steamCM;
      const category = classifyFailure(err);
      if (
        (category === "infra" || category === "cm_rotate") &&
        currentCM?.host &&
        currentCM.port > 0 &&
        !this.options.steamCM
      ) {
        this.cmDiscovery.markFailure(currentCM, this.options.proxy);
      }
      permit.reportOutcome("logon", mapCategoryToOutcome(category));
      throw err;
    } finally {
      if (!existingPermit) {
        permit.release();
      }
    }
  }

  private addDefaultMsgHandlers() {
    const loggedOffHandler: MsgHandler = {
      canHandle: (message) => message.eMsg === EMsg.k_EMsgClientLoggedOff,
      handle: (message) => {
        const body =
          "body" in message && message.body && typeof message.body === "object"
            ? (message.body as SteamProtos["CMsgClientLoggedOff"])
            : {};

        this.handleLoggedOffMessage(body);
        return undefined;
      },
    };
    const playingSessionStateHandler = new ClientPlayingSessionState(
      this.session,
      this.gamesPlayedTracker,
    );
    const wrappedPlayingHandler: MsgHandler = {
      canHandle: (message) => playingSessionStateHandler.canHandle(message),
      handle: (message) => {
        const res = playingSessionStateHandler.handle(message);
        if (this.session.playingBlocked) {
          // Remote client explicitly took over gameplay: never fight it on reconnect.
          this.pendingGamesToRestore = undefined;
        }
        return res;
      },
    };

    this.addMsgHandler(wrappedPlayingHandler, loggedOffHandler);
  }

  private handleLoggedOffMessage(body: SteamProtos["CMsgClientLoggedOff"]): void {
    const category = classifyLoggedOffEResult(body.eresult);

    if (category === "infra" || category === "cm_rotate") {
      this.coordinator.recordOutageSignal(
        this.options.proxy,
        "logon",
        category === "cm_rotate" ? "cm_failure" : "infra_failure",
        this.options.steamCM ? undefined : this.resolvedConnectionOptions.steamCM,
      );
      this.snapshotGamesForReconnect();
    }

    this.resetClientState();
    this.emit("loggedOff", body);

    if (category === "fatal") {
      this.clearReconnectSession();
      if (this.steamProtocol.hasActiveConnection()) {
        this.setState("connected", `loggedOff fatal (${body.eresult ?? "unknown"})`);
      } else {
        this.setState("disconnected", `loggedOff fatal (${body.eresult ?? "unknown"})`);
      }
      return;
    }

    if (this.canAutoReconnect() && !this.reconnectLoopPromise) {
      // Tear down the stale logged-off transport cleanly and transition straight into reconnect.
      this.bestEffortProtocolCleanup();
      this.startReconnectLoop(`loggedOff (${body.eresult ?? "transient"})`);
      return;
    }

    if (this.steamProtocol.hasActiveConnection()) {
      this.setState("connected", `loggedOff (${body.eresult ?? "unknown"})`);
    } else {
      this.setState("disconnected", `loggedOff (${body.eresult ?? "unknown"})`);
    }
  }

  private handleUnexpectedDisconnect(msg?: DisconnectMsg): void {
    // Only record infra signal & snapshot if we weren't already tearing down manually or during login.
    const wasReconnecting = Boolean(this.reconnectLoopPromise);
    if (!this.manualDisconnect && !wasReconnecting && !this.loginLock) {
      this.snapshotGamesForReconnect();
      if (this.canAutoReconnect()) {
        const currentCM = this.resolvedConnectionOptions.steamCM;
        if (!this.options.steamCM && currentCM?.host && currentCM.port > 0) {
          this.cmDiscovery.markFailure(currentCM, this.options.proxy);
        }
        this.coordinator.recordOutageSignal(
          this.options.proxy,
          this._state === "loggedIn" ? "logon" : "connect",
          "infra_failure",
          this.options.steamCM ? undefined : currentCM,
        );
      }
    }

    this.resetClientState();

    if (!this.manualDisconnect && !wasReconnecting && !this.loginLock && this.canAutoReconnect()) {
      this.startReconnectLoop(msg?.error?.message ?? "unexpected disconnect");
      return;
    }

    if (!wasReconnecting) {
      this.setState("disconnected", msg?.error?.message ?? "disconnected");
    }
  }

  private canAutoReconnect(): boolean {
    if (!this.reconnectConfig.enabled || this.manualDisconnect) {
      return false;
    }
    return Boolean(this.savedReconnectSession?.refreshToken || this.reconnectConfig.tokenProvider);
  }

  private captureReconnectSession(session: SavedReconnectSession): void {
    if (!this.reconnectConfig.enabled) {
      return;
    }
    this.savedReconnectSession = session;
  }

  private clearReconnectSession(): void {
    this.savedReconnectSession = undefined;
    this.pendingGamesToRestore = undefined;
  }

  private snapshotGamesForReconnect(): void {
    if (!this.reconnectConfig.enabled || !this.reconnectConfig.restoreGamesPlayed) {
      return;
    }
    if (this.session.playingBlocked) {
      return;
    }
    const games = this.gamesPlayedTracker
      .getCurrentlyPlayingGames()
      .map((entry) => entry.game_id)
      .filter((id): id is bigint => typeof id === "bigint");
    if (games.length > 0) {
      this.pendingGamesToRestore = games;
    }
  }

  private startReconnectLoop(reason: string): void {
    if (this.reconnectLoopPromise) {
      return;
    }
    const controller = new AbortController();
    this.reconnectAbortController = controller;
    this.setState("reconnecting", reason);

    const loop = this.runReconnectLoop(controller.signal, reason).finally(() => {
      if (this.reconnectAbortController === controller) {
        this.reconnectAbortController = undefined;
      }
      if (this.reconnectLoopPromise === loop) {
        this.reconnectLoopPromise = undefined;
      }
    });
    this.reconnectLoopPromise = loop;
  }

  private async runReconnectLoop(signal: AbortSignal, initialReason: string): Promise<void> {
    let attempt = 0;
    let lastReason = initialReason;

    while (!signal.aborted && !this.manualDisconnect) {
      attempt += 1;
      if (attempt > this.reconnectConfig.maxAttempts) {
        this.clearReconnectSession();
        this.setState("disconnected", "max reconnect attempts reached");
        this.emit(
          "reconnectFailed",
          new SteamClientError(
            `Reconnect failed after ${this.reconnectConfig.maxAttempts} attempts`,
            "session",
          ),
        );
        return;
      }

      const rawDelay = Math.min(
        this.reconnectConfig.maxDelayMs,
        this.reconnectConfig.baseDelayMs * 2 ** Math.min(attempt - 1, 5),
      );
      const delayMs = Math.floor(Math.random() * rawDelay);
      this.emit("reconnecting", { attempt, delayMs, reason: lastReason });
      await sleepWithSignal(delayMs, signal);

      if (signal.aborted || this.manualDisconnect) {
        return;
      }

      const saved = this.savedReconnectSession;
      let token = saved?.refreshToken;
      if (this.reconnectConfig.tokenProvider) {
        try {
          token = await this.reconnectConfig.tokenProvider();
        } catch (err) {
          lastReason = err instanceof Error ? err.message : "tokenProvider failed";
          const category = classifyFailure(err);
          if (category === "fatal" || attempt >= this.reconnectConfig.maxAttempts) {
            this.clearReconnectSession();
            this.setState("disconnected", lastReason);
            this.emit("reconnectFailed", err);
            return;
          }
          continue;
        }
      }

      if (!token) {
        this.clearReconnectSession();
        const err = new SteamClientError("No refresh token available for reconnect", "session");
        this.setState("disconnected", err.message);
        this.emit("reconnectFailed", err);
        return;
      }

      if (signal.aborted || this.manualDisconnect) {
        return;
      }

      let permit: CoordinatorPermit | undefined;
      let activeCM: SteamCMServer | undefined;
      try {
        permit = await this.coordinator.acquire({
          proxy: this.options.proxy,
          signal,
          phase: "logon",
        });

        activeCM = await this.connectWithCoordinator({
          signal,
          existingPermit: permit,
        });

        const steamId = extractSteamIdFromRefreshToken(token);
        const logon = await this.performSingleLogon(
          steamId,
          {
            access_token: token,
            ...(saved?.machineName !== undefined ? { machine_name: saved.machineName } : {}),
            ...(saved?.machineId !== undefined ? { machine_id: saved.machineId } : {}),
            ...(saved?.logonOverrides ?? {}),
          },
          {
            signal,
            personaState: this.reconnectConfig.restorePersonaState
              ? (saved?.personaState ?? 1)
              : null,
          },
          permit,
        );

        this.savedReconnectSession = {
          ...(saved ?? { personaState: 1 }),
          refreshToken: token,
        };
        this.setState("loggedIn", "reconnected");

        const gamesToRestore = this.pendingGamesToRestore;
        this.pendingGamesToRestore = undefined;
        if (
          this.reconnectConfig.restoreGamesPlayed &&
          gamesToRestore &&
          gamesToRestore.length > 0
        ) {
          try {
            await this.startPlaying(gamesToRestore);
          } catch {
            // Best-effort game restore; never tear down an established session on gameplay kick conflict.
          }
        }

        const loginResult: LoginResult = { logon };
        this.emit("reconnected", loginResult);
        return;
      } catch (err) {
        if (signal.aborted || this.manualDisconnect) {
          permit?.release();
          this.bestEffortProtocolCleanup();
          return;
        }

        const category = classifyFailure(err);
        if (
          activeCM &&
          !this.options.steamCM &&
          (category === "infra" || category === "cm_rotate")
        ) {
          this.cmDiscovery.markFailure(activeCM, this.options.proxy);
        }
        permit?.reportOutcome("logon", mapCategoryToOutcome(category));
        permit?.release();
        this.bestEffortProtocolCleanup();
        this.resetClientState();

        lastReason = err instanceof Error ? err.message : "reconnect error";

        if (
          category === "fatal" ||
          category === "cancelled" ||
          attempt >= this.reconnectConfig.maxAttempts
        ) {
          this.clearReconnectSession();
          this.setState("disconnected", lastReason);
          this.emit("reconnectFailed", err);
          return;
        }
      }
    }
  }

  private cancelReconnectLoop(): void {
    if (this.reconnectAbortController) {
      this.reconnectAbortController.abort();
      this.reconnectAbortController = undefined;
    }
    this.reconnectLoopPromise = undefined;
  }

  private bestEffortProtocolCleanup(): void {
    try {
      this.steamProtocol.disconnect();
    } catch {
      // Best-effort cleanup of half-opened/stale connection resources.
    }
  }

  private resetClientState() {
    this.gamesPlayedTracker.clear();
    this.session.playingBlocked = true;
    this.recentReauthentication = true;
  }

  private setState(next: ClientState, reason?: string): void {
    const previous = this._state;
    if (previous === next) {
      return;
    }
    this._state = next;
    this.emit("stateChange", { previous, current: next, ...(reason ? { reason } : {}) });
  }
}
