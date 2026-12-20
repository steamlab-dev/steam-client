/**
 * Unit tests for `AuthenticationService` RSA key lookup, QR/credential sessions, polling, and token revocation.
 */

import { setTimeout as delay } from "node:timers/promises";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EAuthSessionGuardType, EAuthTokenPlatformType } from "@/common/steam-language/steam/enums";
import { ConnectionError } from "@/connection/error";
import { AuthenticationService } from "@/steam-client/services/authentication";
import { mapSteamGuardToString } from "@/steam-client/services/utils";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import { SteamProtocolEResultError, SteamProtocolError } from "@/steam-protocol/error";

vi.mock("node:timers/promises", () => ({
  setTimeout: vi.fn(() => Promise.resolve()),
}));

describe("AuthenticationService", () => {
  const createService = () => {
    const steamProtocol = {
      sendServiceCall: vi.fn(),
      sendServiceCallWithRes: vi.fn(),
    };

    const service = new AuthenticationService(steamProtocol as never);
    return { service, steamProtocol };
  };

  const pollRequest = {
    client_id: 1n,
    request_id: Buffer.from("r"),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(delay).mockResolvedValue(undefined);
  });

  it("maps guard type enum to consumer-friendly string", () => {
    expect(mapSteamGuardToString(EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode)).toBe(
      "device_code",
    );
    expect(
      mapSteamGuardToString(EAuthSessionGuardType.k_EAuthSessionGuardType_EmailConfirmation),
    ).toBe("email_confirmation");
    expect(mapSteamGuardToString(999 as EAuthSessionGuardType)).toBe("unknown");
  });

  it("service-call wrappers send expected messages/payloads", async () => {
    const { service, steamProtocol } = createService();
    steamProtocol.sendServiceCallWithRes.mockResolvedValue({});

    await service.GetPasswordRSAPublicKey({ account_name: "alice" } as never);
    await service.BeginAuthSessionViaQR({
      device_details: { device_friendly_name: "my-box" },
    } as never);
    await service.BeginAuthSessionViaCredentials({
      account_name: "alice",
      encrypted_password: "enc",
      encryption_timestamp: "1",
    } as never);
    await service.UpdateAuthSessionWithSteamGuardCode({
      code: "123456",
      code_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode,
      client_id: 1n,
      steamid: 2n,
    } as never);
    await service.GetAuthSessionInfo({ q: 1 } as never);
    await service.GenerateAccessTokenForApp({ refresh_token: "rt", steamid: 2n } as never);
    await service.GenerateAccessTokenForApp({ refresh_token: "rt-2", steamid: 3n } as never, {
      timeoutMs: 5000,
    });
    await service.RevokeToken({ token: "t" } as never);
    await service.NotifyRiskQuizResults({ client_id: 42n, did_confirm_login: true });

    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenNthCalledWith(1, {
      message: "CAuthentication_GetPasswordRSAPublicKey_Request",
      payload: { account_name: "alice" },
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenNthCalledWith(2, {
      message: "CAuthentication_BeginAuthSessionViaQR_Request",
      payload: {
        device_details: {
          device_friendly_name: "my-box",
          platform_type: EAuthTokenPlatformType.k_EAuthTokenPlatformType_SteamClient,
          os_type: SteamProtoConstants.Win11,
          gaming_device_type: 1,
        },
      },
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenNthCalledWith(3, {
      message: "CAuthentication_BeginAuthSessionViaCredentials_Request",
      payload: expect.objectContaining({
        remember_login: true,
        persistence: expect.any(Number),
        website_id: "Client",
        device_details: {
          platform_type: EAuthTokenPlatformType.k_EAuthTokenPlatformType_SteamClient,
          os_type: SteamProtoConstants.Win11,
          gaming_device_type: 1,
        },
      }),
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenNthCalledWith(4, {
      message: "CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request",
      payload: expect.objectContaining({ code: "123456" }),
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenNthCalledWith(5, {
      message: "CAuthentication_GetAuthSessionInfo_Request",
      payload: { q: 1 },
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenNthCalledWith(6, {
      message: "CAuthentication_AccessToken_GenerateForApp_Request",
      payload: { refresh_token: "rt", steamid: 2n },
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenNthCalledWith(
      7,
      {
        message: "CAuthentication_AccessToken_GenerateForApp_Request",
        payload: { refresh_token: "rt-2", steamid: 3n },
      },
      { timeoutMs: 5000 },
    );
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenNthCalledWith(8, {
      message: "CAuthentication_Token_Revoke_Request",
      payload: { token: "t" },
    });
    expect(steamProtocol.sendServiceCall).toHaveBeenCalledWith({
      message: "CAuthentication_NotifyRiskQuizResults_Notification",
      payload: { client_id: 42n, did_confirm_login: true },
    });
  });

  it("rethrows SteamProtocolEResultError directly without wrapping in SteamClientError", async () => {
    const { service, steamProtocol } = createService();
    const eresultError = new SteamProtocolEResultError({
      protoName: "CAuthentication_BeginAuthSessionViaQR_Response",
      eresultCode: 5,
      eMsg: 7512,
    });
    steamProtocol.sendServiceCallWithRes.mockRejectedValueOnce(eresultError);

    await expect(service.BeginAuthSessionViaQR({})).rejects.toBe(eresultError);
  });

  it("NotifyRiskQuizResults wraps sendServiceCall errors in SteamClientError", async () => {
    const { service, steamProtocol } = createService();
    steamProtocol.sendServiceCall.mockImplementationOnce(() => {
      throw new Error("Not Connected");
    });

    await expect(
      service.NotifyRiskQuizResults({ client_id: 42n, did_confirm_login: false }),
    ).rejects.toMatchObject({
      message: expect.stringContaining("Failed to notify risk quiz results"),
      subsystem: "services",
    });
  });

  it("PollAuthSessionStatus returns immediately when tokens are present", async () => {
    const { service, steamProtocol } = createService();
    steamProtocol.sendServiceCallWithRes.mockResolvedValueOnce({
      refresh_token: "refresh",
      access_token: "access",
    });

    const result = await service.PollAuthSessionStatus(pollRequest as never);

    expect(result).toEqual({
      refresh_token: "refresh",
      access_token: "access",
    });
  });

  it("PollAuthSessionStatus invokes onChallenge and updates client_id on QR rotation", async () => {
    const { service, steamProtocol } = createService();
    const onChallenge = vi.fn();
    steamProtocol.sendServiceCallWithRes
      .mockResolvedValueOnce({ new_challenge_url: "https://new-challenge", new_client_id: 999n })
      .mockResolvedValueOnce({ refresh_token: "refresh", access_token: "access" });

    const result = await service.PollAuthSessionStatus(pollRequest as never, {
      intervalMs: 2_000,
      onChallenge,
    });

    expect(onChallenge).toHaveBeenCalledWith("https://new-challenge");
    expect(delay).toHaveBeenCalled();
    expect(result).toEqual({ refresh_token: "refresh", access_token: "access" });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenNthCalledWith(
      2,
      {
        message: "CAuthentication_PollAuthSessionStatus_Request",
        payload: expect.objectContaining({ client_id: 999n }),
      },
      { signal: expect.any(AbortSignal) },
    );
  });

  it("PollAuthSessionStatus retries transient errors and fails fast on fatal EResult, ConnectionError, or unknown errors", async () => {
    const { service, steamProtocol } = createService();
    steamProtocol.sendServiceCallWithRes
      .mockRejectedValueOnce(new SteamProtocolError("timeout", "pending-request"))
      .mockRejectedValueOnce(
        new SteamProtocolEResultError({
          protoName: "CAuthentication_PollAuthSessionStatus_Response",
          eresultCode: 20, // ServiceUnavailable
        }),
      )
      .mockResolvedValueOnce({ refresh_token: "refresh", access_token: "access" });

    const res = await service.PollAuthSessionStatus(pollRequest as never);
    expect(res).toEqual({ refresh_token: "refresh", access_token: "access" });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenCalledTimes(3);

    // Unknown user/callback error fails fast without retrying
    steamProtocol.sendServiceCallWithRes.mockReset();
    steamProtocol.sendServiceCallWithRes.mockRejectedValueOnce(new Error("unexpected bug"));
    await expect(service.PollAuthSessionStatus(pollRequest as never)).rejects.toMatchObject({
      message: expect.stringContaining("Failed to poll auth session status"),
      subsystem: "services",
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenCalledTimes(1);

    // onChallenge callback error fails immediately without retrying
    steamProtocol.sendServiceCallWithRes.mockReset();
    steamProtocol.sendServiceCallWithRes.mockResolvedValueOnce({
      new_challenge_url: "https://challenge",
    });
    await expect(
      service.PollAuthSessionStatus(pollRequest as never, {
        onChallenge: () => {
          throw new Error("callback exploded");
        },
      }),
    ).rejects.toThrow("callback exploded");
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenCalledTimes(1);

    const fatalError = new SteamProtocolEResultError({
      protoName: "CAuthentication_PollAuthSessionStatus_Response",
      eresultCode: 27, // Expired
    });
    steamProtocol.sendServiceCallWithRes.mockReset();
    steamProtocol.sendServiceCallWithRes.mockRejectedValueOnce(fatalError);
    await expect(service.PollAuthSessionStatus(pollRequest as never)).rejects.toBe(fatalError);
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenCalledTimes(1);

    steamProtocol.sendServiceCallWithRes.mockReset();
    steamProtocol.sendServiceCallWithRes.mockRejectedValueOnce(
      new ConnectionError("Socket is not writable", "sender"),
    );
    await expect(service.PollAuthSessionStatus(pollRequest as never)).rejects.toMatchObject({
      message: expect.stringContaining("Failed to poll auth session status"),
      subsystem: "services",
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenCalledTimes(1);

    steamProtocol.sendServiceCallWithRes.mockReset();
    steamProtocol.sendServiceCallWithRes.mockRejectedValueOnce(
      new SteamProtocolError("Not Connected", "protocol"),
    );
    await expect(service.PollAuthSessionStatus(pollRequest as never)).rejects.toMatchObject({
      message: expect.stringContaining("Failed to poll auth session status"),
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenCalledTimes(1);
  });

  it("PollAuthSessionStatus validates options and handles AbortSignal / timeouts", async () => {
    const { service, steamProtocol } = createService();

    await expect(
      service.PollAuthSessionStatus(pollRequest as never, { intervalMs: 0 }),
    ).rejects.toMatchObject({
      message: "Polling intervalMs must be a positive finite number",
      subsystem: "validation",
    });

    await expect(
      service.PollAuthSessionStatus(pollRequest as never, { timeoutMs: -1 }),
    ).rejects.toMatchObject({
      message: "Polling timeoutMs must be a positive finite number",
      subsystem: "validation",
    });

    const controller = new AbortController();
    controller.abort();
    await expect(
      service.PollAuthSessionStatus(pollRequest as never, { signal: controller.signal }),
    ).rejects.toMatchObject({
      message: "Polling cancelled",
      subsystem: "session",
    });
    expect(steamProtocol.sendServiceCallWithRes).not.toHaveBeenCalled();

    vi.useFakeTimers();
    try {
      vi.mocked(delay).mockImplementation(async (_ms, _val, opts) => {
        vi.advanceTimersByTime(120_000);
        if (opts?.signal?.aborted) {
          throw new Error("aborted");
        }
      });
      steamProtocol.sendServiceCallWithRes.mockResolvedValue({});

      await expect(service.PollAuthSessionStatus(pollRequest as never)).rejects.toThrow(
        "Polling timed out after 120 seconds.",
      );
    } finally {
      vi.useRealTimers();
    }
  });
});
