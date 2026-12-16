import { constants, createPublicKey, publicEncrypt, randomBytes, randomInt } from "node:crypto";
import type { SteamProtos } from "@/common/steam-language";
import { EAuthSessionGuardType } from "@/common/steam-language/protos-definitions/steam/steammessages_auth.steamclient";

export type SteamGuardType = string;

const HEX_REGEX = /^[0-9a-fA-F]+$/;
const MIN_RSA_MODULUS_BYTES = 128; // 1024-bit minimum (Steam uses 1024/2048-bit RSA keys)

const STEAM_GUARD_TYPE_MAP = new Map<number, SteamGuardType>(
  Object.entries(EAuthSessionGuardType)
    .filter(([, value]) => typeof value === "number")
    .map(([key, value]) => [
      value as number,
      key
        .replace(/^k_EAuthSessionGuardType_/, "")
        .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
        .toLowerCase(),
    ]),
);

const mapSteamGuardToString = (value: number): SteamGuardType =>
  STEAM_GUARD_TYPE_MAP.get(value) ?? "unknown";

const createMachineName = (): string => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const name = Array.from({ length: 5 }, () => chars.charAt(randomInt(chars.length))).join("");
  return `DESKTOP-${name}`;
};

const createMachineId = (): Buffer => {
  const hexBB3 = randomBytes(20).toString("hex");
  const hexFF2 = randomBytes(20).toString("hex");
  const hex3B3 = randomBytes(20).toString("hex");

  return Buffer.from(
    `004D6573736167654F626A656374000142423300${hexBB3}000146463200${hexFF2}000133423300${hex3B3}000808`,
    "hex",
  );
};

const encryptRsaPassword = async (
  text: string,
  response: SteamProtos["CAuthentication_GetPasswordRSAPublicKey_Response"],
): Promise<string> => {
  if (!response.publickey_mod || !response.publickey_exp) {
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
    const modulus = Buffer.from(response.publickey_mod, "hex");
    const exponent = Buffer.from(normalizedExp, "hex");

    if (modulus.length < MIN_RSA_MODULUS_BYTES) {
      throw new Error(`RSA modulus too short (${modulus.length * 8} bits)`);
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
  createMachineId,
  createMachineName,
  encryptRsaPassword,
  hasConfirmationType,
  mapSteamGuardToString,
};
