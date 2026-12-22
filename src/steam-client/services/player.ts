/**
 * Client-side wrapper for Steam's `IPlayer` unified service.
 */

import type {
  CPlayer_GetOwnedGames_Request,
  CPlayer_GetOwnedGames_Response,
} from "@/common/steam-language/steam/protos";
import type { PlayerService as PlayerServiceContract } from "@/common/steam-language/steam/services";
import { SteamClientError } from "@/steam-client/error";
import { SteamProtocolEResultError } from "@/steam-protocol/error";
import type { MessengerRequestOptions } from "@/steam-protocol/senders/types";
import type { SteamProtocol } from "@/steam-protocol/steam-protocol";

type ImplementedPlayerService = Pick<PlayerServiceContract, "GetOwnedGames">;

/**
 * Wrapper for Steam's `IPlayer` unified service.
 * For additional `IPlayer` methods not wrapped here, use `client.sendServiceCallWithResponse()`.
 */
export class PlayerService implements ImplementedPlayerService {
  private readonly steamProtocol: SteamProtocol;

  constructor(steamProtocol: SteamProtocol) {
    this.steamProtocol = steamProtocol;
  }

  /**
   * Fetches owned games for the authenticated user (or another user if `request.steamid` is provided).
   */
  async GetOwnedGames(
    request: CPlayer_GetOwnedGames_Request = {},
    options?: MessengerRequestOptions,
  ): Promise<CPlayer_GetOwnedGames_Response> {
    const cleanRequest: CPlayer_GetOwnedGames_Request = {};
    if (request && typeof request === "object") {
      for (const key of Object.keys(request) as (keyof CPlayer_GetOwnedGames_Request)[]) {
        if (request[key] !== undefined) {
          cleanRequest[key] = request[key] as never;
        }
      }
    }

    const steamId = cleanRequest.steamid ?? this.steamProtocol.getSession().steamId;
    if (!steamId || steamId === 0n) {
      throw new SteamClientError("Not logged in (and no steamid provided)", "validation");
    }

    try {
      const serviceReq = {
        message: "CPlayer_GetOwnedGames_Request" as const,
        payload: {
          steamid: steamId,
          include_appinfo: true,
          include_played_free_games: true,
          include_free_sub: false,
          skip_unvetted_apps: false,
          include_extended_appinfo: true,
          ...cleanRequest,
        },
      };
      return options
        ? await this.steamProtocol.sendServiceCallWithRes(serviceReq, options)
        : await this.steamProtocol.sendServiceCallWithRes(serviceReq);
    } catch (error) {
      if (error instanceof SteamClientError || error instanceof SteamProtocolEResultError) {
        throw error;
      }
      throw new SteamClientError("Failed to get owned games", "services", error);
    }
  }
}
