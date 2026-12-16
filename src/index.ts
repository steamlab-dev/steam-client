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
} from "./steam-protocol/error";
import ProtoManager from "./steam-protocol/proto-manager";

// Consumer-facing type exports
export * from "./common/steam-language";
export { steamEnums as SteamEnums } from "./common/steam-language";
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
  LoginViaCredentialsReq,
  SteamAuthTokens,
  SteamClientEvents,
  SteamClientOptions,
} from "./steam-client/types";
export type {
  MsgHandler,
  SteamJWT,
  SteamMessage,
  SteamMessageName,
  SteamMessages,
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
};
