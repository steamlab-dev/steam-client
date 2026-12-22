/**
 * Unit tests for `ProtoMessenger` encoding, job-ID/EMsg response matching, timeouts, and cancellation.
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import { ProtoMessengerError } from "@/steam-protocol/error";
import { JobIdGenerator } from "@/steam-protocol/senders/common/job-id-generator";
import { ProtoMessenger } from "@/steam-protocol/senders/proto-messenger";

describe("ProtoMessenger", () => {
  const createMessenger = () => {
    const protos = { encode: vi.fn().mockReturnValue(Buffer.from([0xbb])) };
    const connection = { send: vi.fn().mockResolvedValue(undefined) };
    const headerBuilder = { buildPacket: vi.fn().mockReturnValue(Buffer.from([0xaa, 0xbb])) };

    const messenger = new ProtoMessenger(
      protos as never,
      connection as never,
      headerBuilder as never,
    );

    return { messenger, protos, connection, headerBuilder };
  };

  afterEach(() => {
    vi.useRealTimers();
  });

  it("sendWithResponse uses fallback EMsgMapToResponse mapping", async () => {
    const { messenger, connection } = createMessenger();

    const promise = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });

    expect(connection.send).toHaveBeenCalledWith(Buffer.from([0xaa, 0xbb]));
    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { ok: true })).toBe(true);
    await expect(promise).resolves.toEqual({ ok: true });
  });

  it("sendWithResponse respects explicit eMsgRes override", async () => {
    const { messenger } = createMessenger();

    const promise = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      eMsgRes: EMsg.k_EMsgClientLoggedOff,
      payload: {} as never,
    });

    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { wrong: true })).toBe(false);
    expect(messenger.resolveRequest(EMsg.k_EMsgClientLoggedOff, { loggedOff: true })).toBe(true);
    await expect(promise).resolves.toEqual({ loggedOff: true });
  });

  it("cleanup rejects all pending requests", async () => {
    const { messenger } = createMessenger();

    const p1 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });
    const p2 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });

    messenger.cleanUp();

    await expect(p1).rejects.toMatchObject({
      name: "ProtoMessengerError",
      subsystem: "proto-messenger",
      message: "Cancelled by ProtoMessenger",
    });
    await expect(p2).rejects.toMatchObject({
      name: "ProtoMessengerError",
      subsystem: "proto-messenger",
    });
  });

  it("correlates concurrent requests sharing eMsgRes in FIFO order when jobid_target is omitted", async () => {
    const { messenger } = createMessenger();

    const p1 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });
    const p2 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });

    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { req: 1 })).toBe(true);
    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { req: 2 })).toBe(true);

    await expect(p1).resolves.toEqual({ req: 1 });
    await expect(p2).resolves.toEqual({ req: 2 });
  });

  it("cleans up eMsgRes entry synchronously when matched by jobid_target", async () => {
    const { messenger } = createMessenger();

    const p1 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });
    const p2 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });

    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { req: 1 }, 1n)).toBe(true);
    // Immediately following response without jobid_target in same tick must resolve p2, not p1
    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { req: 2 })).toBe(true);

    await expect(p1).resolves.toEqual({ req: 1 });
    await expect(p2).resolves.toEqual({ req: 2 });
  });

  it("supports per-call timeoutMs and AbortSignal", async () => {
    vi.useFakeTimers();
    const { messenger } = createMessenger();

    const timedOut = messenger.sendWithResponse(
      { eMsg: EMsg.k_EMsgClientLogon, payload: {} as never },
      { timeoutMs: 250 },
    );
    const timeoutCheck = expect(timedOut).rejects.toThrow("after 250ms");
    await vi.advanceTimersByTimeAsync(251);
    await timeoutCheck;

    const controller = new AbortController();
    const aborted = messenger.sendWithResponse(
      { eMsg: EMsg.k_EMsgClientLogon, payload: {} as never },
      { signal: controller.signal },
    );
    controller.abort();
    await expect(aborted).rejects.toThrow("Request aborted");

    const preAborted = AbortController.prototype ? new AbortController() : controller;
    preAborted.abort();
    await expect(
      messenger.sendWithResponse(
        { eMsg: EMsg.k_EMsgClientLogon, payload: {} as never },
        { signal: preAborted.signal },
      ),
    ).rejects.toThrow("Request aborted");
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

  it("rejects when response mapping is missing for sendWithResponse", async () => {
    const { messenger } = createMessenger();

    await expect(
      messenger.sendWithResponse({
        eMsg: 999999 as EMsg,
        payload: {} as never,
      }),
    ).rejects.toThrow(ProtoMessengerError);
    await expect(
      messenger.sendWithResponse({
        eMsg: 999999 as EMsg,
        payload: {} as never,
      }),
    ).rejects.toThrow(/Missing response mapping/);
  });

  it("correlates concurrent sendWithResponse calls by jobid_target", async () => {
    const protos = { encode: vi.fn().mockReturnValue(Buffer.from([0xbb])) };
    const connection = { send: vi.fn().mockResolvedValue(undefined) };
    const headerBuilder = { buildPacket: vi.fn().mockReturnValue(Buffer.from([0xaa, 0xbb])) };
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
    const headerBuilder = { buildPacket: vi.fn().mockReturnValue(Buffer.from([0xaa, 0xbb])) };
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

  it("handles rejectRequest by jobId and FIFO fallback, buildPacket, and GamesPlayed mapping", async () => {
    const protos = { encode: vi.fn().mockReturnValue(Buffer.from([0xbb])) };
    const connection = { send: vi.fn().mockResolvedValue(undefined) };
    const headerBuilder = {
      buildPacket: vi.fn().mockReturnValue(Buffer.from([0xcc])),
    };
    const messenger = new ProtoMessenger(
      protos as never,
      connection as never,
      headerBuilder as never,
    );

    const p1 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientGamesPlayedWithDataBlob,
      eMsgRes: EMsg.k_EMsgClientPlayingSessionState,
      payload: {} as never,
    });
    expect(protos.encode).toHaveBeenCalledWith("CMsgClientGamesPlayed", {});
    expect(headerBuilder.buildPacket).toHaveBeenCalled();

    expect(messenger.rejectRequest(EMsg.k_EMsgClientPlayingSessionState, new Error("err1"))).toBe(
      true,
    );
    expect(messenger.rejectRequest(EMsg.k_EMsgClientPlayingSessionState, new Error("none"))).toBe(
      false,
    );
    await expect(p1).rejects.toThrow("err1");

    const p2 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });
    expect(messenger.rejectRequest(EMsg.k_EMsgClientLogOnResponse, new Error("err2"), 2n)).toBe(
      true,
    );
    await expect(p2).rejects.toThrow("err2");

    await expect(
      messenger.sendWithResponse(
        { eMsg: EMsg.k_EMsgClientLogon, payload: {} as never },
        { timeoutMs: 0 },
      ),
    ).rejects.toThrow("timeoutMs must be a positive finite number");

    const p3 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });
    // Mismatched eMsg with same jobIdTarget must NOT resolve p3
    expect(
      messenger.resolveRequest(EMsg.k_EMsgClientPlayingSessionState, { wrong: true }, 3n),
    ).toBe(false);
    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { ok: true }, 3n)).toBe(true);
    await expect(p3).resolves.toEqual({ ok: true });
  });

  it("does not fall back to FIFO when an explicit jobIdTarget does not match any pending request", async () => {
    const { messenger } = createMessenger();

    const p1 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });
    const p2 = messenger.sendWithResponse({
      eMsg: EMsg.k_EMsgClientLogon,
      payload: {} as never,
    });

    // Simulate p1 cancelling/timing out, leaving only p2 (jobId 2n) pending.
    expect(
      messenger.rejectRequest(EMsg.k_EMsgClientLogOnResponse, new Error("timed out"), 1n),
    ).toBe(true);
    await expect(p1).rejects.toThrow("timed out");

    // A stale response targeted at job 1n (or unknown job 99n) must NOT steal p2.
    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { stale: true }, 1n)).toBe(
      false,
    );
    expect(messenger.rejectRequest(EMsg.k_EMsgClientLogOnResponse, new Error("stale"), 99n)).toBe(
      false,
    );

    // Real response for p2 still resolves p2.
    expect(messenger.resolveRequest(EMsg.k_EMsgClientLogOnResponse, { req: 2 }, 2n)).toBe(true);
    await expect(p2).resolves.toEqual({ req: 2 });
  });

  it("wraps JobIdGenerator before JobNone", () => {
    const gen = new JobIdGenerator();
    expect(gen.next()).toBe(1n);
    (gen as unknown as { lastJobId: bigint }).lastJobId = SteamProtoConstants.JobNone - 1n;
    expect(gen.next()).toBe(1n);
  });
});
