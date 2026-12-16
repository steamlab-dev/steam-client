/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type {
  CMsgRemoteClientBroadcastStatus,
  EStreamTransport,
} from "./steammessages_remoteclient_discovery";

export const ERemoteClientPairWifiAPResult = {
  k_ERemoteClientPairWifiAPOK: 1,
  k_ERemoteClientPairWifiAPFail: 2,
  k_ERemoteClientPairWifiAPNetworkError: 3,
  k_ERemoteClientPairWifiAPUnauthorized: 4,
  k_ERemoteClientPairWifiAPNoDonglePresent: 5,
  k_ERemoteClientPairWifiAPTimeout: 6,
  k_ERemoteClientPairWifiAPCanceled: 7,
  k_ERemoteClientPairWifiAPProgress: 8,
  k_ERemoteClientPairWifiAPConnectFailed: 9,
  k_ERemoteClientPairWifiAPPINTimeout: 10,
} as const;

export type ERemoteClientPairWifiAPResult =
  (typeof ERemoteClientPairWifiAPResult)[keyof typeof ERemoteClientPairWifiAPResult];

export const EStreamingDongleFixResult = {
  k_EStreamingDongleFixResultSuccess: 1,
  k_EStreamingDongleFixResultFailure: 2,
} as const;

export type EStreamingDongleFixResult =
  (typeof EStreamingDongleFixResult)[keyof typeof EStreamingDongleFixResult];

export interface CMsgRemoteClientStatus {
  client_id?: bigint;
  instance_id?: bigint;
  status?: CMsgRemoteClientBroadcastStatus;
}

export interface CMsgRemoteClientDownloadStatus {
  current_connections?: number;
  current_bps?: number;
  total_bytes_downloaded?: bigint;
  recent_bps?: number;
  remote_client_id?: bigint;
  download_throttle_rate?: number;
  remote_client_name?: string;
}

export interface CMsgRemoteClientUploadStatus {
  served_app_id?: number;
  num_clients?: number;
  send_bytes_per_sec?: number;
  read_bytes_per_sec?: number;
  send_bytes_total?: bigint;
  read_bytes_total?: bigint;
  remote_client_id?: bigint;
  remote_client_name?: string;
}

export interface CMsgRemoteClientRestrictAutoUpdates {
  restrict_auto_updates?: boolean;
  restrict_auto_updates_start?: number;
  restrict_auto_updates_end?: number;
}

export interface AppStageProgress {
  in_progress?: bigint;
  total?: bigint;
  estimated_time_remaining_secs?: number;
  weight?: number;
}

export interface AppUpdateInfo {
  time_update_start?: number;
  bytes_to_download?: bigint;
  bytes_downloaded?: bigint;
  bytes_to_process?: bigint;
  bytes_processed?: bigint;
  estimated_seconds_remaining?: number;
  update_result?: number;
  update_state?: number;
  download_type?: number;
  staging_bytes_staged?: bigint;
  staging_bytes_to_stage?: bigint;
  bytes_to_disc_per_second?: number;
  progress_weights?: AppStageProgress[];
  time_deferred_until?: number;
  source_build_id?: number;
  target_build_id?: number;
}

export interface AppCloudStatus {
  status?: number;
  sync_state?: number;
  transfer_percentage?: number;
}

export interface CMsgRemoteClientAppStatus {
  status_updates?: CMsgRemoteClientAppStatus.AppStatus[];
}

export namespace CMsgRemoteClientAppStatus {
  export interface AppStatus {
    app_id?: number;
    app_install_state?: number;
    update_info?: AppUpdateInfo;
    shortcut_info?: CMsgRemoteClientAppStatus.ShortcutInfo;
    vr_not_required?: boolean;
    shader_update_available?: boolean;
    workshop_update_avilable?: boolean;
    download_complete?: boolean;
    cloud_status?: AppCloudStatus;
  }

  export interface ShortcutInfo {
    name?: string;
    icon?: string;
    categories?: string[];
    exepath?: string;
  }
}

export interface CMsgRemoteClientDownloadsManagement {
  change_queue_placement?: CMsgRemoteClientDownloadsManagement.ChangeAppQueuePlacement;
  change_download_index?: CMsgRemoteClientDownloadsManagement.ChangeDownloadIndex;
  enable_all_downloads?: boolean;
  remove_from_download_list_app_id?: number;
  suspend_download_throttling?: boolean;
  uninstalling_app_id?: number;
  installing_app_id?: number;
}

export namespace CMsgRemoteClientDownloadsManagement {
  export interface ChangeAppQueuePlacement {
    app_id?: number;
    queue_placement?: number;
  }

  export interface ChangeDownloadIndex {
    app_id?: number;
    download_index?: number;
  }
}

export interface CMsgRemoteClientUpdateDownloadsController {
  update_download_items?: boolean;
  update_download_overview?: boolean;
}

export interface CMsgRemoteClientPeerContentServerChanged {
  app_id?: number;
  num_connections?: number;
  remote_client_id?: bigint;
}

export interface CMsgRemoteClientDownloadingAppChanged {
  downloading_app_id?: number;
}

export interface CMsgRemoteClientSuspendLanPeerContent {
  suspend?: boolean;
}

export interface CMsgRemoteClientDownloadScheduleChanged {
  download_enabled?: boolean;
  start_index?: number;
  final_message?: boolean;
  num_apps_scheduled?: number;
  apps_scheduled?: number[];
}

export interface CMsgRemoteClientDownloadScheduleItemChanged {
  app_id?: number;
}

export interface CMsgRemoteClientAppUpdateStopped {
  app_id?: number;
  update_info?: AppUpdateInfo;
  error_detail?: string;
  install_folder_index?: number;
  app_install_state?: number;
}

export interface CMsgRemoteClientAppUpdateInfoComplete {
  result?: number;
}

export interface CMsgRemoteClientDownloadingAppID {
  downloading_app_id?: number;
  update_info?: AppUpdateInfo;
}

export interface CMsgRemoteClientInstallApp {
  app_id?: number;
}

export interface CMsgRemoteClientInstallAppResponse {
  e_launch_result?: number;
}

export interface CMsgRemoteClientStartStream {
  app_id?: number;
  environment?: number;
  gamepad_count?: number;
  launch_option?: number;
  lock_parental_lock?: boolean;
  unlock_parental_lock?: string;
  maximum_resolution_x?: number;
  maximum_resolution_y?: number;
  gamepads?: CMsgRemoteClientStartStream.ReservedGamepad[];
  audio_channel_count?: number;
  supported_transport?: EStreamTransport[];
  maximum_framerate_numerator?: number;
  maximum_framerate_denominator?: number;
  display_hdr?: boolean;
  launch_only?: boolean;
  gaming_device_type?: number;
  cloud_conflict_resolution?: number;
  controller_config_conflict_resolution?: number;
}

export namespace CMsgRemoteClientStartStream {
  export interface ReservedGamepad {
    controller_type?: number;
    controller_subtype?: number;
  }
}

export interface CMsgRemoteClientStartStreamResponse {
  e_launch_result?: number;
  stream_port?: number;
  launch_options?: number[];
  auth_token?: Buffer;
  transport?: EStreamTransport;
  relay_server?: string;
  launch_task?: string;
  launch_task_detail?: string;
  launch_tasks_done?: number;
  launch_tasks_total?: number;
  vr_connection_params?: string;
  launch_only?: boolean;
  cloud_conflict?: CMsgRemoteClientStartStreamResponse.CloudConflict;
}

export namespace CMsgRemoteClientStartStreamResponse {
  export interface CloudConflict {
    appid?: number;
    local_time?: number;
    remote_time?: number;
  }
}

export type CMsgRemoteClientPing = Record<string, never>;

export type CMsgRemoteClientPingResponse = Record<string, never>;

export interface CMsgRemoteClientAcceptEULA {
  app_id?: number[];
  eula_id?: string[];
  eula_version?: number[];
}

export interface CMsgRemoteClientAcceptAllEULAs {
  app_id?: number;
}

export interface CMsgRemoteClientGetControllerConfig {
  app_id?: number;
  controller_index?: number;
}

export interface CMsgRemoteClientGetControllerConfigResponse {
  eresult?: number;
  config_vdf?: Buffer;
}

export interface CMsgRemoteClientStreamingEnabled {
  enabled?: boolean;
}

export interface CMsgRemoteClientWifiAPStatus {
  ssid?: string;
  password?: string;
  wpa2_deprecated?: boolean;
  is_pairing_capable?: boolean;
  paired_network_hash?: bigint;
}

export interface CMsgRemoteClientPairWifiAP {
  ssid?: string;
  password?: string;
  supports_progress?: boolean;
}

export interface CMsgRemoteClientPairWifiAPResponse {
  e_pair_result?: number;
  ssid?: string;
  password?: string;
  steps_done?: number;
  steps_total?: number;
  step_name?: string;
  estimated_seconds?: number;
}
