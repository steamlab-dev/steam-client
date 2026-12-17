import { setTimeout as delay } from "node:timers/promises";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import { EAuthSessionGuardType, EAuthTokenPlatformType } from "@/common/steam-language/steam/enums";
import { jwtToJson } from "@/common/utils";
import SteamClientError from "@/steam-client/error";
import AuthenticationService from "@/steam-client/services/authentication";
import {
  createMachineId,
  createMachineName,
  encryptRsaPassword,
  mapSteamGuardToString as mapGuardTypeToString,
} from "@/steam-client/services/utils";
import SteamProtoConstants from "@/steam-protocol/constants";
import { SteamProtocolEResultError } from "@/steam-protocol/error";

vi.mock("node:timers/promises", () => ({
  setTimeout: vi.fn(() => Promise.resolve()),
}));

vi.mock("@/common/utils", () => ({
  jwtToJson: vi.fn(() => ({ payload: { sub: "76561197960265729" } })),
}));

vi.mock("@/steam-client/services/utils", async () => {
  const actual = await vi.importActual<typeof import("@/steam-client/services/utils")>(
    "@/steam-client/services/utils",
  );
  return {
    ...actual,
    createMachineId: vi.fn(() => Buffer.from([0x01, 0x02, 0x03])),
    createMachineName: vi.fn(() => "DESKTOP-ABCDE"),
    encryptRsaPassword: vi.fn(() => Promise.resolve("enc-pass")),
    hasConfirmationType: vi.fn(
      (confirmations: { confirmation_type?: number }[] | undefined, confirmationType: number) => {
        return (confirmations ?? []).some((item) => item.confirmation_type === confirmationType);
      },
    ),
  };
});

describe("AuthenticationService", () => {
  it("maps guard type enum to consumer-friendly string", () => {
    expect(mapGuardTypeToString(EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode)).toBe(
      "device_code",
    );
    expect(
      mapGuardTypeToString(EAuthSessionGuardType.k_EAuthSessionGuardType_EmailConfirmation),
    ).toBe("email_confirmation");
    expect(mapGuardTypeToString(999 as EAuthSessionGuardType)).toBe("unknown");
  });

  const createService = () => {
    const steamProtocol = {
      sendServiceCall: vi.fn(),
      sendServiceCallWithRes: vi.fn(),
      sendWithResponse: vi.fn().mockResolvedValue({ eresult: 1 }),
      setSteamId: vi.fn(),
    };
    const emitter = {
      emit: vi.fn(),
    };

    const service = new AuthenticationService(steamProtocol as never, emitter as never);
    return { service, steamProtocol, emitter };
  };

  const rsaKeyResponse = {
    publickey_mod: "aa",
    publickey_exp: "bb",
    timestamp: "123",
  };
  const pollRequest = {
    client_id: 1n,
    request_id: Buffer.from("r"),
  };
  const credentials = { account_name: "alice", password: "password" };

  const mockCredentialFlow = (
    service: AuthenticationService,
    options: {
      confirmations?: { confirmation_type: EAuthSessionGuardType }[];
      pollResponse?: Record<string, string>;
      clientId?: bigint;
      steamId?: bigint;
    } = {},
  ) => {
    vi.spyOn(service, "GetPasswordRSAPublicKey").mockResolvedValue(rsaKeyResponse as never);
    vi.spyOn(service, "BeginAuthSessionViaCredentials").mockResolvedValue({
      allowed_confirmations: options.confirmations ?? [],
      client_id: options.clientId ?? 11n,
      request_id: Buffer.from("req"),
      steamid: options.steamId ?? 22n,
    } as never);
    vi.spyOn(service, "UpdateAuthSessionWithSteamGuardCode").mockResolvedValue({} as never);
    vi.spyOn(service, "PollAuthSessionStatus").mockResolvedValue(
      (options.pollResponse ?? {
        refresh_token: "refresh-token",
        access_token: "access-token",
      }) as never,
    );
  };

  const expectRejectedServiceError = async (action: () => Promise<unknown>, cause: Error) => {
    let thrown: unknown;
    try {
      await action();
    } catch (err) {
      thrown = err;
    }

    expect(thrown).toBeInstanceOf(SteamClientError);
    expect(thrown).toMatchObject({
      subsystem: "services",
      cause,
    });
    return thrown as SteamClientError;
  };
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(delay).mockResolvedValue(undefined);
  });

  it("loginViaQr succeeds and emits challenge URL + token events", async () => {
    const { service, steamProtocol, emitter } = createService();
    vi.spyOn(service, "BeginAuthSessionViaQR").mockResolvedValue({
      challenge_url: "https://challenge",
      client_id: 100n,
      request_id: Buffer.from("req-1"),
    } as never);
    vi.spyOn(service, "PollAuthSessionStatus").mockResolvedValue({
      refresh_token: "refresh-token",
      access_token: "access-token",
    } as never);

    const response = await service.loginViaQr();

    expect(createMachineName).toHaveBeenCalled();
    expect(createMachineId).toHaveBeenCalled();
    expect(emitter.emit).toHaveBeenCalledWith("authentication-qr", {
      challengeUrl: "https://challenge",
    });
    expect(emitter.emit).toHaveBeenCalledWith("steam-auth-tokens", {
      tokens: {
        refreshToken: "refresh-token",
        accessToken: "access-token",
      },
    });
    expect(jwtToJson).toHaveBeenCalledWith("refresh-token");
    expect(steamProtocol.setSteamId).toHaveBeenCalledWith(76561197960265729n);
    expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: expect.objectContaining({
        access_token: "refresh-token",
        machine_name: "DESKTOP-ABCDE",
        machine_id: Buffer.from([0x01, 0x02, 0x03]),
      }),
    });
    expect(response).toEqual({ eresult: 1 });
  });

  it.each([
    {
      name: "challenge URL is missing",
      qrResponse: { client_id: 10n, request_id: Buffer.from("r") },
      expectedMessage: "Missing challenge URL from BeginAuthSessionViaQR",
    },
    {
      name: "client_id is missing",
      qrResponse: { challenge_url: "https://challenge", request_id: Buffer.from("r") },
      expectedMessage: "Missing client_id or request_id from BeginAuthSessionViaQR",
    },
    {
      name: "request_id is missing",
      qrResponse: { challenge_url: "https://challenge", client_id: 1n },
      expectedMessage: "Missing client_id or request_id from BeginAuthSessionViaQR",
    },
  ])("loginViaQr throws when $name", async ({ qrResponse, expectedMessage }) => {
    const { service } = createService();
    vi.spyOn(service, "BeginAuthSessionViaQR").mockResolvedValue(qrResponse as never);

    await expect(service.loginViaQr()).rejects.toMatchObject({
      message: expectedMessage,
      subsystem: "validation",
    });
  });

  it("loginViaQr throws when poll response has no access token", async () => {
    const { service } = createService();
    vi.spyOn(service, "BeginAuthSessionViaQR").mockResolvedValue({
      challenge_url: "https://challenge",
      client_id: 1n,
      request_id: Buffer.from("req"),
    } as never);
    vi.spyOn(service, "PollAuthSessionStatus").mockResolvedValue({
      refresh_token: "refresh-only",
    } as never);

    await expect(service.loginViaQr()).rejects.toMatchObject({
      message: "Polling response missing refresh/access token",
      subsystem: "validation",
    });
  });

  it("loginViaCredentials succeeds with Steam Guard device code flow", async () => {
    const { service, steamProtocol, emitter } = createService();
    mockCredentialFlow(service, {
      confirmations: [
        { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode },
      ],
      clientId: 55n,
      steamId: 66n,
    });
    const onSteamGuardRequired = vi.fn(async () => "123456");

    await service.loginViaCredentials(credentials, onSteamGuardRequired);

    expect(encryptRsaPassword).toHaveBeenCalledWith("password", expect.any(Object));
    expect(emitter.emit).toHaveBeenCalledWith("authentication-2fa-required", {
      guardType: "device_code",
    });
    expect(service.UpdateAuthSessionWithSteamGuardCode).toHaveBeenCalledWith({
      code: "123456",
      code_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode,
      client_id: 55n,
      steamid: 66n,
    });
    expect(steamProtocol.setSteamId).toHaveBeenCalled();
    expect(steamProtocol.sendWithResponse).toHaveBeenCalledWith(
      expect.objectContaining({
        eMsg: EMsg.k_EMsgClientLogon,
      }),
    );
  });

  it("loginViaCredentials throws when polling response misses refresh token", async () => {
    const { service } = createService();
    mockCredentialFlow(service, {
      pollResponse: { access_token: "access-only" },
    });

    await expect(service.loginViaCredentials(credentials, async () => "123456")).rejects.toThrow(
      "Polling response missing refresh/access token",
    );
  });

  it("loginViaCredentials throws for unsupported machine-token confirmations", async () => {
    const { service } = createService();
    mockCredentialFlow(service, {
      confirmations: [
        { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_MachineToken },
      ],
    });

    await expect(service.loginViaCredentials(credentials, async () => "123456")).rejects.toThrow(
      "Machine token authentication is not supported yet.",
    );
  });

  it.each([
    {
      confirmationType: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceConfirmation,
      guardType: "device_confirmation",
    },
    {
      confirmationType: EAuthSessionGuardType.k_EAuthSessionGuardType_EmailConfirmation,
      guardType: "email_confirmation",
    },
  ])(
    "loginViaCredentials emits $guardType confirmation without asking for code",
    async ({ confirmationType, guardType }) => {
      const { service, emitter } = createService();
      mockCredentialFlow(service, {
        confirmations: [{ confirmation_type: confirmationType }],
      });
      const onSteamGuardRequired = vi.fn(async () => "123456");

      await service.loginViaCredentials(credentials, onSteamGuardRequired);

      expect(emitter.emit).toHaveBeenCalledWith("authentication-2fa-required", { guardType });
      expect(onSteamGuardRequired).not.toHaveBeenCalled();
    },
  );

  it("loginViaCredentials uses email code guard type when device code is absent", async () => {
    const { service } = createService();
    mockCredentialFlow(service, {
      confirmations: [
        { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_EmailCode },
      ],
    });

    await service.loginViaCredentials(credentials, async () => "MAIL-CODE");

    expect(service.UpdateAuthSessionWithSteamGuardCode).toHaveBeenCalledWith(
      expect.objectContaining({
        code_type: EAuthSessionGuardType.k_EAuthSessionGuardType_EmailCode,
      }),
    );
  });

  it("throws lock error when an auth request is already in progress", async () => {
    const { service } = createService();
    (service as unknown as { lock: boolean }).lock = true;

    await expect(service.loginViaQr()).rejects.toBeInstanceOf(SteamClientError);
    await expect(service.loginViaQr()).rejects.toMatchObject({
      message: "There's an ongoing request.",
      subsystem: "session",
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

  it("PollAuthSessionStatus emits new challenge URL and continues polling", async () => {
    const { service, steamProtocol, emitter } = createService();
    steamProtocol.sendServiceCallWithRes
      .mockResolvedValueOnce({ new_challenge_url: "https://new-challenge" })
      .mockResolvedValueOnce({ refresh_token: "refresh", access_token: "access" });

    const result = await service.PollAuthSessionStatus(pollRequest as never);

    expect(emitter.emit).toHaveBeenCalledWith("authentication-qr", {
      challengeUrl: "https://new-challenge",
    });
    expect(delay).toHaveBeenCalled();
    expect(result).toEqual({ refresh_token: "refresh", access_token: "access" });
  });

  it("PollAuthSessionStatus rethrows non-timeout errors", async () => {
    const { service, steamProtocol } = createService();
    const networkError = new Error("network failure");
    steamProtocol.sendServiceCallWithRes.mockRejectedValue(networkError);

    await expectRejectedServiceError(
      () => service.PollAuthSessionStatus(pollRequest as never),
      networkError,
    );
  });

  it("rethrows SteamProtocolEResultError directly without wrapping in SteamClientError", async () => {
    const { service } = createService();
    const eresultError = new SteamProtocolEResultError({
      protoName: "CAuthentication_BeginAuthSessionViaQR_Response",
      eresultCode: 5,
      eMsg: 7512,
    });

    vi.spyOn(service, "BeginAuthSessionViaQR").mockRejectedValue(eresultError);

    await expect(service.loginViaQr()).rejects.toBe(eresultError);
  });

  it("prefers DeviceCode over DeviceConfirmation when both are offered and callback is provided, or honors preferred2faMethod", async () => {
    const { service, emitter } = createService();
    mockCredentialFlow(service, {
      confirmations: [
        { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceConfirmation },
        { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode },
      ],
      pollResponse: {
        refresh_token: "refresh-token",
        access_token: "access-token",
        new_guard_data: "machine-guard-xyz",
      },
    });
    const onSteamGuardRequired = vi.fn(async () => "654321");

    await service.loginViaCredentials(
      { ...credentials, guard_data: "old-guard" },
      onSteamGuardRequired,
    );

    expect(service.BeginAuthSessionViaCredentials).toHaveBeenCalledWith(
      expect.objectContaining({ guard_data: "old-guard" }),
    );
    expect(onSteamGuardRequired).toHaveBeenCalledWith("device_code");
    expect(service.UpdateAuthSessionWithSteamGuardCode).toHaveBeenCalledWith(
      expect.objectContaining({ code: "654321" }),
    );
    expect(emitter.emit).toHaveBeenCalledWith("steam-auth-tokens", {
      tokens: {
        refreshToken: "refresh-token",
        accessToken: "access-token",
        guardData: "machine-guard-xyz",
      },
    });

    vi.clearAllMocks();
    mockCredentialFlow(service, {
      confirmations: [
        { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceConfirmation },
        { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode },
      ],
    });
    const unusedCodeProvider = vi.fn(async () => "000000");

    await service.loginViaCredentials(credentials, unusedCodeProvider, {
      preferred2faMethod: "confirmation",
    });

    expect(unusedCodeProvider).not.toHaveBeenCalled();
    expect(emitter.emit).toHaveBeenCalledWith("authentication-2fa-required", {
      guardType: "device_confirmation",
    });
  });

  it("throws validation error if DeviceCode is required without onSteamGuardRequired callback", async () => {
    const { service } = createService();
    mockCredentialFlow(service, {
      confirmations: [
        { confirmation_type: EAuthSessionGuardType.k_EAuthSessionGuardType_DeviceCode },
      ],
    });

    await expect(service.loginViaCredentials(credentials)).rejects.toMatchObject({
      message: "onSteamGuardRequired callback is required for Steam Guard code authentication",
      subsystem: "validation",
    });
  });

  it("passes AbortSignal and timeoutMs from loginViaQr/loginViaCredentials to PollAuthSessionStatus", async () => {
    const { service } = createService();
    const controller = new AbortController();
    vi.spyOn(service, "BeginAuthSessionViaQR").mockResolvedValue({
      challenge_url: "https://challenge",
      client_id: 1n,
      request_id: Buffer.from("req"),
    } as never);
    const pollSpy = vi.spyOn(service, "PollAuthSessionStatus").mockResolvedValue({
      refresh_token: "refresh-token",
      access_token: "access-token",
    } as never);

    await service.loginViaQr({}, { signal: controller.signal, timeoutMs: 30_000 });
    expect(pollSpy).toHaveBeenCalledWith(
      { client_id: 1n, request_id: Buffer.from("req") },
      expect.objectContaining({ signal: controller.signal, timeoutMs: 30_000 }),
    );
  });

  it("PollAuthSessionStatus retries transient errors and fails fast on fatal EResult errors", async () => {
    const { service, steamProtocol } = createService();
    steamProtocol.sendServiceCallWithRes
      .mockRejectedValueOnce(new Error("temporary glitch"))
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

    const fatalError = new SteamProtocolEResultError({
      protoName: "CAuthentication_PollAuthSessionStatus_Response",
      eresultCode: 27, // Expired
    });
    steamProtocol.sendServiceCallWithRes.mockReset();
    steamProtocol.sendServiceCallWithRes.mockRejectedValueOnce(fatalError);

    await expect(service.PollAuthSessionStatus(pollRequest as never)).rejects.toBe(fatalError);
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenCalledTimes(1);
  });

  it("rejects pre-aborted signal on loginViaQr/loginViaCredentials without locking and does not retry Not Connected", async () => {
    const { service, steamProtocol } = createService();
    const controller = new AbortController();
    controller.abort();

    await expect(service.loginViaQr({}, { signal: controller.signal })).rejects.toMatchObject({
      message: expect.stringContaining("Polling cancelled"),
      subsystem: "session",
    });
    await expect(
      service.loginViaCredentials(credentials, undefined, { signal: controller.signal }),
    ).rejects.toMatchObject({
      message: expect.stringContaining("Polling cancelled"),
      subsystem: "session",
    });
    expect(steamProtocol.sendServiceCallWithRes).not.toHaveBeenCalled();

    const { SteamProtocolError } = await import("@/steam-protocol/error");
    steamProtocol.sendServiceCallWithRes.mockRejectedValueOnce(
      new SteamProtocolError("Not Connected", "protocol"),
    );
    await expect(service.PollAuthSessionStatus(pollRequest as never)).rejects.toMatchObject({
      message: expect.stringContaining("Failed to poll auth session status"),
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenCalledTimes(1);

    await expect(
      service.PollAuthSessionStatus(pollRequest as never, { intervalMs: 0 }),
    ).rejects.toMatchObject({
      message: "Polling intervalMs must be a positive finite number",
      subsystem: "validation",
    });
  });

  it("PollAuthSessionStatus throws timeout when signal aborts inside wait", async () => {
    const { service, steamProtocol } = createService();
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

  it("PollAuthSessionStatus throws timeout when signal is already aborted", async () => {
    const { service, steamProtocol } = createService();
    const setTimeoutSpy = vi.spyOn(globalThis, "setTimeout").mockImplementation(((
      fn: () => void,
    ) => {
      fn();
      return 0 as unknown as ReturnType<typeof globalThis.setTimeout>;
    }) as typeof globalThis.setTimeout);

    await expect(service.PollAuthSessionStatus(pollRequest as never)).rejects.toThrow(
      "Polling timed out after 120 seconds.",
    );
    expect(steamProtocol.sendServiceCallWithRes).not.toHaveBeenCalled();

    setTimeoutSpy.mockRestore();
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
        website_id: "unknown",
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
      message: "CAuthentication_Token_Revoke_Request",
      payload: { token: "t" },
    });
    expect(steamProtocol.sendServiceCall).toHaveBeenCalledWith({
      message: "CAuthentication_NotifyRiskQuizResults_Notification",
      payload: { client_id: 42n, did_confirm_login: true },
    });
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

  it("PollAuthSessionStatus updates client_id on QR rotation and cancels on AbortSignal", async () => {
    const { service, steamProtocol } = createService();
    steamProtocol.sendServiceCallWithRes
      .mockResolvedValueOnce({ new_challenge_url: "https://new", new_client_id: 999n })
      .mockResolvedValueOnce({ refresh_token: "refresh", access_token: "access" });

    const result = await service.PollAuthSessionStatus(pollRequest as never, {
      intervalMs: 2_000,
    });

    expect(result).toEqual({ refresh_token: "refresh", access_token: "access" });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenNthCalledWith(2, {
      message: "CAuthentication_PollAuthSessionStatus_Request",
      payload: expect.objectContaining({ client_id: 999n }),
    });

    const controller = new AbortController();
    controller.abort();
    await expect(
      service.PollAuthSessionStatus(pollRequest as never, {
        signal: controller.signal,
      }),
    ).rejects.toMatchObject({
      message: "Polling cancelled",
      subsystem: "session",
    });
  });
});
