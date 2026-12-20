/**
 * Public and internal TypeScript types for `SteamProtocol` sessions, events, hooks, and runtime context.
 */

import type { TypedEventEmitter } from "@/common/typed-event-emitter";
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

export interface SteamJWT {
  header: {
    /** Token type - always "JWT" */
    typ: "JWT";
    /** Signature algorithm - EdDSA for Steam tokens */
    alg: "EdDSA";
  };
  payload: {
    /** Issuer - "steam" for refresh tokens, "r:ID_PATTERN" for access tokens */
    iss: string;
    /** Subject - Steam ID (e.g. "76561197960410044") */
    sub: string;
    /** Audience - e.g. ["client", "web", "renew", "derive"] for client refresh tokens */
    aud: string[];
    /** Expiration time - Unix timestamp when token expires */
    exp: number;
    /** Not before - Unix timestamp when token becomes valid */
    nbf: number;
    /** Issued at - Unix timestamp when token was created */
    iat: number;
    /** JWT ID - Unique token identifier (format: "XXXX_XXXXXXXX_XXXXX") */
    jti: string;
    /** Original auth time - Unix timestamp of initial authentication */
    oat: number;
    /** Session persistence (ESessionPersistence): 1 for persistent, 0 for ephemeral */
    per: number;
    /** IP subject - IP address of the authenticated user */
    ip_subject: string;
    /** IP confirmer - IP address that confirmed authentication */
    ip_confirmer: string;
    /** Refresh token expiration - Only present in access tokens */
    rt_exp?: number;
  };
}
