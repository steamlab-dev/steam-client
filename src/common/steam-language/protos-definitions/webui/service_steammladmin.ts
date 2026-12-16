/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CSteamMLAdmin_CreateProblem_Request {
  problem?: CSteamMLProblemMsg;
}

export interface CSteamMLAdmin_CreateProblem_Response {
  problem?: CSteamMLProblemMsg;
}

export interface CSteamMLAdmin_DeleteProblem_Request {
  problemid?: bigint;
}

export type CSteamMLAdmin_DeleteProblem_Response = Record<string, never>;

export type CSteamMLAdmin_GetProblemList_Request = Record<string, never>;

export interface CSteamMLAdmin_GetProblemList_Response {
  problems?: CSteamMLProblemMsg[];
}

export interface CSteamMLAdmin_GetSchemaDetails_Request {
  appid?: number;
  schemaid?: bigint;
}

export interface CSteamMLAdmin_GetSchemaDetails_Response {
  schema_description_json?: string;
}

export interface CSteamMLAdmin_GetSchemaList_Request {
  appid?: number;
  include_steamml_app?: boolean;
}

export interface CSteamMLAdmin_GetSchemaList_Response {
  schemas?: CSteamMLSchemaDetailsMsg[];
}

export interface CSteamMLAdmin_ReadProblem_Request {
  problemid?: bigint;
}

export interface CSteamMLAdmin_ReadProblem_Response {
  problem?: CSteamMLProblemMsg;
}

export interface CSteamMLAdmin_ReloadSchemaStatus_Request {
  appid?: number;
  problem?: number;
}

export type CSteamMLAdmin_ReloadSchemaStatus_Response = Record<string, never>;

export interface CSteamMLAdmin_UpdateProblem_Request {
  problem?: CSteamMLProblemMsg;
}

export interface CSteamMLAdmin_UpdateProblem_Response {
  problem?: CSteamMLProblemMsg;
}

export interface CSteamMLProblemMsg {
  name?: string;
  problemid?: bigint;
  problem_description?: string;
  accountid?: number;
  create_time?: number;
  update_time?: number;
  active?: boolean;
  use_steam_data?: boolean;
  use_app_specific_data?: boolean;
  schemaid?: bigint[];
  label_provider_type?: number;
  label_provider_python_function?: string;
  label_provider_schemaid?: bigint;
}

export interface CSteamMLSchemaDetailsMsg {
  name?: string;
  appid?: number;
  schemaid?: bigint;
  keep_count?: number;
  row_count?: number;
}

export abstract class SteamMLAdminService {
  abstract CreateProblem(
    request: CSteamMLAdmin_CreateProblem_Request,
  ): Promise<CSteamMLAdmin_CreateProblem_Response>;
  abstract DeleteProblem(
    request: CSteamMLAdmin_DeleteProblem_Request,
  ): Promise<CSteamMLAdmin_DeleteProblem_Response>;
  abstract GetProblemList(
    request: CSteamMLAdmin_GetProblemList_Request,
  ): Promise<CSteamMLAdmin_GetProblemList_Response>;
  abstract GetSchemaDetails(
    request: CSteamMLAdmin_GetSchemaDetails_Request,
  ): Promise<CSteamMLAdmin_GetSchemaDetails_Response>;
  abstract GetSchemaList(
    request: CSteamMLAdmin_GetSchemaList_Request,
  ): Promise<CSteamMLAdmin_GetSchemaList_Response>;
  abstract ReadProblem(
    request: CSteamMLAdmin_ReadProblem_Request,
  ): Promise<CSteamMLAdmin_ReadProblem_Response>;
  abstract ReloadSchemaStatus(
    request: CSteamMLAdmin_ReloadSchemaStatus_Request,
  ): Promise<CSteamMLAdmin_ReloadSchemaStatus_Response>;
  abstract UpdateProblem(
    request: CSteamMLAdmin_UpdateProblem_Request,
  ): Promise<CSteamMLAdmin_UpdateProblem_Response>;
}
