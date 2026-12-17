/**
 * Factory wiring Steam unified service wrappers (`authentication`, `player`, `store`) onto a `SteamProtocol` instance.
 */

import type { SteamProtocol } from "@/steam-protocol/steam-protocol";
import { AuthenticationService } from "./authentication";
import { PlayerService } from "./player";
import { StoreService } from "./store";
import type { Services } from "./types";

const initiateServices = (steamProtocol: SteamProtocol): Services => {
  return {
    authentication: new AuthenticationService(steamProtocol),
    player: new PlayerService(steamProtocol),
    store: new StoreService(steamProtocol),
  };
};

export { initiateServices };
