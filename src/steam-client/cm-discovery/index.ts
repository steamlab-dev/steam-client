/**
 * Coordinates Steam CM server discovery, TTL-based directory refreshes, in-flight deduplication, and healthy random selection.
 */

import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import { SteamClientError } from "@/steam-client/error";
import { CMServerCache, toProxyScopeKey } from "./cm-cache";
import { fetchSteamCMServers } from "./cm-fetcher";
import type { CMDiscoveryOptions, CMFetcher } from "./types";

export { CMServerCache, toProxyScopeKey } from "./cm-cache";
export {
  buildCMDirectoryUrl,
  fetchSteamCMServers,
  parseCMDirectoryResponse,
  parseEndpoint,
} from "./cm-fetcher";
export type {
  CMDirectoryResponse,
  CMDirectoryServer,
  CMDiscoveryOptions,
  CMFetcher,
  PickRandomOptions,
} from "./types";

const DEFAULT_REFRESH_TTL_MS = 24 * 60 * 60 * 1_000;

/**
 * Coordinates fetching, ranked caching, health-aware random selection, and TTL-gated refresh
 * of Steam WebSocket CM servers with per-scope in-flight request deduplication.
 */
export class CMServerDiscovery {
  private readonly inFlightRefreshes = new Map<string, Promise<SteamCMServer[]>>();
  private readonly cache: CMServerCache;
  private readonly fetcher: CMFetcher;

  constructor(
    cache: CMServerCache = new CMServerCache(),
    fetcher: CMFetcher = fetchSteamCMServers,
  ) {
    this.cache = cache;
    this.fetcher = fetcher;
  }

  /**
   * Returns a uniformly random healthy CM server from the cached top 5 for the given scope.
   * Refreshes the directory cache if empty, stale past `refreshTtlMs`, or if all non-excluded cached CMs are quarantined.
   */
  public async resolve(options: CMDiscoveryOptions): Promise<SteamCMServer> {
    const ttlMs = options.refreshTtlMs ?? DEFAULT_REFRESH_TTL_MS;
    const isFresh = this.cache.isFresh(options.proxy, ttlMs);
    let chosen = isFresh
      ? this.cache.pickRandom(options.proxy, { exclude: options.exclude })
      : undefined;

    if (!chosen) {
      try {
        await this.refresh({ ...options, force: true });
      } catch (err) {
        // If directory refresh fails (transient Steam API outage or abort), fall back to cached
        // servers unless the caller explicitly aborted.
        if (options.signal?.aborted) {
          throw err;
        }
        const staleFallback =
          this.cache.pickRandom(options.proxy, { exclude: options.exclude }) ??
          this.cache.pickRandom(options.proxy, {
            exclude: options.exclude,
            allowQuarantined: true,
          }) ??
          this.cache.pickRandom(options.proxy, { allowQuarantined: true });
        if (staleFallback) {
          return staleFallback;
        }
        throw err;
      }

      chosen =
        this.cache.pickRandom(options.proxy, { exclude: options.exclude }) ??
        this.cache.pickRandom(options.proxy, {
          exclude: options.exclude,
          allowQuarantined: true,
        }) ??
        this.cache.pickRandom(options.proxy, { allowQuarantined: true });
    }

    if (!chosen) {
      throw new SteamClientError("No Steam CM servers available after discovery", "client");
    }

    return chosen;
  }

  /**
   * Fetches a fresh list of Steam WebSocket CMs (through `options.proxy` if provided)
   * and updates the cached server list for that scope.
   */
  public refresh(options: CMDiscoveryOptions): Promise<SteamCMServer[]> {
    const ttlMs = options.refreshTtlMs ?? DEFAULT_REFRESH_TTL_MS;
    if (!options.force && this.cache.isFresh(options.proxy, ttlMs)) {
      return Promise.resolve(this.cache.getServers(options.proxy));
    }

    const scopeKey = `${toProxyScopeKey(options.proxy)}|${options.cellId ?? 0}`;
    const existing = this.inFlightRefreshes.get(scopeKey);
    if (existing) {
      return existing;
    }

    const pending = this.fetcher(options)
      .then((servers) => this.cache.update(servers, options.proxy, Date.now(), options.cellId))
      .finally(() => {
        this.inFlightRefreshes.delete(scopeKey);
      });

    this.inFlightRefreshes.set(scopeKey, pending);
    return pending;
  }

  public getCachedCellId(proxy?: ProxyConfiguration): number | undefined {
    return this.cache.getCellId(proxy);
  }

  public markFailure(
    server: SteamCMServer,
    proxy?: ProxyConfiguration,
    baseCooldownMs?: number,
  ): void {
    this.cache.markFailure(server, proxy, baseCooldownMs);
  }

  public markSuccess(server: SteamCMServer, proxy?: ProxyConfiguration): void {
    this.cache.markSuccess(server, proxy);
  }

  public getCachedServers(proxy?: ProxyConfiguration): SteamCMServer[] {
    return this.cache.getServers(proxy);
  }

  public clearCache(proxy?: ProxyConfiguration): void {
    this.cache.clear(proxy);
  }
}

export const defaultCMDiscovery = new CMServerDiscovery();
