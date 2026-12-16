import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type SteamProtocol from "@/steam-protocol/steam-protocol";
import Authentication, { type AuthenticationEvents, type LogonRequester } from "./authentication";
import PlayerService from "./player";

export interface Services {
  authentication: Authentication;
  player: PlayerService;
}

const initiateServices = (
  steamProtocol: SteamProtocol,
  emitter: TypedEventEmitter<AuthenticationEvents>,
  performLogon?: LogonRequester,
): Services => {
  return {
    authentication: new Authentication(steamProtocol, emitter, performLogon),
    player: new PlayerService(steamProtocol),
  };
};

export default initiateServices;
