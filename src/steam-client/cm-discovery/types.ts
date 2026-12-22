/**
 * TypeScript interfaces for Steam directory CM responses, discovery options, and cache selection filters.
 */

import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";

export interface CMDirectoryServer {
  endpoint: string;
  legacy_endpoint?: string;
  type: string;
  dc?: string;
  realm?: string;
  load?: number;
  wtd_load?: number;
}

export interface CMDirectoryResponse {
  response?: {
    serverlist?: CMDirectoryServer[];
    success?: boolean;
    message?: string;
  };
}

export interface CMDiscoveryOptions {
  proxy?: ProxyConfiguration;
  timeout: number;
  cellId?: number;
  apiUrl?: string;
  /** Optional abort signal cancelling directory lookups and proxy/TLS handshakes. */
  signal?: AbortSignal;
  /** Server to avoid selecting when rotating after a CM-specific failure (e.g., `TryAnotherCM`). */
  exclude?: SteamCMServer;
  /** Bypass the freshness TTL and force a directory fetch. */
  force?: boolean;
  /** Freshness TTL in milliseconds before `refresh()` / `resolve()` hits the Steam directory again. */
  refreshTtlMs?: number;
}

export interface PickRandomOptions {
  exclude?: SteamCMServer;
  allowQuarantined?: boolean;
  now?: number;
}

export type CMFetcher = (options: CMDiscoveryOptions) => Promise<SteamCMServer[]>;
