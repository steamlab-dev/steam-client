/**
 * Wires per-connection `SteamProtocol` dependencies (transport connection, session, parsers, messengers, and heartbeat).
 */

import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { Connection, ConnectionError } from "@/connection";
import type { ConnectionOptions } from "@/connection/types";
import { SteamProtocolError } from "./error";
import { HeartBeatManager } from "./heartbeat-manager";
import { MessageHandlerFactory } from "./message-handler";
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
  const connection = instances?.connection ?? Connection.create(options);
  const emitter = instances?.emitter ?? new TypedEventEmitter<SteamProtocolEvents>();
  const session = instances?.session ?? new SessionManager();
  const protos = instances?.protos ?? new ProtoManager("steam");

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
    MessageHandlerFactory({
      connection,
      emitter,
      protos,
      protoMessenger,
      serviceCallMessenger,
      session,
      heartBeat,
      onLoggedOff: () => {
        const loggedOffErr = new SteamProtocolError("Logged off by Steam", "protocol");
        protoMessenger.cleanUp(loggedOffErr);
        serviceCallMessenger.cleanUp(loggedOffErr);
      },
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
