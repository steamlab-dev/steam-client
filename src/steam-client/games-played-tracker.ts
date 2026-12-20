/**
 * Tracks active AppIDs/non-Steam games played on the session and formats `CMsgClientGamesPlayed` payloads.
 */

import type { SteamProtos } from "@/common/steam-language";
import type { GameId } from "@/steam-client/types";

type GamesPlayedEntry = NonNullable<SteamProtos["CMsgClientGamesPlayed"]["games_played"]>[number];

const MAX_UINT32 = 0xffff_ffffn;
const MAX_UINT64 = 0xffff_ffff_ffff_ffffn;
const MAX_GAMES_PLAYED = 32;

export class GamesPlayedTracker {
  private games = new Map<string, GamesPlayedEntry>();
  private processIdCounter: number;
  private readonly steamProcessId: number;

  constructor() {
    this.steamProcessId = generateRandomProcessId();
    this.processIdCounter = this.steamProcessId;
  }

  replace(gameId: GameId | GameId[], steamId: bigint): GamesPlayedEntry[] {
    const gameIds = Array.isArray(gameId) ? gameId : [gameId];
    const ownerId = steamId64ToSteamId32(steamId);

    // Validate and deduplicate the entire replacement set before mutating active state.
    const next = new Map<string, GamesPlayedEntry>();
    for (const id of gameIds) {
      const normalized = parseGameId(id);
      const key = normalized.toString();
      if (next.has(key)) {
        continue;
      }

      // Preserve existing process_id_list so Steam treats retained games as uninterrupted.
      next.set(key, this.games.get(key) ?? this.createEntry(normalized, ownerId));
    }

    if (next.size > MAX_GAMES_PLAYED) {
      throw new Error(`Cannot play more than ${MAX_GAMES_PLAYED} games simultaneously`);
    }

    this.games = next;
    return this.getCurrentlyPlayingGames();
  }

  untrack(gameId: GameId | GameId[]): GamesPlayedEntry[] {
    const gameIds = Array.isArray(gameId) ? gameId : [gameId];

    // Validate every ID before removing anything so partial failures never mutate state.
    const keysToRemove: string[] = [];
    for (const id of gameIds) {
      const key = parseGameId(id).toString();
      if (this.games.has(key)) {
        keysToRemove.push(key);
      }
    }

    for (const key of keysToRemove) {
      this.games.delete(key);
    }

    return this.getCurrentlyPlayingGames();
  }

  getCurrentlyPlayingGames(): GamesPlayedEntry[] {
    return [...this.games.values()].map(cloneEntry);
  }

  clear(): void {
    this.games.clear();
  }

  restore(entries: GamesPlayedEntry[]): void {
    const next = new Map<string, GamesPlayedEntry>();
    for (const entry of entries) {
      if (entry.game_id !== undefined) {
        next.set(entry.game_id.toString(), cloneEntry(entry));
      }
    }
    this.games = next;
  }

  private createEntry(game_id: bigint, owner_id: number): GamesPlayedEntry {
    this.processIdCounter = (this.processIdCounter + 4) >>> 0;
    return {
      game_id,
      owner_id,
      process_id_list: [
        {
          process_id: this.processIdCounter,
          process_id_parent: this.steamProcessId,
          parent_is_steam: true,
        },
      ],
    };
  }
}

function cloneEntry(entry: GamesPlayedEntry): GamesPlayedEntry {
  return {
    ...entry,
    process_id_list: entry.process_id_list?.map((proc) => ({ ...proc })),
  };
}

function generateRandomProcessId(): number {
  const randomPid = Math.floor(Math.random() * 1001) + 1000;
  // Round to a multiple of 4 to match Windows PID conventions.
  return Math.floor(randomPid / 4) * 4;
}

function parseGameId(gameId: GameId): bigint {
  let normalized: bigint;

  if (typeof gameId === "bigint") {
    normalized = gameId;
  } else if (typeof gameId === "number") {
    if (!Number.isInteger(gameId) || gameId < 0 || gameId > Number.MAX_SAFE_INTEGER) {
      throw new Error("gameId must be a positive integer within safe range");
    }
    normalized = BigInt(gameId);
  } else if (typeof gameId === "string") {
    const trimmed = gameId.trim();
    if (!trimmed || !/^\d+$/.test(trimmed)) {
      throw new Error("gameId string must contain only digits");
    }
    normalized = BigInt(trimmed);
  } else {
    throw new Error("Invalid gameId type - must be bigint, number, or string");
  }

  if (normalized <= 0n) {
    throw new Error("gameId must be positive");
  }

  if (normalized > MAX_UINT64) {
    throw new Error("gameId exceeds uint64 maximum");
  }

  return normalized;
}

function steamId64ToSteamId32(steamId64: bigint): number {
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
