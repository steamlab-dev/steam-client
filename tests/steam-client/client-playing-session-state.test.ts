import { describe, expect, it } from "vitest";
import { EMsg } from "@/common/steam-language";
import ClientPlayingSessionState from "@/steam-client/message-handlers/ClientPlayingSessionState";
import SessionManager from "@/steam-client/session-manager";

describe("ClientPlayingSessionState", () => {
  it("handles only k_EMsgClientPlayingSessionState", () => {
    const handler = new ClientPlayingSessionState(new SessionManager());

    expect(handler.canHandle({ eMsg: EMsg.k_EMsgClientPlayingSessionState } as never)).toBe(true);
    expect(handler.canHandle({ eMsg: EMsg.k_EMsgClientHello } as never)).toBe(false);
  });

  it("updates session.playingBlocked from decoded body and ignores undecoded messages", () => {
    const session = new SessionManager();
    const handler = new ClientPlayingSessionState(session);

    // Undecoded message (no body) is safely ignored
    expect(handler.handle({ eMsg: EMsg.k_EMsgClientPlayingSessionState } as never)).toBeUndefined();
    expect(session.playingBlocked).toBe(true);

    // Decoded body with playing_blocked = false
    handler.handle({
      eMsg: EMsg.k_EMsgClientPlayingSessionState,
      body: { playing_blocked: false },
    } as never);
    expect(session.playingBlocked).toBe(false);

    // Decoded body with playing_blocked = true
    handler.handle({
      eMsg: EMsg.k_EMsgClientPlayingSessionState,
      body: { playing_blocked: true },
    } as never);
    expect(session.playingBlocked).toBe(true);
  });
});
