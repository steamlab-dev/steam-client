/**
 * Rejects incoming `k_EMsgInvalid` packets so malformed Steam protocol frames fail fast in the handler chain.
 */

import { EMsg } from "@/common/steam-language";
import { SteamProtocolError } from "@/steam-protocol/error";
import type { MsgHandler, ParsedMessage, SteamMessage } from "../types";
import { formatMessageSummary } from "./common/util";

export class ErrorResponseHandler implements MsgHandler {
  canHandle(message: ParsedMessage): boolean {
    return message.eMsg === EMsg.k_EMsgInvalid;
  }

  handle(message: ParsedMessage): undefined | SteamMessage {
    // stop executing all handlers
    throw new SteamProtocolError(
      `Invalid request made to Steam: ${formatMessageSummary(message)}`,
      "handler",
    );
  }
}
