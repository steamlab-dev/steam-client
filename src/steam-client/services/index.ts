import type SteamProtocol from "@/steam-protocol/steam-protocol";
import AuthenticationService from "./authentication";
import PlayerService from "./player";
import StoreService from "./store";

export interface Services {
  authentication: AuthenticationService;
  player: PlayerService;
  store: StoreService;
}

const initiateServices = (steamProtocol: SteamProtocol): Services => {
  return {
    authentication: new AuthenticationService(steamProtocol),
    player: new PlayerService(steamProtocol),
    store: new StoreService(steamProtocol),
  };
};

export default initiateServices;
