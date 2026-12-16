import { describe, expect, it, vi } from "vitest";
import SteamClientError from "@/steam-client/error";
import Credentials from "@/steam-client/services/credentials";
import EconService from "@/steam-client/services/econ";
import StoreService from "@/steam-client/services/store";

describe("Store/Credentials/Econ services", () => {
  it("StoreService.RegisterCDKey rejects empty activation_code and sends valid requests", async () => {
    const steamProtocol = {
      sendServiceCallWithRes: vi.fn().mockResolvedValue({ purchase_result_details: 0 }),
    };
    const service = new StoreService(steamProtocol as never);

    await expect(service.RegisterCDKey({ activation_code: "   " } as never)).rejects.toMatchObject({
      message: "activation_code is required",
      subsystem: "validation",
    });

    await expect(service.RegisterCDKey({ activation_code: "ABC-123" } as never)).resolves.toEqual({
      purchase_result_details: 0,
    });
  });

  it("StoreService.RegisterCDKey wraps failures as SteamClientError with services subsystem", async () => {
    const cause = new Error("store unavailable");
    const steamProtocol = {
      sendServiceCallWithRes: vi.fn().mockRejectedValueOnce(cause),
    };
    const service = new StoreService(steamProtocol as never);

    try {
      await service.RegisterCDKey({ activation_code: "ABC-123" } as never);
      throw new Error("Expected RegisterCDKey to throw");
    } catch (err) {
      expect(err).toBeInstanceOf(SteamClientError);
      expect(err).toMatchObject({
        subsystem: "services",
        cause,
      });
    }
  });

  it("StoreService.RegisterCDKey rethrows existing SteamClientError unchanged", async () => {
    const existing = new SteamClientError("already normalized", "services");
    const steamProtocol = {
      sendServiceCallWithRes: vi.fn().mockRejectedValueOnce(existing),
    };
    const service = new StoreService(steamProtocol as never);

    try {
      await service.RegisterCDKey({ activation_code: "ABC-123" } as never);
      throw new Error("Expected RegisterCDKey to throw");
    } catch (err) {
      expect(err).toBe(existing);
    }
  });

  it("StoreService not-implemented methods reject with SteamClientError", async () => {
    const steamProtocol = {
      sendServiceCallWithRes: vi.fn(),
    };
    const service = new StoreService(steamProtocol as never);

    await expect(service.GetTagList({} as never)).rejects.toBeInstanceOf(SteamClientError);
    await expect(service.GetTagList({} as never)).rejects.toMatchObject({ subsystem: "services" });
  });

  it("Credentials not-implemented methods reject with SteamClientError", async () => {
    const service = new Credentials();

    await expect(service.ValidateEmailAddress({} as never)).rejects.toBeInstanceOf(
      SteamClientError,
    );
    await expect(service.ValidateEmailAddress({} as never)).rejects.toMatchObject({
      subsystem: "services",
    });
  });

  it("EconService not-implemented methods reject with SteamClientError", async () => {
    const service = new EconService();

    await expect(service.GetAssetClassInfo({} as never)).rejects.toBeInstanceOf(SteamClientError);
    await expect(service.GetAssetClassInfo({} as never)).rejects.toMatchObject({
      subsystem: "services",
    });
  });
});
