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

  it("validates SteamID input boundaries", () => {
    const tracker = new GamesPlayedTracker();
    const belowBase = 76561197960265727n;
    const tooLarge = 76561197960265728n + 0xffff_ffffn + 1n;

    expect(() => tracker.track(730, belowBase)).toThrow("Invalid SteamID64: too small");
    expect(() => tracker.track(730, tooLarge)).toThrow(
      "Resulting SteamID32 exceeds uint32 maximum",
    );
    expect(() => tracker.track(730, "not-a-bigint" as never)).toThrow("Input must be a bigint");
  });
});
