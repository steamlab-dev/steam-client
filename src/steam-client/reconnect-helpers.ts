/**
 * Pure helper functions for resolving reconnect options, jittered exponential backoff, and abortable sleep.
 */

import { SteamClientError } from "@/steam-client/error";
import type {
  CoordinatorOutcome,
  FailureCategory,
  ReconnectOptions,
  ResolvedReconnectConfig,
} from "@/steam-client/types";

const DEFAULT_RECONNECT_MAX_ATTEMPTS = 10;
const DEFAULT_RECONNECT_BASE_DELAY_MS = 1_000;
const DEFAULT_RECONNECT_MAX_DELAY_MS = 30_000;
const MIN_RECONNECT_DELAY_FLOOR_MS = 50;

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

  let maxAttempts = opts.maxAttempts ?? DEFAULT_RECONNECT_MAX_ATTEMPTS;
  if (
    typeof maxAttempts !== "number" ||
    Number.isNaN(maxAttempts) ||
    maxAttempts < 0 ||
    (Number.isFinite(maxAttempts) && !Number.isInteger(maxAttempts))
  ) {
    throw new SteamClientError(
      "reconnect.maxAttempts must be a non-negative integer or Infinity",
      "validation",
    );
  }

  const rawBaseDelay = opts.baseDelayMs ?? DEFAULT_RECONNECT_BASE_DELAY_MS;
  if (typeof rawBaseDelay !== "number" || !Number.isFinite(rawBaseDelay) || rawBaseDelay <= 0) {
    throw new SteamClientError(
      "reconnect.baseDelayMs must be a positive finite number",
      "validation",
    );
  }

  const rawMaxDelay = opts.maxDelayMs ?? DEFAULT_RECONNECT_MAX_DELAY_MS;
  if (typeof rawMaxDelay !== "number" || !Number.isFinite(rawMaxDelay) || rawMaxDelay <= 0) {
    throw new SteamClientError(
      "reconnect.maxDelayMs must be a positive finite number",
      "validation",
    );
  }

  const baseDelayMs = Math.max(50, rawBaseDelay);
  const maxDelayMs = Math.max(baseDelayMs, 100, rawMaxDelay);
  const enabled = (opts.enabled ?? true) && maxAttempts > 0;
  if (!enabled) {
    maxAttempts = 0;
  }

  return {
    enabled,
    maxAttempts,
    baseDelayMs,
    maxDelayMs,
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

/** Computes equal-jittered exponential backoff delay in milliseconds with a non-zero minimum floor. */
export function computeReconnectDelayMs(
  attempt: number,
  baseDelayMs: number,
  maxDelayMs: number,
): number {
  const ceiling = Math.min(maxDelayMs, baseDelayMs * 2 ** Math.min(Math.max(0, attempt - 1), 30));
  const floor = Math.min(
    ceiling,
    Math.max(MIN_RECONNECT_DELAY_FLOOR_MS, Math.floor(ceiling * 0.5)),
  );
  return floor + Math.floor(Math.random() * (ceiling - floor + 1));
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
