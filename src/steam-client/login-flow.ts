/**
 * Orchestrates Steam password/RSA and QR-code authentication flows, Steam Guard confirmations, and token polling.
 */

import type { SteamProtos } from "@/common/steam-language";
import { EAuthSessionGuardType } from "@/common/steam-language/steam/enums";
import type {
  CAuthentication_DeviceDetails,
  CAuthentication_PollAuthSessionStatus_Response,
} from "@/common/steam-language/steam/protos";
import { jwtToJson } from "@/common/utils";
import { SteamClientError } from "@/steam-client/error";
import type { AuthenticationService } from "@/steam-client/services/authentication";
import {
  createMachineId,
  createMachineName,
  encryptRsaPassword,
  hasConfirmationType,
  mapSteamGuardToString,
} from "@/steam-client/services/utils";
import type { AuthenticatedSession, LoginCredentials, LoginOptions } from "@/steam-client/types";

const DEFAULT_POLL_INTERVAL_MS = 5_000;
const MIN_POLL_INTERVAL_MS = 2_000;
const MAX_POLL_INTERVAL_MS = 10_000;
const MAX_UINT64 = 0xffff_ffff_ffff_ffffn;

type ConfirmationEntry = SteamProtos["CAuthentication_AllowedConfirmation"];
type CredentialLoginInput = Extract<LoginCredentials, { accountName: string }>;

/** Clamps Steam's polling interval hint (seconds) into a safe `[2s, 10s]` range. */
export function resolvePollIntervalMs(intervalSeconds?: number): number {
  if (typeof intervalSeconds !== "number" || !Number.isFinite(intervalSeconds)) {
    return DEFAULT_POLL_INTERVAL_MS;
  }
  return Math.min(MAX_POLL_INTERVAL_MS, Math.max(MIN_POLL_INTERVAL_MS, intervalSeconds * 1000));
}

/** Extracts the numeric 64-bit SteamID from a Steam refresh token JWT `sub` claim. */
export function extractSteamIdFromRefreshToken(refreshToken: string): bigint {
  let token: ReturnType<typeof jwtToJson>;
  try {
    token = jwtToJson(refreshToken);
  } catch (err) {
    throw new SteamClientError("Invalid refresh token format", "validation", err);
  }
  if (typeof token.payload.sub !== "string" || !/^\d+$/.test(token.payload.sub)) {
    throw new SteamClientError("Invalid refresh token subject (sub)", "validation");
  }
  const steamId = BigInt(token.payload.sub);
  if (steamId <= 0n || steamId > MAX_UINT64) {
    throw new SteamClientError("Refresh token subject (sub) out of uint64 range", "validation");
  }
  return steamId;
}

function buildAuthenticatedSession(
  pollingRes: CAuthentication_PollAuthSessionStatus_Response,
  deviceDetails: CAuthentication_DeviceDetails,
): AuthenticatedSession {
  if (!pollingRes.refresh_token || !pollingRes.access_token) {
    throw new SteamClientError("Polling response missing refresh/access token", "validation");
  }

  return {
    steamId: extractSteamIdFromRefreshToken(pollingRes.refresh_token),
    tokens: {
      refreshToken: pollingRes.refresh_token,
      accessToken: pollingRes.access_token,
      ...(pollingRes.new_guard_data ? { guardData: pollingRes.new_guard_data } : {}),
    },
    machineName: deviceDetails.device_friendly_name,
    machineId: deviceDetails.machine_id,
  };
}

async function submitGuardCode(
  authService: AuthenticationService,
  confirmations: ConfirmationEntry[],
  clientId: bigint | undefined,
  steamId: bigint | undefined,
  credentials: CredentialLoginInput,
  signal: AbortSignal,
): Promise<boolean> {
  const GuardType = EAuthSessionGuardType;
  const hasDeviceCode = hasConfirmationType(
    confirmations,
    GuardType.k_EAuthSessionGuardType_DeviceCode,
  );
  const hasEmailCode = hasConfirmationType(
    confirmations,
    GuardType.k_EAuthSessionGuardType_EmailCode,
  );

  if (!hasDeviceCode && !hasEmailCode) {
    return false;
  }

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

  const guardType = hasDeviceCode
    ? GuardType.k_EAuthSessionGuardType_DeviceCode
    : GuardType.k_EAuthSessionGuardType_EmailCode;

  const rawCode = await credentials.onGuardCode(mapSteamGuardToString(guardType));
  if (signal.aborted) {
    throw new SteamClientError("Login cancelled", "session", signal.reason);
  }
  if (typeof rawCode !== "string" || !rawCode.trim()) {
    throw new SteamClientError("Steam Guard code must be a non-empty string", "validation");
  }

  await authService.UpdateAuthSessionWithSteamGuardCode(
    {
      code: rawCode.trim(),
      code_type: guardType,
      client_id: clientId,
      steamid: steamId,
    },
    { signal },
  );
  return true;
}

function notifyConfirmationRequired(
  confirmations: ConfirmationEntry[],
  credentials: CredentialLoginInput,
): boolean {
  const GuardType = EAuthSessionGuardType;

  if (hasConfirmationType(confirmations, GuardType.k_EAuthSessionGuardType_DeviceConfirmation)) {
    credentials.onConfirmationRequired?.(
      mapSteamGuardToString(GuardType.k_EAuthSessionGuardType_DeviceConfirmation),
    );
    return true;
  }

  if (hasConfirmationType(confirmations, GuardType.k_EAuthSessionGuardType_EmailConfirmation)) {
    credentials.onConfirmationRequired?.(
      mapSteamGuardToString(GuardType.k_EAuthSessionGuardType_EmailConfirmation),
    );
    return true;
  }

  return false;
}

async function handleLoginConfirmations(
  authService: AuthenticationService,
  confirmations: ConfirmationEntry[],
  clientId: bigint | undefined,
  steamId: bigint | undefined,
  credentials: CredentialLoginInput,
  signal: AbortSignal,
  options?: LoginOptions,
): Promise<void> {
  if (
    confirmations.length === 0 ||
    hasConfirmationType(confirmations, EAuthSessionGuardType.k_EAuthSessionGuardType_None)
  ) {
    return;
  }

  const preferCode =
    options?.preferred2faMethod === "code" ||
    (options?.preferred2faMethod === undefined && credentials.onGuardCode !== undefined);

  if (preferCode) {
    if (
      (await submitGuardCode(authService, confirmations, clientId, steamId, credentials, signal)) ||
      notifyConfirmationRequired(confirmations, credentials)
    ) {
      return;
    }
  } else if (
    notifyConfirmationRequired(confirmations, credentials) ||
    (await submitGuardCode(authService, confirmations, clientId, steamId, credentials, signal))
  ) {
    return;
  }

  const GuardType = EAuthSessionGuardType;
  if (
    hasConfirmationType(confirmations, GuardType.k_EAuthSessionGuardType_LegacyMachineAuth) ||
    hasConfirmationType(confirmations, GuardType.k_EAuthSessionGuardType_MachineToken)
  ) {
    throw new SteamClientError("Machine token authentication is not supported yet.", "validation");
  }

  throw new SteamClientError("Unsupported Steam Guard confirmation type", "validation");
}

/** Runs QR-code session creation and polling until Steam issues refresh/access tokens. */
export async function authenticateWithQr(
  authService: AuthenticationService,
  credentials: Extract<LoginCredentials, { qr: unknown }>,
  pollSignal: AbortSignal,
  options?: LoginOptions,
): Promise<AuthenticatedSession> {
  if (!credentials.qr || typeof credentials.qr.onChallenge !== "function") {
    throw new SteamClientError("qr.onChallenge callback is required", "validation");
  }

  const deviceDetails: CAuthentication_DeviceDetails = {
    device_friendly_name: createMachineName(),
    machine_id: createMachineId(),
    ...(credentials.qr.deviceDetails ?? {}),
  };

  const beginAuthRes = await authService.BeginAuthSessionViaQR(
    { device_details: deviceDetails },
    { signal: pollSignal },
  );

  if (!beginAuthRes.challenge_url) {
    throw new SteamClientError("Missing challenge URL from BeginAuthSessionViaQR", "validation");
  }
  credentials.qr.onChallenge(beginAuthRes.challenge_url);

  if (!beginAuthRes.client_id || !beginAuthRes.request_id) {
    throw new SteamClientError(
      "Missing client_id or request_id from BeginAuthSessionViaQR",
      "validation",
    );
  }

  const pollingRes = await authService.PollAuthSessionStatus(
    { client_id: beginAuthRes.client_id, request_id: beginAuthRes.request_id },
    {
      intervalMs: resolvePollIntervalMs(beginAuthRes.interval),
      signal: pollSignal,
      timeoutMs: options?.timeoutMs,
      onChallenge: credentials.qr.onChallenge,
    },
  );

  return buildAuthenticatedSession(pollingRes, deviceDetails);
}

/** Runs RSA credential encryption, 2FA handling, and session polling until tokens are issued. */
export async function authenticateWithCredentials(
  authService: AuthenticationService,
  credentials: CredentialLoginInput,
  pollSignal: AbortSignal,
  options?: LoginOptions,
): Promise<AuthenticatedSession> {
  const accountName =
    typeof credentials.accountName === "string" ? credentials.accountName.trim() : "";
  if (!accountName || typeof credentials.password !== "string" || !credentials.password) {
    throw new SteamClientError("accountName and password are required", "validation");
  }

  const deviceDetails: CAuthentication_DeviceDetails = {
    device_friendly_name: createMachineName(),
    machine_id: createMachineId(),
    ...(credentials.deviceDetails ?? {}),
  };

  const rsaReq = { account_name: accountName };
  const rsaKeyRes = await authService.GetPasswordRSAPublicKey(rsaReq, { signal: pollSignal });

  const encryptedPassword = await encryptRsaPassword(credentials.password, rsaKeyRes);

  const beginReq = {
    account_name: accountName,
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
  const beginRes = await authService.BeginAuthSessionViaCredentials(beginReq, {
    signal: pollSignal,
  });

  await handleLoginConfirmations(
    authService,
    beginRes.allowed_confirmations ?? [],
    beginRes.client_id,
    beginRes.steamid,
    credentials,
    pollSignal,
    options,
  );

  if (pollSignal.aborted) {
    throw new SteamClientError("Login cancelled", "session", pollSignal.reason);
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
