import GenericError from "./common/generic-error";
import { TypedEventEmitter } from "./common/typed-event-emitter";
import { isValidRefreshToken } from "./common/utils";
import ConnectionError, { type ConnectionSubsystem } from "./connection/error";
import CMServerDiscovery, {
  CMServerCache,
  defaultCMDiscovery,
  fetchSteamCMServers,
} from "./steam-client/cm-discovery";
import ConnectionCoordinator, {
  type AcquireOptions,
  type ConnectionCoordinatorOptions,
  type CoordinatorOutcome,
  type CoordinatorPermit,
  type CoordinatorPhase,
  defaultConnectionCoordinator,
} from "./steam-client/connection-coordinator";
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
  ClientState,
  LoginCredentials,
  LoginOptions,
  LoginResult,
  ReconnectingEvent,
  ReconnectOptions,
  StateChangeEvent,
  SteamAuthTokens,
  SteamClientEvents,
  SteamClientLifecycleEvents,
  SteamClientOptions,
  SteamGuardType,
  WaitForMessageOptions,
} from "./steam-client/types";
export type { MessengerRequestOptions } from "./steam-protocol/senders/types";
export type {
  MessageHandlerLifecycleEvents,
  MsgHandler,
  SteamJWT,
  SteamMessage,
  SteamMessageEvents,
  SteamMessageName,
  SteamMessagesByName,
  SteamMessageWarning,
  SteamProtocolEvents,
  SteamProtocolLifecycleEvents,
} from "./steam-protocol/types";
export type {
  AcquireOptions,
  ConnectionCoordinatorOptions,
  ConnectionSubsystem,
  CoordinatorOutcome,
  CoordinatorPermit,
  CoordinatorPhase,
  SteamClientContext,
  SteamClientSubsystem,
  SteamProtocolSubsystem,
};

// Runtime exports
export {
  CMServerCache,
  CMServerDiscovery,
  ConnectionCoordinator,
  ConnectionError,
  defaultCMDiscovery,
  defaultConnectionCoordinator,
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
