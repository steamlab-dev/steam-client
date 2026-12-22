/**
 * Client-side wrapper for Steam's `IAuthentication` unified service (RSA keys, auth sessions, polling, and token management).
 */

import { setTimeout } from "node:timers/promises";
import { EResult } from "@/common/steam-language";
import { EAuthTokenPlatformType, ESessionPersistence } from "@/common/steam-language/steam/enums";
import type {
  CAuthentication_AccessToken_GenerateForApp_Request,
  CAuthentication_AccessToken_GenerateForApp_Response,
  CAuthentication_BeginAuthSessionViaCredentials_Request,
  CAuthentication_BeginAuthSessionViaCredentials_Response,
  CAuthentication_BeginAuthSessionViaQR_Request,
  CAuthentication_BeginAuthSessionViaQR_Response,
  CAuthentication_GetAuthSessionInfo_Request,
  CAuthentication_GetAuthSessionInfo_Response,
  CAuthentication_GetPasswordRSAPublicKey_Request,
  CAuthentication_GetPasswordRSAPublicKey_Response,
  CAuthentication_NotifyRiskQuizResults_Notification,
  CAuthentication_PollAuthSessionStatus_Request,
  CAuthentication_PollAuthSessionStatus_Response,
  CAuthentication_Token_Revoke_Request,
  CAuthentication_Token_Revoke_Response,
  CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request,
  CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response,
} from "@/common/steam-language/steam/protos";
import type { AuthenticationService as AuthenticationServiceContract } from "@/common/steam-language/steam/services";
import { ConnectionError } from "@/connection/error";
import { SteamClientError, type SteamClientSubsystem } from "@/steam-client/error";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import {
  SteamProtocolEResultError,
  SteamProtocolError,
  SteamProtoError,
} from "@/steam-protocol/error";
import type {
  MessengerRequestOptions,
  ServiceCallNamesWithResponse,
  ServiceCallRequestPayload,
  ServiceCallResponsePayload,
} from "@/steam-protocol/senders/types";
import type { SteamProtocol } from "@/steam-protocol/steam-protocol";
import type { PollAuthSessionOptions } from "./types";

type ImplementedAuthenticationService = Pick<
  AuthenticationServiceContract,
  | "GetPasswordRSAPublicKey"
  | "BeginAuthSessionViaQR"
  | "BeginAuthSessionViaCredentials"
  | "PollAuthSessionStatus"
  | "UpdateAuthSessionWithSteamGuardCode"
  | "GetAuthSessionInfo"
  | "GenerateAccessTokenForApp"
  | "RevokeToken"
  | "NotifyRiskQuizResults"
>;

const DEFAULT_POLL_INTERVAL_MS = 5_000;
const DEFAULT_POLL_TIMEOUT_MS = 120_000;
const DEFAULT_MAX_TRANSIENT_POLL_ERRORS = 2;
const MAX_TIMER_DELAY_MS = 2_147_483_647;

const RETRYABLE_POLL_ERESULTS = new Set<number>([
  EResult.Busy,
  EResult.Timeout,
  EResult.ServiceUnavailable,
]);

function stripUndefinedEntries<T extends object>(obj: T): Partial<T> {
  const out: Partial<T> = {};
  for (const key of Object.keys(obj) as (keyof T)[]) {
    if (obj[key] !== undefined) {
      out[key] = obj[key];
    }
  }
  return out;
}

/**
 * Wrapper for Steam's `IAuthentication` unified service.
 * For additional `IAuthentication` methods not wrapped here, use `client.sendServiceCallWithResponse()`.
 */
export class AuthenticationService implements ImplementedAuthenticationService {
  private readonly steamProtocol: SteamProtocol;

  constructor(steamProtocol: SteamProtocol) {
    this.steamProtocol = steamProtocol;
  }

  public GetPasswordRSAPublicKey(
    request: CAuthentication_GetPasswordRSAPublicKey_Request,
    options?: MessengerRequestOptions,
  ): Promise<CAuthentication_GetPasswordRSAPublicKey_Response> {
    return this.callService(
      "CAuthentication_GetPasswordRSAPublicKey_Request",
      request,
      "Failed to get password RSA public key",
      options,
    );
  }

  public BeginAuthSessionViaQR(
    request: CAuthentication_BeginAuthSessionViaQR_Request,
    options?: MessengerRequestOptions,
  ): Promise<CAuthentication_BeginAuthSessionViaQR_Response> {
    return this.callService(
      "CAuthentication_BeginAuthSessionViaQR_Request",
      {
        ...request,
        device_details: {
          platform_type: EAuthTokenPlatformType.k_EAuthTokenPlatformType_SteamClient,
          os_type: SteamProtoConstants.Win11,
          gaming_device_type: 1,
          ...(request.device_details ?? {}),
        },
      },
      "Failed to begin auth session via QR",
      options,
    );
  }

  public BeginAuthSessionViaCredentials(
    request: CAuthentication_BeginAuthSessionViaCredentials_Request,
    options?: MessengerRequestOptions,
  ): Promise<CAuthentication_BeginAuthSessionViaCredentials_Response> {
    const cleanRequest = stripUndefinedEntries(request);
    const persistence =
      cleanRequest.persistence ?? ESessionPersistence.k_ESessionPersistence_Persistent;
    const payload: CAuthentication_BeginAuthSessionViaCredentials_Request = {
      persistence,
      remember_login:
        cleanRequest.remember_login ??
        persistence === ESessionPersistence.k_ESessionPersistence_Persistent,
      website_id: "Client",
      ...cleanRequest,
      device_details: {
        platform_type: EAuthTokenPlatformType.k_EAuthTokenPlatformType_SteamClient,
        os_type: SteamProtoConstants.Win11,
        gaming_device_type: 1,
        ...(cleanRequest.device_details ?? {}),
      },
    };

    return this.callService(
      "CAuthentication_BeginAuthSessionViaCredentials_Request",
      payload,
      "Failed to begin auth session via credentials",
      options,
    );
  }

  public async PollAuthSessionStatus(
    request: CAuthentication_PollAuthSessionStatus_Request,
    options?: PollAuthSessionOptions,
  ): Promise<CAuthentication_PollAuthSessionStatus_Response> {
    if (options?.signal?.aborted) {
      throw options.signal.reason instanceof SteamClientError
        ? options.signal.reason
        : new SteamClientError("Polling cancelled", "session");
    }

    const pollInterval = options?.intervalMs ?? DEFAULT_POLL_INTERVAL_MS;
    if (
      typeof pollInterval !== "number" ||
      !Number.isFinite(pollInterval) ||
      pollInterval <= 0 ||
      pollInterval > MAX_TIMER_DELAY_MS
    ) {
      throw new SteamClientError(
        "Polling intervalMs must be a positive finite number",
        "validation",
      );
    }
    const maxDuration = options?.timeoutMs ?? DEFAULT_POLL_TIMEOUT_MS;
    if (
      typeof maxDuration !== "number" ||
      !Number.isFinite(maxDuration) ||
      maxDuration <= 0 ||
      maxDuration > MAX_TIMER_DELAY_MS
    ) {
      throw new SteamClientError(
        "Polling timeoutMs must be a positive finite number",
        "validation",
      );
    }
    const maxTransientErrors = options?.maxTransientErrors ?? DEFAULT_MAX_TRANSIENT_POLL_ERRORS;
    if (!Number.isInteger(maxTransientErrors) || maxTransientErrors < 0) {
      throw new SteamClientError(
        "Polling maxTransientErrors must be a non-negative integer",
        "validation",
      );
    }

    const timeoutController = new AbortController();
    const timeoutTimer = globalThis.setTimeout(() => {
      timeoutController.abort();
    }, maxDuration);
    timeoutTimer.unref?.();

    const signal = options?.signal
      ? AbortSignal.any([timeoutController.signal, options.signal])
      : timeoutController.signal;
    const pollRequest: CAuthentication_PollAuthSessionStatus_Request = { ...request };
    let consecutiveTransientErrors = 0;

    try {
      while (!signal.aborted) {
        let response: CAuthentication_PollAuthSessionStatus_Response;
        try {
          response = await this.steamProtocol.sendServiceCallWithRes(
            {
              message: "CAuthentication_PollAuthSessionStatus_Request" as const,
              payload: pollRequest,
            },
            { signal },
          );
          consecutiveTransientErrors = 0;
        } catch (error) {
          this.throwIfPollAbortedOrTimedOut(
            error,
            options?.signal,
            timeoutController.signal,
            maxDuration,
          );

          if (this.isRetryablePollError(error) && consecutiveTransientErrors < maxTransientErrors) {
            consecutiveTransientErrors += 1;
            try {
              await setTimeout(pollInterval, undefined, { signal, ref: false });
              continue;
            } catch (waitError) {
              this.throwIfPollAbortedOrTimedOut(
                error,
                options?.signal,
                timeoutController.signal,
                maxDuration,
                waitError,
              );
            }
          }

          this.wrapServiceError("Failed to poll auth session status", error);
        }

        if (response.refresh_token && response.access_token) {
          return response;
        }

        if (response.new_client_id) {
          pollRequest.client_id = response.new_client_id;
        }

        if (response.new_challenge_url) {
          options?.onChallenge?.(response.new_challenge_url);
        }

        try {
          await setTimeout(pollInterval, undefined, { signal, ref: false });
        } catch (waitError) {
          this.throwIfPollAbortedOrTimedOut(
            waitError,
            options?.signal,
            timeoutController.signal,
            maxDuration,
          );
          this.wrapServiceError("Failed to poll auth session status", waitError);
        }
      }

      this.throwIfPollAbortedOrTimedOut(
        undefined,
        options?.signal,
        timeoutController.signal,
        maxDuration,
      );
      throw new SteamClientError(
        `Polling timed out after ${maxDuration / 1000} seconds.`,
        "session",
      );
    } finally {
      globalThis.clearTimeout(timeoutTimer);
    }
  }

  public UpdateAuthSessionWithSteamGuardCode(
    payload: CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request,
    options?: MessengerRequestOptions,
  ): Promise<CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response> {
    return this.callService(
      "CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request",
      payload,
      "Failed to update auth session with steam guard code",
      options,
    );
  }

  public GetAuthSessionInfo(
    request: CAuthentication_GetAuthSessionInfo_Request,
    options?: MessengerRequestOptions,
  ): Promise<CAuthentication_GetAuthSessionInfo_Response> {
    return this.callService(
      "CAuthentication_GetAuthSessionInfo_Request",
      request,
      "Failed to get auth session info",
      options,
    );
  }

  public GenerateAccessTokenForApp(
    request: CAuthentication_AccessToken_GenerateForApp_Request,
    options?: MessengerRequestOptions,
  ): Promise<CAuthentication_AccessToken_GenerateForApp_Response> {
    return this.callService(
      "CAuthentication_AccessToken_GenerateForApp_Request",
      request,
      "Failed to generate access token for app",
      options,
    );
  }

  public RevokeToken(
    payload: CAuthentication_Token_Revoke_Request,
    options?: MessengerRequestOptions,
  ): Promise<CAuthentication_Token_Revoke_Response> {
    return this.callService(
      "CAuthentication_Token_Revoke_Request",
      payload,
      "Failed to revoke token",
      options,
    );
  }

  public async NotifyRiskQuizResults(
    payload: CAuthentication_NotifyRiskQuizResults_Notification,
  ): Promise<void> {
    try {
      this.steamProtocol.sendServiceCall({
        message: "CAuthentication_NotifyRiskQuizResults_Notification",
        payload,
      });
    } catch (error) {
      this.wrapServiceError("Failed to notify risk quiz results", error);
    }
  }

  private async callService<K extends ServiceCallNamesWithResponse>(
    message: K,
    payload: ServiceCallRequestPayload<K>,
    errorMessage: string,
    options?: MessengerRequestOptions,
  ): Promise<ServiceCallResponsePayload<K>> {
    try {
      const req = { message, payload };
      return options
        ? await this.steamProtocol.sendServiceCallWithRes(req, options)
        : await this.steamProtocol.sendServiceCallWithRes(req);
    } catch (error) {
      this.wrapServiceError(errorMessage, error);
    }
  }

  private throwIfPollAbortedOrTimedOut(
    error: unknown,
    callerSignal: AbortSignal | undefined,
    timeoutSignal: AbortSignal,
    maxDuration: number,
    fallbackCause?: unknown,
  ): void {
    if (callerSignal?.aborted) {
      throw callerSignal.reason instanceof SteamClientError
        ? callerSignal.reason
        : new SteamClientError("Polling cancelled", "session", error ?? fallbackCause);
    }
    if (timeoutSignal.aborted) {
      throw new SteamClientError(
        `Polling timed out after ${maxDuration / 1000} seconds.`,
        "session",
        error ?? fallbackCause,
      );
    }
  }

  private isRetryablePollError(error: unknown): boolean {
    if (
      error instanceof SteamClientError ||
      error instanceof SteamProtoError ||
      error instanceof ConnectionError
    ) {
      return false;
    }
    if (error instanceof SteamProtocolEResultError) {
      return RETRYABLE_POLL_ERESULTS.has(error.eresultCode);
    }
    if (error instanceof SteamProtocolError) {
      return error.subsystem === "pending-request" && !error.message.includes("aborted");
    }
    return false;
  }

  private wrapServiceError(
    message: string,
    err: unknown,
    subsystem: SteamClientSubsystem = "services",
  ): never {
    if (err instanceof SteamClientError || err instanceof SteamProtocolEResultError) {
      throw err;
    }
    throw new SteamClientError(message, subsystem, err);
  }
}
