/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export type CHardwareUpdate_CheckForUpdates_Request = Record<string, never>;

export interface CHardwareUpdate_CheckForUpdates_Response {
  updates?: CMsgAvailableHardwareUpdate[];
}

export type CHardwareUpdate_EnumerateDevices_Request = Record<string, never>;

export interface CHardwareUpdate_EnumerateDevices_Response {
  devices?: CHardwareUpdate_EnumerateDevices_Response_Device[];
}

export interface CHardwareUpdate_EnumerateDevices_Response_Device {
  etype?: number;
  serial_number?: string;
  current_ts?: bigint;
}

export type CHardwareUpdate_GetState_Request = Record<string, never>;

export interface CHardwareUpdate_GetState_Response {
  is_updater_supported?: boolean;
  has_seen_controllers?: boolean;
}

export interface CHardwareUpdate_PrepForUpdate_Request {
  serial_number?: string;
}

export type CHardwareUpdate_PrepForUpdate_Response = Record<string, never>;

export type CHardwareUpdate_StateChanged_Notification = Record<string, never>;

export interface CHardwareUpdate_Update_Request {
  serial_number?: string;
  update_all?: boolean;
}

export type CHardwareUpdate_Update_Response = Record<string, never>;

export interface CHardwareUpdate_UpdateProgress_Notification {
  progress?: number;
}

export type CHardwareUpdate_UpdateStateChanged_Notification = Record<string, never>;

export interface CMsgAvailableHardwareUpdate {
  etype?: number;
  serial_number?: string;
  current_ts?: bigint;
  update_ts?: bigint;
  priority?: number;
  is_downgrade?: boolean;
}

export abstract class HardwareUpdateService {
  abstract CheckForUpdates(
    request: CHardwareUpdate_CheckForUpdates_Request,
  ): Promise<CHardwareUpdate_CheckForUpdates_Response>;
  abstract EnumerateDevices(
    request: CHardwareUpdate_EnumerateDevices_Request,
  ): Promise<CHardwareUpdate_EnumerateDevices_Response>;
  abstract GetState(
    request: CHardwareUpdate_GetState_Request,
  ): Promise<CHardwareUpdate_GetState_Response>;
  abstract NotifyStateChanged(request: CHardwareUpdate_StateChanged_Notification): Promise<void>;
  abstract NotifyUpdateProgress(
    request: CHardwareUpdate_UpdateProgress_Notification,
  ): Promise<void>;
  abstract NotifyUpdateStateChanged(
    request: CHardwareUpdate_UpdateStateChanged_Notification,
  ): Promise<void>;
  abstract PrepForUpdate(
    request: CHardwareUpdate_PrepForUpdate_Request,
  ): Promise<CHardwareUpdate_PrepForUpdate_Response>;
  abstract Update(
    request: CHardwareUpdate_Update_Request,
  ): Promise<CHardwareUpdate_Update_Response>;
}
