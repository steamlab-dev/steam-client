/**
 * High-level public Steam client orchestrating CM discovery, login, reconnect/circuit-breaking, persona, games played, and services.
 */

import {
  EMsg,
  EResult,
  type ServiceCallsWithOutRes,
  type SteamProtos,
} from "@/common/steam-language";
import { ETokenRenewalType } from "@/common/steam-language/steam/enums";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { isValidWebAccessToken, jwtToJson } from "@/common/utils";
import type { ConnectionOptions, DisconnectMsg, SteamCMServer } from "@/connection/types";
import type { CMServerDiscovery } from "@/steam-client/cm-discovery";
import { defaultCMDiscovery } from "@/steam-client/cm-discovery";
import type { ConnectionCoordinator } from "@/steam-client/connection-coordinator";
import { defaultConnectionCoordinator } from "@/steam-client/connection-coordinator";
import { SteamClientError } from "@/steam-client/error";
import { classifyEResult, classifyFailure } from "@/steam-client/failure-classifier";
import { GamesPlayedTracker } from "@/steam-client/games-played-tracker";
import {
  authenticateWithCredentials,
  authenticateWithQr,
  extractSteamIdFromRefreshToken,
} from "@/steam-client/login-flow";
import { ClientPlayingSessionState } from "@/steam-client/message-handlers/client-playing-session-state";
import {
  computeReconnectDelayMs,
  resolveReconnectConfig,
  sleepWithSignal,
  toCoordinatorOutcome,
} from "@/steam-client/reconnect-helpers";
import { initiateServices } from "@/steam-client/services";
import type { Services } from "@/steam-client/services/types";
import { buildClientLogonPayload } from "@/steam-client/services/utils";
import { SessionManager } from "@/steam-client/session-manager";
import type {
  ClientState,
  CoordinatorPermit,
  GameId,
  GetWebAccessTokenOptions,
  LoginCredentials,
  LoginOptions,
  LoginResult,
  PlayGamesOptions,
  ResolvedReconnectConfig,
  SavedReconnectSession,
  SteamClientContext,
  SteamClientEvents,
  SteamClientOptions,
  WaitForMessageOptions,
} from "@/steam-client/types";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import { SteamProtocolEResultError } from "@/steam-protocol/error";
import { ProtoManager } from "@/steam-protocol/proto-manager";
import type {
  MessengerRequestOptions,
  ProtoRequestMessage,
  ProtoResponseMessage,
  ServiceCallNamesWithResponse,
  ServiceCallRequest,
  ServiceCallRequestWithResponse,
  ServiceCallResponsePayload,
} from "@/steam-protocol/senders/types";
import { SteamProtocol } from "@/steam-protocol/steam-protocol";
import type {
  MsgHandler,
  SteamMessageName,
  SteamMessagesByName,
  SteamProtocolEvents,
} from "@/steam-protocol/types";

const MAX_CM_ROTATION_ATTEMPTS = 2;
const DEFAULT_CONNECTION_TIMEOUT_MS = 15_000;

type ResolvedSteamClientOptions = SteamClientOptions & { timeout: number };

/**
 * High-level reusable Steam client managing transport, CM discovery, shared multi-client
 * outage coordination, authentication, unified logon, gameplay state, and automatic reconnect.
 */
export class SteamClient extends TypedEventEmitter<SteamClientEvents> {
  private readonly options: ResolvedSteamClientOptions;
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
  private hasAuthenticatedSession = false;
  private lastCellId?: number;
  private lastDiscoveredCellId?: number;
  private savedReconnectSession?: SavedReconnectSession;
  private currentRefreshToken?: string;
  private cachedWebAccessToken?: string;
  private webAccessTokenInFlight?: Promise<string>;
  private sessionGeneration = 0;
  private pendingGamesToRestore?: bigint[];
  private reconnectAbortController?: AbortController;
  private reconnectLoopPromise?: Promise<void>;
  private activeConnectController?: AbortController;
  private activeLoginController?: AbortController;

  /** Steam RPC service wrappers (e.g. `authentication`, `player`, `store`). */
  readonly services: Services;

  constructor(options: SteamClientOptions = {}, context?: SteamClientContext) {
    super();
    const timeout = options.timeout ?? DEFAULT_CONNECTION_TIMEOUT_MS;
    this.options = { ...options, timeout };
    this.cmDiscovery = context?.cmDiscovery ?? defaultCMDiscovery;
    this.coordinator = context?.coordinator ?? defaultConnectionCoordinator;
    this.reconnectConfig = resolveReconnectConfig(options.reconnect);
    this.resolvedConnectionOptions = {
      ...this.options,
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

  /** Whether the underlying transport is currently connected or connecting. */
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

  /** Whether gameplay is currently blocked by another logged-in client on this account. */
  get playingBlocked(): boolean {
    return this.session.playingBlocked;
  }

  /** Currently configured or discovered Steam CM server (`undefined` until resolved). */
  get currentCM(): SteamCMServer | undefined {
    const cm = this.resolvedConnectionOptions.steamCM;
    return cm?.host && cm.port > 0 ? { host: cm.host, port: cm.port } : undefined;
  }

  /**
   * Connects to a Steam CM server through shared CM discovery and outage coordination.
   * Safe to call again on the same instance after disconnects or failures.
   *
   * @throws {SteamClientError} If CM discovery or the protocol connection fails.
   */
  async connect(signal?: AbortSignal): Promise<void> {
    this.manualDisconnect = false;
    this.cancelReconnectLoop();

    if (this.steamProtocol.hasActiveConnection()) {
      throw new SteamClientError("There's an active connection", "session");
    }

    this.setState("connecting", "connect requested");

    const connectController = new AbortController();
    this.activeConnectController = connectController;
    const connectSignal = signal
      ? AbortSignal.any([signal, connectController.signal])
      : connectController.signal;

    try {
      await this.connectWithCoordinator({ signal: connectSignal });
      if (connectController.signal.aborted) {
        throw new SteamClientError(
          "Connection cancelled",
          "session",
          connectController.signal.reason,
        );
      }
      this.setState("connected", "transport ready");
    } catch (err) {
      this.bestEffortProtocolCleanup();
      this.resetClientState();
      this.setState("disconnected", err instanceof Error ? err.message : "connection failed");
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed to connect", "client", err);
    } finally {
      if (this.activeConnectController === connectController) {
        this.activeConnectController = undefined;
      }
    }
  }

  /**
   * Disconnects from Steam, cancels any active or queued auto-reconnect loop, clears
   * retained reconnect session data, and transitions state to `"disconnected"`.
   *
   * @throws {SteamClientError} If disconnecting the underlying protocol fails.
   */
  disconnect(): void {
    this.manualDisconnect = true;
    this.cancelReconnectLoop();
    this.clearReconnectSession();

    const disconnectErr = new SteamClientError("Disconnected by client", "session");
    if (this.activeConnectController) {
      this.activeConnectController.abort(disconnectErr);
      this.activeConnectController = undefined;
    }
    if (this.activeLoginController) {
      this.activeLoginController.abort(disconnectErr);
      this.activeLoginController = undefined;
    }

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
    if (this.isLoggedIn) {
      throw new SteamClientError("Already logged in", "session");
    }

    this.manualDisconnect = false;
    this.cancelReconnectLoop();
    this.loginLock = true;
    const previousState = this._state;
    this.setState("loggingIn", "login started");

    const disconnectController = new AbortController();
    this.activeLoginController = disconnectController;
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
      return await this.completeLoginFlow(credentials, pollSignal, options);
    } catch (err) {
      if (this._state === "loggingIn") {
        const nextState =
          disconnectedDuringLogin ||
          disconnectController.signal.aborted ||
          !this.steamProtocol.hasActiveConnection()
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
      if (this.activeLoginController === disconnectController) {
        this.activeLoginController = undefined;
      }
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
   * Atomically replaces the currently tracked Steam AppIDs in a single protocol packet.
   * Accepts a single `GameId` or `GameId[]`; passing an empty array stops all games without checking `playingBlocked`.
   * When `playingBlocked` is true, rejects unless `options.allowKick` is `true`.
   */
  async setPlayingGames(gameId: GameId | GameId[], options?: PlayGamesOptions): Promise<string[]> {
    let previousSnapshot: ReturnType<GamesPlayedTracker["getCurrentlyPlayingGames"]> | undefined;
    try {
      if (!this.steamProtocol.isLoggedIn()) {
        throw new SteamClientError("Not logged in", "session");
      }

      const gameIds = Array.isArray(gameId) ? gameId : [gameId];
      if (gameIds.length === 0) {
        previousSnapshot = this.gamesPlayedTracker.getCurrentlyPlayingGames();
        this.gamesPlayedTracker.clear();
        this.sendGamesPlayed([]);
        return [];
      }

      await this.ensurePlayingNotBlocked(options?.allowKick ?? false);

      const steamId = this.steamProtocol.getSession().steamId;
      const snapshot = this.gamesPlayedTracker.getCurrentlyPlayingGames();
      const games_played = this.gamesPlayedTracker.replace(gameIds, steamId);
      previousSnapshot = snapshot;

      this.sendGamesPlayed(games_played);

      return games_played.map((game) => String(game.game_id));
    } catch (err) {
      if (previousSnapshot !== undefined) {
        this.gamesPlayedTracker.restore(previousSnapshot);
      }
      if (err instanceof SteamClientError || err instanceof SteamProtocolEResultError) {
        throw err;
      }
      throw new SteamClientError("Failed to set playing games", "gameplay", err);
    }
  }

  /**
   * Stops playing one or more tracked Steam AppIDs (ignoring IDs not currently playing) and
   * updates Steam with the remaining list. When called without arguments, stops all tracked games.
   */
  stopPlaying(gameId?: GameId | GameId[]): string[] {
    const previousSnapshot = this.gamesPlayedTracker.getCurrentlyPlayingGames();
    let untracked = false;
    try {
      if (!this.steamProtocol.isLoggedIn()) {
        throw new SteamClientError("Not logged in", "session");
      }

      let games_played: ReturnType<GamesPlayedTracker["getCurrentlyPlayingGames"]>;
      if (gameId === undefined) {
        this.gamesPlayedTracker.clear();
        games_played = [];
      } else {
        games_played = this.gamesPlayedTracker.untrack(gameId);
      }
      untracked = true;

      this.sendGamesPlayed(games_played);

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
   * Lazily returns a valid Steam web `access_token` for this session.
   * Serves from cache while unexpired and deduplicates concurrent CM token generation requests.
   */
  async getWebAccessToken(options?: GetWebAccessTokenOptions): Promise<string> {
    if (!this.isLoggedIn) {
      throw new SteamClientError("Not logged in", "session");
    }

    if (options?.signal?.aborted) {
      throw new SteamClientError(
        "Web access token request cancelled",
        "session",
        options.signal.reason,
      );
    }

    if (
      !options?.forceRefresh &&
      this.cachedWebAccessToken &&
      isValidWebAccessToken(this.cachedWebAccessToken)
    ) {
      return this.cachedWebAccessToken;
    }

    const generation = this.sessionGeneration;

    if (!options?.forceRefresh && this.webAccessTokenInFlight) {
      return this.raceWithAbortSignal(this.webAccessTokenInFlight, options?.signal);
    }

    const fetchPromise = this.fetchWebAccessToken(
      generation,
      options?.forceRefresh ? options.signal : undefined,
    );

    if (!options?.forceRefresh) {
      const trackedPromise = fetchPromise.finally(() => {
        if (this.webAccessTokenInFlight === trackedPromise) {
          this.webAccessTokenInFlight = undefined;
        }
      });
      this.webAccessTokenInFlight = trackedPromise;
      return this.raceWithAbortSignal(trackedPromise, options?.signal);
    }

    return this.raceWithAbortSignal(fetchPromise, options?.signal);
  }

  /**
   * Updates the account's online persona state (e.g. `steamEnums.EPersonaState.Online`, `Invisible`, `Away`).
   * Also updates the saved reconnect session so auto-reconnect restores the new persona state.
   */
  setPersonaState(personaState: number): void {
    if (!this.steamProtocol.isLoggedIn()) {
      throw new SteamClientError("Not logged in", "session");
    }

    try {
      this.steamProtocol.send({
        eMsg: EMsg.k_EMsgClientChangeStatus,
        payload: { persona_state: personaState },
      });
      if (this.savedReconnectSession) {
        this.savedReconnectSession.personaState = personaState;
      }
    } catch (err) {
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed to set persona state", "session", err);
    }
  }

  /**
   * Sends a fire-and-forget Steam protobuf message over the active connection.
   */
  send<K extends EMsg>(req: Omit<ProtoRequestMessage<K>, "eMsgRes">): void {
    this.steamProtocol.send(req);
  }

  /**
   * Sends a Steam protobuf request and waits for its correlated response message.
   */
  sendWithResponse<K extends EMsg, T extends EMsg | undefined = undefined>(
    req: ProtoRequestMessage<K, T>,
    options?: MessengerRequestOptions,
  ): Promise<ProtoResponseMessage<K, T>> {
    return this.steamProtocol.sendWithResponse(req, options);
  }

  /**
   * Sends a fire-and-forget Steam unified service notification (`k_EMsgServiceMethodCallFromClient*`).
   */
  sendServiceCall<K extends ServiceCallsWithOutRes>(req: ServiceCallRequest<K>): void {
    this.steamProtocol.sendServiceCall(req);
  }

  /**
   * Sends a Steam unified service RPC request and resolves with its typed response payload.
   */
  sendServiceCallWithResponse<K extends ServiceCallNamesWithResponse>(
    req: ServiceCallRequestWithResponse<K>,
    options?: MessengerRequestOptions,
  ): Promise<ServiceCallResponsePayload<K>> {
    return this.steamProtocol.sendServiceCallWithRes(req, options);
  }

  /**
   * Registers custom Steam protocol message handlers. Handlers persist across reconnects.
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

  private async completeLoginFlow(
    credentials: LoginCredentials,
    pollSignal: AbortSignal,
    options?: LoginOptions,
  ): Promise<LoginResult> {
    let steamId: bigint;
    let refreshToken: string;
    let machineName: string | undefined;
    let machineId: Buffer | undefined;
    let tokens: LoginResult["tokens"];

    if ("refreshToken" in credentials) {
      if (!credentials.refreshToken) {
        throw new SteamClientError("refreshToken is required", "validation");
      }
      refreshToken = credentials.refreshToken;
      steamId = extractSteamIdFromRefreshToken(refreshToken);
      machineName = credentials.machineName;
      machineId = credentials.machineId;
    } else {
      const authSession =
        "qr" in credentials
          ? await authenticateWithQr(this.services.authentication, credentials, pollSignal, options)
          : await authenticateWithCredentials(
              this.services.authentication,
              credentials,
              pollSignal,
              options,
            );
      steamId = authSession.steamId;
      refreshToken = authSession.tokens.refreshToken;
      machineName = authSession.machineName;
      machineId = authSession.machineId;
      tokens = authSession.tokens;
    }

    const logonPayload: SteamProtos["CMsgClientLogon"] = {
      access_token: refreshToken,
      ...(machineName !== undefined ? { machine_name: machineName } : {}),
      ...(machineId !== undefined ? { machine_id: machineId } : {}),
      ...(options?.logonOverrides ?? {}),
    };

    const logon = await this.performLogonWithRotation(steamId, logonPayload, options, pollSignal);

    this.hasAuthenticatedSession = true;
    this.sessionGeneration += 1;
    this.currentRefreshToken = refreshToken;
    this.cachedWebAccessToken =
      tokens?.accessToken && isValidWebAccessToken(tokens.accessToken)
        ? tokens.accessToken
        : undefined;
    if (this.reconnectConfig.enabled) {
      this.savedReconnectSession = {
        refreshToken,
        machineName,
        machineId,
        personaState: options?.personaState === undefined ? 1 : options.personaState,
        logonOverrides: options?.logonOverrides,
      };
    }

    this.setState("loggedIn", "login succeeded");
    return tokens ? { logon, tokens } : { logon };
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
        const discoveredCellId = this.lastCellId ?? 0;
        targetCM = await this.cmDiscovery.resolve({
          proxy: this.options.proxy,
          timeout: this.options.timeout,
          cellId: this.lastCellId,
          exclude: opts?.excludeCM,
        });
        this.lastDiscoveredCellId = discoveredCellId;
        this.resolvedConnectionOptions.steamCM = targetCM;
        await this.steamProtocol.connect({ steamCM: targetCM });
      } else {
        this.resolvedConnectionOptions.steamCM = this.options.steamCM;
        await this.steamProtocol.connect();
      }

      if (targetCM && !this.options.steamCM) {
        this.cmDiscovery.markSuccess(targetCM, this.options.proxy);
      }
      permit.reportOutcome("connect", "success", targetCM);
      return targetCM;
    } catch (err) {
      if (targetCM && !this.options.steamCM) {
        this.cmDiscovery.markFailure(targetCM, this.options.proxy);
      }
      permit.reportOutcome("connect", toCoordinatorOutcome(classifyFailure(err)), targetCM);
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
    signal?: AbortSignal,
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
    const canRotateCM = !this.options.steamCM;
    const maxAttempts = canRotateCM ? MAX_CM_ROTATION_ATTEMPTS : 1;
    const effectiveOptions = signal ? { ...options, signal } : options;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        return await this.performSingleLogon(steamId, req, effectiveOptions);
      } catch (err) {
        const category = classifyFailure(err);
        if (
          !canRotateCM ||
          category !== "cm_rotate" ||
          signal?.aborted ||
          attempt + 1 >= maxAttempts
        ) {
          throw err;
        }

        const failedCM = this.resolvedConnectionOptions.steamCM;
        this.bestEffortProtocolCleanup();
        this.resetClientState();
        await this.connectWithCoordinator({
          signal,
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

    const currentCM = this.getActiveDiscoveredCM();

    try {
      this.steamProtocol.setSteamId(steamId);

      const logonReq = {
        eMsg: EMsg.k_EMsgClientLogon,
        payload: buildClientLogonPayload(req),
      };
      const res = options?.signal
        ? await this.steamProtocol.sendWithResponse(logonReq, { signal: options.signal })
        : await this.steamProtocol.sendWithResponse(logonReq);

      if (res.eresult !== EResult.OK) {
        throw new SteamProtocolEResultError({
          protoName: "CMsgClientLogOnResponse",
          eresultCode: res.eresult ?? EResult.Fail,
          eMsg: EMsg.k_EMsgClientLogOnResponse,
        });
      }

      if (currentCM) {
        this.cmDiscovery.markSuccess(currentCM, this.options.proxy);
      }
      permit.reportOutcome("logon", "success", currentCM);

      this.applyPostLogonEffects(res, options?.personaState);
      return res;
    } catch (err) {
      const category = classifyFailure(err);
      if (currentCM && (category === "infra" || category === "cm_rotate")) {
        this.cmDiscovery.markFailure(currentCM, this.options.proxy);
      }
      permit.reportOutcome("logon", toCoordinatorOutcome(category), currentCM);
      throw err;
    } finally {
      if (!existingPermit) {
        permit.release();
      }
    }
  }

  private applyPostLogonEffects(
    res: SteamProtos["CMsgClientLogOnResponse"],
    requestedPersonaState?: number | null,
  ): void {
    const previousCellId = this.lastDiscoveredCellId;
    if (typeof res.cell_id === "number") {
      this.lastCellId = res.cell_id;
    }

    const personaState = requestedPersonaState === undefined ? 1 : requestedPersonaState;
    if (personaState !== null) {
      this.steamProtocol.send({
        eMsg: EMsg.k_EMsgClientChangeStatus,
        payload: { persona_state: personaState },
      });
    }

    if (this.recentReauthentication) {
      this.steamProtocol.send({
        eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
        payload: {
          client_os_type: SteamProtoConstants.Win11,
          cloud_gaming_platform: 0,
          recent_reauthentication: true,
        },
      });
      this.recentReauthentication = false;
    }

    if (!this.options.steamCM && (res.eresult === undefined || res.eresult === EResult.OK)) {
      const shouldForceRefresh = typeof res.cell_id === "number" && res.cell_id !== previousCellId;
      void this.cmDiscovery
        .refresh({
          proxy: this.options.proxy,
          timeout: this.options.timeout,
          cellId: res.cell_id,
          force: shouldForceRefresh,
        })
        .then(() => {
          if (typeof res.cell_id === "number") {
            this.lastDiscoveredCellId = res.cell_id;
          }
        })
        .catch(() => {
          // Best-effort refresh; never fail logon on transient directory errors.
        });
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
    const playingStateWrapper: MsgHandler = {
      canHandle: (message) => playingSessionStateHandler.canHandle(message),
      handle: (message) => {
        const res = playingSessionStateHandler.handle(message);
        if (this.session.playingBlocked) {
          // Another PC/client explicitly claimed the playing session; do not fight it on reconnect.
          this.pendingGamesToRestore = undefined;
        }
        return res;
      },
    };

    this.addMsgHandler(playingStateWrapper, loggedOffHandler);
  }

  private handleLoggedOffMessage(body: SteamProtos["CMsgClientLoggedOff"]): void {
    const category = classifyEResult(body.eresult);

    if (category === "infra" || category === "cm_rotate" || category === "rate_limit") {
      this.coordinator.recordOutageSignal(
        this.options.proxy,
        "logon",
        category === "rate_limit"
          ? "rate_limit"
          : category === "cm_rotate"
            ? "cm_failure"
            : "infra_failure",
        this.getActiveDiscoveredCM(),
      );
      this.snapshotGamesForReconnect();
    }

    this.resetClientState();
    this.emit("loggedOff", body);

    if (category === "fatal") {
      this.clearReconnectSession();
      this.setIdleState(`loggedOff fatal (${body.eresult ?? "unknown"})`);
      return;
    }

    if (this.canAutoReconnect() && !this.reconnectLoopPromise) {
      // Tear down the stale logged-off transport cleanly so disconnect events don't double-trigger.
      this.bestEffortProtocolCleanup();
      this.startReconnectLoop(`loggedOff (${body.eresult ?? "transient"})`);
      return;
    }

    this.setIdleState(`loggedOff (${body.eresult ?? "unknown"})`);
  }

  private handleUnexpectedDisconnect(msg?: DisconnectMsg): void {
    const alreadyReconnecting = Boolean(this.reconnectLoopPromise);
    const shouldAutoRecover =
      !this.manualDisconnect && !alreadyReconnecting && !this.loginLock && this.canAutoReconnect();

    if (!this.manualDisconnect && !alreadyReconnecting && !this.loginLock) {
      this.snapshotGamesForReconnect();
      if (this.canAutoReconnect()) {
        const activeCM = this.getActiveDiscoveredCM();
        if (activeCM) {
          this.cmDiscovery.markFailure(activeCM, this.options.proxy);
        }
        this.coordinator.recordOutageSignal(
          this.options.proxy,
          this._state === "loggedIn" ? "logon" : "connect",
          "infra_failure",
          activeCM,
        );
      }
    }

    this.resetClientState();

    if (shouldAutoRecover) {
      this.startReconnectLoop(msg?.error?.message ?? "unexpected disconnect");
      return;
    }

    if (!alreadyReconnecting) {
      this.setState("disconnected", msg?.error?.message ?? "disconnected");
    }
  }

  private canAutoReconnect(): boolean {
    if (!this.reconnectConfig.enabled || this.manualDisconnect || !this.hasAuthenticatedSession) {
      return false;
    }
    return Boolean(this.savedReconnectSession?.refreshToken || this.reconnectConfig.tokenProvider);
  }

  private clearReconnectSession(): void {
    this.hasAuthenticatedSession = false;
    this.savedReconnectSession = undefined;
    this.currentRefreshToken = undefined;
    this.pendingGamesToRestore = undefined;
  }

  private hasExpiredSavedRefreshToken(): boolean {
    const token = this.savedReconnectSession?.refreshToken;
    if (!token) {
      return false;
    }

    try {
      const { payload } = jwtToJson(token);
      if (typeof payload.exp !== "number" || !Number.isFinite(payload.exp)) {
        return false;
      }
      return payload.exp <= Math.floor(Date.now() / 1000);
    } catch {
      return false;
    }
  }

  private snapshotGamesForReconnect(): void {
    if (
      !this.reconnectConfig.enabled ||
      !this.reconnectConfig.restoreGamesPlayed ||
      this.session.playingBlocked
    ) {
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
      if (!this.reconnectConfig.tokenProvider && this.hasExpiredSavedRefreshToken()) {
        const err = new SteamClientError(
          "Saved refresh token has expired and cannot be used to reconnect",
          "validation",
        );
        this.failReconnect(err, err.message);
        return;
      }

      attempt += 1;
      if (attempt > this.reconnectConfig.maxAttempts) {
        this.failReconnect(
          new SteamClientError(
            `Reconnect failed after ${this.reconnectConfig.maxAttempts} attempts`,
            "session",
          ),
          "max reconnect attempts reached",
        );
        return;
      }

      const delayMs = computeReconnectDelayMs(
        attempt,
        this.reconnectConfig.baseDelayMs,
        this.reconnectConfig.maxDelayMs,
      );
      this.emit("reconnecting", { attempt, delayMs, reason: lastReason });
      await sleepWithSignal(delayMs, signal);

      if (signal.aborted || this.manualDisconnect) {
        return;
      }

      const tokenOutcome = await this.resolveReconnectToken(attempt, signal);
      if (tokenOutcome.stop) {
        return;
      }
      if (!tokenOutcome.token) {
        lastReason = tokenOutcome.reason;
        continue;
      }

      try {
        const result = await this.executeReconnectAttempt(tokenOutcome.token, signal);
        if (signal.aborted || this.manualDisconnect) {
          return;
        }
        this.emit("reconnected", result);
        return;
      } catch (err) {
        if (signal.aborted || this.manualDisconnect) {
          return;
        }

        this.bestEffortProtocolCleanup();
        this.resetClientState();

        const category = classifyFailure(err);
        lastReason = err instanceof Error ? err.message : "reconnect error";

        if (
          category === "fatal" ||
          category === "cancelled" ||
          attempt >= this.reconnectConfig.maxAttempts
        ) {
          this.failReconnect(err, lastReason);
          return;
        }
      }
    }
  }

  private async resolveReconnectToken(
    attempt: number,
    signal: AbortSignal,
  ): Promise<{ token?: string; stop: boolean; reason: string }> {
    let token = this.savedReconnectSession?.refreshToken;
    if (this.reconnectConfig.tokenProvider) {
      try {
        token = await this.reconnectConfig.tokenProvider();
      } catch (err) {
        if (signal.aborted || this.manualDisconnect) {
          return { stop: true, reason: "cancelled" };
        }
        const reason = err instanceof Error ? err.message : "tokenProvider failed";
        if (classifyFailure(err) === "fatal" || attempt >= this.reconnectConfig.maxAttempts) {
          this.failReconnect(err, reason);
          return { stop: true, reason };
        }
        return { stop: false, reason };
      }
      if (signal.aborted || this.manualDisconnect) {
        return { stop: true, reason: "cancelled" };
      }
    }

    if (!token) {
      const err = new SteamClientError("No refresh token available for reconnect", "session");
      this.failReconnect(err, err.message);
      return { stop: true, reason: err.message };
    }

    return { token, stop: false, reason: "" };
  }

  private async executeReconnectAttempt(token: string, signal: AbortSignal): Promise<LoginResult> {
    const saved = this.savedReconnectSession;
    const permit = await this.coordinator.acquire({
      proxy: this.options.proxy,
      signal,
      phase: "logon",
    });

    try {
      await this.connectWithCoordinator({ signal, existingPermit: permit });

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
            ? saved !== undefined
              ? saved.personaState
              : 1
            : null,
        },
        permit,
      );

      this.hasAuthenticatedSession = true;
      this.sessionGeneration += 1;
      this.currentRefreshToken = token;
      this.cachedWebAccessToken = undefined;
      this.savedReconnectSession = {
        ...(saved ?? { personaState: 1 }),
        refreshToken: token,
      };
      this.setState("loggedIn", "reconnected");

      await this.restorePendingGames();
      return { logon };
    } finally {
      permit.release();
    }
  }

  private async restorePendingGames(): Promise<void> {
    const gamesToRestore = this.pendingGamesToRestore;
    this.pendingGamesToRestore = undefined;

    if (
      !this.reconnectConfig.restoreGamesPlayed ||
      this.session.playingBlocked ||
      !gamesToRestore ||
      gamesToRestore.length === 0
    ) {
      return;
    }

    try {
      await this.setPlayingGames(gamesToRestore, { allowKick: false });
    } catch {
      // Best-effort game restore; never tear down an established session on gameplay kick conflict.
    }
  }

  private failReconnect(err: unknown, reason: string): void {
    this.clearReconnectSession();
    this.setState("disconnected", reason);
    this.emit("reconnectFailed", err);
  }

  private cancelReconnectLoop(): void {
    const hadLoop = Boolean(this.reconnectAbortController || this.reconnectLoopPromise);
    if (this.reconnectAbortController) {
      this.reconnectAbortController.abort();
      this.reconnectAbortController = undefined;
    }
    this.reconnectLoopPromise = undefined;
    if (hadLoop) {
      this.bestEffortProtocolCleanup();
    }
  }

  private getActiveDiscoveredCM(): SteamCMServer | undefined {
    if (this.options.steamCM) {
      return undefined;
    }
    const cm = this.resolvedConnectionOptions.steamCM;
    return cm?.host && cm.port > 0 ? cm : undefined;
  }

  private setIdleState(reason: string): void {
    this.setState(this.steamProtocol.hasActiveConnection() ? "connected" : "disconnected", reason);
  }

  private bestEffortProtocolCleanup(): void {
    try {
      this.steamProtocol.disconnect();
    } catch {
      // Best-effort cleanup of half-opened or stale connection resources.
    }
  }

  private async ensurePlayingNotBlocked(allowKick: boolean): Promise<void> {
    if (!this.session.playingBlocked) {
      return;
    }

    if (!allowKick) {
      throw new SteamClientError("Playing session is blocked by another client", "gameplay");
    }

    const kickRes = await this.steamProtocol.sendWithResponse({
      eMsg: EMsg.k_EMsgClientKickPlayingSession,
      eMsgRes: EMsg.k_EMsgClientPlayingSessionState,
      payload: { only_stop_game: false },
    });
    if (kickRes?.playing_blocked) {
      throw new SteamClientError("Playing session is still blocked by another client", "gameplay");
    }
  }

  private sendGamesPlayed(
    games_played: ReturnType<GamesPlayedTracker["getCurrentlyPlayingGames"]>,
  ): void {
    this.steamProtocol.send({
      eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
      payload: {
        games_played: games_played.length > 0 ? games_played : undefined,
        client_os_type: SteamProtoConstants.Win11,
        cloud_gaming_platform: 0,
        recent_reauthentication: false,
      },
    });
  }

  private async fetchWebAccessToken(generation: number, signal?: AbortSignal): Promise<string> {
    const refreshToken =
      this.currentRefreshToken ??
      this.savedReconnectSession?.refreshToken ??
      (this.reconnectConfig.tokenProvider ? await this.reconnectConfig.tokenProvider() : undefined);

    if (!refreshToken) {
      throw new SteamClientError(
        "No refresh token available to generate web access token",
        "session",
      );
    }

    const response = await this.services.authentication.GenerateAccessTokenForApp(
      {
        refresh_token: refreshToken,
        steamid: this.steamId,
        renewal_type: ETokenRenewalType.k_ETokenRenewalType_None,
      },
      signal ? { signal } : undefined,
    );

    const token = response.access_token;
    if (!token || !isValidWebAccessToken(token)) {
      throw new SteamClientError(
        "Steam returned an invalid or missing web access token",
        "services",
      );
    }

    if (this.sessionGeneration === generation && this.isLoggedIn) {
      this.cachedWebAccessToken = token;
    }

    return token;
  }

  private raceWithAbortSignal<T>(promise: Promise<T>, signal?: AbortSignal): Promise<T> {
    if (!signal) {
      return promise;
    }
    if (signal.aborted) {
      return Promise.reject(
        new SteamClientError("Web access token request cancelled", "session", signal.reason),
      );
    }

    return new Promise<T>((resolve, reject) => {
      const onAbort = () => {
        reject(
          new SteamClientError("Web access token request cancelled", "session", signal.reason),
        );
      };

      signal.addEventListener("abort", onAbort, { once: true });
      promise.then(
        (value) => {
          signal.removeEventListener("abort", onAbort);
          resolve(value);
        },
        (err: unknown) => {
          signal.removeEventListener("abort", onAbort);
          reject(err);
        },
      );
    });
  }

  private resetClientState() {
    this.sessionGeneration += 1;
    this.cachedWebAccessToken = undefined;
    this.webAccessTokenInFlight = undefined;
    this.gamesPlayedTracker.clear();
    this.session.reset();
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

  /** Releases client connections, timers, and listeners for explicit resource management (`using`). */
  [Symbol.dispose](): void {
    this.disconnect();
  }
}
