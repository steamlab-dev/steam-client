/**
 * Client-side wrapper for Steam's `IStore` unified service.
 */

import type {
  CStore_RegisterCDKey_Request,
  CStore_RegisterCDKey_Response,
} from "@/common/steam-language/steam/protos";
import type { StoreService as StoreServiceContract } from "@/common/steam-language/steam/services";
import { SteamClientError } from "@/steam-client/error";
import { SteamProtocolEResultError } from "@/steam-protocol/error";
import type { MessengerRequestOptions } from "@/steam-protocol/senders/types";
import type { SteamProtocol } from "@/steam-protocol/steam-protocol";

type ImplementedStoreService = Pick<StoreServiceContract, "RegisterCDKey">;

/**
 * Wrapper for Steam's `IStore` unified service.
 * For additional `IStore` methods not wrapped here, use `client.sendServiceCallWithResponse()`.
 */
export class StoreService implements ImplementedStoreService {
  private readonly steamProtocol: SteamProtocol;

  constructor(steamProtocol: SteamProtocol) {
    this.steamProtocol = steamProtocol;
  }

  /**
   * Redeems a Steam CD key on the authenticated account.
   */
  async RegisterCDKey(
    request: CStore_RegisterCDKey_Request & { activation_code: string },
    options?: MessengerRequestOptions,
  ): Promise<CStore_RegisterCDKey_Response> {
    if (
      !request ||
      typeof request !== "object" ||
      typeof request.activation_code !== "string" ||
      !request.activation_code.trim()
    ) {
      throw new SteamClientError("activation_code is required", "validation");
    }

    if (!this.steamProtocol.isLoggedIn()) {
      throw new SteamClientError("Not logged in", "session");
    }

    try {
      const serviceReq = {
        message: "CStore_RegisterCDKey_Request" as const,
        payload: {
          ...request,
          activation_code: request.activation_code.trim(),
          is_request_from_client: request.is_request_from_client ?? true,
        },
      };
      return options
        ? await this.steamProtocol.sendServiceCallWithRes(serviceReq, options)
        : await this.steamProtocol.sendServiceCallWithRes(serviceReq);
    } catch (error) {
      if (error instanceof SteamClientError || error instanceof SteamProtocolEResultError) {
        throw error;
      }
      throw new SteamClientError("Failed to register CD key", "services", error);
    }
  }
}
