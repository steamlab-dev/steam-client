/**
 * Unit tests for `MessageHandler` sequential packet dispatch, handler chaining, warnings, and cleanup.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";
import { MessageHandlerError, UnsupportedSteamMessageError } from "@/steam-protocol/error";
import { MessageHandler } from "@/steam-protocol/message-handler/message-handler";

describe("MessageHandler", () => {
  const createBase = (listenerCountImpl?: (event: string) => number) => {
    const connection = {
      on: vi.fn(),
      off: vi.fn(),
    };

    const emitter = {
      emit: vi.fn(),
      listenerCount: vi.fn(listenerCountImpl ?? (() => 1)),
    };

    const parseMock = vi.fn();
    const parser = {
      parse: parseMock,
      parseSyncOrAsync: vi.fn((buf: Buffer) => parseMock(buf)),
    };

    const handler = new MessageHandler(connection as never, emitter as never, parser as never);
    const onData = connection.on.mock.calls[0]?.[1] as ((data: Buffer) => void) | undefined;

    return { connection, emitter, parser, handler, onData };
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("executes handlers in chain and emits final decoded message by msgName", async () => {
    const { emitter, parser, handler, onData } = createBase();
    parser.parse.mockResolvedValue([
      { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} },
    ]);

    const firstDecoded = {
      eMsg: 1,
      isProto: true,
      msgName: "ClientLogOnResponse",
      rawBody: Buffer.alloc(0),
      header: {},
      body: { a: 1 },
    };
    const secondDecoded = { ...firstDecoded, body: { b: 2 } };

    const firstHandler = {
      canHandle: vi.fn().mockReturnValue(true),
      handle: vi.fn().mockReturnValue(firstDecoded),
    };

    const secondHandler = {
      canHandle: vi.fn().mockReturnValue(true),
      handle: vi.fn().mockReturnValue(secondDecoded),
    };

    handler.addHandler(firstHandler as never, secondHandler as never);

    await onData?.(Buffer.from([0x01]));

    expect(firstHandler.handle).toHaveBeenCalledTimes(1);
    expect(secondHandler.handle).toHaveBeenCalledWith(firstDecoded);
    expect(emitter.emit).toHaveBeenCalledTimes(1);
    expect(emitter.emit).toHaveBeenCalledWith("ClientLogOnResponse", secondDecoded);
  });

  it("skips emitting decoded message when there are no listeners for msgName", async () => {
    const { emitter, parser, handler, onData } = createBase(() => 0);
    parser.parse.mockResolvedValue([
      { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} },
    ]);

    const decoded = {
      eMsg: 1,
      isProto: true,
      msgName: "ClientLogOnResponse",
      rawBody: Buffer.alloc(0),
      header: {},
      body: { ok: true },
    };
    handler.addHandler({
      canHandle: () => true,
      handle: () => decoded,
    } as never);

    await onData?.(Buffer.from([0x01]));

    expect(emitter.listenerCount).toHaveBeenCalledWith("ClientLogOnResponse");
    expect(emitter.emit).not.toHaveBeenCalled();
  });

  it("emits messageError and stops processing current message when handler throws", async () => {
    const { emitter, parser, handler, onData } = createBase();
    const parsed = { eMsg: 2, isProto: true, rawBody: Buffer.alloc(0), header: {} };
    parser.parse.mockResolvedValue([parsed]);

    const failingHandler = {
      canHandle: vi.fn().mockReturnValue(true),
      handle: vi.fn().mockImplementation(() => {
        throw new Error("boom");
      }),
    };

    const nextHandler = {
      canHandle: vi.fn().mockReturnValue(true),
      handle: vi.fn(),
    };

    handler.addHandler(failingHandler as never, nextHandler as never);

    await onData?.(Buffer.from([0x02]));

    expect(emitter.emit).toHaveBeenCalledWith("messageError", expect.any(MessageHandlerError));
    const emittedError = emitter.emit.mock.calls[0]?.[1] as MessageHandlerError;
    expect(emittedError).toBeInstanceOf(MessageHandlerError);
    expect(emittedError.name).toBe("MessageHandlerError");
    expect(emittedError.message).toContain("Failed to process steam message");
    expect(emittedError.subsystem).toBe("handler");
    expect(emittedError.rawMessage).toBe(parsed);
    expect(emittedError.cause).toBeInstanceOf(Error);
    expect(nextHandler.handle).not.toHaveBeenCalled();
  });

  it("emits existing MessageHandlerError without re-wrapping", async () => {
    const { emitter, parser, handler, onData } = createBase();
    const parsed = { eMsg: 2, isProto: true, rawBody: Buffer.alloc(0), header: {} };
    parser.parse.mockResolvedValue([parsed]);

    const original = new MessageHandlerError("Bad header", parsed as never, new Error("root"));
    const failingHandler = {
      canHandle: vi.fn().mockReturnValue(true),
      handle: vi.fn().mockImplementation(() => {
        throw original;
      }),
    };

    handler.addHandler(failingHandler as never);

    await onData?.(Buffer.from([0x03]));

    expect(emitter.emit).toHaveBeenCalledWith("messageError", original);
  });

  it("emits messageError when parsing fails without rejecting the data listener", async () => {
    const { emitter, parser, handler, onData } = createBase();
    const parseError = new Error("bad packet");
    parser.parse.mockRejectedValue(parseError);

    expect(() => onData?.(Buffer.from([0x04]))).not.toThrow();
    await handler.waitForIdle();

    expect(emitter.emit).toHaveBeenCalledWith(
      "messageError",
      expect.objectContaining({
        name: "MessageHandlerError",
        message: expect.stringContaining("Failed to parse incoming steam message"),
        cause: parseError,
      }),
    );
  });

  it("cleanup detaches data listener from connection and ignores subsequent frames", async () => {
    const { connection, emitter, parser, handler, onData } = createBase();

    handler.cleanUp();

    expect(connection.off).toHaveBeenCalledWith("data", onData);
    await onData?.(Buffer.from([0x01]));
    expect(parser.parse).not.toHaveBeenCalled();
    expect(emitter.emit).not.toHaveBeenCalled();
  });

  it("skips handlers that cannot handle and ignores empty handler outputs", async () => {
    const { emitter, parser, handler, onData } = createBase();
    parser.parse.mockResolvedValue([
      { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} },
    ]);

    const skippedHandler = {
      canHandle: vi.fn().mockReturnValue(false),
      handle: vi.fn(),
    };
    const emptyHandler = {
      canHandle: vi.fn().mockReturnValue(true),
      handle: vi.fn().mockReturnValue(undefined),
    };

    handler.addHandler(skippedHandler as never, emptyHandler as never);

    await onData?.(Buffer.from([0x02]));

    expect(skippedHandler.handle).not.toHaveBeenCalled();
    expect(emptyHandler.handle).toHaveBeenCalledTimes(1);
    expect(emitter.emit).not.toHaveBeenCalled();
  });

  it("delivers every message in order even when multiple messages share the same msgName", async () => {
    const { emitter, parser, handler, onData } = createBase();
    const batchSize = 5_000;
    let sequence = 0;
    parser.parse.mockResolvedValue(
      Array.from({ length: batchSize }, () => ({
        eMsg: 1,
        isProto: true,
        rawBody: Buffer.alloc(0),
        header: {},
      })),
    );

    const decodeHandler = {
      canHandle: vi.fn().mockReturnValue(true),
      handle: vi.fn().mockImplementation(() => {
        const currentSequence = sequence++;
        return {
          eMsg: 1,
          isProto: true,
          msgName: "ClientLogOnResponse",
          rawBody: Buffer.alloc(0),
          header: {},
          body: { sequence: currentSequence },
        };
      }),
    };

    handler.addHandler(decodeHandler as never);

    await onData?.(Buffer.from([0x03]));

    const emittedCalls = emitter.emit.mock.calls.filter(
      (call) => call[0] === "ClientLogOnResponse",
    );
    expect(emittedCalls).toHaveLength(batchSize);

    const first = emittedCalls[0]?.[1] as { body: { sequence: number } } | undefined;
    const last = emittedCalls[batchSize - 1]?.[1] as { body: { sequence: number } } | undefined;
    expect(first?.body.sequence).toBe(0);
    expect(last?.body.sequence).toBe(batchSize - 1);
    expect(decodeHandler.handle).toHaveBeenCalledTimes(batchSize);
  });

  it("uses sync fast path via parseSyncOrAsync and handles sync parse errors", async () => {
    const connection = { on: vi.fn(), off: vi.fn() };
    const emitter = { emit: vi.fn(), listenerCount: vi.fn(() => 1) };
    const parsedMsg = { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} };
    const parser = {
      parse: vi.fn(),
      parseSyncOrAsync: vi
        .fn()
        .mockReturnValueOnce([parsedMsg])
        .mockImplementationOnce(() => {
          throw new Error("sync parse fail");
        }),
    };

    const handler = new MessageHandler(connection as never, emitter as never, parser as never);
    const decoded = {
      eMsg: 1,
      isProto: true,
      msgName: "ClientLogOnResponse",
      rawBody: Buffer.alloc(0),
      header: {},
      body: { ok: true },
    };
    handler.addHandler({
      canHandle: () => true,
      handle: () => decoded,
    } as never);

    const onData = connection.on.mock.calls[0]?.[1] as (data: Buffer) => Promise<void>;
    await onData(Buffer.from([1]));
    expect(emitter.emit).toHaveBeenCalledWith("ClientLogOnResponse", decoded);

    await onData(Buffer.from([2]));
    expect(emitter.emit).toHaveBeenCalledWith(
      "messageError",
      expect.objectContaining({
        name: "MessageHandlerError",
        message: expect.stringContaining("Failed to parse incoming steam message"),
      }),
    );
  });

  it("serializes async parseSyncOrAsync calls and preserves message order", async () => {
    const connection = { on: vi.fn(), off: vi.fn() };
    const emitter = { emit: vi.fn(), listenerCount: vi.fn(() => 1) };
    let resolveAsync!: (msgs: unknown[]) => void;
    const asyncPromise = new Promise<unknown[]>((resolve) => {
      resolveAsync = resolve;
    });
    const secondMsg = { eMsg: 2, isProto: true, rawBody: Buffer.alloc(0), header: {} };
    const parser = {
      parse: vi.fn(),
      parseSyncOrAsync: vi.fn().mockReturnValueOnce(asyncPromise).mockReturnValueOnce([secondMsg]),
    };

    const handler = new MessageHandler(connection as never, emitter as never, parser as never);
    const order: number[] = [];
    handler.addHandler({
      canHandle: () => true,
      handle: (m: { eMsg: number }) => {
        order.push(m.eMsg);
        return {
          eMsg: m.eMsg,
          isProto: true,
          msgName: "ClientLogOnResponse",
          rawBody: Buffer.alloc(0),
          header: {},
          body: {},
        };
      },
    } as never);

    const onData = connection.on.mock.calls[0]?.[1] as (data: Buffer) => void;
    onData(Buffer.from([1]));
    onData(Buffer.from([2]));

    resolveAsync([{ eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} }]);
    await handler.waitForIdle();

    expect(order).toEqual([1, 2]);
  });

  it("handles rejected async parseSyncOrAsync without rejecting", async () => {
    const connection = { on: vi.fn(), off: vi.fn() };
    const emitter = { emit: vi.fn(), listenerCount: vi.fn(() => 1) };
    const parser = {
      parse: vi.fn(),
      parseSyncOrAsync: vi.fn().mockReturnValueOnce(Promise.reject(new Error("async boom"))),
    };

    const handler = new MessageHandler(connection as never, emitter as never, parser as never);
    const onData = connection.on.mock.calls[0]?.[1] as (data: Buffer) => void;
    expect(() => onData(Buffer.from([1]))).not.toThrow();
    await handler.waitForIdle();

    expect(emitter.emit).toHaveBeenCalledWith(
      "messageError",
      expect.objectContaining({
        name: "MessageHandlerError",
      }),
    );
  });

  it("aborts remaining emits if cleaned up during dispatch", async () => {
    const { emitter, parser, handler, onData } = createBase();
    parser.parseSyncOrAsync = vi.fn().mockReturnValue([
      { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} },
      { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} },
    ]);

    emitter.emit.mockImplementationOnce(() => {
      handler.cleanUp();
    });
    handler.addHandler({
      canHandle: () => true,
      handle: () => ({
        eMsg: 1,
        isProto: true,
        msgName: "ClientLogOnResponse",
        rawBody: Buffer.alloc(0),
        header: {},
        body: {},
      }),
    } as never);

    await onData?.(Buffer.from([1]));
    expect(emitter.emit).toHaveBeenCalledTimes(1);
  });

  it("emits messageWarning for UnsupportedSteamMessageError and continues processing batch", async () => {
    const { emitter, parser, handler, onData } = createBase();
    const unsupportedMsg = {
      eMsg: 999999,
      msgName: "Unknown",
      isProto: true,
      rawBody: Buffer.from([0x01]),
      header: {},
    };
    const supportedMsg = {
      eMsg: 1,
      msgName: "ClientLogOnResponse",
      isProto: true,
      rawBody: Buffer.from([0x02]),
      header: {},
    };
    parser.parseSyncOrAsync = vi.fn().mockReturnValue([unsupportedMsg, supportedMsg]);

    handler.addHandler({
      canHandle: () => true,
      handle: (msg: { eMsg: number }) => {
        if (msg.eMsg === 999999) {
          throw new UnsupportedSteamMessageError("Unsupported EMsg 999999");
        }
        return { ...supportedMsg, body: { ok: true } } as never;
      },
    } as never);

    await onData?.(Buffer.from([1]));

    expect(emitter.emit).toHaveBeenCalledWith("messageWarning", {
      eMsg: 999999,
      msgName: "Unknown",
      isProto: true,
      rawBody: Buffer.from([0x01]),
      message: "Unsupported EMsg 999999",
    });
    expect(emitter.emit).not.toHaveBeenCalledWith("messageError", expect.anything());
    expect(emitter.emit).toHaveBeenCalledWith(
      "ClientLogOnResponse",
      expect.objectContaining({ body: { ok: true } }),
    );
  });

  it("isolates listener exceptions and continues dispatching remaining batch messages", async () => {
    const { emitter, parser, handler, onData } = createBase();
    parser.parseSyncOrAsync = vi.fn().mockReturnValue([
      { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} },
      { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} },
    ]);

    let seq = 0;
    handler.addHandler({
      canHandle: () => true,
      handle: () => ({
        eMsg: 1,
        isProto: true,
        msgName: "ClientLogOnResponse",
        rawBody: Buffer.alloc(0),
        header: {},
        body: { seq: ++seq },
      }),
    } as never);

    const listenerErr = new Error("user callback exploded");
    let threw = false;
    emitter.emit.mockImplementation((event: string) => {
      if (event === "ClientLogOnResponse" && !threw) {
        threw = true;
        throw listenerErr;
      }
      return true;
    });

    expect(() => onData?.(Buffer.from([1]))).not.toThrow();
    await handler.waitForIdle();
    expect(emitter.emit).toHaveBeenCalledWith(
      "messageError",
      expect.objectContaining({
        message: expect.stringContaining("Unhandled error in ClientLogOnResponse listener"),
        cause: listenerErr,
      }),
    );
    expect(emitter.emit).toHaveBeenCalledWith(
      "ClientLogOnResponse",
      expect.objectContaining({ body: { seq: 2 } }),
    );
  });

  it("catches exceptions thrown by handler.canHandle and continues processing batch", async () => {
    const { emitter, parser, handler, onData } = createBase();
    const m1 = { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} };
    const m2 = { eMsg: 2, isProto: true, rawBody: Buffer.alloc(0), header: {} };
    parser.parseSyncOrAsync = vi.fn().mockReturnValue([m1, m2]);

    handler.addHandler({
      canHandle: (msg: { eMsg: number }) => {
        if (msg.eMsg === 1) {
          throw new Error("canHandle exploded");
        }
        return true;
      },
      handle: (msg: { eMsg: number }) => ({
        ...msg,
        msgName: "ClientLogOnResponse",
        body: { ok: true },
      }),
    } as never);

    expect(() => onData?.(Buffer.from([1]))).not.toThrow();
    await handler.waitForIdle();

    expect(emitter.emit).toHaveBeenCalledWith(
      "messageError",
      expect.objectContaining({
        name: "MessageHandlerError",
        message: expect.stringContaining("Failed to process steam message"),
      }),
    );
    expect(emitter.emit).toHaveBeenCalledWith(
      "ClientLogOnResponse",
      expect.objectContaining({ eMsg: 2, body: { ok: true } }),
    );
  });

  it("emits serviceNotification for k_EMsgServiceMethod and k_EMsgServiceMethodSendToClient and isolates errors", async () => {
    const { emitter, parser, handler, onData } = createBase();
    const n1 = {
      eMsg: 146, // k_EMsgServiceMethod
      isProto: true,
      msgName: "CChatRoom_IncomingChatMessage_Notification",
      rawBody: Buffer.alloc(0),
      header: {},
      body: { msg: "a" },
    };
    const n2 = {
      eMsg: 152, // k_EMsgServiceMethodSendToClient
      isProto: true,
      msgName: "CFriendMessages_IncomingMessage_Notification",
      rawBody: Buffer.alloc(0),
      header: {},
      body: { msg: "b" },
    };
    parser.parseSyncOrAsync = vi.fn().mockReturnValue([n1, n2]);

    let first = true;
    handler.addHandler({
      canHandle: () => true,
      handle: (m: unknown) => m as never,
    } as never);
    emitter.emit.mockImplementation((event: string) => {
      if (event === "serviceNotification" && first) {
        first = false;
        throw new Error("notif listener boom");
      }
      return true;
    });

    await onData?.(Buffer.from([1]));
    expect(emitter.emit).toHaveBeenCalledWith("serviceNotification", n1);
    expect(emitter.emit).toHaveBeenCalledWith(
      "messageError",
      expect.objectContaining({
        message: expect.stringContaining("Unhandled error in serviceNotification listener"),
      }),
    );
    expect(emitter.emit).toHaveBeenCalledWith("serviceNotification", n2);
  });

  it("exposes stopListening, hasPendingWork, and waitForIdle for graceful disconnect draining", async () => {
    const { connection, parser, handler, onData } = createBase();
    let resolveParse!: (msgs: unknown[]) => void;
    parser.parseSyncOrAsync = vi.fn().mockReturnValueOnce(
      new Promise((resolve) => {
        resolveParse = resolve;
      }),
    );

    expect(handler.hasPendingWork()).toBe(false);
    const pending = onData?.(Buffer.from([1]));
    expect(handler.hasPendingWork()).toBe(true);

    handler.stopListening();
    expect(connection.off).toHaveBeenCalledWith("data", onData);

    const idle = handler.waitForIdle();
    resolveParse([]);
    await Promise.all([pending, idle]);
    expect(handler.hasPendingWork()).toBe(false);
    await expect(handler.waitForIdle()).resolves.toBeUndefined();
  });

  it("drops queued frames and emits messageError when async backlog exceeds MAX_QUEUED_FRAMES", async () => {
    const { emitter, parser, handler, onData } = createBase();
    let resolveFirst!: (msgs: unknown[]) => void;
    parser.parseSyncOrAsync = vi.fn().mockReturnValueOnce(
      new Promise((resolve) => {
        resolveFirst = resolve;
      }),
    );

    onData?.(Buffer.from([1]));
    for (let i = 0; i < 4_097; i++) {
      onData?.(Buffer.from([2]));
    }

    expect(emitter.emit).toHaveBeenCalledWith(
      "messageError",
      expect.objectContaining({
        message: expect.stringContaining("Incoming message queue exceeded maximum"),
      }),
    );

    resolveFirst([]);
    await handler.waitForIdle();
    handler[Symbol.dispose]();
  });
});
