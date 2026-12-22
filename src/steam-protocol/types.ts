/**
 * Public and internal TypeScript types for `SteamProtocol` sessions, events, hooks, and runtime context.
 */

import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type { SteamJWT } from "@/common/types";
import type { Connection } from "@/connection/connection";
import type { ConnectionOptions, DisconnectMsg } from "@/connection/types";
import type { HeartBeatManager } from "./heartbeat-manager";
import type { MessageHandler } from "./message-handler/message-handler";
import type { MessageHandlerLifecycleEvents, SteamMessageEvents } from "./message-handler/types";
import type { ProtoManager } from "./proto-manager";
import type { ProtoMessenger } from "./senders/proto-messenger";
import type { ServiceCallMessenger } from "./senders/service-call-messenger";
import type { SessionManager } from "./session-manager";

export type {
  MessageHandlerLifecycleEvents,
  MsgHandler,
  SteamMessage,
  SteamMessageEvents,
  SteamMessageName,
  SteamMessagesByName,
  SteamMessageWarning,
} from "./message-handler/types";

export interface SteamProtocolSession {
  steamId: bigint;
  clientId: number;
  isLoggedIn: boolean;
}

export interface SteamProtocolLifecycleEvents extends MessageHandlerLifecycleEvents {
  disconnected: (msg: DisconnectMsg) => void;
}

export type SteamProtocolEvents = SteamProtocolLifecycleEvents & SteamMessageEvents;

export interface SteamProtoContext {
  options: ConnectionOptions;
  protos: ProtoManager;
  connection: Connection;
  session: SessionManager;
  messageHandler: MessageHandler;
  protoMessenger: ProtoMessenger;
  serviceCallMessenger: ServiceCallMessenger;
  emitter: TypedEventEmitter<SteamProtocolEvents>;
  heartBeat: HeartBeatManager;
}

export type SteamProtoContextImplementations = Partial<Omit<SteamProtoContext, "options">>;

export interface SteamProtocolHooks {
  onDisconnected?: (msg?: DisconnectMsg) => void;
}

export interface HeartBeatOptions {
  connection?: Connection;
  onTimeout?: () => void;
  missedThreshold?: number;
}

export type { SteamJWT };
