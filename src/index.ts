import GenericError from "./common/generic-error";
import { TypedEventEmitter } from "./common/typed-event-emitter";
import { isValidRefreshToken } from "./common/utils";
import ConnectionError, { type ConnectionSubsystem } from "./connection/error";
import CMServerDiscovery, {
  CMServerCache,
  defaultCMDiscovery,
  fetchSteamCMServers,
} from "./steam-client/cm-discovery";
import SteamClientError, { type SteamClientSubsystem } from "./steam-client/error";
import SteamClientImpl, { type SteamClientContext } from "./steam-client/steam-client";
import {
  SteamProtocolEResultError,
  SteamProtocolError,
  type SteamProtocolSubsystem,
  UnsupportedSteamMessageError,
} from "./steam-protocol/error";
import ProtoManager from "./steam-protocol/proto-manager";

// Consumer-facing type exports
export { EResult } from "./common/steam-language/EResult";
export * from "./common/steam-language/steam/EMsgMapping";
export {
  EMsg,
  steamEnums,
  steamEnums as SteamEnums,
} from "./common/steam-language/steam/enums";
export type { SteamProtos } from "./common/steam-language/steam/protos";
export * from "./common/steam-language/steam/ServiceReqtoResMap";
export type { SteamServices } from "./common/steam-language/steam/services";
export type {
  ConnectionEvents,
  ConnectionOptions,
  DisconnectMsg,
  ProxyConfiguration,
  SteamCMServer,
} from "./connection/types";
export type {
  CMDirectoryResponse,
  CMDirectoryServer,
  CMDiscoveryOptions,
  CMFetcher,
} from "./steam-client/cm-discovery";
export type {
  AuthenticationEvents,
  LoginOptions,
  LoginViaCredentialsReq,
  LogonRequestOptions,
  SteamAuthTokens,
  SteamClientEvents,
  SteamClientOptions,
} from "./steam-client/types";
export type { MessengerRequestOptions } from "./steam-protocol/senders/types";
export type {
  MsgHandler,
  SteamJWT,
  SteamMessage,
  SteamMessageName,
  SteamMessages,
  SteamMessageWarning,
  SteamProtocolEvents,
} from "./steam-protocol/types";
export type {
  ConnectionSubsystem,
  SteamClientContext,
  SteamClientSubsystem,
  SteamProtocolSubsystem,
};

// Runtime exports
export {
  CMServerCache,
  CMServerDiscovery,
  ConnectionError,
  defaultCMDiscovery,
  fetchSteamCMServers,
  GenericError,
  isValidRefreshToken,
  ProtoManager,
  SteamClientError,
  SteamClientImpl as SteamClient,
  SteamProtocolEResultError,
  SteamProtocolError,
  TypedEventEmitter,
  UnsupportedSteamMessageError,
};
