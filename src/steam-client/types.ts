import type { ConnectionOptions, SteamCMServer } from "@/connection/types";
import type {
  AuthenticationEvents,
  LoginOptions,
  LoginViaCredentialsReq,
  SteamAuthTokens,
} from "@/steam-client/services/authentication";
import type { SteamProtocolEvents } from "@/steam-protocol/types";

export type { AuthenticationEvents, LoginOptions, LoginViaCredentialsReq, SteamAuthTokens };
export type SteamClientEvents = SteamProtocolEvents & AuthenticationEvents;
export type SteamClientOptions = Omit<ConnectionOptions, "steamCM"> & {
  steamCM?: SteamCMServer;
};

export interface LogonRequestOptions {
  /** Persona state to send via `CMsgClientChangeStatus` after logon (defaults to `1` Online; pass `null` to skip). */
  personaState?: number | null;
}
