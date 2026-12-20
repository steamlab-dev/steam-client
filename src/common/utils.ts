/**
 * Shared JWT decoding and refresh-token validation helpers used across authentication and client session checks.
 */

import type { SteamJWT } from "@/steam-protocol/types";

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

const jwtToJson = (token: string): SteamJWT => {
  const parts = token.split(".");
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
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

/**
 * Checks structural claims and expiration of a Steam refresh token (does not verify cryptographic signature).
 */
const isValidRefreshToken = (jwt: SteamJWT | string): boolean => {
  const now = Math.floor(Date.now() / 1000);

  let parsed: SteamJWT;
  if (typeof jwt === "string") {
    try {
      parsed = jwtToJson(jwt);
    } catch {
      return false;
    }
  } else {
    parsed = jwt;
  }

  const payload = parsed?.payload;
  if (!isPlainObject(payload)) {
    return false;
  }

  return (
    payload.iss === "steam" &&
    (payload.per === 0 || payload.per === 1) &&
    Array.isArray(payload.aud) &&
    payload.aud.includes("client") &&
    typeof payload.exp === "number" &&
    Number.isFinite(payload.exp) &&
    typeof payload.nbf === "number" &&
    Number.isFinite(payload.nbf) &&
    payload.exp > now &&
    payload.nbf <= now
  );
};

/**
 * Checks structural claims and expiration of a Steam web access token (does not verify cryptographic signature).
 */
const isValidWebAccessToken = (jwt: SteamJWT | string, minRemainingSeconds = 60): boolean => {
  const now = Math.floor(Date.now() / 1000);

  let parsed: SteamJWT;
  if (typeof jwt === "string") {
    try {
      parsed = jwtToJson(jwt);
    } catch {
      return false;
    }
  } else {
    parsed = jwt;
  }

  const payload = parsed?.payload;
  if (!isPlainObject(payload)) {
    return false;
  }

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
    payload.nbf <= now &&
    payload.exp - now >= minRemainingSeconds
  );
};

export { isValidRefreshToken, isValidWebAccessToken, jwtToJson };
