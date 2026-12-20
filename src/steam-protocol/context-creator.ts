/**
 * Wires per-connection `SteamProtocol` dependencies (transport connection, session, parsers, messengers, and heartbeat).
 */

import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { Connection, ConnectionError } from "@/connection";
import type { ConnectionOptions } from "@/connection/types";
import { HeartBeatManager } from "./heartbeat-manager";
import { MessageHandlerFactory as MessageHandler } from "./message-handler";
import { ProtoManager } from "./proto-manager";
import { MessengerFactory } from "./senders";
import { SessionManager } from "./session-manager";
import type {
  SteamProtoContext,
  SteamProtoContextImplementations,
  SteamProtocolEvents,
} from "./types";

/**
 * Creates and wires per-connection `SteamProtocol` dependencies using defaults unless overridden.
 */
export function createSteamProtoContext(
  options: ConnectionOptions,
  instances?: SteamProtoContextImplementations,
): SteamProtoContext {
  // These instances can be instantiated elsewhere, and passed here
  const connection = instances?.connection ?? Connection.create(options);
  const emitter = instances?.emitter ?? new TypedEventEmitter<SteamProtocolEvents>();
  const session = instances?.session ?? new SessionManager();
  const protos = instances?.protos ?? new ProtoManager("steam");

  // Messengers - handle incoming and outgoing Steam Messages
  let protoMessenger = instances?.protoMessenger;
  let serviceCallMessenger = instances?.serviceCallMessenger;
  if (!protoMessenger || !serviceCallMessenger) {
    const defaultMessengers = MessengerFactory({
      connection,
      protos,
      session,
    });
    protoMessenger ??= defaultMessengers.protoMessenger;
    serviceCallMessenger ??= defaultMessengers.serviceCallMessenger;
  }

  // Connection heartbeat starts only after a successful logon response.
  const heartBeat =
    instances?.heartBeat ??
    new HeartBeatManager(protoMessenger, {
      connection,
      onTimeout: () => {
        connection.emit("disconnected", {
          error: new ConnectionError("Heartbeat timeout", "transport"),
          source: "socket",
        });
      },
    });

  const messageHandler =
    instances?.messageHandler ??
    MessageHandler({
      connection,
      emitter,
      protos,
      protoMessenger,
      serviceCallMessenger,
      session,
      heartBeat,
    });

  return {
    options,
    protos,
    connection,
    session,
    messageHandler,
    protoMessenger,
    serviceCallMessenger,
    emitter,
    heartBeat,
  };
}

const ContextCreator = {
  create: createSteamProtoContext,
};

export { ContextCreator };
