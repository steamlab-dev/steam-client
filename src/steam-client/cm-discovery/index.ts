/**
 * Coordinates Steam CM server discovery, TTL-based directory refreshes, in-flight deduplication, and healthy random selection.
 */

import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import { SteamClientError } from "@/steam-client/error";
import { CMServerCache, toScopeKey } from "./cm-cache";
import { fetchSteamCMServers } from "./cm-fetcher";
import type { CMDiscoveryOptions, CMFetcher } from "./types";

export { CMServerCache } from "./cm-cache";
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
   * Refreshes the directory cache if empty or if all non-excluded cached CMs are quarantined.
   */
  public async resolve(options: CMDiscoveryOptions): Promise<SteamCMServer> {
    let chosen = this.cache.pickRandom(options.proxy, { exclude: options.exclude });

    if (!chosen) {
      await this.refresh({ ...options, force: true });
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
   *
   * Skips hitting the Steam directory when the scope cache is within `refreshTtlMs`
   * (default 24 hours) unless `force` is true, and coalesces concurrent refreshes
   * per proxy scope to prevent thundering-herd API bursts.
   */
  public refresh(options: CMDiscoveryOptions): Promise<SteamCMServer[]> {
    const ttlMs = options.refreshTtlMs ?? DEFAULT_REFRESH_TTL_MS;
    if (!options.force && this.cache.isFresh(options.proxy, ttlMs)) {
      return Promise.resolve(this.cache.getServers(options.proxy));
    }

    const scopeKey = toScopeKey(options.proxy);
    const existing = this.inFlightRefreshes.get(scopeKey);
    if (existing) {
      return existing;
    }

    const pending = this.fetcher(options)
      .then((servers) => this.cache.update(servers, options.proxy))
      .finally(() => {
        this.inFlightRefreshes.delete(scopeKey);
      });

    this.inFlightRefreshes.set(scopeKey, pending);
    return pending;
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
