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
import { isValidRefreshToken, isValidWebAccessToken } from "@/common/utils";
import type { ConnectionOptions, DisconnectMsg, SteamCMServer } from "@/connection/types";
import type { CMServerDiscovery } from "@/steam-client/cm-discovery";
import { defaultCMDiscovery } from "@/steam-client/cm-discovery";
import type { ConnectionCoordinator } from "@/steam-client/connection-coordinator";
import { defaultConnectionCoordinator } from "@/steam-client/connection-coordinator";
import { SteamClientError } from "@/steam-client/error";
import { classifyEResult, classifyFailure } from "@/steam-client/failure-classifier";
import {
  GamesPlayedTracker,
  validateCustomGame,
  validateGameIds,
} from "@/steam-client/games-played-tracker";
import {
  authenticateWithCredentials,
  authenticateWithQr,
  extractSteamIdFromRefreshToken,
} from "@/steam-client/login-flow";
import { isValidPersonaState } from "@/steam-client/persona-state";
import {
  computeReconnectDelayMs,
  resolveReconnectConfig,
  sleepWithSignal,
  toCoordinatorOutcome,
} from "@/steam-client/reconnect-helpers";
import { initiateServices } from "@/steam-client/services";
import type { Services } from "@/steam-client/services/types";
import { buildClientLogonPayload } from "@/steam-client/services/utils";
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
/** Delay between clearing an active playing session and sending a custom non-Steam game title so Steam refreshes `game_extra_info`. */
const CUSTOM_GAME_RESET_DELAY_MS = 500;

type ResolvedSteamClientOptions = SteamClientOptions & { timeout: number };

function sanitizeLogonOverrides(
  overrides?: Partial<SteamProtos["CMsgClientLogon"]>,
): Partial<SteamProtos["CMsgClientLogon"]> | undefined {
  if (!overrides || typeof overrides !== "object") {
    return undefined;
  }
  const cloned = { ...overrides };
  delete cloned.password;
  delete cloned.access_token;
  delete cloned.login_key;
  return cloned;
}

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

  private _state: ClientState = "disconnected";
  private _playingBlocked = false;
  private _playingStateKnown = false;
  private recentReauthentication = true;
  private loginLock = false;
  private rotatingCM = false;
  private manualDisconnect = false;
  private hasAuthenticatedSession = false;
  private lastCellId?: number;
  private savedReconnectSession?: SavedReconnectSession;
  private currentRefreshToken?: string;
  private cachedWebAccessToken?: string;
  private webAccessTokenInFlight?: Promise<string>;
  private sessionGeneration = 0;
  private gameplaySeq = 0;
  private reconnectAbortController?: AbortController;
  private reconnectLoopPromise?: Promise<void>;
  private activeConnectController?: AbortController;
  private activeLoginController?: AbortController;
  private readonly pendingMessageWaiters = new Set<(error: SteamClientError) => void>();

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

    this.addDefaultMsgHandlers();
  }

  /** Current high-level lifecycle state of this `SteamClient`. */
  get state(): ClientState {
    return this._state;
  }

  /** Whether the underlying transport is currently connected and ready. */
  get isConnected(): boolean {
    return this.steamProtocol.isConnected();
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
    return this.gamesPlayedTracker.getPlayingGameIds();
  }

  /** Currently tracked custom non-Steam game title, or `null` if none is active. */
  get customGame(): string | null {
    return this.gamesPlayedTracker.getCustomGame();
  }

  /** Whether gameplay is currently blocked by another logged-in client on this account. */
  get playingBlocked(): boolean {
    return this._playingBlocked;
  }

  /**
   * Whether `playingBlocked` has been confirmed by a `ClientPlayingSessionState` notification
   * from Steam during the current session (vs. still holding the initial default `false`).
   */
  get playingStateKnown(): boolean {
    return this._playingStateKnown;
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
    if (
      this.loginLock ||
      this.activeConnectController ||
      this.steamProtocol.hasActiveConnection()
    ) {
      throw new SteamClientError("There's an active connection", "session");
    }

    if (signal?.aborted) {
      throw new SteamClientError("Connection cancelled", "session", signal.reason);
    }

    this.manualDisconnect = false;
    this.cancelReconnectLoop();

    const connectController = new AbortController();
    this.activeConnectController = connectController;
    this.setState("connecting", "connect requested");

    const connectSignal = signal
      ? AbortSignal.any([signal, connectController.signal])
      : connectController.signal;

    try {
      await this.connectWithCoordinator({ signal: connectSignal });
      if (connectSignal.aborted) {
        throw new SteamClientError("Connection cancelled", "session", connectSignal.reason);
      }
      this.setState("connected", "transport ready");
    } catch (err) {
      if (this.activeConnectController === connectController) {
        this.bestEffortProtocolCleanup();
        this.resetClientState();
        this.setState("disconnected", err instanceof Error ? err.message : "connection failed");
      } else if (
        this.activeConnectController === undefined &&
        this._state === "disconnected" &&
        !this.loginLock &&
        !this.reconnectLoopPromise &&
        this.steamProtocol.hasActiveConnection()
      ) {
        // Close a transport that finished opening after disconnect() cleared activeConnectController.
        this.bestEffortProtocolCleanup();
      }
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
      if (!this.options.steamCM) {
        this.resolvedConnectionOptions.steamCM = { host: "", port: 0 };
      }
      this.rejectPendingMessageWaiters(disconnectErr);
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
    if (this.activeConnectController || this._state === "connecting") {
      throw new SteamClientError("Connection is still in progress", "session");
    }
    if (this._state === "reconnecting") {
      throw new SteamClientError("Client is currently reconnecting", "session");
    }
    if (this._state !== "connected" || !this.steamProtocol.isConnected()) {
      throw new SteamClientError("Not connected", "session");
    }

    this.validateLoginInputs(credentials, options);

    this.manualDisconnect = false;
    this.loginLock = true;
    const previousState = this._state;
    this.setState("loggingIn", "login started");

    const disconnectController = new AbortController();
    this.activeLoginController = disconnectController;
    let disconnectedDuringLogin = false;
    const onDisconnectAbort = () => {
      if (this.rotatingCM) {
        return;
      }
      disconnectedDuringLogin = true;
      disconnectController.abort(new SteamClientError("Disconnected while logging in", "session"));
    };
    this.on("disconnected", onDisconnectAbort);

    const pollSignal = options?.signal
      ? AbortSignal.any([options.signal, disconnectController.signal])
      : disconnectController.signal;

    try {
      return await this.completeLoginFlow(credentials, pollSignal, options);
    } catch (err) {
      if ((this._state as ClientState) === "loggingIn") {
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
        this.pendingMessageWaiters.delete(onManualDisconnect);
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

      const onManualDisconnect = (error: SteamClientError) => {
        cleanup();
        reject(error);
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
      this.pendingMessageWaiters.add(onManualDisconnect);
    });
  }

  /**
   * Atomically replaces the currently tracked Steam AppIDs and optional custom non-Steam game title
   * (`options.customGame`). When setting `options.customGame` while already playing games or a
   * custom title, resets the active session (`[]`) and waits 500ms so Steam refreshes `game_extra_info`.
   * Accepts a single `GameId` or `GameId[]`; passing an empty array without `customGame` stops all
   * games without checking `playingBlocked`.
   * When `playingBlocked` is true, rejects unless `options.allowKick` is `true`.
   * `options.signal` cancels either the kick request or the 500ms custom-game reset wait.
   * Returns only the tracked numeric Steam AppIDs (read `client.customGame` for the custom title).
   *
   * @throws {SteamClientError} If `gameId` is invalid (including `NON_STEAM_GAME_ID`), cancelled,
   * blocked, or the session disconnects/logs off during the reset wait.
   */
  async setPlayingGames(gameId: GameId | GameId[], options?: PlayGamesOptions): Promise<string[]> {
    let previousSnapshot: ReturnType<GamesPlayedTracker["getCurrentlyPlayingGames"]> | undefined;
    try {
      if (!this.steamProtocol.isLoggedIn()) {
        throw new SteamClientError("Not logged in", "session");
      }

      if (options?.signal?.aborted) {
        throw new SteamClientError(
          "Set playing games cancelled",
          "gameplay",
          options.signal.reason,
        );
      }

      const normalizedCustomGame = validateCustomGame(options?.customGame);
      const gameIds = Array.isArray(gameId) ? gameId : [gameId];
      if (gameIds.length === 0 && normalizedCustomGame === undefined) {
        this.gameplaySeq += 1;
        previousSnapshot = this.gamesPlayedTracker.getCurrentlyPlayingGames();
        this.gamesPlayedTracker.clear();
        this.sendGamesPlayed([]);
        return [];
      }

      // Validate game IDs and combined 32-entry cap BEFORE bumping gameplaySeq or kicking another session.
      const normalizedIds = validateGameIds(gameIds, normalizedCustomGame !== undefined);
      const seq = ++this.gameplaySeq;

      await this.ensurePlayingNotBlocked(options);

      if (this.gameplaySeq !== seq) {
        return this.playingGames;
      }
      if (!this.steamProtocol.isLoggedIn()) {
        throw new SteamClientError("Not logged in", "session");
      }

      const steamId = this.steamProtocol.getSession().steamId;
      let snapshot = this.gamesPlayedTracker.getCurrentlyPlayingGames();

      if (normalizedCustomGame !== undefined && snapshot.length > 0) {
        if (options?.signal?.aborted) {
          throw new SteamClientError(
            "Set playing games cancelled",
            "gameplay",
            options.signal.reason,
          );
        }
        this.sendGamesPlayed([]);
        this.gamesPlayedTracker.clear();
        await this.waitForCustomGameReset(options?.signal);
        if (!this.steamProtocol.isLoggedIn()) {
          throw new SteamClientError("Not logged in", "session");
        }
        if (this._playingBlocked) {
          throw new SteamClientError("Playing session is blocked by another client", "gameplay");
        }
        if (this.gameplaySeq !== seq) {
          return this.playingGames;
        }
        snapshot = this.gamesPlayedTracker.getCurrentlyPlayingGames();
      }

      const games_played =
        normalizedCustomGame !== undefined
          ? this.gamesPlayedTracker.replace(normalizedIds, steamId, normalizedCustomGame)
          : this.gamesPlayedTracker.replace(normalizedIds, steamId);
      previousSnapshot = snapshot;

      this.sendGamesPlayed(games_played);

      return this.playingGames;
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
   * Stops playing one or more tracked Steam AppIDs (ignoring IDs not currently playing), preserving
   * any active `customGame`, and updates Steam with the remaining list.
   * When called without arguments, clears both tracked Steam AppIDs and any active `customGame`.
   * Returns only the remaining tracked numeric Steam AppIDs.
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
      this.gameplaySeq += 1;

      this.sendGamesPlayed(games_played);

      return this.playingGames;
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
    const wantsRotation =
      options?.renewalType !== undefined &&
      options.renewalType !== ETokenRenewalType.k_ETokenRenewalType_None;

    if (!options?.forceRefresh && !wantsRotation && this.webAccessTokenInFlight) {
      return this.raceWithAbortSignal(this.webAccessTokenInFlight, options?.signal);
    }

    const fetchPromise = this.fetchWebAccessToken(
      generation,
      options?.forceRefresh || wantsRotation ? options?.signal : undefined,
      options?.renewalType,
    );

    if (!options?.forceRefresh && !wantsRotation) {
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
   * Updates the account's online persona state (e.g. `EPersonaState.Online`, `Invisible`, `Away`).
   * Also updates the saved reconnect session so auto-reconnect restores the new persona state,
   * including when called while the client is currently `"reconnecting"`.
   */
  setPersonaState(personaState: number): void {
    if (!isValidPersonaState(personaState)) {
      throw new SteamClientError(
        `Invalid personaState: ${String(personaState)}. Expected an EPersonaState integer (0-7).`,
        "validation",
      );
    }

    if (!this.steamProtocol.isLoggedIn()) {
      if (this._state === "reconnecting" && this.savedReconnectSession) {
        this.savedReconnectSession.personaState = personaState;
        return;
      }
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
  addMsgHandler(...msgHandler: MsgHandler[]): void {
    try {
      this.steamProtocol.addMessageHandler(...msgHandler);
    } catch (err) {
      if (err instanceof SteamClientError) {
        throw err;
      }
      throw new SteamClientError("Failed to add message handler", "client", err);
    }
  }

  /** Releases client connections, timers, and listeners for explicit resource management (`using`). */
  [Symbol.dispose](): void {
    this.disconnect();
  }

  private validateLoginInputs(credentials: LoginCredentials, options?: LoginOptions): void {
    if (!credentials || typeof credentials !== "object") {
      throw new SteamClientError("Login credentials must be an object", "validation");
    }

    if (
      options?.personaState !== undefined &&
      options.personaState !== null &&
      !isValidPersonaState(options.personaState)
    ) {
      throw new SteamClientError(
        `Invalid personaState: ${String(options.personaState)}. Expected an EPersonaState integer (0-7) or null.`,
        "validation",
      );
    }

    if ("refreshToken" in credentials) {
      if (!credentials.refreshToken) {
        throw new SteamClientError("refreshToken is required", "validation");
      }
      if (!isValidRefreshToken(credentials.refreshToken)) {
        throw new SteamClientError("Invalid or expired refresh token", "validation");
      }
      extractSteamIdFromRefreshToken(credentials.refreshToken);
      return;
    }

    if ("qr" in credentials) {
      if (!credentials.qr || typeof credentials.qr.onChallenge !== "function") {
        throw new SteamClientError("qr.onChallenge callback is required", "validation");
      }
      return;
    }

    const accountName =
      typeof credentials.accountName === "string" ? credentials.accountName.trim() : "";
    if (!accountName || typeof credentials.password !== "string" || !credentials.password) {
      throw new SteamClientError("accountName and password are required", "validation");
    }
    if (options?.preferred2faMethod === "code" && typeof credentials.onGuardCode !== "function") {
      throw new SteamClientError(
        "onGuardCode callback is required when preferred2faMethod is 'code'",
        "validation",
      );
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

    const safeOverrides = sanitizeLogonOverrides(options?.logonOverrides);
    const logonPayload: SteamProtos["CMsgClientLogon"] = {
      ...(safeOverrides ?? {}),
      access_token: refreshToken,
      ...(machineName !== undefined ? { machine_name: machineName } : {}),
      ...(machineId !== undefined ? { machine_id: machineId } : {}),
    };

    const logon = await this.performLogonWithRotation(
      steamId,
      logonPayload,
      options,
      options?.signal,
      pollSignal,
    );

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
        logonOverrides: safeOverrides,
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
      if (opts?.signal?.aborted) {
        throw new SteamClientError("Connection cancelled", "session", opts.signal.reason);
      }

      if (!this.options.steamCM) {
        targetCM = await this.cmDiscovery.resolve({
          proxy: this.options.proxy,
          timeout: this.options.timeout,
          cellId: this.lastCellId,
          exclude: opts?.excludeCM,
          signal: opts?.signal,
        });
        if (opts?.signal?.aborted) {
          throw new SteamClientError("Connection cancelled", "session", opts.signal.reason);
        }
        this.resolvedConnectionOptions.steamCM = targetCM;
        await this.steamProtocol.connect({ steamCM: targetCM }, opts?.signal);
      } else {
        this.resolvedConnectionOptions.steamCM = this.options.steamCM;
        await this.steamProtocol.connect(undefined, opts?.signal);
      }

      if (opts?.signal?.aborted) {
        throw new SteamClientError("Connection cancelled", "session", opts.signal.reason);
      }

      if (targetCM && !this.options.steamCM) {
        this.cmDiscovery.markSuccess(targetCM, this.options.proxy);
      }
      permit.reportOutcome("connect", "success", targetCM);
      return targetCM;
    } catch (err) {
      const category = classifyFailure(err);
      if (targetCM && !this.options.steamCM && category !== "cancelled") {
        this.cmDiscovery.markFailure(targetCM, this.options.proxy);
      }
      permit.reportOutcome("connect", toCoordinatorOutcome(category), targetCM);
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
    userSignal?: AbortSignal,
    pollSignal?: AbortSignal,
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
    const canRotateCM = !this.options.steamCM;
    const maxAttempts = canRotateCM ? MAX_CM_ROTATION_ATTEMPTS : 1;
    const effectiveOptions = pollSignal ? { ...options, signal: pollSignal } : options;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        return await this.performSingleLogon(steamId, req, effectiveOptions);
      } catch (err) {
        const category = classifyFailure(err);
        if (
          !canRotateCM ||
          category !== "cm_rotate" ||
          userSignal?.aborted ||
          this.manualDisconnect ||
          attempt + 1 >= maxAttempts
        ) {
          throw err;
        }

        const failedCM = this.resolvedConnectionOptions.steamCM;
        this.rotatingCM = true;
        try {
          this.bestEffortProtocolCleanup();
          this.resetClientState();
          await this.connectWithCoordinator({
            signal: userSignal,
            excludeCM: failedCM,
          });
        } finally {
          this.rotatingCM = false;
        }
      }
    }

    throw new SteamClientError("Failed to login", "services");
  }

  private async performSingleLogon(
    steamId: bigint,
    req: SteamProtos["CMsgClientLogon"],
    options?: LoginOptions,
    existingPermit?: CoordinatorPermit,
    resolvePersonaState?: () => number | null,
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
          response: res as Record<string, unknown>,
        });
      }

      if (currentCM) {
        this.cmDiscovery.markSuccess(currentCM, this.options.proxy);
      }
      permit.reportOutcome("logon", "success", currentCM);

      this.applyPostLogonEffects(
        res,
        resolvePersonaState ? resolvePersonaState() : options?.personaState,
      );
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
  }

  private addDefaultMsgHandlers(): void {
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
    const playingSessionStateHandler: MsgHandler = {
      canHandle: (message) => message.eMsg === EMsg.k_EMsgClientPlayingSessionState,
      handle: (message) => {
        if (!("body" in message) || !message.body || typeof message.body !== "object") {
          return undefined;
        }
        const body = message.body as SteamProtos["CMsgClientPlayingSessionState"];
        const playingBlocked = Boolean(body.playing_blocked);
        this._playingBlocked = playingBlocked;
        this._playingStateKnown = true;
        if (playingBlocked) {
          this.gamesPlayedTracker.clear();
        }
        return undefined;
      },
    };

    this.addMsgHandler(playingSessionStateHandler, loggedOffHandler);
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
    }

    this.resetClientState();

    const isFatalOrRateLimit = category === "fatal" || category === "rate_limit";
    if (isFatalOrRateLimit) {
      this.clearReconnectSession();
      this.setIdleState(`loggedOff ${category} (${body.eresult ?? "unknown"})`);
    } else if (this.canAutoReconnect() && !this.reconnectLoopPromise) {
      // Tear down the stale logged-off transport cleanly before emitting so user listeners see accurate state.
      this.bestEffortProtocolCleanup();
    } else {
      this.setIdleState(`loggedOff (${body.eresult ?? "unknown"})`);
    }

    try {
      this.emit("loggedOff", body);
    } finally {
      if (
        !isFatalOrRateLimit &&
        this.canAutoReconnect() &&
        !this.manualDisconnect &&
        !this.loginLock &&
        !this.reconnectLoopPromise &&
        this._state !== "loggingIn"
      ) {
        this.startReconnectLoop(`loggedOff (${body.eresult ?? "transient"})`);
      }
    }
  }

  private handleUnexpectedDisconnect(msg?: DisconnectMsg): void {
    if (this.rotatingCM) {
      return;
    }
    const alreadyReconnecting = Boolean(this.reconnectLoopPromise);
    const shouldAutoRecover =
      !this.manualDisconnect && !alreadyReconnecting && !this.loginLock && this.canAutoReconnect();

    if (!this.manualDisconnect && !alreadyReconnecting && !this.loginLock) {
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
  }

  private startReconnectLoop(reason: string): void {
    if (this.reconnectLoopPromise) {
      return;
    }
    const controller = new AbortController();
    this.reconnectAbortController = controller;
    this.setState("reconnecting", reason);

    const loop = this.runReconnectLoop(controller.signal, reason)
      .catch(() => {
        // Never allow listener errors in reconnect loop to become unhandled rejections.
      })
      .finally(() => {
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
      const savedToken = this.savedReconnectSession?.refreshToken;
      if (!this.reconnectConfig.tokenProvider && savedToken && !isValidRefreshToken(savedToken)) {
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
      this.safeEmit("reconnecting", { attempt, delayMs, reason: lastReason });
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

      let result: LoginResult;
      try {
        result = await this.executeReconnectAttempt(tokenOutcome.token, signal);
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
          category === "rate_limit" ||
          category === "cancelled" ||
          attempt >= this.reconnectConfig.maxAttempts
        ) {
          this.failReconnect(err, lastReason);
          return;
        }
        continue;
      }

      if (signal.aborted || this.manualDisconnect) {
        return;
      }
      this.safeEmit("reconnected", result);
      return;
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

    if (!isValidRefreshToken(token)) {
      const err = new SteamClientError(
        "Invalid or expired refresh token for reconnect",
        "validation",
      );
      this.failReconnect(err, err.message);
      return { stop: true, reason: err.message };
    }

    return { token, stop: false, reason: "" };
  }

  private async executeReconnectAttempt(token: string, signal: AbortSignal): Promise<LoginResult> {
    const saved = this.savedReconnectSession;
    const steamId = extractSteamIdFromRefreshToken(token);
    const permit = await this.coordinator.acquire({
      proxy: this.options.proxy,
      signal,
      phase: "logon",
    });

    try {
      await this.connectWithCoordinator({ signal, existingPermit: permit });

      const resolveReconnectPersonaState = () =>
        this.savedReconnectSession !== undefined ? this.savedReconnectSession.personaState : 1;
      const logon = await this.performSingleLogon(
        steamId,
        {
          ...(saved?.logonOverrides ?? {}),
          access_token: token,
          ...(saved?.machineName !== undefined ? { machine_name: saved.machineName } : {}),
          ...(saved?.machineId !== undefined ? { machine_id: saved.machineId } : {}),
        },
        { signal },
        permit,
        resolveReconnectPersonaState,
      );

      this.hasAuthenticatedSession = true;
      this.sessionGeneration += 1;
      this.currentRefreshToken = token;
      this.cachedWebAccessToken = undefined;
      this.savedReconnectSession = {
        ...(this.savedReconnectSession ?? saved ?? { personaState: 1 }),
        refreshToken: token,
      };
      this.setState("loggedIn", "reconnected");

      return { logon };
    } finally {
      permit.release();
    }
  }

  private failReconnect(err: unknown, reason: string): void {
    this.clearReconnectSession();
    const waiterErr =
      err instanceof SteamClientError
        ? err
        : new SteamClientError("Reconnect failed", "session", err);
    this.rejectPendingMessageWaiters(waiterErr);
    this.setState("disconnected", reason);
    this.safeEmit("reconnectFailed", err);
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

  private async ensurePlayingNotBlocked(options?: PlayGamesOptions): Promise<void> {
    if (!this._playingBlocked) {
      return;
    }

    if (!options?.allowKick) {
      throw new SteamClientError("Playing session is blocked by another client", "gameplay");
    }

    const requestOptions: MessengerRequestOptions = {};
    if (options.kickTimeoutMs !== undefined) {
      requestOptions.timeoutMs = options.kickTimeoutMs;
    }
    if (options.signal !== undefined) {
      requestOptions.signal = options.signal;
    }
    const hasRequestOptions =
      requestOptions.timeoutMs !== undefined || requestOptions.signal !== undefined;

    const kickReq = {
      eMsg: EMsg.k_EMsgClientKickPlayingSession,
      eMsgRes: EMsg.k_EMsgClientPlayingSessionState,
      payload: { only_stop_game: options.onlyStopGame ?? false },
    };
    const kickRes = hasRequestOptions
      ? await this.steamProtocol.sendWithResponse(kickReq, requestOptions)
      : await this.steamProtocol.sendWithResponse(kickReq);
    if (kickRes?.playing_blocked) {
      throw new SteamClientError("Playing session is still blocked by another client", "gameplay");
    }
  }

  private waitForCustomGameReset(signal?: AbortSignal): Promise<void> {
    if (signal?.aborted) {
      return Promise.reject(
        new SteamClientError("Set playing games cancelled", "gameplay", signal.reason),
      );
    }

    return new Promise<void>((resolve, reject) => {
      let settled = false;
      const cleanup = () => {
        clearTimeout(timer);
        signal?.removeEventListener("abort", onAbort);
        this.off("disconnected", onDisconnected);
        this.off("loggedOff", onLoggedOff);
        this.pendingMessageWaiters.delete(onManualDisconnect);
      };

      const fail = (error: SteamClientError) => {
        if (settled) {
          return;
        }
        settled = true;
        cleanup();
        reject(error);
      };

      const onAbort = () => {
        fail(new SteamClientError("Set playing games cancelled", "gameplay", signal?.reason));
      };
      const onDisconnected = (msg: DisconnectMsg) => {
        fail(
          new SteamClientError("Disconnected while resetting playing games", "session", msg.error),
        );
      };
      const onLoggedOff = () => {
        fail(new SteamClientError("Not logged in", "session"));
      };
      const onManualDisconnect = (error: SteamClientError) => {
        fail(error);
      };

      const timer = setTimeout(() => {
        if (settled) {
          return;
        }
        settled = true;
        cleanup();
        resolve();
      }, CUSTOM_GAME_RESET_DELAY_MS);
      timer.unref?.();

      signal?.addEventListener("abort", onAbort, { once: true });
      this.once("disconnected", onDisconnected);
      this.once("loggedOff", onLoggedOff);
      this.pendingMessageWaiters.add(onManualDisconnect);
    });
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

  private async fetchWebAccessToken(
    generation: number,
    signal?: AbortSignal,
    renewalType: ETokenRenewalType = ETokenRenewalType.k_ETokenRenewalType_None,
  ): Promise<string> {
    const refreshToken =
      this.currentRefreshToken ??
      this.savedReconnectSession?.refreshToken ??
      (this.reconnectConfig.tokenProvider ? await this.reconnectConfig.tokenProvider() : undefined);

    if (this.sessionGeneration !== generation || !this.isLoggedIn) {
      throw new SteamClientError("Session changed while resolving refresh token", "session");
    }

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
        renewal_type: renewalType,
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
      if (
        response.refresh_token &&
        this.isValidRotatedRefreshToken(response.refresh_token, refreshToken)
      ) {
        this.currentRefreshToken = response.refresh_token;
        if (this.savedReconnectSession) {
          this.savedReconnectSession.refreshToken = response.refresh_token;
        }
        this.safeEmit("refreshTokenRotated", { refreshToken: response.refresh_token });
      }
    }

    return token;
  }

  private isValidRotatedRefreshToken(token: string, previousToken: string): boolean {
    if (token === previousToken || token === this.currentRefreshToken) {
      return false;
    }
    if (!isValidRefreshToken(token)) {
      return false;
    }
    try {
      const tokenSteamId = extractSteamIdFromRefreshToken(token);
      return this.steamId === 0n || tokenSteamId === this.steamId;
    } catch {
      return false;
    }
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

  private rejectPendingMessageWaiters(error: SteamClientError): void {
    const waiters = [...this.pendingMessageWaiters];
    this.pendingMessageWaiters.clear();
    for (const rejectWaiter of waiters) {
      rejectWaiter(error);
    }
  }

  private resetClientState(): void {
    this.sessionGeneration += 1;
    this.gameplaySeq += 1;
    this.cachedWebAccessToken = undefined;
    this.webAccessTokenInFlight = undefined;
    this.gamesPlayedTracker.clear();
    this._playingBlocked = false;
    this._playingStateKnown = false;
    this.recentReauthentication = true;
  }

  private setState(next: ClientState, reason?: string): void {
    const previous = this._state;
    if (previous === next) {
      return;
    }
    this._state = next;
    this.safeEmit("stateChange", { previous, current: next, ...(reason ? { reason } : {}) });
  }

  private safeEmit<K extends keyof SteamClientEvents>(
    event: K,
    ...args: SteamClientEvents[K] extends (...params: infer P) => unknown ? P : never
  ): void {
    try {
      this.emit(event, ...args);
    } catch {
      // Isolate user-land listener exceptions so lifecycle transitions and reconnects cannot crash or tear down sessions.
    }
  }
}
