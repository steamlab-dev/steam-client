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
  CAuthentication_GetAuthSessionRiskInfo_Request,
  CAuthentication_GetAuthSessionRiskInfo_Response,
  CAuthentication_GetAuthSessionsForAccount_Request,
  CAuthentication_GetAuthSessionsForAccount_Response,
  CAuthentication_GetPasswordRSAPublicKey_Request,
  CAuthentication_GetPasswordRSAPublicKey_Response,
  CAuthentication_NotifyRiskQuizResults_Notification,
  CAuthentication_PollAuthSessionStatus_Request,
  CAuthentication_PollAuthSessionStatus_Response,
  CAuthentication_RefreshToken_Enumerate_Request,
  CAuthentication_RefreshToken_Enumerate_Response,
  CAuthentication_RefreshToken_Revoke_Request,
  CAuthentication_RefreshToken_Revoke_Response,
  CAuthentication_Token_Revoke_Request,
  CAuthentication_Token_Revoke_Response,
  CAuthentication_UpdateAuthSessionWithMobileConfirmation_Request,
  CAuthentication_UpdateAuthSessionWithMobileConfirmation_Response,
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
import type { SteamProtocol } from "@/steam-protocol/steam-protocol";
import type { PollAuthSessionOptions } from "./types";

const DEFAULT_POLL_INTERVAL_MS = 5_000;
const DEFAULT_POLL_TIMEOUT_MS = 120_000;
const DEFAULT_MAX_TRANSIENT_POLL_ERRORS = 2;

const RETRYABLE_POLL_ERESULTS = new Set<number>([
  EResult.Busy,
  EResult.Timeout,
  EResult.ServiceUnavailable,
]);

export class AuthenticationService implements AuthenticationServiceContract {
  private readonly steamProtocol: SteamProtocol;

  constructor(steamProtocol: SteamProtocol) {
    this.steamProtocol = steamProtocol;
  }

  async GetPasswordRSAPublicKey(
    request: CAuthentication_GetPasswordRSAPublicKey_Request,
    options?: { signal?: AbortSignal },
  ): Promise<CAuthentication_GetPasswordRSAPublicKey_Response> {
    try {
      const req = {
        message: "CAuthentication_GetPasswordRSAPublicKey_Request" as const,
        payload: request,
      };
      return options?.signal
        ? await this.steamProtocol.sendServiceCallWithRes(req, { signal: options.signal })
        : await this.steamProtocol.sendServiceCallWithRes(req);
    } catch (error) {
      this.wrapServiceError("Failed to get password RSA public key", error);
    }
  }

  async BeginAuthSessionViaQR(
    request: CAuthentication_BeginAuthSessionViaQR_Request,
    options?: { signal?: AbortSignal },
  ): Promise<CAuthentication_BeginAuthSessionViaQR_Response> {
    try {
      const req = {
        message: "CAuthentication_BeginAuthSessionViaQR_Request" as const,
        payload: {
          ...request,
          device_details: {
            platform_type: EAuthTokenPlatformType.k_EAuthTokenPlatformType_SteamClient,
            os_type: SteamProtoConstants.Win11,
            gaming_device_type: 1,
            ...(request.device_details ?? {}),
          },
        },
      };
      return options?.signal
        ? await this.steamProtocol.sendServiceCallWithRes(req, { signal: options.signal })
        : await this.steamProtocol.sendServiceCallWithRes(req);
    } catch (error) {
      this.wrapServiceError("Failed to begin auth session via QR", error);
    }
  }

  async BeginAuthSessionViaCredentials(
    request: CAuthentication_BeginAuthSessionViaCredentials_Request,
    options?: { signal?: AbortSignal },
  ): Promise<CAuthentication_BeginAuthSessionViaCredentials_Response> {
    const req: CAuthentication_BeginAuthSessionViaCredentials_Request = {
      remember_login: true,
      persistence: ESessionPersistence.k_ESessionPersistence_Persistent,
      website_id: "unknown",
      ...request,
      device_details: {
        platform_type: EAuthTokenPlatformType.k_EAuthTokenPlatformType_SteamClient,
        os_type: SteamProtoConstants.Win11,
        gaming_device_type: 1,
        ...(request.device_details ?? {}),
      },
    };

    try {
      const serviceReq = {
        message: "CAuthentication_BeginAuthSessionViaCredentials_Request" as const,
        payload: req,
      };
      return options?.signal
        ? await this.steamProtocol.sendServiceCallWithRes(serviceReq, { signal: options.signal })
        : await this.steamProtocol.sendServiceCallWithRes(serviceReq);
    } catch (error) {
      this.wrapServiceError("Failed to begin auth session via credentials", error);
    }
  }

  async PollAuthSessionStatus(
    request: CAuthentication_PollAuthSessionStatus_Request,
    options?: PollAuthSessionOptions,
  ): Promise<CAuthentication_PollAuthSessionStatus_Response> {
    const pollInterval = options?.intervalMs ?? DEFAULT_POLL_INTERVAL_MS;
    if (typeof pollInterval !== "number" || !Number.isFinite(pollInterval) || pollInterval <= 0) {
      throw new SteamClientError(
        "Polling intervalMs must be a positive finite number",
        "validation",
      );
    }
    const maxDuration = options?.timeoutMs ?? DEFAULT_POLL_TIMEOUT_MS;
    if (typeof maxDuration !== "number" || !Number.isFinite(maxDuration) || maxDuration <= 0) {
      throw new SteamClientError(
        "Polling timeoutMs must be a positive finite number",
        "validation",
      );
    }
    const maxTransientErrors = options?.maxTransientErrors ?? DEFAULT_MAX_TRANSIENT_POLL_ERRORS;

    const timeoutController = new AbortController();
    const timeoutTimer = globalThis.setTimeout(() => {
      timeoutController.abort();
    }, maxDuration);
    timeoutTimer.unref?.();

    const signals: AbortSignal[] = [timeoutController.signal];
    if (options?.signal) {
      signals.push(options.signal);
    }
    const signal = AbortSignal.any(signals);
    const forwardRpcSignal = options?.signal !== undefined || options?.timeoutMs !== undefined;
    const pollRequest: CAuthentication_PollAuthSessionStatus_Request = { ...request };
    let consecutiveTransientErrors = 0;

    try {
      while (!signal.aborted) {
        try {
          const serviceReq = {
            message: "CAuthentication_PollAuthSessionStatus_Request" as const,
            payload: pollRequest,
          };
          const response = forwardRpcSignal
            ? await this.steamProtocol.sendServiceCallWithRes(serviceReq, { signal })
            : await this.steamProtocol.sendServiceCallWithRes(serviceReq);
          consecutiveTransientErrors = 0;

          if (response.refresh_token && response.access_token) {
            return response;
          }

          if (response.new_client_id) {
            pollRequest.client_id = response.new_client_id;
          }

          if (response.new_challenge_url) {
            options?.onChallenge?.(response.new_challenge_url);
          }

          await setTimeout(pollInterval, undefined, { signal });
        } catch (error) {
          if (options?.signal?.aborted) {
            throw options.signal.reason instanceof SteamClientError
              ? options.signal.reason
              : new SteamClientError("Polling cancelled", "session", error);
          }

          if (timeoutController.signal.aborted || signal.aborted) {
            throw new SteamClientError(
              `Polling timed out after ${maxDuration / 1000} seconds.`,
              "session",
              error,
            );
          }

          if (this.isRetryablePollError(error) && consecutiveTransientErrors < maxTransientErrors) {
            consecutiveTransientErrors += 1;
            try {
              await setTimeout(pollInterval, undefined, { signal });
              continue;
            } catch (waitError) {
              if (options?.signal?.aborted) {
                throw options.signal.reason instanceof SteamClientError
                  ? options.signal.reason
                  : new SteamClientError("Polling cancelled", "session", waitError);
              }
              if (timeoutController.signal.aborted || signal.aborted) {
                throw new SteamClientError(
                  `Polling timed out after ${maxDuration / 1000} seconds.`,
                  "session",
                  error,
                );
              }
            }
          }

          this.wrapServiceError("Failed to poll auth session status", error);
        }
      }

      if (options?.signal?.aborted) {
        throw options.signal.reason instanceof SteamClientError
          ? options.signal.reason
          : new SteamClientError("Polling cancelled", "session");
      }

      throw new SteamClientError(
        `Polling timed out after ${maxDuration / 1000} seconds.`,
        "session",
      );
    } finally {
      globalThis.clearTimeout(timeoutTimer);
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
    return true;
  }

  async UpdateAuthSessionWithSteamGuardCode(
    payload: CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request,
    options?: { signal?: AbortSignal },
  ): Promise<CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response> {
    try {
      const req = {
        message: "CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request" as const,
        payload,
      };
      return options?.signal
        ? await this.steamProtocol.sendServiceCallWithRes(req, { signal: options.signal })
        : await this.steamProtocol.sendServiceCallWithRes(req);
    } catch (error) {
      this.wrapServiceError("Failed to update auth session with steam guard code", error);
    }
  }

  async GetAuthSessionInfo(
    request: CAuthentication_GetAuthSessionInfo_Request,
  ): Promise<CAuthentication_GetAuthSessionInfo_Response> {
    try {
      return await this.steamProtocol.sendServiceCallWithRes({
        message: "CAuthentication_GetAuthSessionInfo_Request",
        payload: request,
      });
    } catch (error) {
      this.wrapServiceError("Failed to get auth session info", error);
    }
  }

  async RevokeToken(
    payload: CAuthentication_Token_Revoke_Request,
  ): Promise<CAuthentication_Token_Revoke_Response> {
    try {
      return await this.steamProtocol.sendServiceCallWithRes({
        message: "CAuthentication_Token_Revoke_Request",
        payload,
      });
    } catch (error) {
      this.wrapServiceError("Failed to revoke token", error);
    }
  }

  GetAuthSessionRiskInfo(
    _request: CAuthentication_GetAuthSessionRiskInfo_Request,
  ): Promise<CAuthentication_GetAuthSessionRiskInfo_Response> {
    return this.notImplemented("GetAuthSessionRiskInfo");
  }

  async NotifyRiskQuizResults(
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

  UpdateAuthSessionWithMobileConfirmation(
    _request: CAuthentication_UpdateAuthSessionWithMobileConfirmation_Request,
  ): Promise<CAuthentication_UpdateAuthSessionWithMobileConfirmation_Response> {
    return this.notImplemented("UpdateAuthSessionWithMobileConfirmation");
  }

  GenerateAccessTokenForApp(
    _request: CAuthentication_AccessToken_GenerateForApp_Request,
  ): Promise<CAuthentication_AccessToken_GenerateForApp_Response> {
    return this.notImplemented("GenerateAccessTokenForApp");
  }

  EnumerateTokens(
    _request: CAuthentication_RefreshToken_Enumerate_Request,
  ): Promise<CAuthentication_RefreshToken_Enumerate_Response> {
    return this.notImplemented("EnumerateTokens");
  }

  GetAuthSessionsForAccount(
    _request: CAuthentication_GetAuthSessionsForAccount_Request,
  ): Promise<CAuthentication_GetAuthSessionsForAccount_Response> {
    return this.notImplemented("GetAuthSessionsForAccount");
  }

  MigrateMobileSession(_request: {
    steamid?: bigint;
    token?: string;
    signature?: string;
  }): Promise<{ refresh_token?: string; access_token?: string }> {
    return this.notImplemented("MigrateMobileSession");
  }

  RevokeRefreshToken(
    _request: CAuthentication_RefreshToken_Revoke_Request,
  ): Promise<CAuthentication_RefreshToken_Revoke_Response> {
    return this.notImplemented("RevokeRefreshToken");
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

  private notImplemented(methodName: string): Promise<never> {
    return Promise.reject(
      new SteamClientError(`Method not implemented: ${methodName}`, "services"),
    );
  }
}
