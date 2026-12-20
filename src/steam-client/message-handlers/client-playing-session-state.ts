/**
 * Handles `k_EMsgClientPlayingSessionState` updates so `SessionManager` and `GamesPlayedTracker` reflect remote game locks.
 */

import { EMsg, type SteamProtos } from "@/common/steam-language";
import type { GamesPlayedTracker } from "@/steam-client/games-played-tracker";
import type { SessionManager } from "@/steam-client/session-manager";
import type { ParsedMessage } from "@/steam-protocol/message-handler/types";
import type { MsgHandler, SteamMessage } from "@/steam-protocol/types";

export class ClientPlayingSessionState implements MsgHandler {
  private readonly session: SessionManager;
  private readonly gamesPlayedTracker?: GamesPlayedTracker;

  constructor(session: SessionManager, gamesPlayedTracker?: GamesPlayedTracker) {
    this.session = session;
    this.gamesPlayedTracker = gamesPlayedTracker;
  }

  canHandle(message: ParsedMessage): boolean {
    return message.eMsg === EMsg.k_EMsgClientPlayingSessionState;
  }

  handle(message: ParsedMessage): undefined | SteamMessage {
    if (!("body" in message) || !message.body || typeof message.body !== "object") {
      return undefined;
    }
    const body = message.body as SteamProtos["CMsgClientPlayingSessionState"];
    const playingBlocked = Boolean(body.playing_blocked);
    // Play is blocked by another remote playing session; clear local tracked games so they stay in sync.
    this.session.playingBlocked = playingBlocked;
    this.session.playingStateKnown = true;
    if (playingBlocked) {
      this.gamesPlayedTracker?.clear();
    }
    return undefined;
  }
}
