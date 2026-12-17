import { beforeEach, describe, expect, it, vi } from "vitest";
import { UnsupportedSteamMessageError } from "@/steam-protocol/error";
import MessageHandler, {
  MessageHandlerError,
} from "@/steam-protocol/message-handler/message-handler";

describe("MessageHandler", () => {
  const createBase = () => {
    const connection = {
      on: vi.fn(),
      off: vi.fn(),
    };

    const emitter = {
      emit: vi.fn(),
    };

    const parser: {
      parse: ReturnType<typeof vi.fn>;
      parseSyncOrAsync?: ReturnType<typeof vi.fn>;
    } = {
      parse: vi.fn(),
    };

    const handler = new MessageHandler(connection as never, emitter as never, parser as never);
    const onData = connection.on.mock.calls[0]?.[1] as
      | ((data: Buffer) => Promise<void>)
      | undefined;

    return { connection, emitter, parser, handler, onData };
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("executes handlers in chain and emits decoded steam messages", async () => {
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
    expect(emitter.emit).toHaveBeenCalledWith("steam-messages", {
      ClientLogOnResponse: secondDecoded,
    });
  });

  it("emits steam-message-error and stops processing current message when handler throws", async () => {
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

    expect(emitter.emit).toHaveBeenCalledWith(
      "steam-message-error",
      expect.any(MessageHandlerError),
    );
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

    expect(emitter.emit).toHaveBeenCalledWith("steam-message-error", original);
  });

  it("emits steam-message-error when parsing fails without rejecting the data listener", async () => {
    const { emitter, parser, onData } = createBase();
    const parseError = new Error("bad packet");
    parser.parse.mockRejectedValue(parseError);

    await expect(onData?.(Buffer.from([0x04]))).resolves.toBeUndefined();

    expect(emitter.emit).toHaveBeenCalledWith(
      "steam-message-error",
      expect.objectContaining({
        name: "MessageHandlerError",
        message: expect.stringContaining("Failed to parse incoming steam message"),
        cause: parseError,
      }),
    );
  });

  it("cleanup detaches data listener from connection", () => {
    const { connection, handler } = createBase();
    const onData = connection.on.mock.calls[0]?.[1];

    handler.cleanUp();

    expect(connection.off).toHaveBeenCalledWith("data", onData);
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
    expect(emitter.emit).not.toHaveBeenCalledWith("steam-messages", expect.anything());
  });

  it("delivers all messages in order without overwriting duplicate msgNames", async () => {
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

    const steamMessageCalls = emitter.emit.mock.calls.filter(
      (call) => call[0] === "steam-messages",
    );
    expect(steamMessageCalls).toHaveLength(batchSize);

    const firstBatch = steamMessageCalls[0]?.[1] as
      | { ClientLogOnResponse?: { body: { sequence: number } } }
      | undefined;
    const lastBatch = steamMessageCalls[batchSize - 1]?.[1] as
      | { ClientLogOnResponse?: { body: { sequence: number } } }
      | undefined;

    expect(firstBatch?.ClientLogOnResponse?.body.sequence).toBe(0);
    expect(lastBatch?.ClientLogOnResponse?.body.sequence).toBe(batchSize - 1);
    expect(decodeHandler.handle).toHaveBeenCalledTimes(batchSize);
  });

  it("uses sync fast path via parseSyncOrAsync and handles sync parse errors", async () => {
    const connection = { on: vi.fn(), off: vi.fn() };
    const emitter = { emit: vi.fn() };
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
    expect(emitter.emit).toHaveBeenCalledWith("steam-messages", { ClientLogOnResponse: decoded });

    await onData(Buffer.from([2]));
    expect(emitter.emit).toHaveBeenCalledWith(
      "steam-message-error",
      expect.objectContaining({
        name: "MessageHandlerError",
        message: expect.stringContaining("Failed to parse incoming steam message"),
      }),
    );
  });

  it("serializes async parseSyncOrAsync calls and stops cleanly when cleaned up", async () => {
    const connection = { on: vi.fn(), off: vi.fn() };
    const emitter = { emit: vi.fn() };
    let resolveAsync!: (msgs: unknown[]) => void;
    const asyncPromise = new Promise<unknown[]>((resolve) => {
      resolveAsync = resolve;
    });
    const secondMsg = { eMsg: 2, isProto: true, rawBody: Buffer.alloc(0), header: {} };
    const parser = {
      parse: vi.fn().mockResolvedValue([secondMsg]),
      parseSyncOrAsync: vi.fn().mockReturnValueOnce(asyncPromise),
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

    const onData = connection.on.mock.calls[0]?.[1] as (data: Buffer) => Promise<void>;
    const p1 = onData(Buffer.from([1]));
    const p2 = onData(Buffer.from([2]));

    resolveAsync([{ eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} }]);
    await Promise.all([p1, p2]);

    expect(order).toEqual([1, 2]);
  });

  it("handles rejected async parseSyncOrAsync without rejecting", async () => {
    const connection = { on: vi.fn(), off: vi.fn() };
    const emitter = { emit: vi.fn() };
    const parser = {
      parse: vi.fn(),
      parseSyncOrAsync: vi.fn().mockReturnValueOnce(Promise.reject(new Error("async boom"))),
    };

    new MessageHandler(connection as never, emitter as never, parser as never);
    const onData = connection.on.mock.calls[0]?.[1] as (data: Buffer) => Promise<void>;
    await expect(onData(Buffer.from([1]))).resolves.toBeUndefined();

    expect(emitter.emit).toHaveBeenCalledWith(
      "steam-message-error",
      expect.objectContaining({
        name: "MessageHandlerError",
      }),
    );
  });

  it("aborts remaining batch emits if cleaned up during dispatch", async () => {
    const connection = { on: vi.fn(), off: vi.fn() };
    const emitter = { emit: vi.fn() };
    const parser = {
      parse: vi.fn(),
      parseSyncOrAsync: vi.fn().mockReturnValue([
        { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} },
        { eMsg: 1, isProto: true, rawBody: Buffer.alloc(0), header: {} },
      ]),
    };

    const handler = new MessageHandler(connection as never, emitter as never, parser as never);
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

    const onData = connection.on.mock.calls[0]?.[1] as (data: Buffer) => Promise<void>;
    await onData(Buffer.from([1]));
    expect(emitter.emit).toHaveBeenCalledTimes(1);
  });

  it("emits steam-message-warning for UnsupportedSteamMessageError and continues processing batch", async () => {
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

    expect(emitter.emit).toHaveBeenCalledWith("steam-message-warning", {
      eMsg: 999999,
      msgName: "Unknown",
      isProto: true,
      rawBody: Buffer.from([0x01]),
      message: "Unsupported EMsg 999999",
    });
    expect(emitter.emit).not.toHaveBeenCalledWith("steam-message-error", expect.anything());
    expect(emitter.emit).toHaveBeenCalledWith("steam-messages", {
      ClientLogOnResponse: expect.objectContaining({ body: { ok: true } }),
    });
  });

  it("isolates steam-messages listener exceptions and continues dispatching remaining batch messages", async () => {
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
      if (event === "steam-messages" && !threw) {
        threw = true;
        throw listenerErr;
      }
      return true;
    });

    await expect(onData?.(Buffer.from([1]))).resolves.toBeUndefined();
    expect(emitter.emit).toHaveBeenCalledWith(
      "steam-message-error",
      expect.objectContaining({
        message: expect.stringContaining("Unhandled error in steam-messages listener"),
        cause: listenerErr,
      }),
    );
    expect(emitter.emit).toHaveBeenCalledWith("steam-messages", {
      ClientLogOnResponse: expect.objectContaining({ body: { seq: 2 } }),
    });
  });
});
