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
}

export type CMFetcher = (options: CMDiscoveryOptions) => Promise<SteamCMServer[]>;
