import { setTimeout } from "node:timers/promises";
import { EMsg, EResult, type SteamProtos } from "@/common/steam-language";
import {
  EAuthSessionGuardType,
  EAuthTokenPlatformType,
  ESessionPersistence,
} from "@/common/steam-language/steam/enums";
import type {
  CAuthentication_AccessToken_GenerateForApp_Request,
  CAuthentication_AccessToken_GenerateForApp_Response,
  CAuthentication_BeginAuthSessionViaCredentials_Request,
  CAuthentication_BeginAuthSessionViaCredentials_Response,
  CAuthentication_BeginAuthSessionViaQR_Request,
  CAuthentication_BeginAuthSessionViaQR_Response,
  CAuthentication_DeviceDetails,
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
import type { AuthenticationService as IAuthenticationService } from "@/common/steam-language/steam/services";
import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import { jwtToJson } from "@/common/utils";
import SteamClientError, { type SteamClientSubsystem } from "@/steam-client/error";
import SteamProtoConstants from "@/steam-protocol/constants";
import { SteamProtocolEResultError, SteamProtocolError } from "@/steam-protocol/error";
import { SteamProtoError } from "@/steam-protocol/proto-manager";
import type SteamProtocol from "@/steam-protocol/steam-protocol";
import {
  buildClientLogonPayload,
  createMachineId,
  createMachineName,
  encryptRsaPassword,
  hasConfirmationType,
  mapSteamGuardToString,
  type SteamGuardType,
} from "./utils";

export interface LoginViaCredentialsReq {
  account_name: string;
  password: string;
  device_details?: CAuthentication_DeviceDetails;
  guard_data?: string;
  persistence?: ESessionPersistence;
  website_id?: string;
  remember_login?: boolean;
}

export interface LoginOptions {
  signal?: AbortSignal;
  timeoutMs?: number;
  preferred2faMethod?: "code" | "confirmation";
}

export interface SteamAuthTokens {
  refreshToken: string;
  accessToken: string;
  guardData?: string;
}

const DEFAULT_POLL_INTERVAL_MS = 5_000;
const DEFAULT_POLL_TIMEOUT_MS = 120_000;
const DEFAULT_MAX_TRANSIENT_POLL_ERRORS = 2;
const MIN_POLL_INTERVAL_MS = 2_000;
const MAX_POLL_INTERVAL_MS = 10_000;

const RETRYABLE_POLL_ERESULTS = new Set<number>([
  EResult.Busy,
  EResult.Timeout,
  EResult.ServiceUnavailable,
]);

const resolvePollIntervalMs = (intervalSeconds?: number): number => {
  if (typeof intervalSeconds !== "number" || !Number.isFinite(intervalSeconds)) {
    return DEFAULT_POLL_INTERVAL_MS;
  }
  return Math.min(MAX_POLL_INTERVAL_MS, Math.max(MIN_POLL_INTERVAL_MS, intervalSeconds * 1000));
};

export interface PollAuthSessionOptions {
  intervalMs?: number;
  timeoutMs?: number;
  signal?: AbortSignal;
  maxTransientErrors?: number;
}

export interface AuthenticationEvents {
  "authentication-qr": (body: { challengeUrl: string }) => void;
  "authentication-2fa-required": (body: { guardType: SteamGuardType }) => void;
  "steam-auth-tokens": (body: { tokens: SteamAuthTokens }) => void;
  disconnected?: (body: unknown) => void;
}

export type SteamGuardCodeProvider = (guardType: SteamGuardType) => Promise<string>;
export type LogonRequester = (
  req: SteamProtos["CMsgClientLogon"],
) => Promise<SteamProtos["CMsgClientLogOnResponse"]>;

export default class AuthenticationService implements IAuthenticationService {
  private lock = false;

  constructor(
    private readonly steamProtocol: SteamProtocol,
    private readonly emitter: TypedEventEmitter<AuthenticationEvents>,
    private readonly performLogon?: LogonRequester,
  ) {}

  async loginViaQr(
    req: CAuthentication_DeviceDetails = {},
    options?: LoginOptions,
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
    if (options?.signal?.aborted) {
      throw new SteamClientError("Polling cancelled", "session", options.signal.reason);
    }
    this.acquireLock();

    const device_details: CAuthentication_DeviceDetails = {
      device_friendly_name: createMachineName(),
      machine_id: createMachineId(),
      ...req,
    };

    try {
      // 1. Begin authentication via QR
      const beginAuthRes = options?.signal
        ? await this.BeginAuthSessionViaQR({ device_details }, { signal: options.signal })
        : await this.BeginAuthSessionViaQR({ device_details });

      // 2. Send confirmation QR to user
      const challengeUrl = beginAuthRes.challenge_url;
      if (!challengeUrl) {
        throw new SteamClientError(
          "Missing challenge URL from BeginAuthSessionViaQR",
          "validation",
        );
      }
      this.emitter.emit("authentication-qr", {
        challengeUrl,
      });

      // 3. Start polling for user response to the QR
      const { client_id, request_id } = beginAuthRes;
      if (!client_id || !request_id) {
        throw new SteamClientError(
          "Missing client_id or request_id from BeginAuthSessionViaQR",
          "validation",
        );
      }
      const pollingRes = await this.PollAuthSessionStatus(
        {
          client_id,
          request_id,
        },
        {
          intervalMs: resolvePollIntervalMs(beginAuthRes.interval),
          signal: options?.signal,
          timeoutMs: options?.timeoutMs,
        },
      );

      // 4 & 5. Emit tokens, set steamId, and perform logon while holding the lock.
      return await this.completeAuthenticationLogon(pollingRes, device_details);
    } catch (error) {
      this.wrapServiceError("Failed to login via QR", error);
    } finally {
      this.releaseLock();
    }
  }

  async loginViaCredentials(
    req: LoginViaCredentialsReq,
    onSteamGuardRequired?: SteamGuardCodeProvider,
    options?: LoginOptions,
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
    if (options?.signal?.aborted) {
      throw new SteamClientError("Polling cancelled", "session", options.signal.reason);
    }
    this.acquireLock();

    const device_details: CAuthentication_DeviceDetails = {
      device_friendly_name: createMachineName(),
      machine_id: createMachineId(),
      ...(req.device_details ?? {}),
    };

    try {
      if (!req.account_name?.trim() || !req.password) {
        throw new SteamClientError("account_name and password are required", "validation");
      }

      const rsaReq = { account_name: req.account_name };
      // 1. Get RSA mod and key
      const rsaKeyRes = options?.signal
        ? await this.GetPasswordRSAPublicKey(rsaReq, { signal: options.signal })
        : await this.GetPasswordRSAPublicKey(rsaReq);

      // 2. Encrypt password
      const encrypted_password = await encryptRsaPassword(req.password, rsaKeyRes);

      // 3. Begin auth via credentials
      const beginCredsReq = {
        account_name: req.account_name,
        encrypted_password,
        encryption_timestamp: rsaKeyRes.timestamp,
        device_details,
        ...(req.guard_data !== undefined ? { guard_data: req.guard_data } : {}),
        ...(req.persistence !== undefined ? { persistence: req.persistence } : {}),
        ...(req.website_id !== undefined ? { website_id: req.website_id } : {}),
        ...(req.remember_login !== undefined ? { remember_login: req.remember_login } : {}),
      };
      const res = options?.signal
        ? await this.BeginAuthSessionViaCredentials(beginCredsReq, { signal: options.signal })
        : await this.BeginAuthSessionViaCredentials(beginCredsReq);

      // 4. Handle login confirmations
      await this.handleLoginConfirmations(
        res.allowed_confirmations ?? [],
        res.client_id,
        res.steamid,
        onSteamGuardRequired,
        options?.preferred2faMethod,
      );

      // 5. Start polling for user login confirmation
      if (!res.client_id || !res.request_id) {
        throw new SteamClientError(
          "Missing client_id or request_id from BeginAuthSessionViaCredentials",
          "validation",
        );
      }

      const pollingRes = await this.PollAuthSessionStatus(
        {
          client_id: res.client_id,
          request_id: res.request_id,
        },
        {
          intervalMs: resolvePollIntervalMs(res.interval),
          signal: options?.signal,
          timeoutMs: options?.timeoutMs,
        },
      );

      // 6 & 7. Emit tokens, set steamId, and perform logon while holding the lock.
      return await this.completeAuthenticationLogon(pollingRes, device_details);
    } catch (error) {
      this.wrapServiceError("Failed to login via credentials", error);
    } finally {
      this.releaseLock();
    }
  }

  private async completeAuthenticationLogon(
    pollingRes: CAuthentication_PollAuthSessionStatus_Response,
    device_details: CAuthentication_DeviceDetails,
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
    if (!pollingRes.refresh_token || !pollingRes.access_token) {
      throw new SteamClientError("Polling response missing refresh/access token", "validation");
    }

    this.emitter.emit("steam-auth-tokens", {
      tokens: {
        refreshToken: pollingRes.refresh_token,
        accessToken: pollingRes.access_token,
        ...(pollingRes.new_guard_data ? { guardData: pollingRes.new_guard_data } : {}),
      },
    });

    const token = jwtToJson(pollingRes.refresh_token);
    if (typeof token.payload.sub !== "string" || !/^\d+$/.test(token.payload.sub)) {
      throw new SteamClientError("Invalid refresh token subject (sub)", "validation");
    }
    const steamId = BigInt(token.payload.sub);
    this.steamProtocol.setSteamId(steamId);

    if (this.performLogon) {
      return await this.performLogon({
        machine_name: device_details.device_friendly_name,
        machine_id: device_details.machine_id,
        access_token: pollingRes.refresh_token,
      });
    }

    return await this.logonRequest({
      machine_name: device_details.device_friendly_name,
      machine_id: device_details.machine_id,
      access_token: pollingRes.refresh_token,
    });
  }

  private async handleLoginConfirmations(
    confirmations: SteamProtos["CAuthentication_AllowedConfirmation"][],
    client_id: bigint | undefined,
    steamid: bigint | undefined,
    onSteamGuardRequired?: SteamGuardCodeProvider,
    preferred2faMethod?: LoginOptions["preferred2faMethod"],
  ): Promise<void> {
    const GuardType = EAuthSessionGuardType;

    const hasDeviceConfirmation = hasConfirmationType(
      confirmations,
      GuardType.k_EAuthSessionGuardType_DeviceConfirmation,
    );
    const hasEmailConfirmation = hasConfirmationType(
      confirmations,
      GuardType.k_EAuthSessionGuardType_EmailConfirmation,
    );
    const hasDeviceCode = hasConfirmationType(
      confirmations,
      GuardType.k_EAuthSessionGuardType_DeviceCode,
    );
    const hasEmailCode = hasConfirmationType(
      confirmations,
      GuardType.k_EAuthSessionGuardType_EmailCode,
    );

    const preferCode =
      preferred2faMethod === "code" ||
      (preferred2faMethod === undefined && onSteamGuardRequired !== undefined);

    const submitGuardCode = async (): Promise<boolean> => {
      if (!hasDeviceCode && !hasEmailCode) {
        return false;
      }

      const guardType = hasDeviceCode
        ? GuardType.k_EAuthSessionGuardType_DeviceCode
        : GuardType.k_EAuthSessionGuardType_EmailCode;

      if (client_id === undefined || steamid === undefined) {
        throw new SteamClientError(
          "Missing client_id or steamid required to submit Steam Guard code",
          "validation",
        );
      }

      if (!onSteamGuardRequired) {
        throw new SteamClientError(
          "onSteamGuardRequired callback is required for Steam Guard code authentication",
          "validation",
        );
      }

      const guardTypeName = mapSteamGuardToString(guardType);

      // Emit event to notify that Steam Guard code is needed
      this.emitter.emit("authentication-2fa-required", {
        guardType: guardTypeName,
      });

      // Invoke callback lazily only when a Steam Guard code is actually required
      const code = await onSteamGuardRequired(guardTypeName);
      await this.UpdateAuthSessionWithSteamGuardCode({
        code,
        code_type: guardType,
        client_id,
        steamid,
      });
      return true;
    };

    const waitForConfirmation = (): boolean => {
      if (hasDeviceConfirmation) {
        this.emitter.emit("authentication-2fa-required", {
          guardType: mapSteamGuardToString(GuardType.k_EAuthSessionGuardType_DeviceConfirmation),
        });
        return true;
      }
      if (hasEmailConfirmation) {
        this.emitter.emit("authentication-2fa-required", {
          guardType: mapSteamGuardToString(GuardType.k_EAuthSessionGuardType_EmailConfirmation),
        });
        return true;
      }
      return false;
    };

    if (preferCode) {
      if (await submitGuardCode()) {
        return;
      }
      if (waitForConfirmation()) {
        return;
      }
    } else {
      if (waitForConfirmation()) {
        return;
      }
      if (await submitGuardCode()) {
        return;
      }
    }

    // Only reject machine-token methods when no supported confirmation method is available.
    if (
      hasConfirmationType(confirmations, GuardType.k_EAuthSessionGuardType_LegacyMachineAuth) ||
      hasConfirmationType(confirmations, GuardType.k_EAuthSessionGuardType_MachineToken)
    ) {
      throw new SteamClientError(
        "Machine token authentication is not supported yet.",
        "validation",
      );
    }
  }

  private logonRequest(
    req: SteamProtos["CMsgClientLogon"],
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
    return this.steamProtocol.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: buildClientLogonPayload(req),
    });
  }

  async GetPasswordRSAPublicKey(
    _request: CAuthentication_GetPasswordRSAPublicKey_Request,
    options?: { signal?: AbortSignal },
  ): Promise<CAuthentication_GetPasswordRSAPublicKey_Response> {
    try {
      const req = {
        message: "CAuthentication_GetPasswordRSAPublicKey_Request" as const,
        payload: _request,
      };
      return options?.signal
        ? await this.steamProtocol.sendServiceCallWithRes(req, { signal: options.signal })
        : await this.steamProtocol.sendServiceCallWithRes(req);
    } catch (error) {
      this.wrapServiceError("Failed to get password RSA public key", error);
    }
  }

  async BeginAuthSessionViaQR(
    _request: CAuthentication_BeginAuthSessionViaQR_Request,
    options?: { signal?: AbortSignal },
  ): Promise<CAuthentication_BeginAuthSessionViaQR_Response> {
    try {
      const req = {
        message: "CAuthentication_BeginAuthSessionViaQR_Request" as const,
        payload: {
          ..._request,
          device_details: {
            platform_type: EAuthTokenPlatformType.k_EAuthTokenPlatformType_SteamClient,
            os_type: SteamProtoConstants.Win11,
            gaming_device_type: 1,
            ...(_request.device_details ?? {}),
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
    _request: CAuthentication_BeginAuthSessionViaCredentials_Request,
    options?: { signal?: AbortSignal },
  ): Promise<CAuthentication_BeginAuthSessionViaCredentials_Response> {
    const req: CAuthentication_BeginAuthSessionViaCredentials_Request = {
      remember_login: true,
      persistence: ESessionPersistence.k_ESessionPersistence_Persistent,
      website_id: "unknown",
      ..._request,
      device_details: {
        platform_type: EAuthTokenPlatformType.k_EAuthTokenPlatformType_SteamClient,
        os_type: SteamProtoConstants.Win11,
        gaming_device_type: 1,
        ...(_request.device_details ?? {}),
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
    _request: CAuthentication_PollAuthSessionStatus_Request,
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
    const disconnectController = new AbortController();
    const onDisconnected = () => {
      disconnectController.abort(
        new SteamClientError("Disconnected while polling auth status", "session"),
      );
    };

    const emitterWithLifecycle = this.emitter as Partial<
      Pick<TypedEventEmitter<AuthenticationEvents>, "once" | "off">
    >;
    emitterWithLifecycle.once?.("disconnected", onDisconnected);

    const signals: AbortSignal[] = [timeoutController.signal, disconnectController.signal];
    if (options?.signal) {
      signals.push(options.signal);
    }
    const signal = AbortSignal.any(signals);
    const forwardRpcSignal = options?.signal !== undefined || options?.timeoutMs !== undefined;
    const pollRequest: CAuthentication_PollAuthSessionStatus_Request = { ..._request };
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

          // Check if we have both tokens - authentication is complete
          if (response.refresh_token && response.access_token) {
            return response;
          }

          // Update client_id when Steam rotates the QR challenge.
          if (response.new_client_id) {
            pollRequest.client_id = response.new_client_id;
          }

          if (response.new_challenge_url) {
            const url = response.new_challenge_url;
            this.emitter.emit("authentication-qr", {
              challengeUrl: url,
            });
          }

          // Use the promise-based setTimeout, which respects the combined AbortSignal.
          await setTimeout(pollInterval, undefined, { signal });
        } catch (error) {
          if (disconnectController.signal.aborted) {
            throw disconnectController.signal.reason instanceof SteamClientError
              ? disconnectController.signal.reason
              : new SteamClientError("Disconnected while polling auth status", "session", error);
          }

          if (options?.signal?.aborted) {
            throw new SteamClientError("Polling cancelled", "session", error);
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
              if (disconnectController.signal.aborted) {
                throw disconnectController.signal.reason instanceof SteamClientError
                  ? disconnectController.signal.reason
                  : new SteamClientError(
                      "Disconnected while polling auth status",
                      "session",
                      waitError,
                    );
              }
              if (options?.signal?.aborted) {
                throw new SteamClientError("Polling cancelled", "session", waitError);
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

          // Otherwise, re-throw the original error (e.g., fatal EResult or exhausted retries).
          this.wrapServiceError("Failed to poll auth session status", error);
        }
      }

      if (disconnectController.signal.aborted) {
        throw new SteamClientError("Disconnected while polling auth status", "session");
      }
      if (options?.signal?.aborted) {
        throw new SteamClientError("Polling cancelled", "session");
      }

      throw new SteamClientError(
        `Polling timed out after ${maxDuration / 1000} seconds.`,
        "session",
      );
    } finally {
      globalThis.clearTimeout(timeoutTimer);
      emitterWithLifecycle.off?.("disconnected", onDisconnected);
    }
  }

  private isRetryablePollError(error: unknown): boolean {
    if (error instanceof SteamClientError || error instanceof SteamProtoError) {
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
  ): Promise<CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response> {
    try {
      return await this.steamProtocol.sendServiceCallWithRes({
        message: "CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request",
        payload,
      });
    } catch (error) {
      this.wrapServiceError("Failed to update auth session with steam guard code", error);
    }
  }

  async GetAuthSessionInfo(
    _request: CAuthentication_GetAuthSessionInfo_Request,
  ): Promise<CAuthentication_GetAuthSessionInfo_Response> {
    try {
      return await this.steamProtocol.sendServiceCallWithRes({
        message: "CAuthentication_GetAuthSessionInfo_Request",
        payload: _request,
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

  private acquireLock() {
    if (this.lock) {
      throw new SteamClientError("There's an ongoing request.", "session");
    }

    this.lock = true;
  }

  private releaseLock() {
    this.lock = false;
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
