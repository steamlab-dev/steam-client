/**
 * Public and internal TypeScript types for `SteamClient` options, state machine, login flows, and events.
 */

import type { SteamProtos } from "@/common/steam-language";
import type { ESessionPersistence, ETokenRenewalType } from "@/common/steam-language/steam/enums";
import type { CAuthentication_DeviceDetails } from "@/common/steam-language/steam/protos";
import type { ConnectionOptions, ProxyConfiguration, SteamCMServer } from "@/connection/types";
import type { CMServerDiscovery } from "@/steam-client/cm-discovery";
import type { ConnectionCoordinator } from "@/steam-client/connection-coordinator";
import type {
  PollAuthSessionOptions,
  Services,
  SteamGuardType,
} from "@/steam-client/services/types";
import type { ProtoManager } from "@/steam-protocol/proto-manager";
import type { SteamMessageEvents, SteamProtocolLifecycleEvents } from "@/steam-protocol/types";

export type { PollAuthSessionOptions, Services, SteamGuardType };

/** Steam AppID / GameID input accepted by `setPlayingGames()` and `stopPlaying()`. */
export type GameId = bigint | number | string;

export interface PlayGamesOptions {
  /**
   * Whether to kick another active playing session on this account (`k_EMsgClientKickPlayingSession`)
   * when `playingBlocked` is true. Defaults to `false`.
   */
  allowKick?: boolean;
  /**
   * When kicking another playing session (`allowKick: true`), only stop the running game rather than
   * logging off the other Steam client. Defaults to `false`.
   */
  onlyStopGame?: boolean;
  /** Timeout in milliseconds when waiting for Steam to acknowledge kicking another playing session. */
  kickTimeoutMs?: number;
  /** Abort signal cancelling the kick-playing-session request while waiting for Steam's response. */
  signal?: AbortSignal;
}

export interface GetWebAccessTokenOptions {
  /** Abort signal for the CM token-generation RPC when a refresh is needed. */
  signal?: AbortSignal;
  /** Force fetching a new access token from Steam even if a cached token is still valid. Defaults to `false`. */
  forceRefresh?: boolean;
  /**
   * Controls whether Steam may rotate/renew the refresh token during `GenerateAccessTokenForApp`
   * (takes effect when a new token is actually requested, e.g. cache miss or `forceRefresh: true`).
   * Defaults to `ETokenRenewalType.k_ETokenRenewalType_None`.
   */
  renewalType?: ETokenRenewalType;
}

export interface RefreshTokenRotatedEvent {
  refreshToken: string;
}

export type ClientState =
  "disconnected" | "connecting" | "connected" | "loggingIn" | "loggedIn" | "reconnecting";

export interface StateChangeEvent {
  previous: ClientState;
  current: ClientState;
  reason?: string;
}

export interface ReconnectingEvent {
  attempt: number;
  delayMs: number;
  reason?: string;
}

export interface ReconnectOptions {
  /** Whether automatic reconnect is active on unexpected disconnects or transient `loggedOff`. Defaults to `true`. */
  enabled?: boolean;
  /** Maximum reconnect attempts before giving up and emitting `"reconnectFailed"`. Defaults to `10`. */
  maxAttempts?: number;
  /** Initial per-client jittered backoff before entering coordinator queue (ms). Defaults to `1000`. */
  baseDelayMs?: number;
  /** Maximum per-client backoff delay (ms). Defaults to `30000`. */
  maxDelayMs?: number;
  /** Whether to restore the last `personaState` after reconnecting. Defaults to `true`. */
  restorePersonaState?: boolean;
  /** Whether to restore tracked `gamesPlayed` after unexpected disconnects. Defaults to `true`. */
  restoreGamesPlayed?: boolean;
  /** Optional provider called on reconnect to obtain a fresh refresh token. */
  tokenProvider?: () => Promise<string> | string;
}

export interface ResolvedReconnectConfig {
  enabled: boolean;
  maxAttempts: number;
  baseDelayMs: number;
  maxDelayMs: number;
  restorePersonaState: boolean;
  restoreGamesPlayed: boolean;
  tokenProvider?: () => Promise<string> | string;
}

export interface SavedReconnectSession {
  refreshToken?: string;
  machineName?: string;
  machineId?: Buffer;
  personaState: number | null;
  logonOverrides?: Partial<SteamProtos["CMsgClientLogon"]>;
}

export type FailureCategory = "cm_rotate" | "infra" | "rate_limit" | "fatal" | "cancelled";

export type EPersonaState = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type BreakerState = "CLOSED" | "OPEN" | "HALF_OPEN";

export interface CoordinatorSnapshot {
  globalState: BreakerState;
  scopeState: BreakerState;
  activeInScope: number;
  queuedWaiters: number;
}

export type CoordinatorPhase = "connect" | "logon";

export type CoordinatorOutcome =
  "success" | "infra_failure" | "cm_failure" | "rate_limit" | "neutral";

export interface AcquireOptions {
  proxy?: ProxyConfiguration;
  signal?: AbortSignal;
  phase?: CoordinatorPhase;
}

export interface CoordinatorPermit {
  readonly isCanary: boolean;
  reportOutcome(phase: CoordinatorPhase, outcome: CoordinatorOutcome, server?: SteamCMServer): void;
  release(): void;
}

export interface ConnectionCoordinatorOptions {
  /** Maximum simultaneous connect/logon handshakes allowed per egress scope (default: 4). */
  maxConcurrentPerScope?: number;
  /** Minimum stagger delay in ms between releasing consecutive requests in one scope (default: 150). */
  minSpacingMs?: number;
  /** Extra random jitter window in ms added onto `minSpacingMs` (default: 150). */
  spacingJitterMs?: number;
  /** Failures required before opening a circuit breaker (default: 3). */
  failureThreshold?: number;
  /** Initial outage backoff in ms (default: 5_000). */
  baseOutageDelayMs?: number;
  /** Maximum outage backoff cap in ms (default: 60_000). */
  maxOutageDelayMs?: number;
  /** Cooldown in ms applied to an egress scope after `EResult.RateLimitExceeded` (default: 60_000). */
  rateLimitCooldownMs?: number;
  /** Safety timeout in ms before a hung `HALF_OPEN` canary lease expires (default: 30_000). */
  canaryLeaseTimeoutMs?: number;
  /** Clock function override (primarily for deterministic tests). */
  now?: () => number;
  /** RNG `[0, 1)` override (primarily for deterministic tests). */
  random?: () => number;
}

export interface SteamAuthTokens {
  refreshToken: string;
  accessToken: string;
  guardData?: string;
}

export interface AuthenticatedSession {
  steamId: bigint;
  tokens: SteamAuthTokens;
  machineName?: string;
  machineId?: Buffer;
}

export type LoginCredentials =
  | {
      refreshToken: string;
      machineName?: string;
      machineId?: Buffer;
    }
  | {
      qr: {
        onChallenge: (challengeUrl: string) => void;
        deviceDetails?: CAuthentication_DeviceDetails;
      };
    }
  | {
      accountName: string;
      password: string;
      guardData?: string;
      deviceDetails?: CAuthentication_DeviceDetails;
      persistence?: ESessionPersistence;
      websiteId?: string;
      rememberLogin?: boolean;
      onGuardCode?: (guardType: SteamGuardType) => Promise<string>;
      onConfirmationRequired?: (guardType: SteamGuardType) => void;
    };

export interface LoginOptions {
  signal?: AbortSignal;
  /** Maximum duration in milliseconds to poll Steam Guard / QR confirmation (defaults to `120_000`). */
  timeoutMs?: number;
  preferred2faMethod?: "code" | "confirmation";
  /** Persona state sent via `CMsgClientChangeStatus` after logon (defaults to `1` Online; pass `null` to skip). */
  personaState?: number | null;
  /** Additional fields merged into `CMsgClientLogon`. */
  logonOverrides?: Partial<SteamProtos["CMsgClientLogon"]>;
}

export interface LoginResult {
  logon: SteamProtos["CMsgClientLogOnResponse"];
  tokens?: SteamAuthTokens;
}

export interface WaitForMessageOptions<T = unknown> {
  timeoutMs?: number;
  signal?: AbortSignal;
  filter?: (message: T) => boolean;
}

export interface SteamClientContext {
  protos?: ProtoManager;
  cmDiscovery?: CMServerDiscovery;
  coordinator?: ConnectionCoordinator;
}

export interface SteamClientLifecycleEvents extends SteamProtocolLifecycleEvents {
  loggedOff: (body: SteamProtos["CMsgClientLoggedOff"]) => void;
  stateChange: (event: StateChangeEvent) => void;
  reconnecting: (event: ReconnectingEvent) => void;
  reconnected: (result: LoginResult) => void;
  reconnectFailed: (error: unknown) => void;
  refreshTokenRotated: (event: RefreshTokenRotatedEvent) => void;
}

export type SteamClientEvents = SteamClientLifecycleEvents & SteamMessageEvents;

export type SteamClientOptions = Omit<ConnectionOptions, "steamCM" | "timeout"> & {
  /** Connection and directory lookup timeout in milliseconds (`1000`–`45000`). Defaults to `15_000`. */
  timeout?: number;
  /** Explicit Steam CM server `{ host, port }`. Uses automatic CM discovery when omitted. */
  steamCM?: SteamCMServer;
  /** Automatic reconnect configuration. Enabled (`true`) by default; pass `false` to disable. */
  reconnect?: boolean | ReconnectOptions;
};
