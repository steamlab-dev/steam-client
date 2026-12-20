/**
 * Unit tests for `ServiceCallMessenger` RPC dispatch, login guards, and job-ID correlation.
 */

import { describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import { ServiceCallMessengerError } from "@/steam-protocol/error";
import { ServiceCallMessenger } from "@/steam-protocol/senders/service-call-messenger";

describe("ServiceCallMessenger", () => {
  const createMessenger = (isLoggedIn: boolean) => {
    const protos = { encode: vi.fn().mockReturnValue(Buffer.from([0xcc])) };
    const connection = { send: vi.fn() };
    const session = { isLoggedIn: vi.fn().mockReturnValue(isLoggedIn) };
    const headerBuilder = { build: vi.fn().mockReturnValue(Buffer.from([0xdd])) };
    const pendingRequest = {
      add: vi.fn().mockReturnValue(Promise.resolve({ ok: true })),
      resolve: vi.fn().mockReturnValue(true),
      reject: vi.fn().mockReturnValue(true),
      cleanUp: vi.fn(),
    };

    const messenger = new ServiceCallMessenger(
      protos as never,
      connection as never,
      session as never,
      headerBuilder as never,
      pendingRequest as never,
    );

    return { messenger, connection, headerBuilder, pendingRequest };
  };

  it("uses authed eMsg when session is logged in", async () => {
    const { messenger, headerBuilder, connection } = createMessenger(true);

    await messenger.sendWithResponse({
      message: "CAuthentication_BeginAuthSessionViaQR_Request",
      payload: {} as never,
    });

    expect(headerBuilder.build).toHaveBeenCalledWith(
      EMsg.k_EMsgServiceMethodCallFromClient,
      expect.objectContaining({ target_job_name: "Authentication.BeginAuthSessionViaQR#1" }),
    );
    expect(connection.send).toHaveBeenCalledWith(Buffer.from([0xdd, 0xcc]));
  });

  it("uses non-authed eMsg when session is not logged in", async () => {
    const { messenger, headerBuilder } = createMessenger(false);

    await messenger.sendWithResponse({
      message: "CAuthentication_BeginAuthSessionViaQR_Request",
      payload: {} as never,
    });

    expect(headerBuilder.build).toHaveBeenCalledWith(
      EMsg.k_EMsgServiceMethodCallFromClientNonAuthed,
      expect.objectContaining({ target_job_name: "Authentication.BeginAuthSessionViaQR#1" }),
    );
  });

  it("generates monotonic jobid_source values", async () => {
    const { messenger, headerBuilder } = createMessenger(true);

    await messenger.sendWithResponse({
      message: "CAuthentication_BeginAuthSessionViaQR_Request",
      payload: {} as never,
    });

    await messenger.sendWithResponse({
      message: "CAuthentication_BeginAuthSessionViaQR_Request",
      payload: {} as never,
    });

    const first = headerBuilder.build.mock.calls[0]?.[1]?.jobid_source;
    const second = headerBuilder.build.mock.calls[1]?.[1]?.jobid_source;

    expect(first).toBeDefined();
    expect(second).toBeDefined();
    expect(first.toString()).toBe("1");
    expect(second.toString()).toBe("2");
  });

  it("throws typed error for invalid proto message format", async () => {
    const { messenger } = createMessenger(true);

    await expect(
      messenger.sendWithResponse({
        message: "InvalidMessageName" as never,
        payload: {} as never,
      }),
    ).rejects.toBeInstanceOf(ServiceCallMessengerError);
    await expect(
      messenger.sendWithResponse({
        message: "InvalidMessageName" as never,
        payload: {} as never,
      }),
    ).rejects.toMatchObject({ subsystem: "service-call-messenger" });
  });

  it("resolveRequest/rejectRequest return false for missing job ids", () => {
    const { messenger, pendingRequest } = createMessenger(true);

    expect(messenger.resolveRequest(undefined, { ok: true })).toBe(false);
    expect(messenger.rejectRequest(undefined, new Error("x"))).toBe(false);
    expect(pendingRequest.resolve).not.toHaveBeenCalled();
    expect(pendingRequest.reject).not.toHaveBeenCalled();
  });

  it("resolveRequest/rejectRequest delegate to pending map for valid job ids", () => {
    const { messenger, pendingRequest } = createMessenger(true);

    expect(messenger.resolveRequest({ toString: () => "42" } as never, { ok: true })).toBe(true);
    expect(messenger.rejectRequest({ toString: () => "42" } as never, new Error("boom"))).toBe(
      true,
    );

    expect(pendingRequest.resolve).toHaveBeenCalledWith("42", { ok: true });
    expect(pendingRequest.reject).toHaveBeenCalledWith("42", expect.any(Error));
  });

  it("cleanup rejects pending requests with typed messenger error", () => {
    const { messenger, pendingRequest } = createMessenger(true);
    messenger.cleanUp();

    const cleanupError = pendingRequest.cleanUp.mock.calls[0]?.[0] as ServiceCallMessengerError;
    expect(cleanupError).toBeInstanceOf(ServiceCallMessengerError);
    expect(cleanupError.subsystem).toBe("service-call-messenger");
    expect(cleanupError.message).toContain("Cancelled by ServiceCallMessenger");
  });

  it("uses explicit RPC name overrides for non-1:1 Steam service methods", async () => {
    const protos = { encode: vi.fn().mockReturnValue(Buffer.from([0xbb])) };
    const connection = { send: vi.fn().mockResolvedValue(undefined) };
    const session = { isLoggedIn: vi.fn().mockReturnValue(true) };
    const headerBuilder = { build: vi.fn().mockReturnValue(Buffer.from([0xaa])) };
    const pendingRequest = {
      add: vi.fn().mockReturnValue(Promise.resolve({})),
      resolve: vi.fn(),
      reject: vi.fn(),
      cleanUp: vi.fn(),
    };

    const messenger = new ServiceCallMessenger(
      protos as never,
      connection as never,
      session as never,
      headerBuilder as never,
      pendingRequest as never,
    );

    await messenger.sendWithResponse({
      message: "CAuthentication_Token_Revoke_Request",
      payload: {} as never,
    });

    expect(headerBuilder.build).toHaveBeenCalledWith(
      EMsg.k_EMsgServiceMethodCallFromClient,
      expect.objectContaining({
        target_job_name: "Authentication.RevokeToken#1",
      }),
    );
  });

  it("rejects pending service call when connection.send rejects asynchronously", async () => {
    const protos = { encode: vi.fn().mockReturnValue(Buffer.from([0xbb])) };
    const connection = { send: vi.fn().mockRejectedValue(new Error("socket closed")) };
    const session = { isLoggedIn: vi.fn().mockReturnValue(true) };
    const headerBuilder = { build: vi.fn().mockReturnValue(Buffer.from([0xaa])) };

    const messenger = new ServiceCallMessenger(
      protos as never,
      connection as never,
      session as never,
      headerBuilder as never,
    );

    await expect(
      messenger.sendWithResponse({
        message: "CAuthentication_Token_Revoke_Request",
        payload: {} as never,
      }),
    ).rejects.toThrow("socket closed");
  });

  it("send dispatches fire-and-forget service notifications without tracking pending requests", () => {
    const { messenger, connection, headerBuilder, pendingRequest } = createMessenger(true);

    messenger.send({
      message: "CAuthentication_NotifyRiskQuizResults_Notification",
      payload: { client_id: 1n, did_confirm_login: true },
    });

    expect(headerBuilder.build).toHaveBeenCalledWith(EMsg.k_EMsgServiceMethodCallFromClient, {
      target_job_name: "Authentication.NotifyRiskQuizResults#1",
    });
    expect(connection.send).toHaveBeenCalledWith(Buffer.from([0xdd, 0xcc]));
    expect(pendingRequest.add).not.toHaveBeenCalled();
  });

  it("send uses non-authed eMsg when not logged in and throws for unknown notification", () => {
    const { messenger, headerBuilder } = createMessenger(false);

    messenger.send({
      message: "CAuthentication_NotifyRiskQuizResults_Notification",
      payload: { selected_action: "allow" },
    });

    expect(headerBuilder.build).toHaveBeenCalledWith(
      EMsg.k_EMsgServiceMethodCallFromClientNonAuthed,
      { target_job_name: "Authentication.NotifyRiskQuizResults#1" },
    );

    expect(() =>
      messenger.send({
        message: "Unknown_Notification" as never,
        payload: {} as never,
      }),
    ).toThrow(ServiceCallMessengerError);
  });

  it("forwards timeoutMs and signal options to pendingRequest.add", async () => {
    const { messenger, pendingRequest } = createMessenger(true);
    const controller = new AbortController();

    await messenger.sendWithResponse(
      {
        message: "CAuthentication_BeginAuthSessionViaQR_Request",
        payload: {} as never,
      },
      { timeoutMs: 5_000, signal: controller.signal },
    );

    expect(pendingRequest.add).toHaveBeenCalledWith("1", {
      timeoutMs: 5_000,
      signal: controller.signal,
    });
  });

  it("does not encode or send when signal is already aborted", async () => {
    const { messenger, connection, headerBuilder } = createMessenger(true);
    const controller = new AbortController();
    controller.abort();

    await expect(
      messenger.sendWithResponse(
        {
          message: "CAuthentication_BeginAuthSessionViaQR_Request",
          payload: {} as never,
        },
        { signal: controller.signal },
      ),
    ).rejects.toThrow("Service call aborted");

    expect(connection.send).not.toHaveBeenCalled();
    expect(headerBuilder.build).not.toHaveBeenCalled();
  });

  it("tracks and cleans up expected response proto names for pending job IDs", async () => {
    const protos = { encode: vi.fn().mockReturnValue(Buffer.from([0xbb])) };
    const connection = { send: vi.fn().mockResolvedValue(undefined) };
    const session = { isLoggedIn: vi.fn().mockReturnValue(true) };
    const headerBuilder = { build: vi.fn().mockReturnValue(Buffer.from([0xaa])) };
    const messenger = new ServiceCallMessenger(
      protos as never,
      connection as never,
      session as never,
      headerBuilder as never,
    );

    const pending = messenger.sendWithResponse({
      message: "CAuthentication_BeginAuthSessionViaQR_Request",
      payload: {} as never,
    });

    expect(messenger.getExpectedResponseProto(1n)).toBe(
      "CAuthentication_BeginAuthSessionViaQR_Response",
    );
    expect(messenger.getExpectedResponseProto(undefined)).toBeUndefined();

    messenger.resolveRequest(1n, { client_id: 9n });
    await expect(pending).resolves.toEqual({ client_id: 9n });
    expect(messenger.getExpectedResponseProto(1n)).toBeUndefined();
  });
});
