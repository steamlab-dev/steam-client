/**
 * Unit tests for `GamesPlayedTracker` game ID validation, deduplication, and payload generation.
 */

import { describe, expect, it } from "vitest";
import { GamesPlayedTracker } from "@/steam-client/games-played-tracker";

const STEAM_ID_64 = 76561197960265729n;

describe("GamesPlayedTracker", () => {
  it("tracks and untracks games across supported input types", () => {
    const tracker = new GamesPlayedTracker();

    const tracked = tracker.track([730, "570", 440n], STEAM_ID_64);
    expect(tracked).toHaveLength(3);
    expect(tracker.getGameCount()).toBe(3);
    expect(tracker.isPlaying(730)).toBe(true);
    expect(tracker.isPlaying("570")).toBe(true);
    expect(tracker.isPlaying(440n)).toBe(true);

    const remaining = tracker.untrack(["570", 440n]);
    expect(remaining).toHaveLength(1);
    expect(tracker.isPlaying(730)).toBe(true);
    expect(tracker.isPlaying("570")).toBe(false);
  });

  it("ignores duplicate tracking and missing untracks", () => {
    const tracker = new GamesPlayedTracker();
    const initial = tracker.track([730, "730", 730n], STEAM_ID_64);
    expect(initial).toHaveLength(1);
    expect(tracker.getGameCount()).toBe(1);

    const withDuplicate = tracker.track([730, 570, "570"], STEAM_ID_64);
    expect(withDuplicate).toHaveLength(2);
    expect(tracker.isPlaying(730)).toBe(true);
    expect(tracker.isPlaying(570)).toBe(true);

    const afterMissingUntrack = tracker.untrack([440, 440n]);
    expect(afterMissingUntrack).toHaveLength(2);
    expect(tracker.isPlaying(730)).toBe(true);
    expect(tracker.isPlaying(570)).toBe(true);

    const afterMixedUntrack = tracker.untrack([570, "570", 440]);
    expect(afterMixedUntrack).toHaveLength(1);
    expect(tracker.isPlaying(730)).toBe(true);
    expect(tracker.isPlaying(570)).toBe(false);
  });

  it("validates numeric and string game IDs", () => {
    const tracker = new GamesPlayedTracker();

    expect(() => tracker.track(0, STEAM_ID_64)).toThrow("gameId must be positive");
    expect(() => tracker.track(-1, STEAM_ID_64)).toThrow("gameId must be a positive integer");
    expect(() => tracker.track(Number.MAX_SAFE_INTEGER + 1, STEAM_ID_64)).toThrow(
      "gameId must be a positive integer within safe range",
    );
    expect(() => tracker.track("  ", STEAM_ID_64)).toThrow(
      "gameId string must contain only digits",
    );
    expect(() => tracker.track("abc", STEAM_ID_64)).toThrow(
      "gameId string must contain only digits",
    );
  });

  it("wraps non-gameId errors from invalid input types", () => {
    const tracker = new GamesPlayedTracker();

    expect(() => tracker.track({} as never, STEAM_ID_64)).toThrow("Invalid gameId:");
    expect(() => tracker.track({} as never, STEAM_ID_64)).toThrow("Invalid gameId type");
  });

  it("validates SteamID input boundaries and extracts accountId via bitmask", () => {
    const tracker = new GamesPlayedTracker();

    // Non-desktop instance (e.g. Web = 4) still extracts correct SteamID32 account ID
    const nonDesktopSteamId = (1n << 56n) | (1n << 52n) | (4n << 32n) | 123456n;
    const [entry] = tracker.track(730, nonDesktopSteamId);
    expect(entry?.owner_id).toBe(123456);

    expect(() => tracker.track(570, 0n)).toThrow("Invalid SteamID64: out of range");
    expect(() => tracker.track(570, 76561197960265728n)).toThrow(
      "Invalid SteamID64: account ID is zero",
    );
    expect(() => tracker.track(570, "not-a-bigint" as never)).toThrow("Input must be a bigint");
  });

  it("enforces Steam's 32 concurrent games limit atomically", () => {
    const tracker = new GamesPlayedTracker();
    const ids = Array.from({ length: 32 }, (_, i) => i + 1);
    expect(tracker.track(ids, STEAM_ID_64)).toHaveLength(32);

    // Duplicates are ignored and do not exceed the cap
    expect(tracker.track([1, 2], STEAM_ID_64)).toHaveLength(32);

    // Adding a 33rd unique game fails without mutating existing tracked games
    expect(() => tracker.track(33, STEAM_ID_64)).toThrow(
      "Cannot play more than 32 games simultaneously",
    );
    expect(tracker.getGameCount()).toBe(32);
    expect(tracker.isPlaying(33)).toBe(false);
  });
});
