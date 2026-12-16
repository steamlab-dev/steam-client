import { setTimeout } from "node:timers/promises";
import { EMsg, type SteamProtos } from "@/common/steam-language";
import { ESessionPersistence } from "@/common/steam-language/protos-definitions/steam/enums";
import {
  type CAuthentication_AccessToken_GenerateForApp_Request,
  type CAuthentication_AccessToken_GenerateForApp_Response,
  type CAuthentication_BeginAuthSessionViaCredentials_Request,
  type CAuthentication_BeginAuthSessionViaCredentials_Response,
  type CAuthentication_BeginAuthSessionViaQR_Request,
  type CAuthentication_BeginAuthSessionViaQR_Response,
  type CAuthentication_DeviceDetails,
  type CAuthentication_GetAuthSessionInfo_Request,
  type CAuthentication_GetAuthSessionInfo_Response,
  type CAuthentication_GetAuthSessionRiskInfo_Request,
  type CAuthentication_GetAuthSessionRiskInfo_Response,
  type CAuthentication_GetAuthSessionsForAccount_Request,
  type CAuthentication_GetAuthSessionsForAccount_Response,
  type CAuthentication_GetPasswordRSAPublicKey_Request,
  type CAuthentication_GetPasswordRSAPublicKey_Response,
  type CAuthentication_NotifyRiskQuizResults_Notification,
  type CAuthentication_PollAuthSessionStatus_Request,
  type CAuthentication_PollAuthSessionStatus_Response,
  type CAuthentication_RefreshToken_Enumerate_Request,
  type CAuthentication_RefreshToken_Enumerate_Response,
  type CAuthentication_RefreshToken_Revoke_Request,
  type CAuthentication_RefreshToken_Revoke_Response,
  type CAuthentication_Token_Revoke_Request,
  type CAuthentication_Token_Revoke_Response,
  type CAuthentication_UpdateAuthSessionWithMobileConfirmation_Request,
  type CAuthentication_UpdateAuthSessionWithMobileConfirmation_Response,
  type CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request,
  type CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response,
  EAuthSessionGuardType,
  EAuthTokenPlatformType,
  type AuthenticationService as IAuthenticationService,
} from "@/common/steam-language/protos-definitions/steam/steammessages_auth.steamclient";
import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import { jwtToJson } from "@/common/utils";
import SteamClientError, { type SteamClientSubsystem } from "@/steam-client/error";
import SteamProtoConstants from "@/steam-protocol/constants";
import type SteamProtocol from "@/steam-protocol/steam-protocol";
import {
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
}

export interface SteamAuthTokens {
  refreshToken: string;
  accessToken: string;
}

const DEFAULT_POLL_INTERVAL_MS = 5_000;
const MIN_POLL_INTERVAL_MS = 2_000;
const MAX_POLL_INTERVAL_MS = 10_000;

const resolvePollIntervalMs = (intervalSeconds?: number): number => {
  if (typeof intervalSeconds !== "number" || !Number.isFinite(intervalSeconds)) {
    return DEFAULT_POLL_INTERVAL_MS;
  }
  return Math.min(MAX_POLL_INTERVAL_MS, Math.max(MIN_POLL_INTERVAL_MS, intervalSeconds * 1000));
};

export interface PollAuthSessionOptions {
  intervalMs?: number;
  signal?: AbortSignal;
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
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
    this.acquireLock();

    const device_details: CAuthentication_DeviceDetails = {
      device_friendly_name: createMachineName(),
      machine_id: createMachineId(),
      ...req,
    };

    try {
      // 1. Begin authentication via QR
      const beginAuthRes = await this.BeginAuthSessionViaQR({ device_details });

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
        { intervalMs: resolvePollIntervalMs(beginAuthRes.interval) },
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
    onSteamGuardRequired: SteamGuardCodeProvider,
  ): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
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

      // 1. Get RSA mod and key
      const rsaKeyRes = await this.GetPasswordRSAPublicKey({
        account_name: req.account_name,
      });

      // 2. Encrypt password
      const encrypted_password = await encryptRsaPassword(req.password, rsaKeyRes);

      // 3. Begin auth via credentials
      const res = await this.BeginAuthSessionViaCredentials({
        account_name: req.account_name,
        encrypted_password,
        encryption_timestamp: rsaKeyRes.timestamp,
        device_details,
      });

      // 4. Handle login confirmations
      await this.handleLoginConfirmations(
        res.allowed_confirmations ?? [],
        res.client_id,
        res.steamid,
        onSteamGuardRequired,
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
        { intervalMs: resolvePollIntervalMs(res.interval) },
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
    onSteamGuardRequired: SteamGuardCodeProvider,
  ): Promise<void> {
    const GuardType = EAuthSessionGuardType;

    // Device or email confirmation (no code required, just notification)
    if (hasConfirmationType(confirmations, GuardType.k_EAuthSessionGuardType_DeviceConfirmation)) {
      this.emitter.emit("authentication-2fa-required", {
        guardType: mapSteamGuardToString(GuardType.k_EAuthSessionGuardType_DeviceConfirmation),
      });
      return;
    }

    if (hasConfirmationType(confirmations, GuardType.k_EAuthSessionGuardType_EmailConfirmation)) {
      this.emitter.emit("authentication-2fa-required", {
        guardType: mapSteamGuardToString(GuardType.k_EAuthSessionGuardType_EmailConfirmation),
      });
      return;
    }

    // Steam Guard code required (device or email)
    const hasDeviceCode = hasConfirmationType(
      confirmations,
      GuardType.k_EAuthSessionGuardType_DeviceCode,
    );
    const hasEmailCode = hasConfirmationType(
      confirmations,
      GuardType.k_EAuthSessionGuardType_EmailCode,
    );

    if (hasDeviceCode || hasEmailCode) {
      const guardType = hasDeviceCode
        ? GuardType.k_EAuthSessionGuardType_DeviceCode
        : GuardType.k_EAuthSessionGuardType_EmailCode;

      if (client_id === undefined || steamid === undefined) {
        throw new SteamClientError(
          "Missing client_id or steamid required to submit Steam Guard code",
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
      return;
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
      payload: {
        protocol_version: SteamProtoConstants.ProtocolVersion,
        cell_id: 4294967295,
        client_package_version: 1751405894,
        client_language: "english",
        client_os_type: SteamProtoConstants.Win11,
        should_remember_password: true,
        qos_level: 2,
        supports_rate_limit_response: true,
        priority_reason: 11,
        ...req,
      },
    });
  }

  async GetPasswordRSAPublicKey(
    _request: CAuthentication_GetPasswordRSAPublicKey_Request,
  ): Promise<CAuthentication_GetPasswordRSAPublicKey_Response> {
    try {
      return await this.steamProtocol.sendServiceCallWithRes({
        message: "CAuthentication_GetPasswordRSAPublicKey_Request",
        payload: _request,
      });
    } catch (error) {
      this.wrapServiceError("Failed to get password RSA public key", error);
    }
  }

  async BeginAuthSessionViaQR(
    _request: CAuthentication_BeginAuthSessionViaQR_Request,
  ): Promise<CAuthentication_BeginAuthSessionViaQR_Response> {
    try {
      return await this.steamProtocol.sendServiceCallWithRes({
        message: "CAuthentication_BeginAuthSessionViaQR_Request",
        payload: {
          ..._request,
          device_details: {
            platform_type: EAuthTokenPlatformType.k_EAuthTokenPlatformType_SteamClient,
            os_type: SteamProtoConstants.Win11,
            gaming_device_type: 1,
            ...(_request.device_details ?? {}),
          },
        },
      });
    } catch (error) {
      this.wrapServiceError("Failed to begin auth session via QR", error);
    }
  }

  async BeginAuthSessionViaCredentials(
    _request: CAuthentication_BeginAuthSessionViaCredentials_Request,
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
      return await this.steamProtocol.sendServiceCallWithRes({
        message: "CAuthentication_BeginAuthSessionViaCredentials_Request",
        payload: req,
      });
    } catch (error) {
      this.wrapServiceError("Failed to begin auth session via credentials", error);
    }
  }

  async PollAuthSessionStatus(
    _request: CAuthentication_PollAuthSessionStatus_Request,
    options?: PollAuthSessionOptions,
  ): Promise<CAuthentication_PollAuthSessionStatus_Response> {
    const pollInterval = options?.intervalMs ?? DEFAULT_POLL_INTERVAL_MS;
    const maxDuration = 120_000; // 2 minutes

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
    const pollRequest: CAuthentication_PollAuthSessionStatus_Request = { ..._request };

    try {
      while (!signal.aborted) {
        try {
          const response = await this.steamProtocol.sendServiceCallWithRes({
            message: "CAuthentication_PollAuthSessionStatus_Request",
            payload: pollRequest,
          });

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

          // Otherwise, re-throw the original error (e.g., a network failure).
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
  NotifyRiskQuizResults(
    _request: CAuthentication_NotifyRiskQuizResults_Notification,
  ): Promise<void> {
    return this.notImplemented("NotifyRiskQuizResults");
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
  MigrateMobileSession(
    _request: import("@/common/steam-language/protos-definitions/webui/service_authentication").CAuthentication_MigrateMobileSession_Request,
  ): Promise<
    import("@/common/steam-language/protos-definitions/webui/service_authentication").CAuthentication_MigrateMobileSession_Response
  > {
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
    if (err instanceof SteamClientError) {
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
