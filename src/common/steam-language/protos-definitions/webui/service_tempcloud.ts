/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CTempCloud_DeleteFile_Request {
  file_id?: bigint;
}

export type CTempCloud_DeleteFile_Response = Record<string, never>;

export interface CTempCloud_RecordFileUploaded_Request {
  bucket?: number;
  ugcid?: bigint;
  appid?: number;
  url?: string;
  client_id?: bigint;
  content_game_id?: bigint;
  duration_seconds?: number;
  machine_name?: string;
  file_size?: bigint;
  media_type?: number;
  thumbnail_url?: string;
}

export type CTempCloud_RecordFileUploaded_Response = Record<string, never>;

export abstract class TempCloudService {
  abstract DeleteFile(
    request: CTempCloud_DeleteFile_Request,
  ): Promise<CTempCloud_DeleteFile_Response>;
  abstract RecordFileUploaded(
    request: CTempCloud_RecordFileUploaded_Request,
  ): Promise<CTempCloud_RecordFileUploaded_Response>;
}
