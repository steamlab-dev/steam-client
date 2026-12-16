import { EMsg, type SteamProtos } from "@/common/steam-language";
import type SessionManager from "@/steam-client/session-manager";
import type { ParsedMessage } from "@/steam-protocol/message-handler/types";
import type { MsgHandler, SteamMessage } from "@/steam-protocol/types";

export default class ClientPlayingSessionState implements MsgHandler {
  constructor(private readonly session: SessionManager) {}

  canHandle(message: ParsedMessage): boolean {
    return message.eMsg === EMsg.k_EMsgClientPlayingSessionState;
  }

  handle(message: ParsedMessage): undefined | SteamMessage {
    if (!("body" in message) || !message.body || typeof message.body !== "object") {
      return undefined;
    }
    const body = message.body as SteamProtos["CMsgClientPlayingSessionState"];
    // play is blocked by another remote playing session
    this.session.playingBlocked = Boolean(body.playing_blocked);
    return undefined;
  }
}
