/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { UserSystemInformation } from "./common";

export interface CClientMetrics_AppInterfaceCreation {
  raw_version?: string;
  requested_interface_type?: string;
}

export interface CClientMetrics_AppInterfaceMethodCounts {
  interface_name?: string;
  method_name?: string;
  call_count?: number;
}

export interface CClientMetrics_AppInterfaceStats_Notification {
  game_id?: bigint;
  interfaces_created?: CClientMetrics_AppInterfaceCreation[];
  methods_called?: CClientMetrics_AppInterfaceMethodCounts[];
  session_length_seconds?: number;
}

export interface CClientMetrics_ClientBootstrap_Notification {
  summary?: CClientMetrics_ClientBootstrap_Summary;
}

export interface CClientMetrics_ClientBootstrap_RequestInfo {
  original_hostname?: string;
  actual_hostname?: string;
  path?: string;
  base_name?: string;
  success?: boolean;
  status_code?: number;
  address_of_request_url?: string;
  response_time_ms?: number;
  bytes_received?: bigint;
  num_retries?: number;
}

export interface CClientMetrics_ClientBootstrap_Summary {
  launcher_type?: number;
  steam_realm?: number;
  beta_name?: string;
  download_completed?: boolean;
  total_time_ms?: number;
  manifest_requests?: CClientMetrics_ClientBootstrap_RequestInfo[];
  package_requests?: CClientMetrics_ClientBootstrap_RequestInfo[];
}

export interface CClientMetrics_ClipRange_Notification {
  original_range_method?: number;
  start?: CClientMetrics_ClipRange_Notification_RelativeRangeEdge;
  end?: CClientMetrics_ClipRange_Notification_RelativeRangeEdge;
  seconds?: number;
  gameid?: bigint;
}

export interface CClientMetrics_ClipRange_Notification_RelativeRangeEdge {
  original_range_method?: number;
  latest_range_method?: number;
  delta_ms?: number;
}

export interface CClientMetrics_ClipShare_Notification {
  eresult?: number;
  share_method?: number;
  seconds?: number;
  bytes?: bigint;
  gameid?: bigint;
}

export interface CClientMetrics_CloudAppSyncStats_Notification {
  app_id?: number;
  platform_type?: number;
  preload?: boolean;
  blocking_app_launch?: boolean;
  files_uploaded?: number;
  files_downloaded?: number;
  files_deleted?: number;
  bytes_uploaded?: bigint;
  bytes_downloaded?: bigint;
  microsec_total?: bigint;
  microsec_init_caches?: bigint;
  microsec_validate_state?: bigint;
  microsec_ac_launch?: bigint;
  microsec_ac_prep_user_files?: bigint;
  microsec_ac_exit?: bigint;
  microsec_build_sync_list?: bigint;
  microsec_delete_files?: bigint;
  microsec_download_files?: bigint;
  microsec_upload_files?: bigint;
  hardware_type?: number;
  files_managed?: number;
}

export interface CClientMetrics_ContentDownloadResponse_Counts {
  class_100?: number;
  class_200?: number;
  class_300?: number;
  class_400?: number;
  class_500?: number;
  no_response?: number;
  class_unknown?: number;
}

export interface CClientMetrics_ContentDownloadResponse_Counts_Notification {
  cell_id?: number;
  data?: CClientMetrics_ContentDownloadResponse_Hosts;
}

export interface CClientMetrics_ContentDownloadResponse_HostCounts {
  hostname?: string;
  source_type?: number;
  counts?: CClientMetrics_ContentDownloadResponse_Counts;
}

export interface CClientMetrics_ContentDownloadResponse_Hosts {
  hosts?: CClientMetrics_ContentDownloadResponse_HostCounts[];
}

export interface CClientMetrics_ContentValidation_Notification {
  validation_result?: number;
  app_id?: number;
  staged_files?: boolean;
  user_initiated?: boolean;
  early_out?: boolean;
  chunks_scanned?: number;
  chunks_corrupt?: number;
  bytes_scanned?: bigint;
  chunk_bytes_corrupt?: bigint;
  total_file_size_corrupt?: bigint;
}

export interface CClientMetrics_DownloadRates_Notification {
  cell_id?: number;
  stats?: CClientMetrics_DownloadRates_Notification_StatsInfo[];
  throttling_kbps?: number;
  os_type?: number;
  device_type?: number;
}

export interface CClientMetrics_DownloadRates_Notification_StatsInfo {
  source_type?: number;
  source_id?: number;
  bytes?: bigint;
  host_name?: string;
  microseconds?: bigint;
  used_ipv6?: boolean;
  proxied?: boolean;
  used_http2?: boolean;
  cache_hits?: number;
  cache_misses?: number;
  hit_bytes?: bigint;
  miss_bytes?: bigint;
  chunks_scored?: number;
  sum_chunk_scores?: number;
}

export interface CClientMetrics_EndGameRecording_Notification {
  recording_type?: number;
  seconds?: number;
  bytes?: bigint;
  gameid?: bigint;
  instant_clip?: boolean;
}

export interface CClientMetrics_GamePerformance_Notification {
  frame_rates?: CClientMetrics_GamePerformance_Notification_FrameRate[];
  system_info?: UserSystemInformation;
}

export interface CClientMetrics_GamePerformance_Notification_FrameRate {
  gameid?: bigint;
  frame_rate?: number;
  session_seconds?: number;
  framegen_frame_rate?: number;
  game_settings?: GamePerformanceSettings;
  seconds_since_active?: number;
  frame_rate_limit?: number;
}

export interface CClientMetrics_IPv6Connectivity_Notification {
  cell_id?: number;
  results?: CClientMetrics_IPv6Connectivity_Result[];
  private_ip_is_rfc6598?: boolean;
}

export interface CClientMetrics_IPv6Connectivity_Result {
  protocol_tested?: number;
  connectivity_state?: number;
}

export interface CClientMetrics_ReportAccessibilitySettings_Notification {
  accessibility_desktop_ui_scale?: number;
  accessibility_screen_reader_enabled?: boolean;
  accessibility_high_contrast_mode?: boolean;
  accessibility_reduce_motion?: boolean;
  accessibility_color_filter_name?: string;
}

export interface CClientMetrics_ReportClientArgs_Notification {
  client_args?: string[];
  gpu_webview_regkey_disabled?: boolean;
  suppress_gpu_chrome?: boolean;
  browser_not_supported?: boolean;
  hw_accel_video_regkey_disabled?: boolean;
  mini_mode_enabled?: boolean;
  fps_counter_enabled?: boolean;
  library_low_bandwidth_mode_enabled?: boolean;
  library_low_perf_mode_enabled?: boolean;
  gr_mode?: number;
}

export interface CClientMetrics_ReportClientError_Notification {
  product?: string;
  version?: string;
  errors?: CClientMetrics_ReportClientError_Notification_Error[];
  tags?: string[];
}

export interface CClientMetrics_ReportClientError_Notification_Error {
  identifier?: string;
  message?: string;
  count?: number;
  context?: string;
  url?: string;
}

export interface CClientMetrics_ReportLinuxStats_Notification {
  glibc_version_major?: number;
  glibc_version_minor?: number;
  account_type?: number;
  launcher_type?: number;
  game_server_appid?: number;
  process_name?: string;
  kernel_version_major?: number;
  kernel_version_minor?: number;
}

export interface CClientMetrics_ReportReactUsage_Notification {
  product?: string;
  version?: string;
  routes?: CClientMetrics_ReportReactUsage_Notification_RouteData[];
  components?: CClientMetrics_ReportReactUsage_Notification_ComponentData[];
  actions?: CClientMetrics_ReportReactUsage_Notification_ActionData[];
}

export interface CClientMetrics_ReportReactUsage_Notification_ActionData {
  action?: string;
  count?: number;
}

export interface CClientMetrics_ReportReactUsage_Notification_ComponentData {
  component?: string;
  count?: number;
}

export interface CClientMetrics_ReportReactUsage_Notification_RouteData {
  route?: string;
  count?: number;
}

export interface CClientMetrics_SteamPipeWorkStats_Notification {
  appid?: number;
  depotid?: number;
  work_type?: number;
  operations?: CClientMetrics_SteamPipeWorkStats_Operation[];
  hardware_type?: number;
}

export interface CClientMetrics_SteamPipeWorkStats_Operation {
  type?: number;
  num_ops?: number;
  num_bytes?: bigint;
  busy_time_ms?: bigint;
  idle_time_ms?: bigint;
  sum_run_time_ms?: bigint;
  sum_wait_time_ms?: bigint;
}

export interface GamePerformanceSettings {
  setting?: number;
  game_resolution_width?: number;
  game_resolution_height?: number;
}

export abstract class ClientMetricsService {
  abstract ClientAppInterfaceStatsReport(
    request: CClientMetrics_AppInterfaceStats_Notification,
  ): Promise<void>;
  abstract ClientBootstrapReport(
    request: CClientMetrics_ClientBootstrap_Notification,
  ): Promise<void>;
  abstract ClientCloudAppSyncStats(
    request: CClientMetrics_CloudAppSyncStats_Notification,
  ): Promise<void>;
  abstract ClientContentValidationReport(
    request: CClientMetrics_ContentValidation_Notification,
  ): Promise<void>;
  abstract ClientDownloadRatesReport(
    request: CClientMetrics_DownloadRates_Notification,
  ): Promise<void>;
  abstract ClientDownloadResponseCodeCounts(
    request: CClientMetrics_ContentDownloadResponse_Counts_Notification,
  ): Promise<void>;
  abstract ClientIPv6ConnectivityReport(
    request: CClientMetrics_IPv6Connectivity_Notification,
  ): Promise<void>;
  abstract ReportAccessibilitySettings(
    request: CClientMetrics_ReportAccessibilitySettings_Notification,
  ): Promise<void>;
  abstract ReportClientArgs(request: CClientMetrics_ReportClientArgs_Notification): Promise<void>;
  abstract ReportClientError(request: CClientMetrics_ReportClientError_Notification): Promise<void>;
  abstract ReportClipRange(request: CClientMetrics_ClipRange_Notification): Promise<void>;
  abstract ReportClipShare(request: CClientMetrics_ClipShare_Notification): Promise<void>;
  abstract ReportEndGameRecording(
    request: CClientMetrics_EndGameRecording_Notification,
  ): Promise<void>;
  abstract ReportGamePerformance(
    request: CClientMetrics_GamePerformance_Notification,
  ): Promise<void>;
  abstract ReportLinuxStats(request: CClientMetrics_ReportLinuxStats_Notification): Promise<void>;
  abstract ReportReactUsage(request: CClientMetrics_ReportReactUsage_Notification): Promise<void>;
  abstract SteamPipeWorkStatsReport(
    request: CClientMetrics_SteamPipeWorkStats_Notification,
  ): Promise<void>;
}
