/**
 * Shared TypeScript types for Steam unified services, Steam Guard modes, and auth polling options.
 */

import type { AuthenticationService } from "./authentication";
import type { PlayerService } from "./player";
import type { StoreService } from "./store";

export type SteamGuardType =
  | "unknown"
  | "none"
  | "email_code"
  | "device_code"
  | "device_confirmation"
  | "email_confirmation"
  | "machine_token"
  | "legacy_machine_auth";

export interface PollAuthSessionOptions {
  intervalMs?: number;
  timeoutMs?: number;
  signal?: AbortSignal;
  maxTransientErrors?: number;
  onChallenge?: (challengeUrl: string) => void;
}

export interface Services {
  authentication: AuthenticationService;
  player: PlayerService;
  store: StoreService;
}
