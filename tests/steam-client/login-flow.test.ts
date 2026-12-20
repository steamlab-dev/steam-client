/**
 * Unit tests for `login-flow` credential, QR, Steam Guard, and JWT SteamID extraction helpers.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";
import { EAuthSessionGuardType } from "@/common/steam-language/steam/enums";
import { SteamClientError } from "@/steam-client/error";
import {
  authenticateWithCredentials,
  authenticateWithQr,
  extractSteamIdFromRefreshToken,
  resolvePollIntervalMs,
} from "@/steam-client/login-flow";

vi.mock("@/common/utils", async (importOriginal) => {
  const mod = await importOriginal<typeof import("@/common/utils")>();
  return {
    ...mod,
    jwtToJson: vi.fn(() => ({ payload: { sub: "76561197960265729" } })),
  };
});

vi.mock("@/steam-client/services/utils", async (importOriginal) => {
  const mod = await importOriginal<typeof import("@/steam-client/services/utils")>();
  return {
    ...mod,
    encryptRsaPassword: vi.fn(async () => "encrypted-password"),
    createMachineName: vi.fn(() => "test-machine"),
    createMachineId: vi.fn(() => Buffer.from([1, 2, 3])),
  };
});

import { jwtToJson } from "@/common/utils";
import { encryptRsaPassword } from "@/steam-client/services/utils";

describe("login-flow", () => {
  const createAuthService = () => ({
    BeginAuthSessionViaQR: vi.fn(),
    PollAuthSessionStatus: vi.fn(),
    GetPasswordRSAPublicKey: vi.fn(),
    BeginAuthSessionViaCredentials: vi.fn(),
    UpdateAuthSessionWithSteamGuardCode: vi.fn(),
  });

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(jwtToJson).mockReturnValue({ payload: { sub: "76561197960265729" } } as never);
    vi.mocked(encryptRsaPassword).mockResolvedValue("encrypted-password");
  });

  describe("resolvePollIntervalMs", () => {
    it("uses default interval when undefined and clamps positive seconds to [2000, 10000]", () => {
      expect(resolvePollIntervalMs()).toBe(5000);
      expect(resolvePollIntervalMs(0)).toBe(2000);
      expect(resolvePollIntervalMs(-2)).toBe(2000);
      expect(resolvePollIntervalMs(2.5)).toBe(2500);
      expect(resolvePollIntervalMs(20)).toBe(10000);
    });
  });

  describe("extractSteamIdFromRefreshToken", () => {
    it("extracts SteamID64 bigint from JWT sub claim", () => {
      expect(extractSteamIdFromRefreshToken("valid.jwt.token")).toBe(76561197960265729n);
      expect(jwtToJson).toHaveBeenCalledWith("valid.jwt.token");
    });

    it("throws validation SteamClientError when sub claim is missing or invalid", () => {
      vi.mocked(jwtToJson).mockReturnValueOnce({ payload: {} } as never);
      expect(() => extractSteamIdFromRefreshToken("bad.jwt.token")).toThrow(SteamClientError);

      vi.mocked(jwtToJson).mockImplementationOnce(() => {
        throw new Error("Malformed JWT");
      });
      expect(() => extractSteamIdFromRefreshToken("bad")).toThrow(SteamClientError);
    });
  });

  describe("authenticateWithQr", () => {
    it("starts QR auth, invokes onChallenge via polling, and returns authenticated session", async () => {
      const authService = createAuthService();
      authService.BeginAuthSessionViaQR.mockResolvedValue({
        client_id: 123n,
        request_id: Buffer.from([1]),
        interval: 2,
        challenge_url: "https://s.team/q/1/123",
      });
      authService.PollAuthSessionStatus.mockImplementation(
        async (_req: unknown, opts?: { onChallenge?: (url: string) => void }) => {
          opts?.onChallenge?.("https://s.team/q/1/456");
          return {
            access_token: "access-qr",
            refresh_token: "refresh-qr",
            account_name: "qr_user",
          };
        },
      );

      const onChallenge = vi.fn();
      const abortController = new AbortController();

      const result = await authenticateWithQr(
        authService as never,
        { qr: { onChallenge } },
        abortController.signal,
      );

      expect(authService.BeginAuthSessionViaQR).toHaveBeenCalledTimes(1);
      expect(onChallenge).toHaveBeenNthCalledWith(1, "https://s.team/q/1/123");
      expect(authService.PollAuthSessionStatus).toHaveBeenCalledWith(
        { client_id: 123n, request_id: Buffer.from([1]) },
        expect.objectContaining({
          intervalMs: 2000,
          signal: abortController.signal,
          onChallenge,
        }),
      );
      expect(onChallenge).toHaveBeenNthCalledWith(2, "https://s.team/q/1/456");
      expect(result).toEqual({
        steamId: 76561197960265729n,
        machineName: "test-machine",
        machineId: Buffer.from([1, 2, 3]),
        tokens: {
          accessToken: "access-qr",
          refreshToken: "refresh-qr",
        },
      });
    });

    it("throws validation error when BeginAuthSessionViaQR or poll response omits required fields", async () => {
      const authService = createAuthService();
      authService.BeginAuthSessionViaQR.mockResolvedValueOnce({
        client_id: 123n,
        request_id: Buffer.from([1]),
        interval: 1,
        challenge_url: "",
      });

      await expect(
        authenticateWithQr(
          authService as never,
          { qr: { onChallenge: vi.fn() } },
          new AbortController().signal,
        ),
      ).rejects.toMatchObject({
        subsystem: "validation",
      });

      authService.BeginAuthSessionViaQR.mockResolvedValueOnce({
        client_id: 123n,
        request_id: Buffer.from([1]),
        interval: 1,
        challenge_url: "https://s.team/q/1/123",
      });
      authService.PollAuthSessionStatus.mockResolvedValueOnce({
        access_token: "only-access",
      });

      await expect(
        authenticateWithQr(
          authService as never,
          { qr: { onChallenge: vi.fn() } },
          new AbortController().signal,
        ),
      ).rejects.toMatchObject({
        subsystem: "validation",
      });
    });
  });

  describe("authenticateWithCredentials", () => {
    it("authenticates without 2FA when allowed_confirmations is empty", async () => {
      const authService = createAuthService();
      authService.GetPasswordRSAPublicKey.mockResolvedValue({
        publickey_mod: "mod",
        publickey_exp: "exp",
        timestamp: 100n,
      });
      authService.BeginAuthSessionViaCredentials.mockResolvedValue({
        client_id: 456n,
        request_id: Buffer.from([9]),
        steamid: 76561197960265733n,
        interval: 3,
        allowed_confirmations: [],
      });
      authService.PollAuthSessionStatus.mockResolvedValue({
        access_token: "access-1",
        refresh_token: "refresh-1",
        account_name: "alice",
        new_guard_data: "new-guard",
      });

      const result = await authenticateWithCredentials(
        authService as never,
        { accountName: "alice", password: "secret", guardData: "old-guard" },
        new AbortController().signal,
      );

      expect(encryptRsaPassword).toHaveBeenCalledWith("secret", {
        publickey_mod: "mod",
        publickey_exp: "exp",
        timestamp: 100n,
      });
      expect(authService.BeginAuthSessionViaCredentials).toHaveBeenCalledWith(
        expect.objectContaining({
          account_name: "alice",
          encrypted_password: "encrypted-password",
          encryption_timestamp: 100n,
          guard_data: "old-guard",
        }),
        { signal: expect.any(AbortSignal) },
      );
      expect(authService.UpdateAuthSessionWithSteamGuardCode).not.toHaveBeenCalled();
      expect(result).toMatchObject({
        steamId: 76561197960265729n,
        tokens: {
          accessToken: "access-1",
          refreshToken: "refresh-1",
          guardData: "new-guard",
        },
      });
    });

    it("handles code-based 2FA confirmation via onGuardCode callback", async () => {
      const authService = createAuthService();
      authService.GetPasswordRSAPublicKey.mockResolvedValue({
        publickey_mod: "mod",
        publickey_exp: "exp",
        timestamp: 100n,
      });
      authService.BeginAuthSessionViaCredentials.mockResolvedValue({
        client_id: 456n,
        request_id: Buffer.from([9]),
        steamid: 76561197960265733n,
        interval: 1,
        allowed_confirmations: [
          {
            confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode,
            associated_message: "Authenticator",
          },
        ],
      });
      authService.UpdateAuthSessionWithSteamGuardCode.mockResolvedValue({});
      authService.PollAuthSessionStatus.mockResolvedValue({
        access_token: "access-2fa",
        refresh_token: "refresh-2fa",
        account_name: "alice",
      });

      const onGuardCode = vi.fn().mockResolvedValue("ABCDE");
      const signal = new AbortController().signal;
      const result = await authenticateWithCredentials(
        authService as never,
        { accountName: "alice", password: "secret", onGuardCode },
        signal,
      );

      expect(onGuardCode).toHaveBeenCalledWith("device_code");
      expect(authService.UpdateAuthSessionWithSteamGuardCode).toHaveBeenCalledWith(
        {
          client_id: 456n,
          steamid: 76561197960265733n,
          code: "ABCDE",
          code_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode,
        },
        { signal },
      );
      expect(result.tokens.refreshToken).toBe("refresh-2fa");
    });

    it("prefers preferred2faMethod and supports confirmation-based 2FA via onConfirmationRequired", async () => {
      const authService = createAuthService();
      authService.GetPasswordRSAPublicKey.mockResolvedValue({
        publickey_mod: "mod",
        publickey_exp: "exp",
        timestamp: 100n,
      });
      authService.BeginAuthSessionViaCredentials.mockResolvedValue({
        client_id: 789n,
        request_id: Buffer.from([2]),
        steamid: 76561197960265733n,
        interval: 1,
        allowed_confirmations: [
          {
            confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode,
            associated_message: "Code",
          },
          {
            confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceConfirmation,
            associated_message: "Approve",
          },
        ],
      });
      authService.PollAuthSessionStatus.mockResolvedValue({
        access_token: "access-conf",
        refresh_token: "refresh-conf",
      });

      const onConfirmationRequired = vi.fn();
      const result = await authenticateWithCredentials(
        authService as never,
        {
          accountName: "alice",
          password: "secret",
          onConfirmationRequired,
        },
        new AbortController().signal,
        { preferred2faMethod: "confirmation" },
      );

      expect(onConfirmationRequired).toHaveBeenCalledWith("device_confirmation");
      expect(authService.UpdateAuthSessionWithSteamGuardCode).not.toHaveBeenCalled();
      expect(result.tokens.refreshToken).toBe("refresh-conf");
    });

    it("aborts cleanly if signal aborts while waiting for onGuardCode", async () => {
      const authService = createAuthService();
      authService.GetPasswordRSAPublicKey.mockResolvedValue({
        publickey_mod: "mod",
        publickey_exp: "exp",
        timestamp: 100n,
      });
      authService.BeginAuthSessionViaCredentials.mockResolvedValue({
        client_id: 789n,
        request_id: Buffer.from([2]),
        steamid: 76561197960265733n,
        interval: 1,
        allowed_confirmations: [
          { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_EmailCode },
        ],
      });

      const controller = new AbortController();
      const onGuardCode = vi.fn(async () => {
        controller.abort();
        return "12345";
      });

      await expect(
        authenticateWithCredentials(
          authService as never,
          { accountName: "alice", password: "secret", onGuardCode },
          controller.signal,
          { signal: controller.signal },
        ),
      ).rejects.toMatchObject({
        subsystem: "session",
      });
      expect(authService.UpdateAuthSessionWithSteamGuardCode).not.toHaveBeenCalled();
      expect(authService.PollAuthSessionStatus).not.toHaveBeenCalled();
    });

    it("throws validation errors for missing credentials, missing callbacks, or unsupported guard types", async () => {
      const authService = createAuthService();

      await expect(
        authenticateWithCredentials(
          authService as never,
          { accountName: "", password: "secret" },
          new AbortController().signal,
        ),
      ).rejects.toMatchObject({ subsystem: "validation" });

      authService.GetPasswordRSAPublicKey.mockResolvedValueOnce({
        publickey_mod: "mod",
        publickey_exp: "exp",
        timestamp: 100n,
      });
      authService.BeginAuthSessionViaCredentials.mockResolvedValueOnce({
        client_id: undefined,
        request_id: Buffer.from([1]),
        steamid: 76561197960265733n,
        allowed_confirmations: [],
      });
      await expect(
        authenticateWithCredentials(
          authService as never,
          { accountName: "alice", password: "secret" },
          new AbortController().signal,
        ),
      ).rejects.toMatchObject({ subsystem: "validation" });

      authService.GetPasswordRSAPublicKey.mockResolvedValueOnce({
        publickey_mod: "mod",
        publickey_exp: "exp",
        timestamp: 100n,
      });
      authService.BeginAuthSessionViaCredentials.mockResolvedValueOnce({
        client_id: 1n,
        request_id: Buffer.from([1]),
        steamid: 76561197960265733n,
        allowed_confirmations: [
          { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode },
        ],
      });
      await expect(
        authenticateWithCredentials(
          authService as never,
          { accountName: "alice", password: "secret" },
          new AbortController().signal,
        ),
      ).rejects.toMatchObject({ subsystem: "validation" });

      authService.GetPasswordRSAPublicKey.mockResolvedValueOnce({
        publickey_mod: "mod",
        publickey_exp: "exp",
        timestamp: 100n,
      });
      authService.BeginAuthSessionViaCredentials.mockResolvedValueOnce({
        client_id: 1n,
        request_id: Buffer.from([1]),
        steamid: 76561197960265733n,
        allowed_confirmations: [
          { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_MachineToken },
        ],
      });
      await expect(
        authenticateWithCredentials(
          authService as never,
          { accountName: "alice", password: "secret" },
          new AbortController().signal,
        ),
      ).rejects.toMatchObject({ subsystem: "validation" });
    });
  });
});
