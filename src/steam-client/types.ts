import type { SteamProtos } from "@/common/steam-language";
import type { ESessionPersistence } from "@/common/steam-language/steam/enums";
import type { CAuthentication_DeviceDetails } from "@/common/steam-language/steam/protos";
import type { ConnectionOptions, SteamCMServer } from "@/connection/types";
import type { SteamGuardType } from "@/steam-client/services/utils";
import type { SteamMessageEvents, SteamProtocolLifecycleEvents } from "@/steam-protocol/types";

export type { SteamGuardType };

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
  /** Maximum reconnect attempts before giving up and emitting `"reconnectFailed"`. Defaults to `Infinity`. */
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

export interface SteamAuthTokens {
  refreshToken: string;
  accessToken: string;
  guardData?: string;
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

export interface SteamClientLifecycleEvents extends SteamProtocolLifecycleEvents {
  loggedOff: (body: SteamProtos["CMsgClientLoggedOff"]) => void;
  stateChange: (event: StateChangeEvent) => void;
  reconnecting: (event: ReconnectingEvent) => void;
  reconnected: (result: LoginResult) => void;
  reconnectFailed: (error: unknown) => void;
}

export type SteamClientEvents = SteamClientLifecycleEvents & SteamMessageEvents;

export type SteamClientOptions = Omit<ConnectionOptions, "steamCM"> & {
  steamCM?: SteamCMServer;
  /** Automatic reconnect configuration. Enabled (`true`) by default; pass `false` to disable. */
  reconnect?: boolean | ReconnectOptions;
};
