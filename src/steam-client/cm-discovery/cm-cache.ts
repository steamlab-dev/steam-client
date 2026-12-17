/**
 * Bounded per-network-scope (direct or proxy) cache of ranked Steam CM servers with failure-quarantine tracking.
 */

import { randomInt } from "node:crypto";
import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import type { PickRandomOptions } from "./types";

const MAX_CACHED_SERVERS = 20;
const HEALTHY_CANDIDATE_POOL = 5;
const DEFAULT_MAX_SCOPES = 1000;
const DEFAULT_FAILURE_COOLDOWN_MS = 30_000;
const MAX_FAILURE_COOLDOWN_MS = 300_000;

interface CachedScopeEntry {
  servers: SteamCMServer[];
  updatedAt: number;
}

interface HealthEntry {
  failures: number;
  quarantinedUntil: number;
}

export const toScopeKey = (proxy?: ProxyConfiguration): string => {
  if (!proxy) {
    return "direct";
  }
  const userPart = proxy.username ? `${encodeURIComponent(proxy.username)}@` : "";
  return `${proxy.protocol}://${userPart}${proxy.host}:${proxy.port}`;
};

const toServerKey = (server: SteamCMServer): string => `${server.host}:${server.port}`;

const toHealthKey = (scopeKey: string, server: SteamCMServer): string =>
  `${scopeKey}|${toServerKey(server)}`;

/**
 * Bounded LRU in-memory cache storing up to 20 ranked Steam CM servers per network scope
 * (direct or proxy), with per-scope server health/quarantine tracking and freshness timestamps.
 */
export class CMServerCache {
  private readonly scopes = new Map<string, CachedScopeEntry>();
  private readonly health = new Map<string, HealthEntry>();
  private readonly maxScopes: number;
  private readonly maxHealthEntries: number;

  constructor(maxScopes: number = DEFAULT_MAX_SCOPES) {
    this.maxScopes = Math.max(1, maxScopes);
    this.maxHealthEntries = this.maxScopes * MAX_CACHED_SERVERS;
  }

  public update(
    servers: readonly SteamCMServer[],
    proxy?: ProxyConfiguration,
    now: number = Date.now(),
  ): SteamCMServer[] {
    const deduped: SteamCMServer[] = [];
    const seen = new Set<string>();

    for (const server of servers) {
      if (
        !server.host ||
        !Number.isInteger(server.port) ||
        server.port < 1 ||
        server.port > 65535
      ) {
        continue;
      }
      const key = toServerKey(server);
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);
      deduped.push({ host: server.host, port: server.port });
      if (deduped.length >= MAX_CACHED_SERVERS) {
        break;
      }
    }

    const scopeKey = toScopeKey(proxy);
    if (deduped.length > 0) {
      if (this.scopes.has(scopeKey)) {
        this.scopes.delete(scopeKey);
      } else if (this.scopes.size >= this.maxScopes) {
        const oldestKey = this.scopes.keys().next().value;
        if (oldestKey !== undefined) {
          this.deleteScope(oldestKey);
        }
      }
      this.scopes.set(scopeKey, { servers: deduped, updatedAt: now });
    }

    return deduped.map((server) => ({ ...server }));
  }

  public getServers(proxy?: ProxyConfiguration): SteamCMServer[] {
    const cached = this.touch(toScopeKey(proxy));
    if (!cached) {
      return [];
    }
    return cached.servers.map((server) => ({ ...server }));
  }

  public hasServers(proxy?: ProxyConfiguration): boolean {
    const cached = this.scopes.get(toScopeKey(proxy));
    return cached !== undefined && cached.servers.length > 0;
  }

  public isFresh(
    proxy: ProxyConfiguration | undefined,
    ttlMs: number,
    now: number = Date.now(),
  ): boolean {
    const cached = this.scopes.get(toScopeKey(proxy));
    if (!cached || cached.servers.length === 0) {
      return false;
    }
    return now - cached.updatedAt < ttlMs;
  }

  /**
   * Picks one of the top-5 healthy (non-quarantined) cached CM servers uniformly at random.
   * When `allowQuarantined` is true and no healthy server is available, falls back to the
   * cached list (still respecting `exclude`).
   */
  public pickRandom(
    proxy?: ProxyConfiguration,
    options?: PickRandomOptions,
  ): SteamCMServer | undefined {
    const scopeKey = toScopeKey(proxy);
    const cached = this.touch(scopeKey);
    if (!cached || cached.servers.length === 0) {
      return undefined;
    }

    const now = options?.now ?? Date.now();
    const excludeKey = options?.exclude ? toServerKey(options.exclude) : undefined;

    const healthy: SteamCMServer[] = [];
    const fallback: SteamCMServer[] = [];

    for (const server of cached.servers) {
      if (excludeKey && toServerKey(server) === excludeKey) {
        continue;
      }
      fallback.push(server);
      const entry = this.health.get(toHealthKey(scopeKey, server));
      if (!entry || entry.quarantinedUntil <= now) {
        healthy.push(server);
        if (healthy.length >= HEALTHY_CANDIDATE_POOL) {
          break;
        }
      }
    }

    const pool =
      healthy.length > 0
        ? healthy
        : options?.allowQuarantined
          ? fallback.slice(0, HEALTHY_CANDIDATE_POOL)
          : [];

    if (pool.length === 0) {
      return undefined;
    }

    const chosen = pool[randomInt(pool.length)];
    return chosen ? { ...chosen } : undefined;
  }

  public markFailure(
    server: SteamCMServer,
    proxy?: ProxyConfiguration,
    baseCooldownMs: number = DEFAULT_FAILURE_COOLDOWN_MS,
    now: number = Date.now(),
  ): void {
    const scopeKey = toScopeKey(proxy);
    const key = toHealthKey(scopeKey, server);
    const prev = this.health.get(key);
    const failures = (prev?.failures ?? 0) + 1;
    const backoff = Math.min(
      MAX_FAILURE_COOLDOWN_MS,
      Math.max(1_000, baseCooldownMs) * 2 ** Math.min(failures - 1, 4),
    );
    if (!prev && this.health.size >= this.maxHealthEntries) {
      this.pruneHealthEntries(now);
    }
    this.health.set(key, {
      failures,
      quarantinedUntil: now + backoff,
    });
  }

  public markSuccess(server: SteamCMServer, proxy?: ProxyConfiguration): void {
    const scopeKey = toScopeKey(proxy);
    this.health.delete(toHealthKey(scopeKey, server));
  }

  public isQuarantined(
    server: SteamCMServer,
    proxy?: ProxyConfiguration,
    now: number = Date.now(),
  ): boolean {
    const entry = this.health.get(toHealthKey(toScopeKey(proxy), server));
    return entry !== undefined && entry.quarantinedUntil > now;
  }

  public clear(proxy?: ProxyConfiguration): void {
    if (proxy === undefined) {
      this.scopes.clear();
      this.health.clear();
      return;
    }
    this.deleteScope(toScopeKey(proxy));
  }

  private deleteScope(scopeKey: string): void {
    this.scopes.delete(scopeKey);
    const prefix = `${scopeKey}|`;
    for (const key of this.health.keys()) {
      if (key.startsWith(prefix)) {
        this.health.delete(key);
      }
    }
  }

  private pruneHealthEntries(now: number): void {
    for (const [key, entry] of this.health) {
      if (entry.quarantinedUntil <= now) {
        this.health.delete(key);
        if (this.health.size < this.maxHealthEntries) {
          return;
        }
      }
    }

    const oldestKey = this.health.keys().next().value;
    if (oldestKey !== undefined) {
      this.health.delete(oldestKey);
    }
  }

  private touch(scopeKey: string): CachedScopeEntry | undefined {
    const cached = this.scopes.get(scopeKey);
    if (!cached) {
      return undefined;
    }
    this.scopes.delete(scopeKey);
    this.scopes.set(scopeKey, cached);
    return cached;
  }
}
