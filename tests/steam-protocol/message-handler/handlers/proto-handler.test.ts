/**
 * Unit tests for `ProtoResponseHandler` protobuf decoding, pending request resolution, and EResult errors.
 */

import { describe, expect, it, vi } from "vitest";
import { EMsg, EResult } from "@/common/steam-language";
import { SteamProtocolEResultError, UnsupportedSteamMessageError } from "@/steam-protocol/error";
import { ProtoResponseHandler } from "@/steam-protocol/message-handler/handlers/proto-handler";

describe("ProtoResponseHandler", () => {
  it("resolves pending proto request on OK result", () => {
    const protos = {
      decode: vi.fn().mockReturnValue({ eresult: EResult.OK }),
      getExplicitFieldDefault: vi.fn(),
    };
    const protoMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
    };

    const handler = new ProtoResponseHandler(protos as never, protoMessenger as never);
    const message = {
      eMsg: EMsg.k_EMsgClientLogOnResponse,
      isProto: true,
      msgName: "ClientLogOnResponse",
      rawBody: Buffer.from([1]),
      header: { eresult: EResult.OK },
    };

    const decoded = handler.handle(message as never);

    expect(decoded.body).toEqual({ eresult: EResult.OK });
    expect(protoMessenger.resolveRequest).toHaveBeenCalledWith(
      EMsg.k_EMsgClientLogOnResponse,
      { eresult: EResult.OK },
      undefined,
    );
    expect(protoMessenger.rejectRequest).not.toHaveBeenCalled();
  });

  it("rejects pending proto request on non-OK result", () => {
    const protos = { decode: vi.fn().mockReturnValue({ eresult: EResult.Fail }) };
    const protoMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
    };

    const handler = new ProtoResponseHandler(protos as never, protoMessenger as never);
    const message = {
      eMsg: EMsg.k_EMsgClientLogOnResponse,
      isProto: true,
      msgName: "ClientLogOnResponse",
      rawBody: Buffer.from([1]),
      header: { eresult: EResult.OK },
    };

    handler.handle(message as never);

    expect(protoMessenger.rejectRequest).toHaveBeenCalledWith(
      EMsg.k_EMsgClientLogOnResponse,
      expect.any(SteamProtocolEResultError),
      undefined,
    );
    const rejectedError = protoMessenger.rejectRequest.mock.calls[0]?.[1];
    expect(rejectedError).toBeInstanceOf(SteamProtocolEResultError);
    expect(rejectedError).toMatchObject({
      subsystem: "eresult",
      eresultCode: EResult.Fail,
      eresultName: "Fail",
      eMsg: EMsg.k_EMsgClientLogOnResponse,
      response: { eresult: EResult.Fail },
    });
    expect((rejectedError as SteamProtocolEResultError).protoName).toContain("ClientLogOnResponse");
    expect((rejectedError as Error).message).toContain("EResult.Fail=2");
    expect(protoMessenger.resolveRequest).not.toHaveBeenCalled();
  });

  it("uses Unknown for unmapped EResult codes", () => {
    const protos = { decode: vi.fn().mockReturnValue({ eresult: 999_999 }) };
    const protoMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
    };

    const handler = new ProtoResponseHandler(protos as never, protoMessenger as never);
    const message = {
      eMsg: EMsg.k_EMsgClientLogOnResponse,
      isProto: true,
      msgName: "ClientLogOnResponse",
      rawBody: Buffer.from([1]),
      header: {},
    };

    handler.handle(message as never);

    const rejectedError = protoMessenger.rejectRequest.mock.calls[0]?.[1];
    expect(rejectedError).toBeInstanceOf(SteamProtocolEResultError);
    expect(rejectedError).toMatchObject({
      eresultCode: 999_999,
      eresultName: "Unknown",
    });
    expect((rejectedError as Error).message).toContain("EResult.Unknown=999999");
  });

  it("throws UnsupportedSteamMessageError when eMsg->proto mapping is missing", () => {
    const protos = { decode: vi.fn() };
    const protoMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
    };

    const handler = new ProtoResponseHandler(protos as never, protoMessenger as never);

    expect(() =>
      handler.handle({
        eMsg: 999999,
        isProto: true,
        msgName: "Unknown",
        rawBody: Buffer.alloc(0),
        header: {},
      } as never),
    ).toThrow(UnsupportedSteamMessageError);
  });

  it("rejects CMsgClientLogOnResponse with EResult.Fail when eresult is omitted on the wire", () => {
    const protos = {
      decode: vi.fn().mockReturnValue({}),
      getExplicitFieldDefault: vi.fn().mockReturnValue(2),
    };
    const protoMessenger = {
      resolveRequest: vi.fn(),
      rejectRequest: vi.fn(),
    };

    const handler = new ProtoResponseHandler(protos as never, protoMessenger as never);
    handler.handle({
      eMsg: EMsg.k_EMsgClientLogOnResponse,
      isProto: true,
      msgName: "ClientLogOnResponse",
      rawBody: Buffer.alloc(0),
      header: { jobid_target: 77n },
    } as never);

    expect(protoMessenger.resolveRequest).not.toHaveBeenCalled();
    expect(protoMessenger.rejectRequest).toHaveBeenCalledWith(
      EMsg.k_EMsgClientLogOnResponse,
      expect.objectContaining({
        eresultCode: 2,
        eresultName: "Fail",
      }),
      77n,
    );
  });

  it("checks canHandle for regular proto vs non-proto/service messages", () => {
    const handler = new ProtoResponseHandler({} as never, {} as never);
    expect(
      handler.canHandle({ eMsg: EMsg.k_EMsgClientLogOnResponse, isProto: true } as never),
    ).toBe(true);
    expect(handler.canHandle({ eMsg: EMsg.k_EMsgServiceMethod, isProto: true } as never)).toBe(
      false,
    );
    expect(
      handler.canHandle({ eMsg: EMsg.k_EMsgClientLogOnResponse, isProto: false } as never),
    ).toBe(false);
  });

  it("handles decode failures with and without non-OK header eresult", () => {
    const decodeErr = new Error("bad protobuf");
    const protos = {
      decode: vi.fn().mockImplementation(() => {
        throw decodeErr;
      }),
      getExplicitFieldDefault: vi.fn(),
    };
    const protoMessenger = { resolveRequest: vi.fn(), rejectRequest: vi.fn() };
    const handler = new ProtoResponseHandler(protos as never, protoMessenger as never);

    const decodedFallback = handler.handle({
      eMsg: EMsg.k_EMsgClientLogOnResponse,
      isProto: true,
      msgName: "ClientLogOnResponse",
      rawBody: Buffer.from([1]),
      header: { eresult: EResult.ServiceUnavailable, jobid_target: 88n },
    } as never);
    expect(decodedFallback.body).toEqual({});
    expect(protoMessenger.rejectRequest).toHaveBeenCalledWith(
      EMsg.k_EMsgClientLogOnResponse,
      expect.objectContaining({ eresultCode: EResult.ServiceUnavailable }),
      88n,
    );

    expect(() =>
      handler.handle({
        eMsg: EMsg.k_EMsgClientLogOnResponse,
        isProto: true,
        msgName: "ClientLogOnResponse",
        rawBody: Buffer.from([1]),
        header: { eresult: EResult.OK, jobid_target: 89n },
      } as never),
    ).toThrow(decodeErr);
    expect(protoMessenger.rejectRequest).toHaveBeenCalledWith(
      EMsg.k_EMsgClientLogOnResponse,
      decodeErr,
      89n,
    );
  });
});
