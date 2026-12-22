/**
 * Unit tests for `StoreService` RPC wrappers, validation, and error propagation.
 */

import { describe, expect, it, vi } from "vitest";
import { SteamClientError } from "@/steam-client/error";
import { StoreService } from "@/steam-client/services/store";
import { SteamProtocolEResultError } from "@/steam-protocol/error";

describe("StoreService", () => {
  it("RegisterCDKey rejects empty activation_code and sends valid requests", async () => {
    const steamProtocol = {
      isLoggedIn: vi.fn().mockReturnValue(true),
      sendServiceCallWithRes: vi.fn().mockResolvedValue({ purchase_result_details: 0 }),
    };
    const service = new StoreService(steamProtocol as never);

    await expect(service.RegisterCDKey({ activation_code: "   " } as never)).rejects.toMatchObject({
      message: "activation_code is required",
      subsystem: "validation",
    });

    const controller = new AbortController();
    await expect(
      service.RegisterCDKey({ activation_code: "ABC-123" }, { signal: controller.signal }),
    ).resolves.toEqual({
      purchase_result_details: 0,
    });
    expect(steamProtocol.sendServiceCallWithRes).toHaveBeenCalledWith(
      {
        message: "CStore_RegisterCDKey_Request",
        payload: {
          is_request_from_client: true,
          activation_code: "ABC-123",
        },
      },
      { signal: controller.signal },
    );
  });

  it("RegisterCDKey wraps failures as SteamClientError with services subsystem", async () => {
    const cause = new Error("store unavailable");
    const steamProtocol = {
      isLoggedIn: vi.fn().mockReturnValue(true),
      sendServiceCallWithRes: vi.fn().mockRejectedValueOnce(cause),
    };
    const service = new StoreService(steamProtocol as never);

    try {
      await service.RegisterCDKey({ activation_code: "ABC-123" });
      throw new Error("Expected RegisterCDKey to throw");
    } catch (err) {
      expect(err).toBeInstanceOf(SteamClientError);
      expect(err).toMatchObject({
        subsystem: "services",
        cause,
      });
    }
  });

  it("RegisterCDKey rethrows existing SteamClientError unchanged", async () => {
    const existing = new SteamClientError("already normalized", "services");
    const steamProtocol = {
      isLoggedIn: vi.fn().mockReturnValue(true),
      sendServiceCallWithRes: vi.fn().mockRejectedValueOnce(existing),
    };
    const service = new StoreService(steamProtocol as never);

    try {
      await service.RegisterCDKey({ activation_code: "ABC-123" });
      throw new Error("Expected RegisterCDKey to throw");
    } catch (err) {
      expect(err).toBe(existing);
    }
  });

  it("RegisterCDKey rethrows SteamProtocolEResultError unchanged", async () => {
    const eresultError = new SteamProtocolEResultError({
      protoName: "CStore_RegisterCDKey_Response",
      eresultCode: 84,
    });
    const steamProtocol = {
      isLoggedIn: vi.fn().mockReturnValue(true),
      sendServiceCallWithRes: vi.fn().mockRejectedValueOnce(eresultError),
    };
    const service = new StoreService(steamProtocol as never);

    await expect(service.RegisterCDKey({ activation_code: "ABC-123" })).rejects.toBe(eresultError);
  });
});
