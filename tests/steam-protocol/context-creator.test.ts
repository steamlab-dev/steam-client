/**
 * Unit tests verifying `createSteamProtoContext` wires real default protocol dependencies and honors overrides.
 */

import { describe, expect, it, vi } from "vitest";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { Connection, ConnectionError } from "@/connection";
import type { DisconnectMsg } from "@/connection/types";
import { createSteamProtoContext } from "@/steam-protocol/context-creator";
import { HeartBeatManager } from "@/steam-protocol/heartbeat-manager";
import { MessageHandler } from "@/steam-protocol/message-handler/message-handler";
import { ProtoManager } from "@/steam-protocol/proto-manager";
import { ProtoMessenger } from "@/steam-protocol/senders/proto-messenger";
import { ServiceCallMessenger } from "@/steam-protocol/senders/service-call-messenger";
import { SessionManager } from "@/steam-protocol/session-manager";
import type { SteamProtocolEvents } from "@/steam-protocol/types";

describe("createSteamProtoContext", () => {
  const options = {
    steamCM: { host: "127.0.0.1", port: 27017 },
    timeout: 5000,
  };

  it("wires real default instances and routes heartbeat timeout and logged-off cleanup", async () => {
    vi.useFakeTimers();
    try {
      const ctx = createSteamProtoContext(options);

      expect(ctx.options).toBe(options);
      expect(ctx.connection).toBeInstanceOf(Connection);
      expect(ctx.protos).toBeInstanceOf(ProtoManager);
      expect(ctx.session).toBeInstanceOf(SessionManager);
      expect(ctx.protoMessenger).toBeInstanceOf(ProtoMessenger);
      expect(ctx.serviceCallMessenger).toBeInstanceOf(ServiceCallMessenger);
      expect(ctx.heartBeat).toBeInstanceOf(HeartBeatManager);
      expect(ctx.messageHandler).toBeInstanceOf(MessageHandler);
      expect(ctx.emitter).toBeInstanceOf(TypedEventEmitter);

      // Heartbeat timeout emits a transport disconnect event on the wired connection.
      const disconnected = vi.fn<(msg: DisconnectMsg) => void>();
      ctx.connection.on("disconnected", disconnected);
      ctx.heartBeat.start(5);
      // 3 unanswered intervals + 1 tick to trigger timeout
      await vi.advanceTimersByTimeAsync(20_000);

      expect(disconnected).toHaveBeenCalledOnce();
      const msg = disconnected.mock.calls[0]?.[0];
      expect(msg?.source).toBe("socket");
      expect(msg?.error).toBeInstanceOf(ConnectionError);
      expect(msg?.error.message).toBe("Heartbeat timeout");

      ctx.messageHandler.cleanUp();
      ctx.connection.disconnect();
    } finally {
      vi.useRealTimers();
    }
  });

  it("reuses injected instances when overrides are supplied", () => {
    const connection = new Connection(options);
    const protos = new ProtoManager("steam");
    const session = new SessionManager();
    const emitter = new TypedEventEmitter<SteamProtocolEvents>();

    const ctx = createSteamProtoContext(options, {
      connection,
      protos,
      session,
      emitter,
    });

    expect(ctx.connection).toBe(connection);
    expect(ctx.protos).toBe(protos);
    expect(ctx.session).toBe(session);
    expect(ctx.emitter).toBe(emitter);
    expect(ctx.protoMessenger).toBeInstanceOf(ProtoMessenger);
    expect(ctx.serviceCallMessenger).toBeInstanceOf(ServiceCallMessenger);

    ctx.messageHandler.cleanUp();
    ctx.heartBeat.cleanUp();
    connection.disconnect();
  });
});
