/**
 * Unit tests for `GamesPlayedTracker` game ID validation, deduplication, atomic replacement, and state restore.
 */

import { describe, expect, it } from "vitest";
import { GamesPlayedTracker } from "@/steam-client/games-played-tracker";

const STEAM_ID_64 = 76561197960265729n;

const trackedIds = (tracker: GamesPlayedTracker) =>
  tracker.getCurrentlyPlayingGames().map((entry) => entry.game_id);

describe("GamesPlayedTracker", () => {
  it("replaces and untracks games across supported input types", () => {
    const tracker = new GamesPlayedTracker();

    const replaced = tracker.replace([730, "570", 440n], STEAM_ID_64);
    expect(replaced.map((entry) => entry.game_id)).toEqual([730n, 570n, 440n]);
    expect(trackedIds(tracker)).toEqual([730n, 570n, 440n]);
    expect(tracker.getPlayingGameIds()).toEqual(["730", "570", "440"]);
    expect(tracker.getPlayingGameBigInts()).toEqual([730n, 570n, 440n]);

    const single = tracker.replace(730, STEAM_ID_64);
    expect(single.map((entry) => entry.game_id)).toEqual([730n]);

    tracker.replace([730, "570", 440n], STEAM_ID_64);
    const remaining = tracker.untrack(["570", 440n]);
    expect(remaining.map((entry) => entry.game_id)).toEqual([730n]);
    expect(trackedIds(tracker)).toEqual([730n]);
  });

  it("ignores duplicate IDs in replace and missing untracks", () => {
    const tracker = new GamesPlayedTracker();
    const initial = tracker.replace([730, "730", 730n], STEAM_ID_64);
    expect(initial.map((entry) => entry.game_id)).toEqual([730n]);

    const withDuplicate = tracker.replace([730, 570, "570"], STEAM_ID_64);
    expect(withDuplicate.map((entry) => entry.game_id)).toEqual([730n, 570n]);

    const afterMissingUntrack = tracker.untrack([440, 440n]);
    expect(afterMissingUntrack.map((entry) => entry.game_id)).toEqual([730n, 570n]);

    const afterMixedUntrack = tracker.untrack([570, "570", 440]);
    expect(afterMixedUntrack.map((entry) => entry.game_id)).toEqual([730n]);
  });

  it("validates numeric, string, and unknown game IDs", () => {
    const tracker = new GamesPlayedTracker();

    expect(() => tracker.replace(0, STEAM_ID_64)).toThrow("gameId must be positive");
    expect(() => tracker.replace(-1, STEAM_ID_64)).toThrow("gameId must be a positive integer");
    expect(() => tracker.replace(Number.MAX_SAFE_INTEGER + 1, STEAM_ID_64)).toThrow(
      "gameId must be a positive integer within safe range",
    );
    expect(() => tracker.replace("  ", STEAM_ID_64)).toThrow(
      "gameId string must contain only digits",
    );
    expect(() => tracker.replace("abc", STEAM_ID_64)).toThrow(
      "gameId string must contain only digits",
    );
    expect(() => tracker.replace({} as never, STEAM_ID_64)).toThrow("Invalid gameId type");
    expect(() => tracker.replace(0xffff_ffff_ffff_ffffn + 1n, STEAM_ID_64)).toThrow(
      "gameId exceeds uint64 maximum",
    );
  });

  it("validates SteamID input boundaries and extracts accountId via bitmask", () => {
    const tracker = new GamesPlayedTracker();

    // Non-desktop instance (e.g. Web = 4) still extracts correct SteamID32 account ID
    const nonDesktopSteamId = (1n << 56n) | (1n << 52n) | (4n << 32n) | 123456n;
    const [entry] = tracker.replace(730, nonDesktopSteamId);
    expect(entry?.owner_id).toBe(123456);

    expect(() => tracker.replace(570, 0n)).toThrow("Invalid SteamID64: out of range");
    expect(() => tracker.replace(570, 76561197960265728n)).toThrow(
      "Invalid SteamID64: account ID is zero",
    );
    expect(() => tracker.replace(570, "not-a-bigint" as never)).toThrow("Input must be a bigint");
  });

  it("enforces Steam's 32 concurrent games limit atomically", () => {
    const tracker = new GamesPlayedTracker();
    const ids = Array.from({ length: 32 }, (_, i) => i + 1);
    expect(tracker.replace(ids, STEAM_ID_64)).toHaveLength(32);

    // Duplicates are ignored and do not exceed the cap
    expect(tracker.replace([...ids, 1, 2], STEAM_ID_64)).toHaveLength(32);

    // Exceeding 32 unique games fails without mutating existing tracked games
    expect(() => tracker.replace([...ids, 33], STEAM_ID_64)).toThrow(
      "Cannot play more than 32 games simultaneously",
    );
    expect(trackedIds(tracker)).toHaveLength(32);
    expect(trackedIds(tracker)).not.toContain(33n);
  });

  it("preserves process_id_list for retained games and supports clear/restore", () => {
    const tracker = new GamesPlayedTracker();
    const initial = tracker.replace([730, 570], STEAM_ID_64);
    const retainedProcessList = initial.find((entry) => entry.game_id === 570n)?.process_id_list;

    const replaced = tracker.replace([570, "570", 440], STEAM_ID_64);
    expect(replaced.map((entry) => entry.game_id)).toEqual([570n, 440n]);
    expect(replaced.find((entry) => entry.game_id === 570n)?.process_id_list).toEqual(
      retainedProcessList,
    );

    // Invalid ID leaves existing tracked set unchanged
    expect(() => tracker.replace([730, 0], STEAM_ID_64)).toThrow("gameId must be positive");
    expect(trackedIds(tracker)).toEqual([570n, 440n]);

    // Clear removes all entries and restore brings back cloned snapshot
    tracker.clear();
    expect(trackedIds(tracker)).toEqual([]);

    tracker.restore(replaced);
    expect(trackedIds(tracker)).toEqual([570n, 440n]);

    // Empty array clears all tracked games
    expect(tracker.replace([], STEAM_ID_64)).toEqual([]);
    expect(trackedIds(tracker)).toEqual([]);
  });
});
