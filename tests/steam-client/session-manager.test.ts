/**
 * Unit tests for `steam-client` `SessionManager` `playingBlocked` state tracking.
 */

import { describe, expect, it } from "vitest";
import { SessionManager } from "@/steam-client/session-manager";

describe("steam-client SessionManager", () => {
  it("defaults playingBlocked to false and tracks playingStateKnown + reset", () => {
    const session = new SessionManager();

    expect(session.playingBlocked).toBe(false);
    expect(session.playingStateKnown).toBe(false);

    session.playingBlocked = true;
    session.playingStateKnown = true;
    expect(session.playingBlocked).toBe(true);
    expect(session.playingStateKnown).toBe(true);

    session.reset();
    expect(session.playingBlocked).toBe(false);
    expect(session.playingStateKnown).toBe(false);
  });
});
