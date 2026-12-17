import type { SteamProtos } from "@/common/steam-language";
import { EAuthSessionGuardType } from "@/common/steam-language/steam/enums";
import type {
  CAuthentication_DeviceDetails,
  CAuthentication_PollAuthSessionStatus_Response,
} from "@/common/steam-language/steam/protos";
import { jwtToJson } from "@/common/utils";
import SteamClientError from "@/steam-client/error";
import type AuthenticationService from "@/steam-client/services/authentication";
import {
  createMachineId,
  createMachineName,
  encryptRsaPassword,
  hasConfirmationType,
  mapSteamGuardToString,
} from "@/steam-client/services/utils";
import type { LoginCredentials, LoginOptions, SteamAuthTokens } from "@/steam-client/types";

const DEFAULT_POLL_INTERVAL_MS = 5_000;
const MIN_POLL_INTERVAL_MS = 2_000;
const MAX_POLL_INTERVAL_MS = 10_000;

export interface AuthenticatedSession {
  steamId: bigint;
  tokens: SteamAuthTokens;
  machineName?: string;
  machineId?: Buffer;
}

export function resolvePollIntervalMs(intervalSeconds?: number): number {
  if (typeof intervalSeconds !== "number" || !Number.isFinite(intervalSeconds)) {
    return DEFAULT_POLL_INTERVAL_MS;
  }
  return Math.min(MAX_POLL_INTERVAL_MS, Math.max(MIN_POLL_INTERVAL_MS, intervalSeconds * 1000));
}

export function extractSteamIdFromRefreshToken(refreshToken: string): bigint {
  const token = jwtToJson(refreshToken);
  if (typeof token.payload.sub !== "string" || !/^\d+$/.test(token.payload.sub)) {
    throw new SteamClientError("Invalid refresh token subject (sub)", "validation");
  }
  return BigInt(token.payload.sub);
}

function buildAuthenticatedSession(
  pollingRes: CAuthentication_PollAuthSessionStatus_Response,
  deviceDetails: CAuthentication_DeviceDetails,
): AuthenticatedSession {
  if (!pollingRes.refresh_token || !pollingRes.access_token) {
    throw new SteamClientError("Polling response missing refresh/access token", "validation");
  }

  const steamId = extractSteamIdFromRefreshToken(pollingRes.refresh_token);
  const tokens: SteamAuthTokens = {
    refreshToken: pollingRes.refresh_token,
    accessToken: pollingRes.access_token,
    ...(pollingRes.new_guard_data ? { guardData: pollingRes.new_guard_data } : {}),
  };

  return {
    steamId,
    tokens,
    machineName: deviceDetails.device_friendly_name,
    machineId: deviceDetails.machine_id,
  };
}

async function handleLoginConfirmations(
  authService: AuthenticationService,
  confirmations: SteamProtos["CAuthentication_AllowedConfirmation"][],
  clientId: bigint | undefined,
  steamId: bigint | undefined,
  credentials: Extract<LoginCredentials, { accountName: string }>,
  options?: LoginOptions,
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
    options?.preferred2faMethod === "code" ||
    (options?.preferred2faMethod === undefined && credentials.onGuardCode !== undefined);

  const submitGuardCode = async (): Promise<boolean> => {
    if (!hasDeviceCode && !hasEmailCode) {
      return false;
    }

    const guardType = hasDeviceCode
      ? GuardType.k_EAuthSessionGuardType_DeviceCode
      : GuardType.k_EAuthSessionGuardType_EmailCode;

    if (clientId === undefined || steamId === undefined) {
      throw new SteamClientError(
        "Missing client_id or steamid required to submit Steam Guard code",
        "validation",
      );
    }

    if (!credentials.onGuardCode) {
      throw new SteamClientError(
        "onGuardCode callback is required for Steam Guard code authentication",
        "validation",
      );
    }

    const code = await credentials.onGuardCode(mapSteamGuardToString(guardType));
    if (options?.signal?.aborted) {
      throw new SteamClientError("Login cancelled", "session", options.signal.reason);
    }

    await authService.UpdateAuthSessionWithSteamGuardCode(
      {
        code,
        code_type: guardType,
        client_id: clientId,
        steamid: steamId,
      },
      options?.signal ? { signal: options.signal } : undefined,
    );
    return true;
  };

  const waitForConfirmation = (): boolean => {
    if (hasDeviceConfirmation) {
      credentials.onConfirmationRequired?.(
        mapSteamGuardToString(GuardType.k_EAuthSessionGuardType_DeviceConfirmation),
      );
      return true;
    }
    if (hasEmailConfirmation) {
      credentials.onConfirmationRequired?.(
        mapSteamGuardToString(GuardType.k_EAuthSessionGuardType_EmailConfirmation),
      );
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

  if (
    hasConfirmationType(confirmations, GuardType.k_EAuthSessionGuardType_LegacyMachineAuth) ||
    hasConfirmationType(confirmations, GuardType.k_EAuthSessionGuardType_MachineToken)
  ) {
    throw new SteamClientError("Machine token authentication is not supported yet.", "validation");
  }
}

export async function authenticateWithQr(
  authService: AuthenticationService,
  credentials: Extract<LoginCredentials, { qr: unknown }>,
  pollSignal: AbortSignal,
  options?: LoginOptions,
): Promise<AuthenticatedSession> {
  const deviceDetails: CAuthentication_DeviceDetails = {
    device_friendly_name: createMachineName(),
    machine_id: createMachineId(),
    ...(credentials.qr.deviceDetails ?? {}),
  };

  const beginAuthRes = await authService.BeginAuthSessionViaQR(
    { device_details: deviceDetails },
    options?.signal ? { signal: options.signal } : undefined,
  );

  const challengeUrl = beginAuthRes.challenge_url;
  if (!challengeUrl) {
    throw new SteamClientError("Missing challenge URL from BeginAuthSessionViaQR", "validation");
  }
  credentials.qr.onChallenge(challengeUrl);

  const { client_id, request_id } = beginAuthRes;
  if (!client_id || !request_id) {
    throw new SteamClientError(
      "Missing client_id or request_id from BeginAuthSessionViaQR",
      "validation",
    );
  }

  const pollingRes = await authService.PollAuthSessionStatus(
    { client_id, request_id },
    {
      intervalMs: resolvePollIntervalMs(beginAuthRes.interval),
      signal: pollSignal,
      timeoutMs: options?.timeoutMs,
      onChallenge: credentials.qr.onChallenge,
    },
  );

  return buildAuthenticatedSession(pollingRes, deviceDetails);
}

export async function authenticateWithCredentials(
  authService: AuthenticationService,
  credentials: Extract<LoginCredentials, { accountName: string }>,
  pollSignal: AbortSignal,
  options?: LoginOptions,
): Promise<AuthenticatedSession> {
  if (!credentials.accountName?.trim() || !credentials.password) {
    throw new SteamClientError("accountName and password are required", "validation");
  }

  const deviceDetails: CAuthentication_DeviceDetails = {
    device_friendly_name: createMachineName(),
    machine_id: createMachineId(),
    ...(credentials.deviceDetails ?? {}),
  };

  const rsaReq = { account_name: credentials.accountName };
  const rsaKeyRes = options?.signal
    ? await authService.GetPasswordRSAPublicKey(rsaReq, { signal: options.signal })
    : await authService.GetPasswordRSAPublicKey(rsaReq);

  const encryptedPassword = await encryptRsaPassword(credentials.password, rsaKeyRes);

  const beginReq = {
    account_name: credentials.accountName,
    encrypted_password: encryptedPassword,
    encryption_timestamp: rsaKeyRes.timestamp,
    device_details: deviceDetails,
    ...(credentials.guardData !== undefined ? { guard_data: credentials.guardData } : {}),
    ...(credentials.persistence !== undefined ? { persistence: credentials.persistence } : {}),
    ...(credentials.websiteId !== undefined ? { website_id: credentials.websiteId } : {}),
    ...(credentials.rememberLogin !== undefined
      ? { remember_login: credentials.rememberLogin }
      : {}),
  };
  const beginRes = options?.signal
    ? await authService.BeginAuthSessionViaCredentials(beginReq, { signal: options.signal })
    : await authService.BeginAuthSessionViaCredentials(beginReq);

  await handleLoginConfirmations(
    authService,
    beginRes.allowed_confirmations ?? [],
    beginRes.client_id,
    beginRes.steamid,
    credentials,
    options,
  );

  if (options?.signal?.aborted) {
    throw new SteamClientError("Login cancelled", "session", options.signal.reason);
  }

  if (!beginRes.client_id || !beginRes.request_id) {
    throw new SteamClientError(
      "Missing client_id or request_id from BeginAuthSessionViaCredentials",
      "validation",
    );
  }

  const pollingRes = await authService.PollAuthSessionStatus(
    { client_id: beginRes.client_id, request_id: beginRes.request_id },
    {
      intervalMs: resolvePollIntervalMs(beginRes.interval),
      signal: pollSignal,
      timeoutMs: options?.timeoutMs,
    },
  );

  return buildAuthenticatedSession(pollingRes, deviceDetails);
}
