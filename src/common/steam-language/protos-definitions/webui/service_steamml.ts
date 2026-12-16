/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { NotImplemented } from "./common_base";

export interface CSteamML_GetLogContents_Request {
  steamid?: bigint;
  appid?: number;
  channel?: string;
  subchannel?: string;
  line_limit?: number;
  reverse_order?: boolean;
  version?: number;
}

export interface CSteamML_GetLogContents_Response {
  log?: CSteamMLLog;
}

export interface CSteamMLLog {
  key?: string;
  lines?: CSteamMLLogLine[];
}

export interface CSteamMLLogLine {
  contents?: Buffer;
  time_created?: number;
  contents_is_compressed?: boolean;
  version?: number;
}

export interface SteamML_FullAccountUpdate_Request {
  steamids?: bigint[];
  appids?: number[];
  problem?: number;
}

export type SteamML_FullAccountUpdate_Response = Record<string, never>;

export interface SteamML_GetLogContentsForTraining_Request {
  name?: string;
  lane?: number;
  stride?: number;
  salt?: number;
  goal_examples?: number;
  train_pcg?: number;
  train_accept?: boolean;
  appid?: number;
  channel?: string;
  restart?: boolean;
  count_lines_as_examples?: boolean;
  retry?: boolean;
  version?: number;
}

export interface SteamML_GetLogContentsForTraining_Response {
  logs?: CSteamMLLog[];
}

export interface SteamML_PartialAccountUpdate_Request {
  steamids?: bigint[];
  appids?: number[];
  schema_updates?: number[];
}

export type SteamML_PartialAccountUpdate_Response = Record<string, never>;

export interface SteamML_SetModelStatus_Request {
  modelid?: bigint;
  appid?: number;
  calculate?: boolean;
  report?: boolean;
  evaluate?: boolean;
  problem?: number;
  threshold_record?: number;
  threshold_ban?: number;
  count_required?: number;
}

export type SteamML_SetModelStatus_Response = Record<string, never>;

export abstract class SteamMLService {
  abstract FullAccountUpdate(
    request: SteamML_FullAccountUpdate_Request,
  ): Promise<SteamML_FullAccountUpdate_Response>;
  abstract GetLogContents(
    request: CSteamML_GetLogContents_Request,
  ): Promise<CSteamML_GetLogContents_Response>;
  abstract GetLogContentsForTraining(
    request: SteamML_GetLogContentsForTraining_Request,
  ): Promise<SteamML_GetLogContentsForTraining_Response>;
  abstract OnEmitMLInfo(request: NotImplemented): Promise<void>;
  abstract PartialAccountUpdate(
    request: SteamML_PartialAccountUpdate_Request,
  ): Promise<SteamML_PartialAccountUpdate_Response>;
  abstract SetModelStatus(
    request: SteamML_SetModelStatus_Request,
  ): Promise<SteamML_SetModelStatus_Response>;
}
