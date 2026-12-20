/**
 * Tracks active AppIDs/non-Steam games played on the session and formats `CMsgClientGamesPlayed` payloads.
 */

import type { SteamProtos } from "@/common/steam-language";

type GameIdInput = bigint | number | string;
type GamesPlayedEntry = NonNullable<SteamProtos["CMsgClientGamesPlayed"]["games_played"]>[number];
type ProcessInfo = NonNullable<GamesPlayedEntry["process_id_list"]>[number];

const MAX_UINT32 = 0xffff_ffffn;
const MAX_UINT64 = 0xffff_ffff_ffff_ffffn;
const MAX_GAMES_PLAYED = 32;

class GamesPlayedTracker {
  private readonly gamesPlayedTracker = new Map<string, GamesPlayedEntry>();
  private processIdCounter: number;
  private readonly steamProcessId: number;

  constructor() {
    this.steamProcessId = this.generateRandomProcessId();
    this.processIdCounter = this.steamProcessId;
  }

  track(gameId: GameIdInput | GameIdInput[], steamId: bigint): GamesPlayedEntry[] {
    const gameIds = Array.isArray(gameId) ? gameId : [gameId];
    const ownerId = this.steamId64ToSteamId32(steamId);

    // Validate entire batch atomically before mutating state; ignore duplicates.
    const validatedIds: bigint[] = [];
    const seenInBatch = new Set<string>();
    for (const id of gameIds) {
      const gameIdAsLong = this.getGameIdAsLong(id);
      const keyString = gameIdAsLong.toString();

      if (this.gamesPlayedTracker.has(keyString) || seenInBatch.has(keyString)) {
        continue;
      }

      seenInBatch.add(keyString);
      validatedIds.push(gameIdAsLong);
    }

    if (this.gamesPlayedTracker.size + validatedIds.length > MAX_GAMES_PLAYED) {
      throw new Error(`Cannot play more than ${MAX_GAMES_PLAYED} games simultaneously`);
    }

    for (const gameIdAsLong of validatedIds) {
      this.addToTracker(gameIdAsLong, ownerId);
    }

    return this.getCurrentlyPlayingGames();
  }

  untrack(gameId: GameIdInput | GameIdInput[]): GamesPlayedEntry[] {
    const gameIds = Array.isArray(gameId) ? gameId : [gameId];

    // Validate entire batch atomically before mutating state; ignore untracked or duplicate IDs.
    const keysToRemove: string[] = [];
    const seenInBatch = new Set<string>();
    for (const id of gameIds) {
      const gameIdAsLong = this.getGameIdAsLong(id);
      const keyString = gameIdAsLong.toString();

      if (!this.gamesPlayedTracker.has(keyString) || seenInBatch.has(keyString)) {
        continue;
      }

      seenInBatch.add(keyString);
      keysToRemove.push(keyString);
    }

    for (const keyString of keysToRemove) {
      this.gamesPlayedTracker.delete(keyString);
    }

    return this.getCurrentlyPlayingGames();
  }

  isPlaying(gameId: GameIdInput): boolean {
    const gameIdAsLong = this.getGameIdAsLong(gameId);
    return this.gamesPlayedTracker.has(gameIdAsLong.toString());
  }

  getCurrentlyPlayingGames(): GamesPlayedEntry[] {
    return [...this.gamesPlayedTracker.values()].map((entry) => ({
      ...entry,
      process_id_list: entry.process_id_list?.map((proc) => ({ ...proc })),
    }));
  }

  getGameCount(): number {
    return this.gamesPlayedTracker.size;
  }

  clear(): void {
    this.gamesPlayedTracker.clear();
  }

  restore(entries: GamesPlayedEntry[]): void {
    this.gamesPlayedTracker.clear();
    for (const entry of entries) {
      if (entry.game_id !== undefined) {
        this.gamesPlayedTracker.set(entry.game_id.toString(), {
          ...entry,
          process_id_list: entry.process_id_list?.map((proc) => ({ ...proc })),
        });
      }
    }
  }

  private addToTracker(game_id: bigint, owner_id: number) {
    const process_id = this.getNextProcessId();

    const process_id_list: ProcessInfo[] = [
      {
        process_id,
        process_id_parent: this.steamProcessId,
        parent_is_steam: true,
      },
    ];

    const gamePlayed: GamesPlayedEntry = {
      game_id,
      owner_id,
      process_id_list,
    };

    this.gamesPlayedTracker.set(game_id.toString(), gamePlayed);
  }

  private getNextProcessId() {
    this.processIdCounter = (this.processIdCounter + 4) >>> 0;
    return this.processIdCounter;
  }

  private generateRandomProcessId(): number {
    const min = 1000;
    const max = 2000;

    // Generate random number in range
    const randomPid = Math.floor(Math.random() * (max - min + 1)) + min;

    // Ensures the result is a multiple of 4 (like Windows PIDs)
    return Math.floor(randomPid / 4) * 4;
  }

  private getGameIdAsLong(gameId: GameIdInput): bigint {
    try {
      let normalizedGameId: bigint;

      if (typeof gameId === "bigint") {
        normalizedGameId = gameId;
      } else if (typeof gameId === "number") {
        if (!Number.isInteger(gameId) || gameId < 0 || gameId > Number.MAX_SAFE_INTEGER) {
          throw new Error("gameId must be a positive integer within safe range");
        }
        normalizedGameId = BigInt(gameId);
      } else if (typeof gameId === "string") {
        const trimmed = gameId.trim();
        if (!trimmed || !/^\d+$/.test(trimmed)) {
          throw new Error("gameId string must contain only digits");
        }
        normalizedGameId = BigInt(trimmed);
      } else {
        throw new Error("Invalid gameId type - must be bigint, number, or string");
      }

      if (normalizedGameId <= 0n) {
        throw new Error("gameId must be positive");
      }

      if (normalizedGameId > MAX_UINT64) {
        throw new Error("gameId exceeds uint64 maximum");
      }

      return normalizedGameId;
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("gameId")) {
        throw error;
      }
      throw new Error(
        `Invalid gameId: ${gameId} - ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  }

  private steamId64ToSteamId32(steamId64: bigint): number {
    if (typeof steamId64 !== "bigint") {
      throw new Error("Input must be a bigint");
    }

    if (steamId64 <= 0n || steamId64 > MAX_UINT64) {
      throw new Error("Invalid SteamID64: out of range");
    }

    const accountId = Number(steamId64 & MAX_UINT32);
    if (accountId === 0) {
      throw new Error("Invalid SteamID64: account ID is zero");
    }

    return accountId;
  }
}

export { GamesPlayedTracker };
