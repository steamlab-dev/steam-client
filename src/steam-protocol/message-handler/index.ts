/**
 * Builds the default `MessageHandler` pipeline with shared parser and ordered built-in Steam packet handlers.
 */

import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type { Connection } from "@/connection/connection";
import type { HeartBeatManager } from "../heartbeat-manager";
import type { ProtoManager } from "../proto-manager";
import type { ProtoMessenger } from "../senders/proto-messenger";
import type { ServiceCallMessenger } from "../senders/service-call-messenger";
import type { SessionManager } from "../session-manager";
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
}: {
  connection: Connection;
  emitter: TypedEventEmitter<MessageHandlerEvents>;
  protos: ProtoManager;
  messageParser?: MessageParser;
  protoMessenger: ProtoMessenger;
  serviceCallMessenger: ServiceCallMessenger;
  session: SessionManager;
  heartBeat: HeartBeatManager;
}): MessageHandler {
  const handlers = createDefaultHandlers(
    protos,
    protoMessenger,
    serviceCallMessenger,
    session,
    heartBeat,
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
): MsgHandler[] {
  return [
    SHARED_ERROR_HANDLER,
    new ProtoResponseHandler(protos, protoMessenger),
    new ServiceMethodResponseHandler(protos, serviceCallMessenger),
    SHARED_NON_PROTO_HANDLER,
    new LogOnResponseHandler(session, heartBeat),
  ];
}

export { MessageHandlerFactory };
