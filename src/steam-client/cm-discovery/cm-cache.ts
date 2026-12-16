import { randomInt } from "node:crypto";
import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";

const MAX_CACHED_SERVERS = 5;
const DEFAULT_MAX_SCOPES = 1000;

export const toScopeKey = (proxy?: ProxyConfiguration): string => {
  if (!proxy) {
    return "direct";
  }
  return `${proxy.protocol}://${proxy.host}:${proxy.port}`;
};

/**
 * Bounded LRU in-memory cache storing the top 5 Steam CM servers per network scope (direct or proxy).
 * Evicts the least-recently-used scope once `maxScopes` is reached to prevent unbounded memory growth
 * when rotating through ephemeral/residential proxies.
 */
export default class CMServerCache {
  private readonly scopes = new Map<string, SteamCMServer[]>();
  private readonly maxScopes: number;

  constructor(maxScopes: number = DEFAULT_MAX_SCOPES) {
    this.maxScopes = Math.max(1, maxScopes);
  }

  public update(servers: readonly SteamCMServer[], proxy?: ProxyConfiguration): SteamCMServer[] {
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
      const key = `${server.host}:${server.port}`;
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
          this.scopes.delete(oldestKey);
        }
      }
      this.scopes.set(scopeKey, deduped);
    }

    return deduped.map((server) => ({ ...server }));
  }

  public getServers(proxy?: ProxyConfiguration): SteamCMServer[] {
    const cached = this.touch(toScopeKey(proxy));
    if (!cached) {
      return [];
    }
    return cached.map((server) => ({ ...server }));
  }

  public hasServers(proxy?: ProxyConfiguration): boolean {
    const cached = this.scopes.get(toScopeKey(proxy));
    return cached !== undefined && cached.length > 0;
  }

  /**
   * Picks one of the cached top-5 CM servers uniformly at random.
   */
  public pickRandom(proxy?: ProxyConfiguration): SteamCMServer | undefined {
    const cached = this.touch(toScopeKey(proxy));
    if (!cached || cached.length === 0) {
      return undefined;
    }
    const chosen = cached[randomInt(cached.length)];
    return chosen ? { ...chosen } : undefined;
  }

  public clear(proxy?: ProxyConfiguration): void {
    if (proxy === undefined) {
      this.scopes.clear();
      return;
    }
    this.scopes.delete(toScopeKey(proxy));
  }

  private touch(scopeKey: string): SteamCMServer[] | undefined {
    const cached = this.scopes.get(scopeKey);
    if (!cached) {
      return undefined;
    }
    this.scopes.delete(scopeKey);
    this.scopes.set(scopeKey, cached);
    return cached;
  }
}
