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
const MAX_CUSTOM_GAME_LENGTH = 128;

/**
 * Steam's 64-bit `CGameID` for non-Steam shortcuts:
 * AppID (bits 0..23) = 0, AppType (bits 24..31) = 2 (`Shortcut`), ModID (bits 32..63) = `0xFFFFFFFF`.
 */
export const NON_STEAM_GAME_ID = (0xffff_ffffn << 32n) | (2n << 24n);

/**
 * Validates and trims an optional custom non-Steam game title (`game_extra_info`).
 * Control characters are checked after trimming leading/trailing whitespace.
 * @throws {SteamClientError} With subsystem `"validation"` if the value is invalid.
 */
export function validateCustomGame(customGame?: string | null): string | undefined {
  if (customGame === undefined || customGame === null) {
    return undefined;
  }
  if (typeof customGame !== "string") {
    throw new SteamClientError("customGame must be a string", "validation");
  }
  const normalized = customGame.trim();
  if (normalized.length === 0) {
    throw new SteamClientError("customGame must be a non-empty string", "validation");
  }
  if (/\p{Cc}/u.test(normalized)) {
    throw new SteamClientError("customGame must not contain control characters", "validation");
  }
  if (normalized.length > MAX_CUSTOM_GAME_LENGTH) {
    throw new SteamClientError(
      `customGame must not exceed ${MAX_CUSTOM_GAME_LENGTH} characters`,
      "validation",
    );
  }
  return normalized;
}

/**
 * Validates, normalizes, and deduplicates an AppID/GameID list, enforcing the 32-game cap
 * (including a slot for a custom non-Steam game when `hasCustomGame` is `true`).
 * @throws {SteamClientError} With subsystem `"validation"` if any ID is invalid or count exceeds 32.
 */
export function validateGameIds(gameId: GameId | GameId[], hasCustomGame = false): bigint[] {
  const gameIds = Array.isArray(gameId) ? gameId : [gameId];
  const deduped = new Set<bigint>();
  for (const id of gameIds) {
    deduped.add(parseGameId(id));
  }
  if (deduped.size + (hasCustomGame ? 1 : 0) > MAX_GAMES_PLAYED) {
    throw new SteamClientError(
      `Cannot play more than ${MAX_GAMES_PLAYED} games simultaneously`,
      "validation",
    );
  }
  return [...deduped];
}

export class GamesPlayedTracker {
  private games = new Map<string, GamesPlayedEntry>();
  private customGameEntry: GamesPlayedEntry | undefined;
  private processIdCounter: number;
  private readonly steamProcessId: number;

  constructor() {
    this.steamProcessId = generateRandomProcessId();
    this.processIdCounter = this.steamProcessId;
  }

  replace(
    gameId: GameId | GameId[],
    steamId: bigint,
    customGame?: string | null,
  ): GamesPlayedEntry[] {
    const normalizedCustomGame = validateCustomGame(customGame);
    const normalizedIds = validateGameIds(gameId, normalizedCustomGame !== undefined);
    const ownerId = steamId64ToSteamId32(steamId);

    // Validate and deduplicate the entire replacement set before mutating active state.
    const next = new Map<string, GamesPlayedEntry>();
    for (const normalized of normalizedIds) {
      const key = normalized.toString();
      // Preserve existing process_id_list so Steam treats retained games as uninterrupted.
      next.set(key, this.games.get(key) ?? this.createEntry(normalized, ownerId));
    }

    let nextCustomGameEntry: GamesPlayedEntry | undefined;
    if (normalizedCustomGame !== undefined) {
      nextCustomGameEntry =
        this.customGameEntry?.game_extra_info === normalizedCustomGame
          ? this.customGameEntry
          : this.createCustomGameEntry(normalizedCustomGame);
    }

    this.games = next;
    this.customGameEntry = nextCustomGameEntry;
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
    const entries = [...this.games.values()].map(cloneEntry);
    if (this.customGameEntry) {
      return [cloneEntry(this.customGameEntry), ...entries];
    }
    return entries;
  }

  /** Returns the currently tracked AppIDs as strings without cloning full game entries. */
  getPlayingGameIds(): string[] {
    return [...this.games.keys()];
  }

  /** Returns the currently tracked custom non-Steam game title, or `null` if none is active. */
  getCustomGame(): string | null {
    return this.customGameEntry?.game_extra_info ?? null;
  }

  clear(): void {
    this.games.clear();
    this.customGameEntry = undefined;
  }

  restore(entries: GamesPlayedEntry[]): void {
    const next = new Map<string, GamesPlayedEntry>();
    let nextCustomGameEntry: GamesPlayedEntry | undefined;
    for (const entry of entries) {
      if (entry.game_id === NON_STEAM_GAME_ID && typeof entry.game_extra_info === "string") {
        nextCustomGameEntry = cloneEntry(entry);
      } else if (entry.game_id !== undefined) {
        next.set(entry.game_id.toString(), cloneEntry(entry));
      }
    }
    this.games = next;
    this.customGameEntry = nextCustomGameEntry;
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

  private createCustomGameEntry(game_extra_info: string): GamesPlayedEntry {
    return {
      game_id: NON_STEAM_GAME_ID,
      game_extra_info,
    };
  }
}

function cloneEntry(entry: GamesPlayedEntry): GamesPlayedEntry {
  return {
    ...entry,
    ...(entry.process_id_list
      ? { process_id_list: entry.process_id_list.map((proc) => ({ ...proc })) }
      : {}),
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

  if (normalized === NON_STEAM_GAME_ID) {
    throw new SteamClientError(
      "NON_STEAM_GAME_ID is reserved for customGame; use options.customGame instead",
      "validation",
    );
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
