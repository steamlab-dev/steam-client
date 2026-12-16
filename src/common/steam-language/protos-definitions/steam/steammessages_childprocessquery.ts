/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { EGpuDriverId } from "./enums";

export const EChildProcessQueryCommand = {
  k_EChildProcessQueryCommand_Invalid: 0,
  k_EChildProcessQueryCommand_GpuTopology: 1,
  k_EChildProcessQueryCommand_EnumerateHostAppsLinux: 2,
  k_EChildProcessQueryCommand_GetHostAppLinux: 3,
  k_EChildProcessQueryCommand_Max: 4,
} as const;

export type EChildProcessQueryCommand =
  (typeof EChildProcessQueryCommand)[keyof typeof EChildProcessQueryCommand];

export interface CMsgChildProcessQueryResponse {
  response?:
    | { gpu_topology: CMsgChildProcessQueryGpuTopology }
    | { host_apps: CMsgChildProcessQueryEnumerateHostAppsLinux }
    | { host_app: CMsgChildProcessQueryGetHostAppLinux };
}

export interface CMsgChildProcessQueryGpuTopology {
  gpus?: CMsgChildProcessQueryGpuTopology.GpuInfo[];
  default_gpu_id?: number;
}

export namespace CMsgChildProcessQueryGpuTopology {
  export interface GpuInfo {
    id?: number;
    name?: string;
    vram_size_bytes?: bigint;
    driver_id?: EGpuDriverId;
    driver_version_major?: number;
    driver_version_minor?: number;
    driver_version_patch?: number;
    luid?: bigint;
  }
}

export interface CMsgHostAppInfo {
  name?: string;
  path_exe?: string;
  args?: string[];
  path_shortcut?: string;
  icon_name?: string;
  is_terminal?: boolean;
}

export interface CMsgChildProcessQueryEnumerateHostAppsLinux {
  apps?: CMsgHostAppInfo[];
}

export interface CMsgChildProcessQueryGetHostAppLinux {
  app?: CMsgHostAppInfo;
}
