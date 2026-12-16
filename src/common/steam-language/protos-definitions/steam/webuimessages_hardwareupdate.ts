/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { WebUINoResponse } from "./webuimessages_base";

export const EHardwareUpdateDeviceType = {
  Triton_BL: 0,
  Proteus_BL: 1,
  Triton_USB: 2,
  Triton_BLE: 3,
  Triton_ESB: 4,
  Proteus_USB: 5,
  Nereid_USB: 6,
} as const;

export type EHardwareUpdateDeviceType =
  (typeof EHardwareUpdateDeviceType)[keyof typeof EHardwareUpdateDeviceType];

export const EHardwareUpdatePriority = {
  Low: 0,
  Normal: 1,
  Suggested: 2,
  Required: 3,
} as const;

export type EHardwareUpdatePriority =
  (typeof EHardwareUpdatePriority)[keyof typeof EHardwareUpdatePriority];

export type CHardwareUpdate_GetState_Request = Record<string, never>;

export interface CHardwareUpdate_GetState_Response {
  is_updater_supported?: boolean;
  has_seen_controllers?: boolean;
}

export type CHardwareUpdate_StateChanged_Notification = Record<string, never>;

export type CHardwareUpdate_CheckForUpdates_Request = Record<string, never>;

export interface CMsgAvailableHardwareUpdate {
  etype?: EHardwareUpdateDeviceType;
  serial_number?: string;
  current_ts?: bigint;
  update_ts?: bigint;
  priority?: EHardwareUpdatePriority;
  is_downgrade?: boolean;
}

export interface CHardwareUpdate_CheckForUpdates_Response {
  updates?: CMsgAvailableHardwareUpdate[];
}

export interface CHardwareUpdate_Update_Request {
  serial_number?: string;
  update_all?: boolean;
}

export type CHardwareUpdate_Update_Response = Record<string, never>;

export interface CHardwareUpdate_UpdateProgress_Notification {
  progress?: number;
}

export type CHardwareUpdate_UpdateStateChanged_Notification = Record<string, never>;

export interface CHardwareUpdate_PrepForUpdate_Request {
  serial_number?: string;
}

export type CHardwareUpdate_PrepForUpdate_Response = Record<string, never>;

export type CHardwareUpdate_EnumerateDevices_Request = Record<string, never>;

export interface CHardwareUpdate_EnumerateDevices_Response {
  devices?: CHardwareUpdate_EnumerateDevices_Response.Device[];
}

export namespace CHardwareUpdate_EnumerateDevices_Response {
  export interface Device {
    etype?: EHardwareUpdateDeviceType;
    serial_number?: string;
    current_ts?: bigint;
  }
}

export abstract class HardwareUpdateService {
  abstract GetState(
    request: CHardwareUpdate_GetState_Request,
  ): Promise<CHardwareUpdate_GetState_Response>;
  abstract NotifyStateChanged(
    request: CHardwareUpdate_StateChanged_Notification,
  ): Promise<WebUINoResponse>;
  abstract EnumerateDevices(
    request: CHardwareUpdate_EnumerateDevices_Request,
  ): Promise<CHardwareUpdate_EnumerateDevices_Response>;
  abstract CheckForUpdates(
    request: CHardwareUpdate_CheckForUpdates_Request,
  ): Promise<CHardwareUpdate_CheckForUpdates_Response>;
  abstract PrepForUpdate(
    request: CHardwareUpdate_PrepForUpdate_Request,
  ): Promise<CHardwareUpdate_PrepForUpdate_Response>;
  abstract Update(
    request: CHardwareUpdate_Update_Request,
  ): Promise<CHardwareUpdate_Update_Response>;
  abstract NotifyUpdateProgress(
    request: CHardwareUpdate_UpdateProgress_Notification,
  ): Promise<WebUINoResponse>;
  abstract NotifyUpdateStateChanged(
    request: CHardwareUpdate_UpdateStateChanged_Notification,
  ): Promise<WebUINoResponse>;
}
