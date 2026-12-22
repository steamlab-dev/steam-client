/**
 * Tracks active Steam AppIDs/GameIDs played on the session and formats `CMsgClientGamesPlayed` payloads.
 */

import type { SteamProtos } from "@/common/steam-language";
import { SteamClientError } from "@/steam-client/error";
import type { GameId } from "@/steam-client/types";

type GamesPlayedEntry = NonNullable<SteamProtos["CMsgClientGamesPlayed"]["games_played"]>[number];

const MAX_UINT32 = 0xffff_ffffn;
const MAX_UINT64 = 0xffff_ffff_ffff_ffffn;
const MAX_GAMES_PLAYED = 32;

/**
 * Validates, normalizes, and deduplicates an AppID/GameID list, enforcing the 32-game cap.
 * @throws {SteamClientError} With subsystem `"validation"` if any ID is invalid or count exceeds 32.
 */
export function validateGameIds(gameId: GameId | GameId[]): bigint[] {
  const gameIds = Array.isArray(gameId) ? gameId : [gameId];
  const deduped = new Set<bigint>();
  for (const id of gameIds) {
    deduped.add(parseGameId(id));
  }
  if (deduped.size > MAX_GAMES_PLAYED) {
    throw new SteamClientError(
      `Cannot play more than ${MAX_GAMES_PLAYED} games simultaneously`,
      "validation",
    );
  }
  return [...deduped];
}

export class GamesPlayedTracker {
  private games = new Map<string, GamesPlayedEntry>();
  private processIdCounter: number;
  private readonly steamProcessId: number;

  constructor() {
    this.steamProcessId = generateRandomProcessId();
    this.processIdCounter = this.steamProcessId;
  }

  replace(gameId: GameId | GameId[], steamId: bigint): GamesPlayedEntry[] {
    const normalizedIds = validateGameIds(gameId);
    const ownerId = steamId64ToSteamId32(steamId);

    // Validate and deduplicate the entire replacement set before mutating active state.
    const next = new Map<string, GamesPlayedEntry>();
    for (const normalized of normalizedIds) {
      const key = normalized.toString();
      // Preserve existing process_id_list so Steam treats retained games as uninterrupted.
      next.set(key, this.games.get(key) ?? this.createEntry(normalized, ownerId));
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

  /** Returns the currently tracked AppIDs as strings without cloning full game entries. */
  getPlayingGameIds(): string[] {
    return [...this.games.keys()];
  }

  /** Returns the currently tracked AppIDs as bigints without cloning full game entries. */
  getPlayingGameBigInts(): bigint[] {
    const ids: bigint[] = [];
    for (const entry of this.games.values()) {
      if (typeof entry.game_id === "bigint") {
        ids.push(entry.game_id);
      }
    }
    return ids;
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
      throw new SteamClientError(
        "gameId must be a positive integer within safe range",
        "validation",
      );
    }
    normalized = BigInt(gameId);
  } else if (typeof gameId === "string") {
    const trimmed = gameId.trim();
    if (!trimmed || !/^\d+$/.test(trimmed)) {
      throw new SteamClientError("gameId string must contain only digits", "validation");
    }
    normalized = BigInt(trimmed);
  } else {
    throw new SteamClientError(
      "Invalid gameId type - must be bigint, number, or string",
      "validation",
    );
  }

  if (normalized <= 0n) {
    throw new SteamClientError("gameId must be positive", "validation");
  }

  if (normalized > MAX_UINT64) {
    throw new SteamClientError("gameId exceeds uint64 maximum", "validation");
  }

  return normalized;
}

function steamId64ToSteamId32(steamId64: bigint): number {
  if (typeof steamId64 !== "bigint") {
    throw new SteamClientError("Input must be a bigint", "validation");
  }

  if (steamId64 <= 0n || steamId64 > MAX_UINT64) {
    throw new SteamClientError("Invalid SteamID64: out of range", "validation");
  }

  const accountId = Number(steamId64 & MAX_UINT32);
  if (accountId === 0) {
    throw new SteamClientError("Invalid SteamID64: account ID is zero", "validation");
  }

  return accountId;
}
