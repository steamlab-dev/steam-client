import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import SteamClientError from "@/steam-client/error";
import CMServerCache, { toScopeKey } from "./cm-cache";
import { fetchSteamCMServers } from "./cm-fetcher";
import type { CMDiscoveryOptions, CMFetcher } from "./types";

export { default as CMServerCache } from "./cm-cache";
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
} from "./types";

/**
 * Coordinates fetching, top-5 caching, uniform random selection, and post-logon refresh
 * of Steam WebSocket CM servers with per-scope in-flight request deduplication.
 */
export default class CMServerDiscovery {
  private readonly inFlightRefreshes = new Map<string, Promise<SteamCMServer[]>>();

  constructor(
    private readonly cache: CMServerCache = new CMServerCache(),
    private readonly fetcher: CMFetcher = fetchSteamCMServers,
  ) {}

  /**
   * Returns a uniformly random CM server from the cached top 5 for the given proxy scope.
   * Fetches and caches the top 5 first if the cache for that scope is empty.
   */
  public async resolve(options: CMDiscoveryOptions): Promise<SteamCMServer> {
    if (!this.cache.hasServers(options.proxy)) {
      await this.refresh(options);
    }

    const chosen = this.cache.pickRandom(options.proxy);
    if (!chosen) {
      throw new SteamClientError("No Steam CM servers available after discovery", "client");
    }

    return chosen;
  }

  /**
   * Fetches a fresh list of Steam WebSocket CMs (through `options.proxy` if provided)
   * and updates the cached top 5 for that scope. Coalesces concurrent refreshes for the
   * same proxy scope to avoid thundering-herd API bursts.
   */
  public refresh(options: CMDiscoveryOptions): Promise<SteamCMServer[]> {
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

  public getCachedServers(proxy?: ProxyConfiguration): SteamCMServer[] {
    return this.cache.getServers(proxy);
  }

  public clearCache(proxy?: ProxyConfiguration): void {
    this.cache.clear(proxy);
  }
}

export const defaultCMDiscovery = new CMServerDiscovery();
