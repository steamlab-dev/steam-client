/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { UserSystemInformation } from "./common";

export interface CAccountHardware_CompleteSteamControllerRegistration_Request {
  serial_number?: string;
  controller_code?: string;
}

export type CAccountHardware_CompleteSteamControllerRegistration_Response = Record<string, never>;

export interface CAccountHardware_DeRegisterSteamController_Request {
  serial_number?: string;
  controller_code?: string;
  accountid?: number;
}

export type CAccountHardware_DeRegisterSteamController_Response = Record<string, never>;

export interface CAccountHardware_GetPersonalizationFile_Request {
  serial_number?: string;
  accountid?: number;
}

export interface CAccountHardware_GetPersonalizationFile_Response {
  publishedfileid?: bigint;
}

export interface CAccountHardware_GetSavedHardwareList_Request {
  steamid?: bigint;
}

export interface CAccountHardware_GetSavedHardwareList_Response {
  saved_hardware?: CAccountHardware_SavedHardware_Details[];
}

export interface CAccountHardware_GetSteamDeckComponents_Request {
  serial_number?: string;
  controller_code?: string;
}

export interface CAccountHardware_GetSteamDeckComponents_Response {
  json_components?: string;
}

export interface CAccountHardware_ManageSavedHardware_Request {
  hardware_id?: bigint;
  delete_hardware?: boolean;
  friendly_name_update?: string;
}

export type CAccountHardware_ManageSavedHardware_Response = Record<string, never>;

export interface CAccountHardware_QueryAccountsRegisteredToSerial_Accounts {
  accountid?: number;
  registration_complete?: boolean;
}

export interface CAccountHardware_QueryAccountsRegisteredToSerial_Request {
  serial_number?: string;
  controller_code?: string;
}

export interface CAccountHardware_QueryAccountsRegisteredToSerial_Response {
  accounts?: CAccountHardware_QueryAccountsRegisteredToSerial_Accounts[];
}

export interface CAccountHardware_RegisterSteamController_Request {
  serial_number?: string;
  controller_code?: string;
}

export type CAccountHardware_RegisterSteamController_Response = Record<string, never>;

export interface CAccountHardware_RegisterSteamMachine_Request {
  serial_number?: string;
  machine_code?: string;
}

export type CAccountHardware_RegisterSteamMachine_Response = Record<string, never>;

export interface CAccountHardware_RegisterValveIndexComponent_Request {
  serial_number?: string;
  manufacturer_serial_number?: string;
  component_code?: string;
  component_type?: number;
  estimated_time_registered?: number;
}

export type CAccountHardware_RegisterValveIndexComponent_Response = Record<string, never>;

export interface CAccountHardware_SavedHardware_Details {
  hardware_id?: bigint;
  friendly_name?: string;
  timestamp_created?: number;
  hardware_cluster_id?: bigint;
  system_info?: UserSystemInformation;
}

export interface CAccountHardware_SaveHardware_Request {
  friendly_name?: string;
  system_info?: UserSystemInformation;
  backfill_user_reviews?: boolean;
}

export interface CAccountHardware_SaveHardware_Response {
  hardware_id?: bigint;
}

export interface CAccountHardware_SetPersonalizationFile_Request {
  serial_number?: string;
  publishedfileid?: bigint;
  accountid?: number;
}

export type CAccountHardware_SetPersonalizationFile_Response = Record<string, never>;

export interface CAccountHardware_SteamControllerGetConfig_ControllerConfig {
  appidorname?: string;
  publishedfileid?: bigint;
  templatename?: string;
  serial_number?: string;
  autosave?: boolean;
}

export interface CAccountHardware_SteamControllerGetConfig_Request {
  serial_number?: string;
  controller_code?: string;
  accountid?: number;
  appidorname?: string;
  controller_type?: number;
  only_for_this_serial?: boolean;
}

export interface CAccountHardware_SteamControllerGetConfig_Response {
  configurations?: CAccountHardware_SteamControllerGetConfig_ControllerConfig[];
}

export interface CAccountHardware_SteamControllerSetConfig_ControllerConfig {
  appidorname?: string;
  publishedfileid?: bigint;
  templatename?: string;
}

export interface CAccountHardware_SteamControllerSetConfig_Request {
  serial_number?: string;
  controller_code?: string;
  accountid?: number;
  configurations?: CAccountHardware_SteamControllerSetConfig_ControllerConfig[];
  controller_type?: number;
  only_for_this_serial?: boolean;
}

export type CAccountHardware_SteamControllerSetConfig_Response = Record<string, never>;

export interface CAccountHardware_UpdateControllerUsageReport_Request {
  controllers?: CAccountHardware_UpdateControllerUsageReport_Request_Controller[];
}

export interface CAccountHardware_UpdateControllerUsageReport_Request_Controller {
  serial_number?: string;
  controller_code?: string;
}

export type CAccountHardware_UpdateControllerUsageReport_Response = Record<string, never>;

export interface CAccountHardware_VRCompatibilityCheck_Request {
  product_name?: string;
  values?: CAccountHardware_VRCompatibilityCheck_Request_Pair[];
}

export interface CAccountHardware_VRCompatibilityCheck_Request_Pair {
  key?: string;
  value?: string;
}

export interface CAccountHardware_VRCompatibilityCheck_Response {
  values?: CAccountHardware_VRCompatibilityCheck_Response_Pair[];
  components?: CAccountHardware_VRCompatibilityCheck_Response_ComponentDisplay[];
}

export interface CAccountHardware_VRCompatibilityCheck_Response_ComponentDisplay {
  name?: string;
  image?: string;
  value?: string;
}

export interface CAccountHardware_VRCompatibilityCheck_Response_Pair {
  key?: string;
  value?: string;
}

export abstract class AccountHardwareService {
  abstract CompleteSteamControllerRegistration(
    request: CAccountHardware_CompleteSteamControllerRegistration_Request,
  ): Promise<CAccountHardware_CompleteSteamControllerRegistration_Response>;
  abstract DeRegisterSteamController(
    request: CAccountHardware_DeRegisterSteamController_Request,
  ): Promise<CAccountHardware_DeRegisterSteamController_Response>;
  abstract GetControllerPersonalizationFile(
    request: CAccountHardware_GetPersonalizationFile_Request,
  ): Promise<CAccountHardware_GetPersonalizationFile_Response>;
  abstract GetDesiredControllerConfigForApp(
    request: CAccountHardware_SteamControllerGetConfig_Request,
  ): Promise<CAccountHardware_SteamControllerGetConfig_Response>;
  abstract GetSavedHardwareList(
    request: CAccountHardware_GetSavedHardwareList_Request,
  ): Promise<CAccountHardware_GetSavedHardwareList_Response>;
  abstract GetSteamDeckComponents(
    request: CAccountHardware_GetSteamDeckComponents_Request,
  ): Promise<CAccountHardware_GetSteamDeckComponents_Response>;
  abstract ManageSavedHardware(
    request: CAccountHardware_ManageSavedHardware_Request,
  ): Promise<CAccountHardware_ManageSavedHardware_Response>;
  abstract QueryAccountsRegisteredToController(
    request: CAccountHardware_QueryAccountsRegisteredToSerial_Request,
  ): Promise<CAccountHardware_QueryAccountsRegisteredToSerial_Response>;
  abstract RegisterSteamController(
    request: CAccountHardware_RegisterSteamController_Request,
  ): Promise<CAccountHardware_RegisterSteamController_Response>;
  abstract RegisterSteamMachine(
    request: CAccountHardware_RegisterSteamMachine_Request,
  ): Promise<CAccountHardware_RegisterSteamMachine_Response>;
  abstract RegisterValveIndexComponent(
    request: CAccountHardware_RegisterValveIndexComponent_Request,
  ): Promise<CAccountHardware_RegisterValveIndexComponent_Response>;
  abstract SaveHardware(
    request: CAccountHardware_SaveHardware_Request,
  ): Promise<CAccountHardware_SaveHardware_Response>;
  abstract SetControllerPersonalizationFile(
    request: CAccountHardware_SetPersonalizationFile_Request,
  ): Promise<CAccountHardware_SetPersonalizationFile_Response>;
  abstract SetDesiredControllerConfigForApp(
    request: CAccountHardware_SteamControllerSetConfig_Request,
  ): Promise<CAccountHardware_SteamControllerSetConfig_Response>;
  abstract UpdateControllerUsageReport(
    request: CAccountHardware_UpdateControllerUsageReport_Request,
  ): Promise<CAccountHardware_UpdateControllerUsageReport_Response>;
  abstract VRCompatibilityCheck(
    request: CAccountHardware_VRCompatibilityCheck_Request,
  ): Promise<CAccountHardware_VRCompatibilityCheck_Response>;
}
