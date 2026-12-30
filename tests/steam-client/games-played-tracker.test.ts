/**
 * Unit tests for `GamesPlayedTracker` game ID validation, deduplication, atomic replacement, and state restore.
 */

import { describe, expect, it } from "vitest";
import { SteamClientError } from "@/steam-client/error";
import {
  GamesPlayedTracker,
  NON_STEAM_GAME_ID,
  validateCustomGame,
  validateGameIds,
} from "@/steam-client/games-played-tracker";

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

  describe("customGame", () => {
    it("supports standalone custom game titles and trims surrounding whitespace", () => {
      const tracker = new GamesPlayedTracker();

      expect(NON_STEAM_GAME_ID).toBe((0xffff_ffffn << 32n) | (2n << 24n));
      expect(NON_STEAM_GAME_ID).toBe(18446744069448138752n);

      const entries = tracker.replace([], STEAM_ID_64, "  AFK — DM on Discord  ");
      expect(tracker.getCustomGame()).toBe("AFK — DM on Discord");
      expect(tracker.getPlayingGameIds()).toEqual([]);
      expect(entries).toHaveLength(1);
      expect(entries[0]).toStrictEqual({
        game_id: NON_STEAM_GAME_ID,
        game_extra_info: "AFK — DM on Discord",
      });
      expect("owner_id" in (entries[0] ?? {})).toBe(false);
      expect("process_id_list" in (entries[0] ?? {})).toBe(false);
    });

    it("places custom game first ahead of Steam AppIDs and excludes it from getPlayingGameIds", () => {
      const tracker = new GamesPlayedTracker();

      const entries = tracker.replace([730, 570], STEAM_ID_64, "AFK — DM on Discord");
      expect(entries.map((entry) => entry.game_id)).toEqual([NON_STEAM_GAME_ID, 730n, 570n]);
      expect(entries[0]?.game_extra_info).toBe("AFK — DM on Discord");
      expect(tracker.getPlayingGameIds()).toEqual(["730", "570"]);
      expect(tracker.getCustomGame()).toBe("AFK — DM on Discord");
    });

    it("omits owner_id and process_id_list on custom entries while retaining them on Steam AppIDs", () => {
      const tracker = new GamesPlayedTracker();

      const first = tracker.replace([730], STEAM_ID_64, "Custom One");
      expect(first[0]).toStrictEqual({
        game_id: NON_STEAM_GAME_ID,
        game_extra_info: "Custom One",
      });
      const steamPidList = first.find((entry) => entry.game_id === 730n)?.process_id_list;
      expect(steamPidList).toHaveLength(1);

      const changed = tracker.replace([730], STEAM_ID_64, "Custom Two");
      expect(changed[0]).toStrictEqual({
        game_id: NON_STEAM_GAME_ID,
        game_extra_info: "Custom Two",
      });
      expect(changed.find((entry) => entry.game_id === 730n)?.owner_id).toBe(
        Number(STEAM_ID_64 & 0xffff_ffffn),
      );
      expect(changed.find((entry) => entry.game_id === 730n)?.process_id_list).toEqual(
        steamPidList,
      );
    });

    it("enforces the combined 32-entry cap with customGame atomically", () => {
      const tracker = new GamesPlayedTracker();
      const thirtyOneIds = Array.from({ length: 31 }, (_, i) => i + 1);
      const thirtyTwoIds = Array.from({ length: 32 }, (_, i) => i + 1);

      const entries = tracker.replace(thirtyOneIds, STEAM_ID_64, "Custom");
      expect(entries).toHaveLength(32);
      expect(tracker.getPlayingGameIds()).toHaveLength(31);
      expect(tracker.getCustomGame()).toBe("Custom");

      expect(() => validateGameIds(thirtyTwoIds, true)).toThrow(SteamClientError);
      try {
        tracker.replace(thirtyTwoIds, STEAM_ID_64, "Overflow");
        throw new Error("Expected replace to throw");
      } catch (err) {
        expect(err).toBeInstanceOf(SteamClientError);
        expect(err).toMatchObject({
          subsystem: "validation",
          message: "Cannot play more than 32 games simultaneously",
        });
      }

      // Existing state remains untouched after validation error
      expect(tracker.getPlayingGameIds()).toHaveLength(31);
      expect(tracker.getCustomGame()).toBe("Custom");
    });

    it("validates customGame titles and checks control chars after trimming", () => {
      expect(validateCustomGame(undefined)).toBeUndefined();
      expect(validateCustomGame(null)).toBeUndefined();
      expect(validateCustomGame("\t AFK \n")).toBe("AFK");

      const maxTitle = "a".repeat(128);
      expect(validateCustomGame(maxTitle)).toBe(maxTitle);

      const invalidCases = [
        { input: "", message: "customGame must be a non-empty string" },
        { input: "   ", message: "customGame must be a non-empty string" },
        { input: "\t\n", message: "customGame must be a non-empty string" },
        { input: "AFK\x00", message: "customGame must not contain control characters" },
        { input: "AFK\nLine2", message: "customGame must not contain control characters" },
        { input: "AFK\tTab", message: "customGame must not contain control characters" },
        { input: "\x1b[31mRed", message: "customGame must not contain control characters" },
        { input: "a".repeat(129), message: "customGame must not exceed 128 characters" },
        { input: 123 as never, message: "customGame must be a string" },
      ];

      for (const { input, message } of invalidCases) {
        expect(() => validateCustomGame(input)).toThrow(message);
        try {
          validateCustomGame(input);
        } catch (err) {
          expect(err).toBeInstanceOf(SteamClientError);
          expect(err).toMatchObject({ subsystem: "validation" });
        }
      }
    });

    it("preserves customGame on untrack and atomically clears/restores snapshots", () => {
      const tracker = new GamesPlayedTracker();
      const snapshot = tracker.replace([730, 570], STEAM_ID_64, "AFK");

      const afterUntrack = tracker.untrack(730);
      expect(afterUntrack.map((entry) => entry.game_id)).toEqual([NON_STEAM_GAME_ID, 570n]);
      expect(tracker.getCustomGame()).toBe("AFK");
      expect(tracker.getPlayingGameIds()).toEqual(["570"]);

      tracker.clear();
      expect(tracker.getCustomGame()).toBeNull();
      expect(tracker.getPlayingGameIds()).toEqual([]);

      tracker.restore(snapshot);
      expect(tracker.getCustomGame()).toBe("AFK");
      expect(tracker.getPlayingGameIds()).toEqual(["730", "570"]);
      expect(tracker.getCurrentlyPlayingGames()[0]?.game_id).toBe(NON_STEAM_GAME_ID);

      // Restoring an AppID-only snapshot clears customGame
      const appOnlySnapshot = tracker.replace([730], STEAM_ID_64, null);
      expect(tracker.getCustomGame()).toBeNull();
      tracker.replace([730], STEAM_ID_64, "Restored Out");
      tracker.restore(appOnlySnapshot);
      expect(tracker.getCustomGame()).toBeNull();
      expect(tracker.getPlayingGameIds()).toEqual(["730"]);
    });

    it("rejects NON_STEAM_GAME_ID passed directly as a gameId without mutating state", () => {
      const tracker = new GamesPlayedTracker();
      tracker.replace([730], STEAM_ID_64, "AFK");

      for (const id of [NON_STEAM_GAME_ID, NON_STEAM_GAME_ID.toString()]) {
        expect(() => validateGameIds(id)).toThrow(
          "NON_STEAM_GAME_ID is reserved for customGame; use options.customGame instead",
        );
        expect(() => tracker.replace([id], STEAM_ID_64)).toThrow(SteamClientError);
        expect(() => tracker.untrack(id)).toThrow(SteamClientError);
      }

      // Existing state remains untouched
      expect(tracker.getPlayingGameIds()).toEqual(["730"]);
      expect(tracker.getCustomGame()).toBe("AFK");
    });
  });
});
