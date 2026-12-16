/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type {
  CRemoteClient_SteamBroadcast_Notification,
  CRemoteClient_SteamToSteam_Notification,
  CRemotePlayTogether_Notification,
} from "./common";

export type CRemoteClient_DisableSteamBroadcast_Notification = Record<string, never>;

export type CRemoteClient_EnableSteamBroadcast_Notification = Record<string, never>;

export interface CRemoteClient_RegisterStatusUpdate_Notification {
  session_id?: bigint;
  steamid?: bigint;
  device_id?: bigint;
  disable_polling?: boolean;
}

export interface CRemoteClient_RemotePacket_Notification {
  session_id?: bigint;
  steamid?: bigint;
  payload?: Buffer;
}

export interface CRemoteClient_Task {
  type?: number;
  task_id?: bigint;
  url?: string;
  file_id?: bigint;
}

export interface CRemoteClient_TaskList_Notification {
  remote_client_id?: bigint;
  tasklist?: CRemoteClient_Task[];
}

export interface CRemoteClient_UnregisterStatusUpdate_Notification {
  session_id?: bigint;
  steamid?: bigint;
}

export abstract class RemoteClientSteamClientService {
  abstract NotifyDisableSteamBroadcast(
    request: CRemoteClient_DisableSteamBroadcast_Notification,
  ): Promise<void>;
  abstract NotifyEnableSteamBroadcast(
    request: CRemoteClient_EnableSteamBroadcast_Notification,
  ): Promise<void>;
  abstract NotifyRegisterStatusUpdate(
    request: CRemoteClient_RegisterStatusUpdate_Notification,
  ): Promise<void>;
  abstract NotifyRemotePacket(request: CRemoteClient_RemotePacket_Notification): Promise<void>;
  abstract NotifyRemotePlayTogetherPacket(request: CRemotePlayTogether_Notification): Promise<void>;
  abstract NotifySteamBroadcastPacket(
    request: CRemoteClient_SteamBroadcast_Notification,
  ): Promise<void>;
  abstract NotifySteamToSteamPacket(
    request: CRemoteClient_SteamToSteam_Notification,
  ): Promise<void>;
  abstract NotifyTaskList(request: CRemoteClient_TaskList_Notification): Promise<void>;
  abstract NotifyUnregisterStatusUpdate(
    request: CRemoteClient_UnregisterStatusUpdate_Notification,
  ): Promise<void>;
}
