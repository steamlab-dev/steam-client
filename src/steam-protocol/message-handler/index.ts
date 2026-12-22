/**
 * Builds the default `MessageHandler` pipeline with shared parser and ordered built-in Steam packet handlers.
 */

import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type { Connection } from "@/connection/connection";
import type { HeartBeatManager } from "@/steam-protocol/heartbeat-manager";
import type { ProtoManager } from "@/steam-protocol/proto-manager";
import type { ProtoMessenger } from "@/steam-protocol/senders/proto-messenger";
import type { ServiceCallMessenger } from "@/steam-protocol/senders/service-call-messenger";
import type { SessionManager } from "@/steam-protocol/session-manager";
import { ErrorResponseHandler } from "./handlers/error-handler";
import { LogOnResponseHandler } from "./handlers/logon-handler";
import { NonProtoResponseHandler } from "./handlers/non-proto-response-handler";
import { ProtoResponseHandler } from "./handlers/proto-handler";
import { ServiceMethodResponseHandler } from "./handlers/service-call-handler";
import { MessageHandler } from "./message-handler";
import { MessageParser } from "./parser";
import type { MessageHandlerEvents, MsgHandler } from "./types";

// Stateless handlers and per-ProtoManager parser shared across all SteamClient instances.
const SHARED_ERROR_HANDLER = new ErrorResponseHandler();
const SHARED_NON_PROTO_HANDLER = new NonProtoResponseHandler();
const SHARED_PARSERS = new WeakMap<ProtoManager, MessageParser>();

function getSharedParser(protos: ProtoManager): MessageParser {
  let parser = SHARED_PARSERS.get(protos);
  if (!parser) {
    parser = new MessageParser(protos);
    SHARED_PARSERS.set(protos, parser);
  }
  return parser;
}

function MessageHandlerFactory({
  connection,
  emitter,
  protos,
  protoMessenger,
  serviceCallMessenger,
  session,
  heartBeat,
  messageParser = getSharedParser(protos),
  onLoggedOff,
}: {
  connection: Connection;
  emitter: TypedEventEmitter<MessageHandlerEvents>;
  protos: ProtoManager;
  messageParser?: MessageParser;
  protoMessenger: ProtoMessenger;
  serviceCallMessenger: ServiceCallMessenger;
  session: SessionManager;
  heartBeat: HeartBeatManager;
  onLoggedOff?: (eresult?: number) => void;
}): MessageHandler {
  const handlers = createDefaultHandlers(
    protos,
    protoMessenger,
    serviceCallMessenger,
    session,
    heartBeat,
    onLoggedOff,
  );

  const messageDispatcher = new MessageHandler(connection, emitter, messageParser);
  messageDispatcher.addHandler(...handlers);
  return messageDispatcher;
}

function createDefaultHandlers(
  protos: ProtoManager,
  protoMessenger: ProtoMessenger,
  serviceCallMessenger: ServiceCallMessenger,
  session: SessionManager,
  heartBeat: HeartBeatManager,
  onLoggedOff?: (eresult?: number) => void,
): MsgHandler[] {
  return [
    SHARED_ERROR_HANDLER,
    new ProtoResponseHandler(protos, protoMessenger),
    new ServiceMethodResponseHandler(protos, serviceCallMessenger),
    SHARED_NON_PROTO_HANDLER,
    new LogOnResponseHandler(session, heartBeat, onLoggedOff),
  ];
}

export { MessageHandlerFactory };
