/**
 * Unit tests for `ClientPlayingSessionState` handler updating play-block state and clearing tracked games.
 */

import { describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import { ClientPlayingSessionState } from "@/steam-client/message-handlers/client-playing-session-state";
import { SessionManager } from "@/steam-client/session-manager";

describe("ClientPlayingSessionState", () => {
  it("handles only k_EMsgClientPlayingSessionState", () => {
    const handler = new ClientPlayingSessionState(new SessionManager());

    expect(handler.canHandle({ eMsg: EMsg.k_EMsgClientPlayingSessionState } as never)).toBe(true);
    expect(handler.canHandle({ eMsg: EMsg.k_EMsgClientHello } as never)).toBe(false);
  });

  it("updates session.playingBlocked, clears tracked games when blocked, and ignores undecoded messages", () => {
    const session = new SessionManager();
    const gamesPlayedTracker = { clear: vi.fn() };
    const handler = new ClientPlayingSessionState(session, gamesPlayedTracker as never);

    // Undecoded message (no body) is safely ignored
    expect(handler.handle({ eMsg: EMsg.k_EMsgClientPlayingSessionState } as never)).toBeUndefined();
    expect(session.playingBlocked).toBe(false);
    expect(session.playingStateKnown).toBe(false);
    expect(gamesPlayedTracker.clear).not.toHaveBeenCalled();

    // Decoded body with playing_blocked = false
    handler.handle({
      eMsg: EMsg.k_EMsgClientPlayingSessionState,
      body: { playing_blocked: false },
    } as never);
    expect(session.playingBlocked).toBe(false);
    expect(session.playingStateKnown).toBe(true);
    expect(gamesPlayedTracker.clear).not.toHaveBeenCalled();

    // Decoded body with playing_blocked = true
    handler.handle({
      eMsg: EMsg.k_EMsgClientPlayingSessionState,
      body: { playing_blocked: true },
    } as never);
    expect(session.playingBlocked).toBe(true);
    expect(gamesPlayedTracker.clear).toHaveBeenCalledOnce();
  });
});
