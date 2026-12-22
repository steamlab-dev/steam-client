/**
 * Unit tests for `SteamProtocol` connect/disconnect lifecycle, custom handlers, and messenger delegation.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { ConnectionError } from "@/connection/error";
import { createSteamProtoContext } from "@/steam-protocol/context-creator";
import { SteamProtocolError } from "@/steam-protocol/error";
import { SteamProtocol } from "@/steam-protocol/steam-protocol";
import type { SteamProtocolEvents } from "@/steam-protocol/types";

vi.mock("@/steam-protocol/context-creator", () => ({
  createSteamProtoContext: vi.fn(),
}));

describe("SteamProtocol", () => {
  const options = {
    steamCM: { host: "127.0.0.1", port: 27017 },
    timeout: 5000,
  };

  const createMockContext = (
    sharedEmitter = new TypedEventEmitter<SteamProtocolEvents>(),
    sharedProtos?: { isLoaded: ReturnType<typeof vi.fn>; loadProtos: ReturnType<typeof vi.fn> },
  ) => {
    const connection = {
      hasActiveConnection: vi.fn().mockReturnValue(false),
      connect: vi.fn().mockResolvedValue(undefined),
      disconnect: vi.fn(),
      getState: vi.fn().mockReturnValue({ connected: true }),
      once: vi.fn(),
      off: vi.fn(),
    };

    const protos = sharedProtos ?? {
      isLoaded: vi.fn().mockReturnValue(true),
      loadProtos: vi.fn().mockResolvedValue(undefined),
    };

    const session = {
      getSession: vi.fn().mockReturnValue({ steamId: 0n, clientId: 0, isLoggedIn: false }),
      setSteamId: vi.fn(),
      isLoggedIn: vi.fn().mockReturnValue(false),
      cleanUp: vi.fn(),
    };

    const messageHandler = {
      addHandler: vi.fn(),
      cleanUp: vi.fn(),
      hasPendingWork: vi.fn().mockReturnValue(false),
      stopListening: vi.fn(),
      waitForIdle: vi.fn().mockResolvedValue(undefined),
    };

    const protoMessenger = {
      send: vi.fn(),
      sendWithResponse: vi.fn(),
      cleanUp: vi.fn(),
    };

    const serviceCallMessenger = {
      send: vi.fn(),
      sendWithResponse: vi.fn(),
      cleanUp: vi.fn(),
    };

    const heartBeat = {
      cleanUp: vi.fn(),
    };

    return {
      options,
      connection,
      protos,
      session,
      messageHandler,
      protoMessenger,
      serviceCallMessenger,
      emitter: sharedEmitter,
      heartBeat,
    };
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const setupProtocol = (onDisconnected?: (msg?: unknown) => void) => {
    const emitter = new TypedEventEmitter<SteamProtocolEvents>();
    const protos = {
      isLoaded: vi.fn().mockReturnValue(true),
      loadProtos: vi.fn().mockResolvedValue(undefined),
    };
    const context = createMockContext(emitter, protos);
    vi.mocked(createSteamProtoContext).mockReturnValue(context as never);
    return {
      context,
      emitter,
      protos,
      protocol: new SteamProtocol(
        options,
        { emitter: emitter as never, protos: protos as never },
        onDisconnected ? { onDisconnected } : undefined,
      ),
    };
  };

  const expectResourcesCleanedUp = (context: ReturnType<typeof createMockContext>) => {
    expect(context.connection.off).toHaveBeenCalledTimes(1);
    expect(context.session.cleanUp).toHaveBeenCalledTimes(1);
    expect(context.messageHandler.cleanUp).toHaveBeenCalledTimes(1);
    expect(context.protoMessenger.cleanUp).toHaveBeenCalledTimes(1);
    expect(context.serviceCallMessenger.cleanUp).toHaveBeenCalledTimes(1);
  };

  it("exposes default empty session state before connect and persistent emitter", () => {
    const { emitter, protocol } = setupProtocol();

    expect(protocol.getEmitter()).toBe(emitter);
    expect(protocol.getSession()).toEqual({ steamId: 0n, clientId: 0, isLoggedIn: false });
    expect(protocol.isLoggedIn()).toBe(false);
    expect(protocol.hasActiveConnection()).toBe(false);
    expect(createSteamProtoContext).not.toHaveBeenCalled();
  });

  it("rejects connect when connection is already active with SteamProtocolError", async () => {
    const { context, protocol } = setupProtocol();
    await protocol.connect();
    context.connection.hasActiveConnection.mockReturnValue(true);

    await expect(protocol.connect()).rejects.toBeInstanceOf(SteamProtocolError);
    await expect(protocol.connect()).rejects.toMatchObject({ subsystem: "protocol" });
    await expect(protocol.connect()).rejects.toThrow("There's an active connection");
  });

  it("loads protos only when not already loaded", async () => {
    const { context, protocol } = setupProtocol();
    context.protos.isLoaded.mockReturnValue(false);

    await protocol.connect();

    expect(context.protos.loadProtos).toHaveBeenCalledTimes(1);

    context.protos.isLoaded.mockReturnValue(true);
    context.connection.hasActiveConnection.mockReturnValue(false);
    protocol.disconnect();
  });

  it("sends ClientHello after successful connection", async () => {
    const { context, protocol } = setupProtocol();

    await protocol.connect();

    expect(context.connection.connect).toHaveBeenCalledTimes(1);
    expect(context.protoMessenger.send).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientHello,
      payload: { protocol_version: 65581 },
    });
  });

  it("creates fresh connection contexts on reconnect and preserves registered handlers", async () => {
    const callOrder: string[] = [];
    const emitter = new TypedEventEmitter<SteamProtocolEvents>();
    const protos = {
      isLoaded: vi.fn().mockReturnValue(true),
      loadProtos: vi.fn().mockResolvedValue(undefined),
    };
    const ctx1 = createMockContext(emitter, protos);
    const ctx2 = createMockContext(emitter, protos);
    vi.mocked(createSteamProtoContext)
      .mockReturnValueOnce(ctx1 as never)
      .mockReturnValueOnce(ctx2 as never);

    const protocol = new SteamProtocol(
      options,
      { emitter: emitter as never, protos: protos as never },
      {
        onDisconnected: () => callOrder.push("hook"),
      },
    );
    emitter.on("disconnected", () => callOrder.push("emitter"));

    const preConnectHandler = { canHandle: vi.fn(), handle: vi.fn() };
    protocol.addMessageHandler(preConnectHandler);

    await protocol.connect({ steamCM: { host: "127.0.0.2", port: 27018 } });
    expect(ctx1.messageHandler.addHandler).toHaveBeenCalledWith(preConnectHandler);

    const postConnectHandler = { canHandle: vi.fn(), handle: vi.fn() };
    protocol.addMessageHandler(postConnectHandler);
    expect(ctx1.messageHandler.addHandler).toHaveBeenCalledWith(postConnectHandler);

    const disconnectedHandler = ctx1.connection.once.mock.calls[0]?.[1] as
      | ((msg: { error: ConnectionError; source: "socket" | "parser" }) => void)
      | undefined;
    disconnectedHandler?.({
      error: new ConnectionError("drop", "transport"),
      source: "socket",
    });

    expect(callOrder).toEqual(["hook", "emitter"]);
    expectResourcesCleanedUp(ctx1);

    await protocol.connect({ steamCM: { host: "127.0.0.3", port: 27019 } });
    expect(createSteamProtoContext).toHaveBeenCalledTimes(2);
    expect(ctx2.messageHandler.addHandler).toHaveBeenCalledWith(
      preConnectHandler,
      postConnectHandler,
    );
  });

  it("cleanup is idempotent when disconnected callback fires repeatedly", async () => {
    const onDisconnected = vi.fn();
    const { context, emitter, protocol } = setupProtocol(onDisconnected);
    const disconnectedListener = vi.fn();
    emitter.on("disconnected", disconnectedListener);

    await protocol.connect();
    const disconnectedHandler = context.connection.once.mock.calls[0]?.[1] as
      | ((msg: { error: ConnectionError; source: "socket" | "parser" }) => void)
      | undefined;

    expect(disconnectedHandler).toBeTypeOf("function");

    disconnectedHandler?.({
      error: new ConnectionError("closed", "transport"),
      source: "socket",
    });
    disconnectedHandler?.({
      error: new ConnectionError("closed again", "transport"),
      source: "socket",
    });

    expectResourcesCleanedUp(context);
    expect(context.heartBeat.cleanUp).toHaveBeenCalledTimes(1);
    expect(onDisconnected).toHaveBeenCalledTimes(1);
    expect(disconnectedListener).toHaveBeenCalledTimes(1);

    protocol.disconnect();
  });

  it("cleanup without a disconnect message does not emit disconnected", async () => {
    const onDisconnected = vi.fn();
    const { context, emitter, protocol } = setupProtocol(onDisconnected);
    const disconnectedListener = vi.fn();
    emitter.on("disconnected", disconnectedListener);

    await protocol.connect();
    (protocol as unknown as { cleanUp: () => void }).cleanUp();

    expect(onDisconnected).not.toHaveBeenCalled();
    expect(disconnectedListener).not.toHaveBeenCalled();
    expect(context.session.cleanUp).toHaveBeenCalledTimes(1);
  });

  it("throws Not Connected when trying to send before connect or while disconnected", async () => {
    const { context, protocol } = setupProtocol();
    expect(() =>
      protocol.send({
        eMsg: EMsg.k_EMsgClientHello,
        payload: {} as never,
      }),
    ).toThrow("Not Connected");

    await protocol.connect();
    context.connection.getState.mockReturnValue({ connected: false });

    expect(() =>
      protocol.send({
        eMsg: EMsg.k_EMsgClientHello,
        payload: {} as never,
      }),
    ).toThrow("Not Connected");
  });

  it("manual disconnect stops heartbeat and runs full cleanup without emitting disconnected", async () => {
    const onDisconnected = vi.fn();
    const { context, emitter, protocol } = setupProtocol(onDisconnected);
    const disconnectedListener = vi.fn();
    emitter.on("disconnected", disconnectedListener);

    await protocol.connect();
    protocol.disconnect();

    expect(context.heartBeat.cleanUp).toHaveBeenCalledTimes(2);
    expect(context.connection.disconnect).toHaveBeenCalled();
    expectResourcesCleanedUp(context);
    expect(onDisconnected).not.toHaveBeenCalled();
    expect(disconnectedListener).not.toHaveBeenCalled();
  });

  it("manual disconnect still cleans protocol resources if connection disconnect throws", async () => {
    const onDisconnected = vi.fn();
    const { context, emitter, protocol } = setupProtocol(onDisconnected);
    const disconnectedListener = vi.fn();
    emitter.on("disconnected", disconnectedListener);
    const disconnectError = new Error("disconnect failed");
    context.connection.disconnect.mockImplementation(() => {
      throw disconnectError;
    });

    await protocol.connect();
    expect(() => protocol.disconnect()).toThrow(disconnectError);
    expect(context.heartBeat.cleanUp).toHaveBeenCalledTimes(2);
    expectResourcesCleanedUp(context);
    expect(onDisconnected).not.toHaveBeenCalled();
    expect(disconnectedListener).not.toHaveBeenCalled();
  });

  it("cleans up protocol resources when connection.connect or loadProtos fails", async () => {
    const { context, protocol } = setupProtocol();
    const connectError = new ConnectionError("TCP refused", "connector");
    context.connection.connect.mockRejectedValueOnce(connectError);

    expect(protocol.hasActiveConnection()).toBe(false);
    await expect(protocol.connect()).rejects.toBe(connectError);

    expectResourcesCleanedUp(context);
    expect(context.heartBeat.cleanUp).toHaveBeenCalledTimes(1);
    expect(protocol.hasActiveConnection()).toBe(false);

    const { context: protoFailCtx, protocol: protoFailProtocol } = setupProtocol();
    protoFailCtx.protos.isLoaded.mockReturnValue(false);
    protoFailCtx.protos.loadProtos.mockRejectedValueOnce(new Error("proto load failed"));

    await expect(protoFailProtocol.connect()).rejects.toThrow("proto load failed");
    expectResourcesCleanedUp(protoFailCtx);
  });

  it("rejects reconnect when single-use instances were injected explicitly", async () => {
    const singleUseCtx = createMockContext();
    vi.mocked(createSteamProtoContext).mockReturnValue(singleUseCtx as never);
    const protocol = new SteamProtocol(options, {
      connection: singleUseCtx.connection as never,
    });

    await protocol.connect();
    protocol.disconnect();

    await expect(protocol.connect()).rejects.toThrow(
      "Cannot reconnect with pre-built single-use protocol instances",
    );
  });

  it("sends k_EMsgClientLogOff on graceful disconnect when connected and logged in", async () => {
    const { context, protocol } = setupProtocol();
    await protocol.connect();
    context.session.isLoggedIn.mockReturnValue(true);
    context.protoMessenger.send.mockClear();

    protocol.disconnect();

    expect(context.protoMessenger.send).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientLogOff,
      payload: {},
    });
    expect(context.connection.disconnect).toHaveBeenCalled();
  });

  it("drains in-flight async message handler work before finalizing disconnect", async () => {
    const { context, protocol } = setupProtocol();
    const onDisconnected = vi.fn();
    protocol.getEmitter().on("disconnected", onDisconnected);
    await protocol.connect();

    let resolveIdle!: () => void;
    const stopListening = vi.fn();
    Object.assign(context.messageHandler, {
      hasPendingWork: vi.fn(() => true),
      stopListening,
      waitForIdle: vi.fn(
        () =>
          new Promise<void>((resolve) => {
            resolveIdle = resolve;
          }),
      ),
    });

    const disconnectCall = context.connection.once.mock.calls.find(
      (call) => call[0] === "disconnected",
    );
    const disconnectHandler = disconnectCall?.[1] as (msg: unknown) => void;
    disconnectHandler({
      source: "socket",
      error: new ConnectionError("drop", "transport"),
    });

    expect(stopListening).toHaveBeenCalledOnce();
    expect(onDisconnected).not.toHaveBeenCalled();

    resolveIdle();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();

    expect(onDisconnected).toHaveBeenCalledOnce();
  });

  it("validates addMessageHandler, exposes isConnected, rejects disconnected sends, and supports Symbol.dispose", async () => {
    const { context, protocol } = setupProtocol();
    expect(protocol.isConnected()).toBe(false);
    await expect(
      protocol.sendWithResponse({ eMsg: EMsg.k_EMsgClientHello, payload: {} as never }),
    ).rejects.toThrow("Not Connected");
    await expect(protocol.sendServiceCallWithRes({} as never)).rejects.toThrow("Not Connected");

    expect(() => protocol.addMessageHandler(null as never)).toThrow(
      "Message handler must implement canHandle() and handle() methods",
    );
    const customHandler = { canHandle: () => false, handle: () => undefined };
    protocol.addMessageHandler(customHandler);

    const connectPromise = protocol.connect();
    await expect(protocol.connect()).rejects.toThrow("There's an active connection");
    await connectPromise;

    expect(context.messageHandler.addHandler).toHaveBeenCalledWith(customHandler);
    expect(protocol.isConnected()).toBe(true);

    protocol[Symbol.dispose]();
    expect(protocol.isConnected()).toBe(false);
  });
});
