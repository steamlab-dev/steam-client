/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export type CStorePreferences_GetIgnoreList_Request = Record<string, never>;

export interface CStorePreferences_GetIgnoreList_Response {
  ignore_list?: CStorePreferences_GetIgnoreList_Response_IgnoreListEntry[];
}

export interface CStorePreferences_GetIgnoreList_Response_IgnoreListEntry {
  appid?: number;
  packageid?: number;
  reason?: number;
}

export abstract class StorePreferencesService {
  abstract GetIgnoreList(
    request: CStorePreferences_GetIgnoreList_Request,
  ): Promise<CStorePreferences_GetIgnoreList_Response>;
}
