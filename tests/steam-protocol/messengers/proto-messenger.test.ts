import { describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import ProtoMessenger, { ProtoMessengerError } from "@/steam-protocol/senders/proto-messenger";

describe("ProtoMessenger", () => {
  const createMessenger = () => {
    const protos = { encode: vi.fn().mockReturnValue(Buffer.from([0xbb])) };
    const connection = { send: vi.fn() };
    const headerBuilder = { build: vi.fn().mockReturnValue(Buffer.from([0xaa])) };
    const pendingRequest = {
      add: vi.fn().mockReturnValue(Promise.resolve({ ok: true })),
      resolve: vi.fn().mockReturnValue(true),
      reject: vi.fn().mockReturnValue(true),
      cleanUp: vi.fn(),
    };

    const messenger = new ProtoMessenger(
      protos as never,
      connection as never,
      headerBuilder as never,
      pendingRequest as never,
    );

    return { messenger, protos, connection, headerBuilder, pendingRequest };
  };

  it("sendWithResponse uses fallback EMsgMapToResponse mapping", () => {
    const { messenger, pendingRequest, connection } = createMessenger();

    messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });

    expect(pendingRequest.add).toHaveBeenCalledWith(EMsg.k_EMsgClientLogOnResponse);
    expect(connection.send).toHaveBeenCalledWith(Buffer.from([0xaa, 0xbb]));
  });

  it("sendWithResponse respects explicit eMsgRes override", () => {
    const { messenger, pendingRequest } = createMessenger();

    messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      eMsgRes: EMsg.k_EMsgClientLoggedOff,
      payload: {} as never,
    });

    expect(pendingRequest.add).toHaveBeenCalledWith(EMsg.k_EMsgClientLoggedOff);
  });

  it("cleanup rejects all pending requests", () => {
    const { messenger, pendingRequest } = createMessenger();

    messenger.cleanUp();

    expect(pendingRequest.cleanUp).toHaveBeenCalledWith(expect.any(Error));
    const cleanupError = pendingRequest.cleanUp.mock.calls[0]?.[0] as ProtoMessengerError;
    expect(cleanupError).toBeInstanceOf(ProtoMessengerError);
    expect(cleanupError.subsystem).toBe("proto-messenger");
  });

  it("throws when proto mapping is missing for send", () => {
    const { messenger } = createMessenger();

    expect(() =>
      messenger.send({
        eMsg: 999999 as EMsg,
        payload: {} as never,
      }),
    ).toThrow(ProtoMessengerError);
    expect(() =>
      messenger.send({
        eMsg: 999999 as EMsg,
        payload: {} as never,
      }),
    ).toThrow(/Missing proto mapping/);
  });

  it("throws when response mapping is missing for sendWithResponse", () => {
    const { messenger } = createMessenger();

    expect(() =>
      messenger.sendWithResponse({
        eMsg: 999999 as EMsg,
        payload: {} as never,
      }),
    ).toThrow(ProtoMessengerError);
    expect(() =>
      messenger.sendWithResponse({
        eMsg: 999999 as EMsg,
        payload: {} as never,
      }),
    ).toThrow(/Missing response mapping/);
  });

  it("correlates concurrent sendWithResponse calls by jobid_target", async () => {
    const protos = { encode: vi.fn().mockReturnValue(Buffer.from([0xbb])) };
    const connection = { send: vi.fn().mockResolvedValue(undefined) };
    const headerBuilder = { build: vi.fn().mockReturnValue(Buffer.from([0xaa])) };
    const messenger = new ProtoMessenger(
      protos as never,
      connection as never,
      headerBuilder as never,
    );

    const p1 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });
    const p2 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });

    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { req: 2 }, 2n)).toBe(true);
    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { req: 1 }, 1n)).toBe(true);

    await expect(p1).resolves.toEqual({ req: 1 });
    await expect(p2).resolves.toEqual({ req: 2 });
  });

  it("rejects pending request when connection.send rejects asynchronously", async () => {
    const protos = { encode: vi.fn().mockReturnValue(Buffer.from([0xbb])) };
    const connection = { send: vi.fn().mockRejectedValue(new Error("write failed")) };
    const headerBuilder = { build: vi.fn().mockReturnValue(Buffer.from([0xaa])) };
    const messenger = new ProtoMessenger(
      protos as never,
      connection as never,
      headerBuilder as never,
    );

    await expect(
      messenger.sendWithResponse({
        eMsg: EMsg.k_EMsgClientLogon,
        payload: {} as never,
      }),
    ).rejects.toThrow("write failed");
  });
});
