/**
 * Unit tests for `steam-protocol` `SessionManager` write-once `steamId`/`clientId` and login state rules.
 */

import { describe, expect, it } from "vitest";
import { SessionManager } from "@/steam-protocol/session-manager";

describe("steam-protocol SessionManager", () => {
  it("allows updating steamId before login and locks it once logged in", () => {
    const session = new SessionManager();

    expect(session.getSteamId()).toEqual(0n);
    session.setSteamId(undefined);
    expect(session.getSteamId()).toEqual(0n);

    session.setSteamId(0n);
    expect(session.getSteamId()).toEqual(0n);

    session.setSteamId(76561197960265729n);
    expect(session.getSteamId().toString()).toBe("76561197960265729");

    // Pre-login update is permitted (e.g., retrying after a failed logon)
    session.setSteamId(76561197960265730n);
    expect(session.getSteamId().toString()).toBe("76561197960265730");

    // Once logged in, steamId is immutable
    session.setLoggedIn(true);
    session.setSteamId(76561197960265731n);
    expect(session.getSteamId().toString()).toBe("76561197960265730");
  });

  it("accepts decoded bigint steamId values", () => {
    const session = new SessionManager();

    session.setSteamId(76561197960265729n);

    expect(session.getSteamId().toString()).toBe("76561197960265729");
  });

  it("allows updating clientId before login and locks it once logged in", () => {
    const session = new SessionManager();

    session.setClientId(undefined);
    expect(session.getClientId()).toBe(0);

    session.setClientId(0);
    expect(session.getClientId()).toBe(0);

    session.setClientId(100);
    expect(session.getClientId()).toBe(100);

    // Pre-login update is permitted
    session.setClientId(200);
    expect(session.getClientId()).toBe(200);

    // Once logged in, clientId is immutable
    session.setLoggedIn(true);
    session.setClientId(300);
    expect(session.getClientId()).toBe(200);
  });

  it("tracks login state and resets on cleanup", () => {
    const session = new SessionManager();
    session.setSteamId(76561197960265729n);
    session.setClientId(123);
    session.setLoggedIn(true);

    expect(session.isLoggedIn()).toBe(true);
    expect(session.getSession()).toEqual({
      steamId: 76561197960265729n,
      clientId: 123,
      isLoggedIn: true,
    });

    session.cleanUp();

    expect(session.getSession()).toEqual({
      steamId: 0n,
      clientId: 0,
      isLoggedIn: false,
    });
  });
});
