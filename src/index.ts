/**
 * Primary package entrypoint re-exporting SteamClient, error types, and core Steam protocol definitions.
 */

import { GenericError } from "./common/generic-error";
import { TypedEventEmitter } from "./common/typed-event-emitter";
import { isValidRefreshToken, isValidWebAccessToken, jwtToJson } from "./common/utils";
import { ConnectionError, type ConnectionSubsystem } from "./connection/error";
import {
  CMServerCache,
  CMServerDiscovery,
  defaultCMDiscovery,
  fetchSteamCMServers,
} from "./steam-client/cm-discovery";
import {
  ConnectionCoordinator,
  defaultConnectionCoordinator,
} from "./steam-client/connection-coordinator";
import { SteamClientError, type SteamClientSubsystem } from "./steam-client/error";
import { classifyEResult, classifyFailure } from "./steam-client/failure-classifier";
import { EPersonaState } from "./steam-client/persona-state";
import { createMachineId, createMachineName } from "./steam-client/services/utils";
import { SteamClient } from "./steam-client/steam-client";
import {
  MessageHandlerError,
  resolveEResultName,
  SteamProtocolEResultError,
  SteamProtocolError,
  type SteamProtocolSubsystem,
  SteamProtoError,
  UnsupportedSteamMessageError,
} from "./steam-protocol/error";
import { ProtoManager } from "./steam-protocol/proto-manager";

// Consumer-facing type exports
export { EResult } from "./common/steam-language/EResult";
export * from "./common/steam-language/steam/EMsgMapping";
export {
  EMsg,
  steamEnums,
} from "./common/steam-language/steam/enums";
export type { SteamProtos } from "./common/steam-language/steam/protos";
export * from "./common/steam-language/steam/ServiceReqtoResMap";
export type { SteamServices } from "./common/steam-language/steam/services";
export type { SteamJWT } from "./common/types";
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
  AcquireOptions,
  BreakerState,
  ClientState,
  ConnectionCoordinatorOptions,
  CoordinatorOutcome,
  CoordinatorPermit,
  CoordinatorPhase,
  CoordinatorSnapshot,
  FailureCategory,
  GameId,
  GetWebAccessTokenOptions,
  LoginCredentials,
  LoginOptions,
  LoginResult,
  PlayGamesOptions,
  PollAuthSessionOptions,
  ReconnectingEvent,
  ReconnectOptions,
  RefreshTokenRotatedEvent,
  Services,
  StateChangeEvent,
  SteamAuthTokens,
  SteamClientContext,
  SteamClientEvents,
  SteamClientLifecycleEvents,
  SteamClientOptions,
  SteamGuardType,
  WaitForMessageOptions,
} from "./steam-client/types";
export type {
  MessengerRequestOptions,
  ProtoRequestMessage,
  ProtoResponseMessage,
  ServiceCallNamesWithResponse,
  ServiceCallRequest,
  ServiceCallRequestPayload,
  ServiceCallRequestWithResponse,
  ServiceCallResponsePayload,
} from "./steam-protocol/senders/types";
export type {
  MessageHandlerLifecycleEvents,
  MsgHandler,
  SteamMessage,
  SteamMessageEvents,
  SteamMessageName,
  SteamMessagesByName,
  SteamMessageWarning,
  SteamProtocolEvents,
  SteamProtocolLifecycleEvents,
} from "./steam-protocol/types";
export type { ConnectionSubsystem, SteamClientSubsystem, SteamProtocolSubsystem };

// Runtime exports
export {
  CMServerCache,
  CMServerDiscovery,
  ConnectionCoordinator,
  ConnectionError,
  classifyEResult,
  classifyFailure,
  createMachineId,
  createMachineName,
  defaultCMDiscovery,
  defaultConnectionCoordinator,
  EPersonaState,
  fetchSteamCMServers,
  GenericError,
  isValidRefreshToken,
  isValidWebAccessToken,
  jwtToJson,
  MessageHandlerError,
  ProtoManager,
  resolveEResultName,
  SteamClient,
  SteamClientError,
  SteamProtocolEResultError,
  SteamProtocolError,
  SteamProtoError,
  TypedEventEmitter,
  UnsupportedSteamMessageError,
};
