import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type SteamProtocol from "@/steam-protocol/steam-protocol";
import Authentication, { type AuthenticationEvents, type LogonRequester } from "./authentication";
import PlayerService from "./player";
import StoreService from "./store";

export interface Services {
  authentication: Authentication;
  player: PlayerService;
  store: StoreService;
}

const initiateServices = (
  steamProtocol: SteamProtocol,
  emitter: TypedEventEmitter<AuthenticationEvents>,
  performLogon?: LogonRequester,
): Services => {
  return {
    authentication: new Authentication(steamProtocol, emitter, performLogon),
    player: new PlayerService(steamProtocol),
    store: new StoreService(steamProtocol),
  };
};

export default initiateServices;
