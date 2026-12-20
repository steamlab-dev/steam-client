/**
 * Classifies connection, protocol, and `EResult` failures into `infra`, `cm_rotate`, or `fatal` reconnect policies.
 */

import { EResult } from "@/common/steam-language/EResult";
import { ConnectionError } from "@/connection/error";
import { SteamClientError } from "@/steam-client/error";
import type { FailureCategory } from "@/steam-client/types";
import { SteamProtocolEResultError, SteamProtocolError } from "@/steam-protocol/error";

/** Single-CM problems that warrant rotating to a different CM without treating Steam as down. */
const CM_ROTATE_ERESULTS = new Set<number>([EResult.TryAnotherCM, EResult.Busy]);

/** Transient infrastructure/Steam-edge problems safe to retry through the outage coordinator. */
const INFRA_ERESULTS = new Set<number>([
  EResult.NoConnection,
  EResult.Timeout,
  EResult.ServiceUnavailable,
  EResult.ServiceReadOnly,
  EResult.RemoteDisconnect,
  EResult.ConnectFailed,
  EResult.IOFailure,
  EResult.TryLater,
  EResult.Fail,
]);

/** Walks nested `SteamClientError.cause` chains to extract an underlying Steam `EResult` code. */
export function extractEResultCode(error: unknown): number | undefined {
  let current: unknown = error;
  const seen = new Set<unknown>();

  while (current !== undefined && !seen.has(current)) {
    if (current instanceof SteamProtocolEResultError) {
      return current.eresultCode;
    }
    if (!(current instanceof SteamClientError) || current.cause === undefined) {
      return undefined;
    }
    seen.add(current);
    current = current.cause;
  }

  return undefined;
}

/**
 * Classifies a Steam `EResult` into a reconnect/outage handling category.
 * Auth, session-takeover (`LoggedInElsewhere`, `LogonSessionReplaced`, `AlreadyLoggedInElsewhere`),
 * and unrecognized codes default to `"fatal"` to prevent kick wars and retry floods.
 */
export function classifyEResult(eresult?: number): FailureCategory {
  if (eresult === undefined || INFRA_ERESULTS.has(eresult)) {
    return "infra";
  }
  if (CM_ROTATE_ERESULTS.has(eresult)) {
    return "cm_rotate";
  }
  if (eresult === EResult.RateLimitExceeded) {
    return "rate_limit";
  }
  return "fatal";
}

/** Classifies arbitrary connection, protocol, or service errors into a `FailureCategory`. */
export function classifyFailure(error: unknown, seen = new Set<unknown>()): FailureCategory {
  const eresultCode = extractEResultCode(error);
  if (eresultCode !== undefined) {
    return classifyEResult(eresultCode);
  }

  if (error instanceof Error && error.name === "AbortError") {
    return "cancelled";
  }

  if (error instanceof SteamClientError) {
    if (error.subsystem === "validation") {
      return "fatal";
    }
    if (error.subsystem === "client" || error.subsystem === "session") {
      const msg = error.message;
      if (msg.includes("cancelled") || msg.includes("Disconnected while logging in")) {
        return "cancelled";
      }
    }
    if (error.cause !== undefined && !seen.has(error)) {
      seen.add(error);
      return classifyFailure(error.cause, seen);
    }
  }

  if (error instanceof ConnectionError || error instanceof SteamProtocolError) {
    return "infra";
  }

  return "infra";
}
