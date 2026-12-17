/**
 * Unit tests for `steam-client` `SessionManager` `playingBlocked` state tracking.
 */

import { describe, expect, it } from "vitest";
import { SessionManager } from "@/steam-client/session-manager";

describe("steam-client SessionManager", () => {
  it("updates and exposes blocked state", () => {
    const session = new SessionManager();

    expect(session.playingBlocked).toBe(true);

    session.playingBlocked = false;
    expect(session.playingBlocked).toBe(false);
  });
});
