/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { UserSystemInformation } from "./common";

export type CUser_GetCachedFriendData_Request = Record<string, never>;

export interface CUser_GetCachedFriendData_Response {
  players?: CUser_GetCachedFriendData_Response_Player[];
}

export interface CUser_GetCachedFriendData_Response_Player {
  accountid?: number;
  persona_name?: string;
  avatar_hash?: string;
  nickname?: string;
  is_friend?: boolean;
  is_family?: boolean;
}

export type CUser_GetSavedHardwareInfo_Request = Record<string, never>;

export interface CUser_GetSavedHardwareInfo_Response {
  friendly_name?: string;
  saved_hardware_id?: bigint;
  system_info?: UserSystemInformation;
}

export interface CUser_SaveHardwareInfo_Request {
  friendly_name?: string;
}

export interface CUser_SaveHardwareInfo_Response {
  saved_hardware_id?: bigint;
}

export abstract class UserService {
  abstract GetCachedFriendData(
    request: CUser_GetCachedFriendData_Request,
  ): Promise<CUser_GetCachedFriendData_Response>;
  abstract GetSavedHardwareInfo(
    request: CUser_GetSavedHardwareInfo_Request,
  ): Promise<CUser_GetSavedHardwareInfo_Response>;
  abstract SaveHardwareInfo(
    request: CUser_SaveHardwareInfo_Request,
  ): Promise<CUser_SaveHardwareInfo_Response>;
}
