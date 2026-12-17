/**
 * Pure helper functions for resolving reconnect options, jittered exponential backoff, and abortable sleep.
 */

import type {
  CoordinatorOutcome,
  FailureCategory,
  ReconnectOptions,
  ResolvedReconnectConfig,
} from "@/steam-client/types";

const DEFAULT_RECONNECT_BASE_DELAY_MS = 1_000;
const DEFAULT_RECONNECT_MAX_DELAY_MS = 30_000;

/** Normalizes user-provided `reconnect` option (`boolean | ReconnectOptions`) into concrete defaults. */
export function resolveReconnectConfig(
  option?: boolean | ReconnectOptions,
): ResolvedReconnectConfig {
  if (option === false) {
    return {
      enabled: false,
      maxAttempts: 0,
      baseDelayMs: DEFAULT_RECONNECT_BASE_DELAY_MS,
      maxDelayMs: DEFAULT_RECONNECT_MAX_DELAY_MS,
      restorePersonaState: false,
      restoreGamesPlayed: false,
    };
  }

  const opts = typeof option === "object" && option !== null ? option : {};
  return {
    enabled: opts.enabled ?? true,
    maxAttempts: opts.maxAttempts ?? Number.POSITIVE_INFINITY,
    baseDelayMs: Math.max(50, opts.baseDelayMs ?? DEFAULT_RECONNECT_BASE_DELAY_MS),
    maxDelayMs: Math.max(100, opts.maxDelayMs ?? DEFAULT_RECONNECT_MAX_DELAY_MS),
    restorePersonaState: opts.restorePersonaState ?? true,
    restoreGamesPlayed: opts.restoreGamesPlayed ?? true,
    tokenProvider: opts.tokenProvider,
  };
}

/** Maps a client-side `FailureCategory` onto a `ConnectionCoordinator` permit outcome. */
export function toCoordinatorOutcome(
  category: FailureCategory,
): Exclude<CoordinatorOutcome, "success"> {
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
}

/** Computes jittered exponential backoff delay in milliseconds for a given reconnect attempt. */
export function computeReconnectDelayMs(
  attempt: number,
  baseDelayMs: number,
  maxDelayMs: number,
): number {
  const ceiling = Math.min(maxDelayMs, baseDelayMs * 2 ** Math.min(Math.max(0, attempt - 1), 5));
  return Math.floor(Math.random() * ceiling);
}

/** Resolves after `ms` milliseconds or immediately if `signal` aborts. */
export function sleepWithSignal(ms: number, signal: AbortSignal): Promise<void> {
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
}
