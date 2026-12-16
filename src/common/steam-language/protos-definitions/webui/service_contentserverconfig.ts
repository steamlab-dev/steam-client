/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CContentServerConfig_AllocateOpenCache_Request {
  provider?: string;
  host_name?: string;
  name?: string;
  serve_steampipe?: boolean;
  serve_broadcast?: boolean;
  serve_broadcastchat?: boolean;
}

export interface CContentServerConfig_AllocateOpenCache_Response {
  cache_id?: number;
}

export interface CContentServerConfig_AllocateSteamCache_Request {
  provider?: string;
  host_name?: string;
  name?: string;
}

export interface CContentServerConfig_AllocateSteamCache_Response {
  cache_id?: number;
}

export interface CContentServerConfig_AnonymousDepots_Notification {
  anon_session_allowed_depots?: number[];
}

export interface CContentServerConfig_CDNConfigInfo {
  cdn_name?: string;
  timestamp?: number;
  config?: Buffer;
}

export interface CContentServerConfig_CheckManifestRequestCode_Request {
  depot_id?: number;
  manifest_id?: bigint;
  manifest_request_code?: bigint;
}

export interface CContentServerConfig_CheckManifestRequestCode_Response {
  is_valid?: boolean;
}

export interface CContentServerConfig_CMStats_Notification {
  stats?: CContentServerConfig_CMStats_Notification_Stats[];
}

export interface CContentServerConfig_CMStats_Notification_Stats {
  sysid_cm?: number;
  current_load?: number;
  rtime_last_updated?: number;
}

export interface CContentServerConfig_ContentServerStats_Notification {
  stats?: CContentServerConfig_ContentServerStats_Notification_Stats[];
  cdn_stats?: CContentServerConfig_ContentServerStats_Notification_CDNStats[];
  steamcache_stats?: CContentServerConfig_ContentServerStats_Notification_SteamCacheStats[];
}

export interface CContentServerConfig_ContentServerStats_Notification_CDNStats {
  cdn_name?: string;
  current_load?: number;
  rtime_last_updated?: number;
}

export interface CContentServerConfig_ContentServerStats_Notification_Stats {
  cs_id?: number;
  current_load?: number;
  rtime_last_updated?: number;
}

export interface CContentServerConfig_ContentServerStats_Notification_SteamCacheStats {
  cache_id?: number;
  current_load?: number;
  rtime_last_updated?: number;
  load_adjustment?: number;
}

export interface CContentServerConfig_GetCDNConfigurations_Request {
  requests?: CContentServerConfig_GetCDNConfigurations_Request_CDNInfoRequest[];
}

export interface CContentServerConfig_GetCDNConfigurations_Request_CDNInfoRequest {
  cdn_name?: string;
  timestamp?: number;
}

export interface CContentServerConfig_GetCDNConfigurations_Response {
  responses?: CContentServerConfig_CDNConfigInfo[];
}

export interface CContentServerConfig_GetManifestRequestCode_Request {
  depot_id?: number;
  manifest_id?: bigint;
}

export interface CContentServerConfig_GetManifestRequestCode_Response {
  manifest_request_code?: bigint;
}

export interface CContentServerConfig_GetOpenCacheConfig_Request {
  cache_id?: number;
}

export interface CContentServerConfig_GetOpenCacheConfig_Response {
  config?: CContentServerConfig_OpenCacheConfig;
}

export interface CContentServerConfig_GetOpenCacheConfigHistory_Request {
  cache_id?: number;
  max_results?: number;
}

export interface CContentServerConfig_GetOpenCacheConfigHistory_Response {
  history?: CContentServerConfig_GetOpenCacheConfigHistory_Response_HistoryEntry[];
}

export interface CContentServerConfig_GetOpenCacheConfigHistory_Response_HistoryEntry {
  timestamp?: number;
  steamid_actor?: number;
  change_notes?: string;
}

export type CContentServerConfig_GetOpenCacheNames_Request = Record<string, never>;

export interface CContentServerConfig_GetOpenCacheNames_Response {
  config_names?: CContentServerConfig_GetOpenCacheNames_Response_ConfigNames[];
}

export interface CContentServerConfig_GetOpenCacheNames_Response_ConfigNames {
  cache_id?: number;
  provider?: string;
  host_name?: string;
  is_enabled?: boolean;
  name?: string;
  serve_steampipe?: boolean;
  serve_broadcast?: boolean;
  serve_chat?: boolean;
}

export interface CContentServerConfig_GetSteamCacheConfig_Request {
  cache_id?: number;
}

export interface CContentServerConfig_GetSteamCacheConfig_Response {
  config?: CContentServerConfig_SteamCacheConfig;
}

export interface CContentServerConfig_GetSteamCacheConfigHistory_Request {
  cache_id?: number;
  max_results?: number;
}

export interface CContentServerConfig_GetSteamCacheConfigHistory_Response {
  history?: CContentServerConfig_GetSteamCacheConfigHistory_Response_HistoryEntry[];
}

export interface CContentServerConfig_GetSteamCacheConfigHistory_Response_HistoryEntry {
  timestamp?: number;
  steamid_actor?: number;
  change_notes?: string;
}

export type CContentServerConfig_GetSteamCacheNames_Request = Record<string, never>;

export interface CContentServerConfig_GetSteamCacheNames_Response {
  config_names?: CContentServerConfig_GetSteamCacheNames_Response_ConfigNames[];
}

export interface CContentServerConfig_GetSteamCacheNames_Response_ConfigNames {
  cache_id?: number;
  provider?: string;
  host_name?: string;
  is_enabled?: boolean;
  name?: string;
  cell_id?: number;
  max_mbps?: number;
  serve_steampipe?: boolean;
  serve_broadcast?: boolean;
  serve_chat?: boolean;
  https_support?: string;
  cache_group?: string;
}

export interface CContentServerConfig_GetSteamCacheNodeParams_Request {
  cache_id?: number;
  cache_key?: string;
}

export interface CContentServerConfig_GetSteamCacheNodeParams_Response {
  params_json?: string;
}

export interface CContentServerConfig_GetSteamCSConfig_Request {
  cs_id?: number;
}

export interface CContentServerConfig_GetSteamCSConfig_Response {
  config?: CContentServerConfig_SteamCSConfig;
}

export interface CContentServerConfig_GetSteamCSConfigHistory_Request {
  cs_id?: number;
  max_results?: number;
}

export interface CContentServerConfig_GetSteamCSConfigHistory_Response {
  history?: CContentServerConfig_GetSteamCSConfigHistory_Response_HistoryEntry[];
}

export interface CContentServerConfig_GetSteamCSConfigHistory_Response_HistoryEntry {
  timestamp?: number;
  steamid_actor?: number;
  change_notes?: string;
}

export type CContentServerConfig_GetSteamCSNames_Request = Record<string, never>;

export interface CContentServerConfig_GetSteamCSNames_Response {
  config_names?: CContentServerConfig_GetSteamCSNames_Response_ConfigNames[];
}

export interface CContentServerConfig_GetSteamCSNames_Response_ConfigNames {
  cs_id?: number;
  provider?: string;
  host_name?: string;
  is_enabled?: boolean;
  name?: string;
  cell_id?: number;
  max_mbps?: number;
  serve_steampipe?: boolean;
  serve_broadcast?: boolean;
  serve_chat?: boolean;
}

export interface CContentServerConfig_IsDepotAllowedSteamChina_Request {
  depot_id?: number;
}

export interface CContentServerConfig_IsDepotAllowedSteamChina_Response {
  is_allowed?: boolean;
}

export interface CContentServerConfig_OpenCacheConfig {
  cache_id?: number;
  is_enabled?: boolean;
  host_name?: string;
  provider?: string;
  cell_id?: number;
  config_json?: string;
  name?: string;
  ip_filter_list?: string;
}

export interface CContentServerConfig_OpenCacheConfigUpdate_Notification {
  config?: CContentServerConfig_OpenCacheConfig;
}

export interface CContentServerConfig_RevSteamCacheAPIKey_Request {
  cache_id?: number;
  primary_key?: boolean;
  change_notes?: string;
}

export type CContentServerConfig_RevSteamCacheAPIKey_Response = Record<string, never>;

export interface CContentServerConfig_SetSteamCacheClientFilters_Request {
  cache_id?: number;
  cache_key?: string;
  change_notes?: string;
  allowed_ip_blocks?: string;
}

export type CContentServerConfig_SetSteamCacheClientFilters_Response = Record<string, never>;

export interface CContentServerConfig_SetSteamCachePerformanceStats_Request {
  cache_id?: number;
  cache_key?: string;
  mbps_sent?: number;
  mbps_recv?: number;
  cpu_percent?: number;
  cache_hit_percent?: number;
  num_connected_ips?: number;
  upstream_egress_utilization?: number;
  upstream_peering_utilization?: number;
  upstream_transit_utilization?: number;
}

export interface CContentServerConfig_SetSteamCachePerformanceStats_Response {
  config_json?: string;
  load_calc_percent?: number;
}

export interface CContentServerConfig_SteamCacheConfig {
  cache_id?: number;
  is_enabled?: boolean;
  host_name?: string;
  provider?: string;
  cell_id?: number;
  api_key_primary?: string;
  api_key_secondary?: string;
  config_json?: string;
  name?: string;
  ip_filter_list?: string;
  timestamp?: number;
}

export interface CContentServerConfig_SteamCacheConfigUpdate_Notification {
  config?: CContentServerConfig_SteamCacheConfig;
}

export interface CContentServerConfig_SteamCSConfig {
  cs_id?: number;
  is_enabled?: boolean;
  host_name?: string;
  provider?: string;
  cell_id?: number;
  config_json?: string;
  name?: string;
  ip_filter_list?: string;
}

export interface CContentServerConfig_SteamCSConfigUpdate_Notification {
  config?: CContentServerConfig_SteamCSConfig;
}

export interface CContentServerConfig_UpdateCDNConfig_Request {
  cdn_name?: string;
  config_file?: string;
  change_notes?: string;
}

export type CContentServerConfig_UpdateCDNConfig_Response = Record<string, never>;

export interface CContentServerConfig_UpdateCDNPerformanceStats_Request {
  cdn_name?: string;
  mbps_sent?: number;
  mbps_recv?: number;
  cpu_percent?: number;
  cache_hit_percent?: number;
}

export interface CContentServerConfig_UpdateCDNPerformanceStats_Response {
  message?: string;
}

export interface CContentServerConfig_UpdateCSIPFilterRanges_Request {
  cs_id?: number;
  ip_ranges?: string;
}

export type CContentServerConfig_UpdateCSIPFilterRanges_Response = Record<string, never>;

export interface CContentServerConfig_UpdateOpenCacheConfig_Request {
  cache_id?: number;
  change_notes?: string;
  config?: CContentServerConfig_OpenCacheConfig;
}

export type CContentServerConfig_UpdateOpenCacheConfig_Response = Record<string, never>;

export interface CContentServerConfig_UpdateSteamCacheConfig_Request {
  cache_id?: number;
  change_notes?: string;
  config?: CContentServerConfig_SteamCacheConfig;
  omit_history_entry?: boolean;
}

export type CContentServerConfig_UpdateSteamCacheConfig_Response = Record<string, never>;

export interface CContentServerConfig_UpdateSteamCSConfig_Request {
  cs_id?: number;
  change_notes?: string;
  config?: CContentServerConfig_SteamCSConfig;
}

export type CContentServerConfig_UpdateSteamCSConfig_Response = Record<string, never>;

export abstract class ContentServerConfigService {
  abstract AllocateOpenCacheNode(
    request: CContentServerConfig_AllocateOpenCache_Request,
  ): Promise<CContentServerConfig_AllocateOpenCache_Response>;
  abstract AllocateSteamCacheNode(
    request: CContentServerConfig_AllocateSteamCache_Request,
  ): Promise<CContentServerConfig_AllocateSteamCache_Response>;
  abstract AnonymousDepotsBroadcast(
    request: CContentServerConfig_AnonymousDepots_Notification,
  ): Promise<void>;
  abstract CheckManifestRequestCode(
    request: CContentServerConfig_CheckManifestRequestCode_Request,
  ): Promise<CContentServerConfig_CheckManifestRequestCode_Response>;
  abstract CMLoadBroadcast(request: CContentServerConfig_CMStats_Notification): Promise<void>;
  abstract ContentServerStatsBroadcast(
    request: CContentServerConfig_ContentServerStats_Notification,
  ): Promise<void>;
  abstract GetCDNConfigurations(
    request: CContentServerConfig_GetCDNConfigurations_Request,
  ): Promise<CContentServerConfig_GetCDNConfigurations_Response>;
  abstract GetManifestRequestCode(
    request: CContentServerConfig_GetManifestRequestCode_Request,
  ): Promise<CContentServerConfig_GetManifestRequestCode_Response>;
  abstract GetOpenCacheConfig(
    request: CContentServerConfig_GetOpenCacheConfig_Request,
  ): Promise<CContentServerConfig_GetOpenCacheConfig_Response>;
  abstract GetOpenCacheConfigHistory(
    request: CContentServerConfig_GetOpenCacheConfigHistory_Request,
  ): Promise<CContentServerConfig_GetOpenCacheConfigHistory_Response>;
  abstract GetOpenCacheNames(
    request: CContentServerConfig_GetOpenCacheNames_Request,
  ): Promise<CContentServerConfig_GetOpenCacheNames_Response>;
  abstract GetSteamCacheConfig(
    request: CContentServerConfig_GetSteamCacheConfig_Request,
  ): Promise<CContentServerConfig_GetSteamCacheConfig_Response>;
  abstract GetSteamCacheConfigHistory(
    request: CContentServerConfig_GetSteamCacheConfigHistory_Request,
  ): Promise<CContentServerConfig_GetSteamCacheConfigHistory_Response>;
  abstract GetSteamCacheNames(
    request: CContentServerConfig_GetSteamCacheNames_Request,
  ): Promise<CContentServerConfig_GetSteamCacheNames_Response>;
  abstract GetSteamCacheNodeParams(
    request: CContentServerConfig_GetSteamCacheNodeParams_Request,
  ): Promise<CContentServerConfig_GetSteamCacheNodeParams_Response>;
  abstract GetSteamCSConfig(
    request: CContentServerConfig_GetSteamCSConfig_Request,
  ): Promise<CContentServerConfig_GetSteamCSConfig_Response>;
  abstract GetSteamCSConfigHistory(
    request: CContentServerConfig_GetSteamCSConfigHistory_Request,
  ): Promise<CContentServerConfig_GetSteamCSConfigHistory_Response>;
  abstract GetSteamCSNames(
    request: CContentServerConfig_GetSteamCSNames_Request,
  ): Promise<CContentServerConfig_GetSteamCSNames_Response>;
  abstract IsDepotAllowedSteamChina(
    request: CContentServerConfig_IsDepotAllowedSteamChina_Request,
  ): Promise<CContentServerConfig_IsDepotAllowedSteamChina_Response>;
  abstract OpenCacheConfigUpdateNotification(
    request: CContentServerConfig_OpenCacheConfigUpdate_Notification,
  ): Promise<void>;
  abstract RevSteamCacheAPIKey(
    request: CContentServerConfig_RevSteamCacheAPIKey_Request,
  ): Promise<CContentServerConfig_RevSteamCacheAPIKey_Response>;
  abstract SetSteamCacheClientFilters(
    request: CContentServerConfig_SetSteamCacheClientFilters_Request,
  ): Promise<CContentServerConfig_SetSteamCacheClientFilters_Response>;
  abstract SetSteamCachePerformanceStats(
    request: CContentServerConfig_SetSteamCachePerformanceStats_Request,
  ): Promise<CContentServerConfig_SetSteamCachePerformanceStats_Response>;
  abstract SteamCacheConfigUpdateNotification(
    request: CContentServerConfig_SteamCacheConfigUpdate_Notification,
  ): Promise<void>;
  abstract SteamCSConfigUpdateNotification(
    request: CContentServerConfig_SteamCSConfigUpdate_Notification,
  ): Promise<void>;
  abstract UpdateCDNConfig(
    request: CContentServerConfig_UpdateCDNConfig_Request,
  ): Promise<CContentServerConfig_UpdateCDNConfig_Response>;
  abstract UpdateCDNStats(
    request: CContentServerConfig_UpdateCDNPerformanceStats_Request,
  ): Promise<CContentServerConfig_UpdateCDNPerformanceStats_Response>;
  abstract UpdateCSIPFilterRanges(
    request: CContentServerConfig_UpdateCSIPFilterRanges_Request,
  ): Promise<CContentServerConfig_UpdateCSIPFilterRanges_Response>;
  abstract UpdateOpenCacheConfig(
    request: CContentServerConfig_UpdateOpenCacheConfig_Request,
  ): Promise<CContentServerConfig_UpdateOpenCacheConfig_Response>;
  abstract UpdateSteamCacheConfig(
    request: CContentServerConfig_UpdateSteamCacheConfig_Request,
  ): Promise<CContentServerConfig_UpdateSteamCacheConfig_Response>;
  abstract UpdateSteamCSConfig(
    request: CContentServerConfig_UpdateSteamCSConfig_Request,
  ): Promise<CContentServerConfig_UpdateSteamCSConfig_Response>;
}
