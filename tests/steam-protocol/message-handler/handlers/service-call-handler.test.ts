/**
 * Unit tests for `ServiceMethodResponseHandler` RPC response/notification decoding and job correlation.
 */

import { describe, expect, it, vi } from "vitest";
import { EMsg, EResult } from "@/common/steam-language";
import {
  SteamProtocolEResultError,
  SteamProtoError,
  UnsupportedSteamMessageError,
} from "@/steam-protocol/error";
import { ServiceMethodResponseHandler } from "@/steam-protocol/message-handler/handlers/service-call-handler";

describe("ServiceMethodResponseHandler", () => {
  it("derives response proto name and resolves pending service call by jobid_target", () => {
    const protos = { decode: vi.fn().mockReturnValue({ eresult: EResult.OK, ok: true }) };
    const serviceCallMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
    };

    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );
    const jobIdTarget = 42n;
    const message = {
      eMsg: EMsg.k_EMsgServiceMethodResponse,
      isProto: true,
      msgName: "ServiceMethodResponse",
      rawBody: Buffer.from([1]),
      header: {
        target_job_name: "Authentication.BeginAuthSessionViaQR#1",
        jobid_target: jobIdTarget,
        eresult: EResult.OK,
      },
    };

    handler.handle(message as never);

    expect(protos.decode).toHaveBeenCalledWith(
      "CAuthentication_BeginAuthSessionViaQR_Response",
      Buffer.from([1]),
    );
    expect(serviceCallMessenger.resolveRequest).toHaveBeenCalledWith(jobIdTarget, {
      eresult: EResult.OK,
      ok: true,
    });
    expect(serviceCallMessenger.rejectRequest).not.toHaveBeenCalled();
  });

  it("rejects service call when eresult is non-OK", () => {
    const protos = { decode: vi.fn().mockReturnValue({ eresult: EResult.Fail }) };
    const serviceCallMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
    };

    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );
    const message = {
      eMsg: EMsg.k_EMsgServiceMethodResponse,
      isProto: true,
      msgName: "ServiceMethodResponse",
      rawBody: Buffer.from([1]),
      header: {
        target_job_name: "Authentication.BeginAuthSessionViaQR#1",
        jobid_target: 7n,
        eresult: EResult.OK,
      },
    };

    handler.handle(message as never);

    expect(serviceCallMessenger.rejectRequest).toHaveBeenCalledWith(
      message.header.jobid_target,
      expect.any(SteamProtocolEResultError),
    );
    const rejectedError = serviceCallMessenger.rejectRequest.mock.calls[0]?.[1];
    expect(rejectedError).toBeInstanceOf(SteamProtocolEResultError);
    expect(rejectedError).toMatchObject({
      subsystem: "eresult",
      protoName: "CAuthentication_BeginAuthSessionViaQR_Response",
      eresultCode: EResult.Fail,
      eresultName: "Fail",
      jobIdTarget: "7",
      response: { eresult: EResult.Fail },
    });
    expect((rejectedError as Error).message).toContain("EResult.Fail=2");
    expect(serviceCallMessenger.resolveRequest).not.toHaveBeenCalled();
  });

  it("preserves decoded RegisterCDKey response details on non-OK header eresult", () => {
    const cdKeyBody = {
      purchase_result_details: 53,
      purchase_receipt_info: { packageid: 12345, result_detail: 53 },
    };
    const protos = { decode: vi.fn().mockReturnValue(cdKeyBody) };
    const serviceCallMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
    };

    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );
    handler.handle({
      eMsg: EMsg.k_EMsgServiceMethodResponse,
      isProto: true,
      msgName: "ServiceMethodResponse",
      rawBody: Buffer.from([1, 2]),
      header: {
        target_job_name: "Store.RegisterCDKey#1",
        jobid_target: 11n,
        eresult: EResult.Fail,
      },
    } as never);

    const rejectedError = serviceCallMessenger.rejectRequest.mock
      .calls[0]?.[1] as SteamProtocolEResultError;
    expect(rejectedError).toBeInstanceOf(SteamProtocolEResultError);
    expect(rejectedError.eresultCode).toBe(EResult.Fail);
    expect(rejectedError.response).toEqual(cdKeyBody);
    expect(serviceCallMessenger.resolveRequest).not.toHaveBeenCalled();
  });

  it("handles k_EMsgServiceMethod notifications with _Notification suffix", () => {
    const protos = {
      decode: vi.fn().mockReturnValue({ state: 1 }),
      hasProto: vi.fn().mockReturnValue(true),
    };
    const serviceCallMessenger = { resolveRequest: vi.fn(), rejectRequest: vi.fn() };
    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );

    const message = {
      eMsg: EMsg.k_EMsgServiceMethod,
      isProto: true,
      msgName: "ServiceMethod",
      rawBody: Buffer.from([1]),
      header: { target_job_name: "ChatRoom.IncomingChatMessage#1" },
    };

    expect(handler.canHandle(message as never)).toBe(true);
    handler.handle(message as never);
    expect(protos.decode).toHaveBeenCalledWith(
      "CChatRoom_IncomingChatMessage_Notification",
      Buffer.from([1]),
    );
  });

  it("rejects with SteamProtocolEResultError when decode fails on non-OK header eresult", () => {
    const protos = {
      decode: vi.fn().mockImplementation(() => {
        throw new Error("corrupt body");
      }),
    };
    const serviceCallMessenger = { resolveRequest: vi.fn(), rejectRequest: vi.fn() };
    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );

    const message = {
      eMsg: EMsg.k_EMsgServiceMethodResponse,
      isProto: true,
      msgName: "ServiceMethodResponse",
      rawBody: Buffer.from([0xff]),
      header: {
        target_job_name: "Authentication.BeginAuthSessionViaQR#1",
        jobid_target: 99n,
        eresult: EResult.AccessDenied,
      },
    };

    const result = handler.handle(message as never);
    expect(result.msgName).toBe("CAuthentication_BeginAuthSessionViaQR_Response");
    expect(serviceCallMessenger.rejectRequest).toHaveBeenCalledWith(
      99n,
      expect.any(SteamProtocolEResultError),
    );
  });

  it("rejects pending request and rethrows when decode fails on OK header eresult", () => {
    const decodeErr = new Error("bad proto");
    const protos = {
      decode: vi.fn().mockImplementation(() => {
        throw decodeErr;
      }),
    };
    const serviceCallMessenger = { resolveRequest: vi.fn(), rejectRequest: vi.fn() };
    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );

    const message = {
      eMsg: EMsg.k_EMsgServiceMethodResponse,
      isProto: true,
      msgName: "ServiceMethodResponse",
      rawBody: Buffer.from([0xff]),
      header: {
        target_job_name: "Authentication.BeginAuthSessionViaQR#1",
        jobid_target: 100n,
        eresult: EResult.OK,
      },
    };

    expect(() => handler.handle(message as never)).toThrow(decodeErr);
    expect(serviceCallMessenger.rejectRequest).toHaveBeenCalledWith(100n, decodeErr);
  });

  it("resolves non-1:1 response and notification proto names from ServiceReqtoResMap", () => {
    const protos = {
      decode: vi.fn().mockReturnValue({}),
      hasProto: vi.fn().mockReturnValue(true),
    };
    const serviceCallMessenger = { resolveRequest: vi.fn(), rejectRequest: vi.fn() };
    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );

    handler.handle({
      eMsg: EMsg.k_EMsgServiceMethodResponse,
      isProto: true,
      msgName: "ServiceMethodResponse",
      rawBody: Buffer.from([1]),
      header: {
        target_job_name: "Authentication.RevokeToken#1",
        jobid_target: 55n,
        eresult: EResult.OK,
      },
    } as never);

    expect(protos.decode).toHaveBeenCalledWith(
      "CAuthentication_Token_Revoke_Response",
      Buffer.from([1]),
    );

    handler.handle({
      eMsg: EMsg.k_EMsgServiceMethod,
      isProto: true,
      msgName: "ServiceMethod",
      rawBody: Buffer.from([2]),
      header: {
        target_job_name: "ChatRoomClient.NotifyIncomingChatMessage#1",
      },
    } as never);

    expect(protos.decode).toHaveBeenCalledWith(
      "CChatRoom_IncomingChatMessage_Notification",
      Buffer.from([2]),
    );
  });

  it("evicts oldest cached fallback service proto names beyond cache limit", () => {
    const protos = { decode: vi.fn().mockReturnValue({}) };
    const serviceCallMessenger = { resolveRequest: vi.fn(), rejectRequest: vi.fn() };
    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );

    for (let i = 0; i < 1030; i++) {
      handler.handle({
        eMsg: EMsg.k_EMsgServiceMethodResponse,
        isProto: true,
        msgName: "ServiceMethodResponse",
        rawBody: Buffer.from([1]),
        header: {
          target_job_name: `CustomSvc.Method${i}#1`,
          jobid_target: BigInt(i + 1),
          eresult: EResult.OK,
        },
      } as never);
    }

    expect(protos.decode).toHaveBeenCalledTimes(1030);
    expect(protos.decode).toHaveBeenLastCalledWith(
      "CCustomSvc_Method1029_Response",
      Buffer.from([1]),
    );
  });

  it("throws UnsupportedSteamMessageError when a k_EMsgServiceMethod notification proto is unknown", () => {
    const protos = {
      hasProto: vi.fn().mockReturnValue(false),
      decode: vi.fn().mockImplementation(() => {
        throw new SteamProtoError("Protocol buffer type CUnknown_Notify_Notification not found");
      }),
    };
    const serviceCallMessenger = { resolveRequest: vi.fn(), rejectRequest: vi.fn() };
    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );

    expect(() =>
      handler.handle({
        eMsg: EMsg.k_EMsgServiceMethod,
        isProto: true,
        msgName: "ServiceMethod",
        rawBody: Buffer.from([1]),
        header: { target_job_name: "Unknown.Notify#1" },
      } as never),
    ).toThrow(UnsupportedSteamMessageError);
    expect(serviceCallMessenger.rejectRequest).not.toHaveBeenCalled();
  });

  it("falls back to expected response proto when target_job_name is omitted on a response", () => {
    const protos = { decode: vi.fn().mockReturnValue({ refresh_token: "rt" }) };
    const serviceCallMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
      getExpectedResponseProto: vi
        .fn()
        .mockReturnValue("CAuthentication_PollAuthSessionStatus_Response"),
    };
    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );

    handler.handle({
      eMsg: EMsg.k_EMsgServiceMethodResponse,
      isProto: true,
      msgName: "ServiceMethodResponse",
      rawBody: Buffer.from([1, 2]),
      header: { jobid_target: 88n, eresult: EResult.OK },
    } as never);

    expect(serviceCallMessenger.getExpectedResponseProto).toHaveBeenCalledWith(88n);
    expect(protos.decode).toHaveBeenCalledWith(
      "CAuthentication_PollAuthSessionStatus_Response",
      Buffer.from([1, 2]),
    );
    expect(serviceCallMessenger.resolveRequest).toHaveBeenCalledWith(88n, {
      refresh_token: "rt",
    });
  });

  it("rejects response when target_job_name and expected proto are both missing for non-empty body", () => {
    const protos = { decode: vi.fn() };
    const serviceCallMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
      getExpectedResponseProto: vi.fn().mockReturnValue(undefined),
    };
    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );

    expect(() =>
      handler.handle({
        eMsg: EMsg.k_EMsgServiceMethodResponse,
        isProto: true,
        msgName: "ServiceMethodResponse",
        rawBody: Buffer.from([1, 2]),
        header: { jobid_target: 123n, eresult: EResult.OK },
      } as never),
    ).toThrow("Missing target_job_name and expected response proto");
    expect(serviceCallMessenger.rejectRequest).toHaveBeenCalledWith(123n, expect.any(Error));
  });

  it("handles k_EMsgServiceMethodSendToClient notifications without touching serviceCallMessenger", () => {
    const protos = {
      decode: vi.fn().mockReturnValue({ body: "hi" }),
      hasProto: vi.fn().mockReturnValue(true),
    };
    const serviceCallMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
    };
    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );

    const msg = {
      eMsg: EMsg.k_EMsgServiceMethodSendToClient,
      isProto: true,
      msgName: "ServiceMethodSendToClient",
      rawBody: Buffer.from([1]),
      header: { target_job_name: "ChatRoomClient.NotifyIncomingChatMessage#1" },
    };

    expect(handler.canHandle(msg as never)).toBe(true);
    const decoded = handler.handle(msg as never);
    expect(decoded?.body).toEqual({ body: "hi" });
    expect(serviceCallMessenger.resolveRequest).not.toHaveBeenCalled();
    expect(serviceCallMessenger.rejectRequest).not.toHaveBeenCalled();
  });

  it("handles missing target_job_name on notifications, non-OK headers, and empty responses", () => {
    const protos = {
      decode: vi.fn(),
      hasProto: vi.fn().mockReturnValue(false),
    };
    const serviceCallMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
      getExpectedResponseProto: vi.fn().mockReturnValue(undefined),
    };
    const handler = new ServiceMethodResponseHandler(
      protos as never,
      serviceCallMessenger as never,
    );

    expect(() =>
      handler.handle({
        eMsg: EMsg.k_EMsgServiceMethodSendToClient,
        isProto: true,
        msgName: "ServiceMethodSendToClient",
        rawBody: Buffer.alloc(0),
        header: {},
      } as never),
    ).toThrow("Service notification missing target_job_name");

    expect(() =>
      handler.handle({
        eMsg: EMsg.k_EMsgServiceMethodSendToClient,
        isProto: true,
        msgName: "ServiceMethodSendToClient",
        rawBody: Buffer.alloc(0),
        header: { target_job_name: "Unknown.Notif#1" },
      } as never),
    ).toThrow("Protocol buffer type CUnknown_Notif_Notification not found");

    const errRes = handler.handle({
      eMsg: EMsg.k_EMsgServiceMethodResponse,
      isProto: true,
      msgName: "ServiceMethodResponse",
      rawBody: Buffer.alloc(0),
      header: { jobid_target: 5n, eresult: EResult.Fail },
    } as never);
    expect(errRes?.body).toEqual({});
    expect(serviceCallMessenger.rejectRequest).toHaveBeenCalledWith(
      5n,
      expect.objectContaining({ eresultCode: EResult.Fail }),
    );

    const emptyRes = handler.handle({
      eMsg: EMsg.k_EMsgServiceMethodResponse,
      isProto: true,
      msgName: "ServiceMethodResponse",
      rawBody: Buffer.alloc(0),
      header: { jobid_target: 6n, eresult: EResult.OK },
    } as never);
    expect(emptyRes?.body).toEqual({});
    expect(serviceCallMessenger.resolveRequest).toHaveBeenCalledWith(6n, {});
  });
});
