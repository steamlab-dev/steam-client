/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CCrashReport_FinishCrashUpload_Request {
  gid?: bigint;
}

export type CCrashReport_FinishCrashUpload_Response = Record<string, never>;

export interface CCrashReport_GetUserReports_Request {
  steamid?: bigint;
  limit?: number;
}

export interface CCrashReport_GetUserReports_Response {
  reports?: CCrashReport_GetUserReports_Response_Report[];
  hit_limit?: boolean;
}

export interface CCrashReport_GetUserReports_Response_Report {
  have_dump_file?: boolean;
  dump_file_size?: number;
  product?: string;
  build?: string;
  version?: string;
  platform?: string;
  crash_time?: number;
  stack?: string;
  note?: string;
}

export interface CCrashReport_StartCrashUpload_Request {
  steamid?: bigint;
  have_dump_file?: boolean;
  dump_file_size?: number;
  product?: string;
  build?: string;
  version?: string;
  platform?: string;
  crash_time?: number;
  stack?: string;
  note?: string;
}

export interface CCrashReport_StartCrashUpload_Response {
  url?: string;
  gid?: bigint;
  headers?: CMsgKeyValueSet;
}

export interface CMsgKeyValuePair {
  name?: string;
  value?: string;
}

export interface CMsgKeyValueSet {
  pairs?: CMsgKeyValuePair[];
}

export abstract class CrashReportService {
  abstract FinishCrashUpload(
    request: CCrashReport_FinishCrashUpload_Request,
  ): Promise<CCrashReport_FinishCrashUpload_Response>;
  abstract GetUserReports(
    request: CCrashReport_GetUserReports_Request,
  ): Promise<CCrashReport_GetUserReports_Response>;
  abstract StartCrashUpload(
    request: CCrashReport_StartCrashUpload_Request,
  ): Promise<CCrashReport_StartCrashUpload_Response>;
}
