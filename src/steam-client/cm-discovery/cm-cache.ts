/**
 * Bounded per-network-scope (direct or proxy) cache of ranked Steam CM servers with failure-quarantine tracking.
 */

import { createHash, randomInt } from "node:crypto";
import { formatHostPort } from "@/connection/common/socket-operations";
import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import { SteamClientError } from "@/steam-client/error";
import type { PickRandomOptions } from "./types";

const MAX_CACHED_SERVERS = 20;
const HEALTHY_CANDIDATE_POOL = 5;
const DEFAULT_MAX_SCOPES = 1000;
const DEFAULT_FAILURE_COOLDOWN_MS = 30_000;
const MAX_FAILURE_COOLDOWN_MS = 300_000;

interface CachedScopeEntry {
  servers: SteamCMServer[];
  updatedAt: number;
  cellId?: number;
}

interface HealthEntry {
  failures: number;
  quarantinedUntil: number;
}

/**
 * Builds an egress isolation key for CM caching and coordinator concurrency/outage buckets.
 * Proxy credentials are SHA-256 hashed so rotating proxy sessions that share host/port/user
 * and differ only by password stay isolated without holding plaintext secrets in memory.
 */
export const toProxyScopeKey = (proxy?: ProxyConfiguration): string => {
  if (!proxy) {
    return "direct";
  }
  const normalizedHost = proxy.host.toLowerCase();
  const authority = formatHostPort(normalizedHost, proxy.port);
  if (!proxy.username && !proxy.password) {
    return `${proxy.protocol}://${authority}`;
  }
  const digest = createHash("sha256")
    .update(`${proxy.username ?? ""}\0${proxy.password ?? ""}`)
    .digest("hex");
  return `${proxy.protocol}://cred:${digest}@${authority}`;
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
    if (!Number.isInteger(maxScopes) || maxScopes < 1) {
      throw new SteamClientError("maxScopes must be a positive integer", "validation");
    }
    this.maxScopes = maxScopes;
    this.maxHealthEntries = this.maxScopes * MAX_CACHED_SERVERS;
  }

  public update(
    servers: readonly SteamCMServer[],
    proxy?: ProxyConfiguration,
    now: number = Date.now(),
    cellId?: number,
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

    const scopeKey = toProxyScopeKey(proxy);
    if (deduped.length > 0) {
      if (this.scopes.has(scopeKey)) {
        this.scopes.delete(scopeKey);
      } else if (this.scopes.size >= this.maxScopes) {
        const oldestKey = this.scopes.keys().next().value;
        if (oldestKey !== undefined) {
          this.deleteScope(oldestKey);
        }
      }
      this.scopes.set(scopeKey, { servers: deduped, updatedAt: now, cellId });
    }

    return deduped.map((server) => ({ ...server }));
  }

  public getServers(proxy?: ProxyConfiguration): SteamCMServer[] {
    const cached = this.touch(toProxyScopeKey(proxy));
    if (!cached) {
      return [];
    }
    return cached.servers.map((server) => ({ ...server }));
  }

  public getCellId(proxy?: ProxyConfiguration): number | undefined {
    return this.scopes.get(toProxyScopeKey(proxy))?.cellId;
  }

  public hasServers(proxy?: ProxyConfiguration): boolean {
    const cached = this.scopes.get(toProxyScopeKey(proxy));
    return cached !== undefined && cached.servers.length > 0;
  }

  public isFresh(
    proxy: ProxyConfiguration | undefined,
    ttlMs: number,
    now: number = Date.now(),
  ): boolean {
    const cached = this.scopes.get(toProxyScopeKey(proxy));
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
    const scopeKey = toProxyScopeKey(proxy);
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
    const scopeKey = toProxyScopeKey(proxy);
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
    const scopeKey = toProxyScopeKey(proxy);
    this.health.delete(toHealthKey(scopeKey, server));
  }

  public isQuarantined(
    server: SteamCMServer,
    proxy?: ProxyConfiguration,
    now: number = Date.now(),
  ): boolean {
    const entry = this.health.get(toHealthKey(toProxyScopeKey(proxy), server));
    return entry !== undefined && entry.quarantinedUntil > now;
  }

  public clear(proxy?: ProxyConfiguration): void {
    if (proxy === undefined) {
      this.scopes.clear();
      this.health.clear();
      return;
    }
    this.deleteScope(toProxyScopeKey(proxy));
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
