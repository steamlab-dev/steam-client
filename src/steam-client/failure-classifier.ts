import { EResult } from "@/common/steam-language/EResult";
import ConnectionError from "@/connection/error";
import SteamClientError from "@/steam-client/error";
import { SteamProtocolEResultError, SteamProtocolError } from "@/steam-protocol/error";

export type FailureCategory = "cm_rotate" | "infra" | "rate_limit" | "fatal" | "cancelled";

const CM_ROTATE_ERESULTS = new Set<number>([EResult.TryAnotherCM, EResult.Busy]);

const INFRA_ERESULTS = new Set<number>([
  EResult.NoConnection,
  EResult.Timeout,
  EResult.ServiceUnavailable,
  EResult.Fail,
]);

const FATAL_ERESULTS = new Set<number>([
  EResult.InvalidPassword,
  EResult.LoggedInElsewhere,
  EResult.Expired,
  EResult.LogonSessionReplaced,
  EResult.AccountDisabled,
  EResult.AlreadyLoggedInElsewhere,
  EResult.ExpiredLoginAuthCode,
  EResult.AccountLockedDown,
  EResult.AccountLoginDeniedThrottle,
]);

export function extractEResultCode(error: unknown): number | undefined {
  if (error instanceof SteamProtocolEResultError) {
    return error.eresultCode;
  }
  if (error instanceof SteamClientError && error.cause !== undefined) {
    return extractEResultCode(error.cause);
  }
  return undefined;
}

export function classifyEResult(eresult?: number): FailureCategory {
  if (eresult === undefined) {
    return "infra";
  }
  if (CM_ROTATE_ERESULTS.has(eresult)) {
    return "cm_rotate";
  }
  if (INFRA_ERESULTS.has(eresult)) {
    return "infra";
  }
  if (eresult === EResult.RateLimitExceeded) {
    return "rate_limit";
  }
  if (FATAL_ERESULTS.has(eresult)) {
    return "fatal";
  }
  return "fatal";
}

export function classifyFailure(error: unknown): FailureCategory {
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
    if (
      error.message.includes("cancelled") ||
      error.message.includes("Disconnected while logging in")
    ) {
      return "cancelled";
    }
    if (error.cause !== undefined && error.cause !== error) {
      return classifyFailure(error.cause);
    }
  }

  if (error instanceof ConnectionError || error instanceof SteamProtocolError) {
    return "infra";
  }

  return "infra";
}

export function classifyLoggedOffEResult(eresult?: number): FailureCategory {
  if (eresult === undefined) {
    return "infra";
  }
  return classifyEResult(eresult);
}
