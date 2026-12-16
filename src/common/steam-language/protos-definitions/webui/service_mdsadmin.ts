/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CBuildManagement_SetAppBuildSortOrder_Request {
  appid?: number;
  betakeys?: string[];
}

export type CBuildManagement_SetAppBuildSortOrder_Response = Record<string, never>;

export interface CMDSAdmin_AppBuildUpdated_Notification {
  appid?: number;
  buildid?: number;
}

export interface CMDSAdmin_AppContentPurge_Request {
  app_id?: number;
}

export type CMDSAdmin_AppContentPurge_Response = Record<string, never>;

export interface CMDSAdmin_AppContentPurgeStatus_Request {
  app_id?: number;
}

export interface CMDSAdmin_AppContentPurgeStatus_Response {
  app_id?: number;
  status?: number;
  accountid_requester?: number;
  accountid_confirmer?: number;
  time_requested?: bigint;
  time_confirmed?: bigint;
  time_ended?: bigint;
}

export interface CMDSAdmin_BeginOriginMigrationJob_Request {
  depot_id?: number;
  allow_creating_new_migration?: boolean;
  restart_migration?: boolean;
}

export type CMDSAdmin_BeginOriginMigrationJob_Response = Record<string, never>;

export interface CMDSAdmin_ChunkStorageLocation {
  location_id?: number;
  host?: string;
  path?: string;
  headers_for_put?: CMsgKeyValueSet;
  virtual_host?: string;
  use_https?: boolean;
  storage_provider?: string;
}

export interface CMDSAdmin_CSFailedToReadChunkFromStorage_Notification {
  depot_id?: number;
  sha?: Buffer;
  origin_id?: number;
  eresult?: number;
}

export interface CMDSAdmin_CSPurgeDepot_Notification {
  depot_id?: number;
}

export interface CMDSAdmin_DepotDownloadBytesInfo {
  depotid?: number;
  parentappid?: number;
  oslist?: string;
}

export interface CMDSAdmin_DepotIngestChunkReceived_Request {
  appid?: number;
  depot_id?: number;
  build_handle?: bigint;
  sha?: Buffer;
  compressed_size?: number;
  need_encryption_key?: boolean;
  compressed_md5?: string;
}

export interface CMDSAdmin_DepotIngestChunkReceived_Response {
  original_size?: number;
  encryption_key?: Buffer;
  storage_locations?: CMDSAdmin_ChunkStorageLocation[];
}

export interface CMDSAdmin_DepotIngestChunkStorageFailure_Notification {
  appid?: number;
  depot_id?: number;
  build_handle?: bigint;
  sha?: Buffer;
}

export interface CMDSAdmin_DepotIngestChunkStored_Request {
  appid?: number;
  depot_id?: number;
  build_handle?: bigint;
  sha?: Buffer;
  compressed_crc?: number;
  storage_locations?: CMDSAdmin_ChunkStorageLocation[];
}

export type CMDSAdmin_DepotIngestChunkStored_Response = Record<string, never>;

export interface CMDSAdmin_GetDepotChunkLocation_Request {
  depot_id?: number;
  sha?: Buffer;
  storage_provider_preference?: string;
}

export interface CMDSAdmin_GetDepotChunkLocation_Response {
  cub_chunk?: number;
  crc_chunk?: number;
  url_host?: string;
  url_path?: string;
  use_https?: boolean;
  origin_id?: number;
  storage_provider?: string;
  request_headers?: CMsgKeyValueSet;
}

export interface CMDSAdmin_GetDepotDownloadBytes_Request {
  depots?: CMDSAdmin_DepotDownloadBytesInfo[];
}

export interface CMDSAdmin_GetDepotDownloadBytes_Response {
  windows?: bigint;
  macos?: bigint;
  linux?: bigint;
}

export interface CMDSAdmin_InvalidateDepotMetadata_Notification {
  depotid?: number;
  sysid_sender?: number;
  manifestid?: bigint;
}

export interface CMDSAdmin_ManifestAppBranchInfo_Request {
  appid?: number;
  depot_id?: number;
  manifest_id?: bigint;
  branch?: string;
}

export interface CMDSAdmin_ManifestAppBranchInfo_Response {
  manifest_part_of_app_branch?: boolean;
  app_was_released_or_is_current_build?: boolean;
  time_most_recent_release?: bigint;
}

export interface CMDSAdmin_MDSFlushDepotCache_Notification {
  depot_id?: number;
}

export interface CMDSAdmin_MDSFlushManifestVersion_Notification {
  depot_id?: number;
  manifestid?: bigint;
}

export interface CMDSAdmin_NewChunkAnnouncement_Notification {
  depot_id?: number;
  sha?: Buffer;
}

export type CMDSAdmin_ReloadOriginStorageInfo_Notification = Record<string, never>;

export interface CMsgKeyValuePair {
  name?: string;
  value?: string;
}

export interface CMsgKeyValueSet {
  pairs?: CMsgKeyValuePair[];
}

export abstract class MDSAdminService {
  abstract AppBuildUpdated(request: CMDSAdmin_AppBuildUpdated_Notification): Promise<void>;
  abstract BeginOriginMigrationJob(
    request: CMDSAdmin_BeginOriginMigrationJob_Request,
  ): Promise<CMDSAdmin_BeginOriginMigrationJob_Response>;
  abstract ChunkReceived(
    request: CMDSAdmin_DepotIngestChunkReceived_Request,
  ): Promise<CMDSAdmin_DepotIngestChunkReceived_Response>;
  abstract ChunkStorageFailure(
    request: CMDSAdmin_DepotIngestChunkStorageFailure_Notification,
  ): Promise<void>;
  abstract ChunkStored(
    request: CMDSAdmin_DepotIngestChunkStored_Request,
  ): Promise<CMDSAdmin_DepotIngestChunkStored_Response>;
  abstract CSFailedToReadChunkFromStorage(
    request: CMDSAdmin_CSFailedToReadChunkFromStorage_Notification,
  ): Promise<void>;
  abstract CSPurgeDepot(request: CMDSAdmin_CSPurgeDepot_Notification): Promise<void>;
  abstract GetAppContentPurgeStatus(
    request: CMDSAdmin_AppContentPurgeStatus_Request,
  ): Promise<CMDSAdmin_AppContentPurgeStatus_Response>;
  abstract GetDepotChunkLocation(
    request: CMDSAdmin_GetDepotChunkLocation_Request,
  ): Promise<CMDSAdmin_GetDepotChunkLocation_Response>;
  abstract GetDepotDownloadBytes(
    request: CMDSAdmin_GetDepotDownloadBytes_Request,
  ): Promise<CMDSAdmin_GetDepotDownloadBytes_Response>;
  abstract GetManifestAppBranchInfo(
    request: CMDSAdmin_ManifestAppBranchInfo_Request,
  ): Promise<CMDSAdmin_ManifestAppBranchInfo_Response>;
  abstract InvalidateDepotMetadata(
    request: CMDSAdmin_InvalidateDepotMetadata_Notification,
  ): Promise<void>;
  abstract MDSFlushDepotCache(request: CMDSAdmin_MDSFlushDepotCache_Notification): Promise<void>;
  abstract MDSFlushManifestVersion(
    request: CMDSAdmin_MDSFlushManifestVersion_Notification,
  ): Promise<void>;
  abstract NewChunkAnnouncement(
    request: CMDSAdmin_NewChunkAnnouncement_Notification,
  ): Promise<void>;
  abstract ReloadOriginStorageInfo(
    request: CMDSAdmin_ReloadOriginStorageInfo_Notification,
  ): Promise<void>;
  abstract RequestAppContentPurge(
    request: CMDSAdmin_AppContentPurge_Request,
  ): Promise<CMDSAdmin_AppContentPurge_Response>;
  abstract SetAppBuildSortOrder(
    request: CBuildManagement_SetAppBuildSortOrder_Request,
  ): Promise<CBuildManagement_SetAppBuildSortOrder_Response>;
}
