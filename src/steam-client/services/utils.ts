/**
 * Shared authentication utilities for building `CMsgClientLogon` payloads, RSA password encryption, and machine IDs.
 */

import { constants, createPublicKey, publicEncrypt, randomBytes, randomInt } from "node:crypto";
import type { SteamProtos } from "@/common/steam-language";
import { EAuthSessionGuardType } from "@/common/steam-language/steam/enums";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import type { SteamGuardType } from "./types";

const buildClientLogonPayload = (
  req: SteamProtos["CMsgClientLogon"],
): SteamProtos["CMsgClientLogon"] => ({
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
});

const STEAM_GUARD_TYPE_MAP = {
  [EAuthSessionGuardType.k_EAuthSessionGuardType_Unknown]: "unknown",
  [EAuthSessionGuardType.k_EAuthSessionGuardType_None]: "none",
  [EAuthSessionGuardType.k_EAuthSessionGuardType_EmailCode]: "email_code",
  [EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode]: "device_code",
  [EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceConfirmation]: "device_confirmation",
  [EAuthSessionGuardType.k_EAuthSessionGuardType_EmailConfirmation]: "email_confirmation",
  [EAuthSessionGuardType.k_EAuthSessionGuardType_MachineToken]: "machine_token",
  [EAuthSessionGuardType.k_EAuthSessionGuardType_LegacyMachineAuth]: "legacy_machine_auth",
} as const satisfies Record<EAuthSessionGuardType, SteamGuardType>;

const HEX_REGEX = /^[0-9a-fA-F]+$/;
const MIN_RSA_MODULUS_BYTES = 128; // 1024-bit minimum (Steam uses 1024/2048-bit RSA keys)

const mapSteamGuardToString = (value: number): SteamGuardType =>
  STEAM_GUARD_TYPE_MAP[value as EAuthSessionGuardType] ?? "unknown";

const createMachineName = (): string => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const name = Array.from({ length: 5 }, () => chars.charAt(randomInt(chars.length))).join("");
  return `DESKTOP-${name}`;
};

function stripUndefinedEntries<T extends object>(obj: T): Partial<T> {
  const out: Partial<T> = {};
  for (const key of Object.keys(obj) as (keyof T)[]) {
    if (obj[key] !== undefined) {
      out[key] = obj[key];
    }
  }
  return out;
}

const createMachineId = (): Buffer => {
  // Steam expects a Binary KeyValues (VDF) MessageObject with three null-terminated
  // 40-byte ASCII hex SHA-1 strings (BB3, FF2, 3B3) — never raw binary bytes that may contain 0x00.
  const hexBB3 = randomBytes(20).toString("hex");
  const hexFF2 = randomBytes(20).toString("hex");
  const hex3B3 = randomBytes(20).toString("hex");

  return Buffer.from(
    `\x00MessageObject\x00\x01BB3\x00${hexBB3}\x00\x01FF2\x00${hexFF2}\x00\x013B3\x00${hex3B3}\x00\x08\x08`,
    "latin1",
  );
};

function stripLeadingZeroBytes(buf: Buffer): Buffer {
  let offset = 0;
  while (offset < buf.length && buf[offset] === 0) {
    offset += 1;
  }
  return offset === 0 ? buf : buf.subarray(offset);
}

const encryptRsaPassword = async (
  text: string,
  response: SteamProtos["CAuthentication_GetPasswordRSAPublicKey_Response"],
): Promise<string> => {
  if (!response?.publickey_mod || !response?.publickey_exp) {
    throw new Error("Missing RSA key components from Steam response");
  }

  const passwordBuffer = Buffer.from(text, "utf8");
  try {
    if (
      response.publickey_mod.length % 2 !== 0 ||
      !HEX_REGEX.test(response.publickey_mod) ||
      !HEX_REGEX.test(response.publickey_exp)
    ) {
      throw new Error("Invalid hex encoding in RSA key components");
    }

    const normalizedExp =
      response.publickey_exp.length % 2 === 1
        ? `0${response.publickey_exp}`
        : response.publickey_exp;
    const modulus = stripLeadingZeroBytes(Buffer.from(response.publickey_mod, "hex"));
    const exponent = stripLeadingZeroBytes(Buffer.from(normalizedExp, "hex"));

    if (modulus.length < MIN_RSA_MODULUS_BYTES) {
      throw new Error(`RSA modulus too short (${modulus.length * 8} bits)`);
    }
    if (exponent.length === 0) {
      throw new Error("RSA exponent cannot be zero");
    }

    const publicKey = createPublicKey({
      key: {
        kty: "RSA",
        n: modulus.toString("base64url"),
        e: exponent.toString("base64url"),
      },
      format: "jwk",
    });

    const encrypted = publicEncrypt(
      {
        key: publicKey,
        padding: constants.RSA_PKCS1_PADDING,
      },
      passwordBuffer,
    );

    return encrypted.toString("base64");
  } catch (error) {
    throw new Error("Failed to encrypt data for Steam.", { cause: error });
  } finally {
    passwordBuffer.fill(0);
  }
};

const hasConfirmationType = (
  confirmations: SteamProtos["CAuthentication_AllowedConfirmation"][],
  confirmationType: EAuthSessionGuardType,
): boolean => {
  return (confirmations || []).some((item) => item.confirmation_type === confirmationType);
};

export {
  buildClientLogonPayload,
  createMachineId,
  createMachineName,
  encryptRsaPassword,
  hasConfirmationType,
  mapSteamGuardToString,
  stripUndefinedEntries,
};
