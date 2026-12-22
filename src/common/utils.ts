/**
 * Shared JWT decoding and refresh-token validation helpers used across authentication and client session checks.
 */

import type { SteamJWT } from "./types";

const BASE64URL_SEGMENT_REGEX = /^[A-Za-z0-9_-]+$/;
const CLOCK_SKEW_SECONDS = 60;
const MAX_UINT64 = 0xffff_ffff_ffff_ffffn;

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

const jwtToJson = (token: string): SteamJWT => {
  if (typeof token !== "string") {
    throw new Error("Invalid JWT format");
  }

  const parts = token.split(".");
  if (
    parts.length !== 3 ||
    !parts[0] ||
    !parts[1] ||
    !parts[2] ||
    !BASE64URL_SEGMENT_REGEX.test(parts[0]) ||
    !BASE64URL_SEGMENT_REGEX.test(parts[1]) ||
    !BASE64URL_SEGMENT_REGEX.test(parts[2])
  ) {
    throw new Error("Invalid JWT format");
  }

  let header: unknown;
  let payload: unknown;
  try {
    header = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
    payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
  } catch (error) {
    throw new Error("Invalid JWT format", { cause: error });
  }

  if (!isPlainObject(header) || !isPlainObject(payload)) {
    throw new Error("Invalid JWT format");
  }

  return {
    header: header as SteamJWT["header"],
    payload: payload as SteamJWT["payload"],
  };
};

const parseJwtPayload = (jwt: SteamJWT | string): Record<string, unknown> | null => {
  let parsed: SteamJWT;
  if (typeof jwt === "string") {
    try {
      parsed = jwtToJson(jwt);
    } catch {
      return null;
    }
  } else {
    parsed = jwt;
  }

  const payload = parsed?.payload;
  return isPlainObject(payload) ? payload : null;
};

const isValidSteamIdSubject = (sub: unknown): boolean => {
  if (typeof sub !== "string" || !/^\d+$/.test(sub)) {
    return false;
  }
  const steamId = BigInt(sub);
  return steamId > 0n && steamId <= MAX_UINT64;
};

/**
 * Checks structural claims and expiration of a Steam refresh token (does not verify cryptographic signature).
 */
const isValidRefreshToken = (jwt: SteamJWT | string): boolean => {
  const payload = parseJwtPayload(jwt);
  if (!payload) {
    return false;
  }

  const now = Math.floor(Date.now() / 1000);
  return (
    payload.iss === "steam" &&
    isValidSteamIdSubject(payload.sub) &&
    (payload.per === 0 || payload.per === 1) &&
    Array.isArray(payload.aud) &&
    payload.aud.includes("client") &&
    typeof payload.exp === "number" &&
    Number.isFinite(payload.exp) &&
    typeof payload.nbf === "number" &&
    Number.isFinite(payload.nbf) &&
    payload.exp > now &&
    payload.nbf <= now + CLOCK_SKEW_SECONDS
  );
};

/**
 * Checks structural claims and expiration of a Steam web access token (does not verify cryptographic signature).
 */
const isValidWebAccessToken = (jwt: SteamJWT | string, minRemainingSeconds = 60): boolean => {
  if (
    typeof minRemainingSeconds !== "number" ||
    !Number.isFinite(minRemainingSeconds) ||
    minRemainingSeconds < 0
  ) {
    return false;
  }

  const payload = parseJwtPayload(jwt);
  if (!payload) {
    return false;
  }

  const now = Math.floor(Date.now() / 1000);
  return (
    typeof payload.iss === "string" &&
    (payload.iss === "steam" || (payload.iss.startsWith("r:") && payload.iss.length > 2)) &&
    Array.isArray(payload.aud) &&
    payload.aud.includes("web") &&
    !payload.aud.includes("renew") &&
    typeof payload.exp === "number" &&
    Number.isFinite(payload.exp) &&
    typeof payload.nbf === "number" &&
    Number.isFinite(payload.nbf) &&
    payload.nbf <= now + CLOCK_SKEW_SECONDS &&
    payload.exp - now >= minRemainingSeconds
  );
};

export { isValidRefreshToken, isValidWebAccessToken, jwtToJson };
