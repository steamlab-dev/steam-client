/**
 * Unit tests for authentication service helpers (machine IDs, RSA encryption, and Steam Guard mapping).
 */

import { generateKeyPairSync } from "node:crypto";
import { describe, expect, it } from "vitest";
import { EAuthSessionGuardType } from "@/common/steam-language/steam/enums";
import {
  createMachineId,
  createMachineName,
  encryptRsaPassword,
  hasConfirmationType,
  mapSteamGuardToString,
} from "@/steam-client/services/utils";

const base64UrlToHex = (value: string) => Buffer.from(value, "base64url").toString("hex");

describe("steam-client/services/utils", () => {
  it("creates machine name and valid 155-byte Binary VDF machine id with ASCII hex values", () => {
    const machineName = createMachineName();
    expect(machineName).toMatch(/^DESKTOP-[A-Z]{5}$/);

    for (let i = 0; i < 50; i++) {
      const machineId = createMachineId();
      expect(machineId).toBeInstanceOf(Buffer);
      // 1 + 14 ("MessageObject\0") + 3 * (1 + 4 + 40 + 1) + 2 = 155 bytes
      expect(machineId.length).toBe(155);
      expect(machineId[0]).toBe(0x00);
      expect(machineId.subarray(1, 15).toString("ascii")).toBe("MessageObject\0");

      let offset = 15;
      for (const key of ["BB3", "FF2", "3B3"]) {
        expect(machineId[offset]).toBe(0x01);
        offset += 1;
        expect(machineId.subarray(offset, offset + 4).toString("ascii")).toBe(`${key}\0`);
        offset += 4;
        const val = machineId.subarray(offset, offset + 40).toString("ascii");
        expect(val).toMatch(/^[0-9a-f]{40}$/);
        expect(machineId.subarray(offset, offset + 40).includes(0x00)).toBe(false);
        offset += 40;
        expect(machineId[offset]).toBe(0x00);
        offset += 1;
      }
      expect(machineId.subarray(offset)).toEqual(Buffer.from([0x08, 0x08]));
    }
  });

  it("encrypts password with valid RSA key and wraps errors", async () => {
    const { publicKey } = generateKeyPairSync("rsa", { modulusLength: 1024 });
    const jwk = publicKey.export({ format: "jwk" }) as { n: string; e: string };
    const publickey_mod = base64UrlToHex(jwk.n);
    const publickey_exp = base64UrlToHex(jwk.e);

    await expect(
      encryptRsaPassword("secret", {
        publickey_mod,
        publickey_exp,
      } as never),
    ).resolves.toMatch(/^[A-Za-z0-9+/=]+$/);

    await expect(
      encryptRsaPassword("secret", {
        publickey_mod: undefined,
        publickey_exp,
      } as never),
    ).rejects.toThrow("Missing RSA key components from Steam response");

    await expect(
      encryptRsaPassword("secret", {
        publickey_mod: "zz",
        publickey_exp: "zz",
      } as never),
    ).rejects.toThrow("Failed to encrypt data for Steam.");
  });

  it("checks confirmation types", () => {
    const confirmations = [
      { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode },
    ];

    expect(
      hasConfirmationType(
        confirmations as never,
        EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode,
      ),
    ).toBe(true);
    expect(
      hasConfirmationType(
        confirmations as never,
        EAuthSessionGuardType.k_EAuthSessionGuardType_EmailCode,
      ),
    ).toBe(false);
    expect(
      hasConfirmationType(
        undefined as never,
        EAuthSessionGuardType.k_EAuthSessionGuardType_EmailCode,
      ),
    ).toBe(false);
  });

  it("maps guard values to strings dynamically", () => {
    expect(mapSteamGuardToString(EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode)).toBe(
      "device_code",
    );
    expect(
      mapSteamGuardToString(EAuthSessionGuardType.k_EAuthSessionGuardType_EmailConfirmation),
    ).toBe("email_confirmation");
    expect(mapSteamGuardToString(999)).toBe("unknown");
  });

  it("rejects leading-zero padded RSA modulus shorter than 1024 bits", async () => {
    await expect(
      encryptRsaPassword("pw", {
        publickey_mod: `${"00".repeat(127)}03`,
        publickey_exp: "010001",
      } as never),
    ).rejects.toThrow("Failed to encrypt data for Steam.");
  });
});
