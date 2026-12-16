/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

import type * as Enums from "./enums";

export interface AppCloudStatus {
  status?: number;
  sync_state?: number;
  transfer_percentage?: number;
}

export interface AppRating {
  rating_agency?: Enums.ERatingAgency;
  rating?: string;
  source?: Enums.EAppRatingSource;
  banned?: boolean;
  required_age?: number;
  use_age_gate?: boolean;
  aux_data?: AppRatingAuxData;
  agency_rating?: Enums.EAgencyRating;
}

export interface AppRatingAuxData {
  descriptors?: string[];
  interactive_elements?: string[];
  official_id?: string;
  esrb_online_music_not_rated?: boolean;
  esrb_online_interactions_not_rated?: boolean;
  descriptor_images?: Enums.ERatingDescriptorImage[];
}

export interface AppStageProgress {
  in_progress?: bigint;
  total?: bigint;
  estimated_time_remaining_secs?: number;
  weight?: number;
}

export interface AppUpdateInfo {
  time_update_start?: number;
  bytes_to_download?: bigint;
  bytes_downloaded?: bigint;
  bytes_to_process?: bigint;
  bytes_processed?: bigint;
  estimated_seconds_remaining?: number;
  update_result?: number;
  update_state?: number;
  download_type?: number;
  staging_bytes_staged?: bigint;
  staging_bytes_to_stage?: bigint;
  bytes_to_disc_per_second?: number;
  progress_weights?: AppStageProgress[];
  time_deferred_until?: number;
  source_build_id?: number;
  target_build_id?: number;
}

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
  component_type?: Enums.EValveIndexComponent;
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
  controllers?: CAccountHardware_UpdateControllerUsageReport_Request.Controller[];
}

export namespace CAccountHardware_UpdateControllerUsageReport_Request {
  export interface Controller {
    serial_number?: string;
    controller_code?: string;
  }
}

export type CAccountHardware_UpdateControllerUsageReport_Response = Record<string, never>;

export interface CAccountHardware_VRCompatibilityCheck_Request {
  product_name?: string;
  values?: CAccountHardware_VRCompatibilityCheck_Request.Pair[];
}

export namespace CAccountHardware_VRCompatibilityCheck_Request {
  export interface Pair {
    key?: string;
    value?: string;
  }
}

export interface CAccountHardware_VRCompatibilityCheck_Response {
  values?: CAccountHardware_VRCompatibilityCheck_Response.Pair[];
  components?: CAccountHardware_VRCompatibilityCheck_Response.ComponentDisplay[];
}

export namespace CAccountHardware_VRCompatibilityCheck_Response {
  export interface Pair {
    key?: string;
    value?: string;
  }

  export interface ComponentDisplay {
    name?: string;
    image?: string;
    value?: string;
  }
}

export interface CAccountHardwarePromotions_RedeemFramePromoPackage_Request {
  serial?: string;
  component_serial?: string;
}

export type CAccountHardwarePromotions_RedeemFramePromoPackage_Response = Record<string, never>;

export interface CAchievements_GetGameAchievements_Request {
  gameid?: bigint;
}

export interface CAchievements_GetGameAchievements_Response {
  achievements?: CAchievements_GetGameAchievements_Response.Achievement[];
  schema_version?: number;
  groups?: CAchievements_GetGameAchievements_Response.Group[];
}

export namespace CAchievements_GetGameAchievements_Response {
  export interface Achievement {
    internal_name?: string;
    localized_name?: string;
    localized_desc?: string;
    icon?: string;
    icon_gray?: string;
    hidden?: boolean;
    internal_key?: number;
    min_progress_int?: number;
    max_progress_int?: number;
    groupid?: number;
    archived?: boolean;
    min_progress_float?: number;
    max_progress_float?: number;
  }

  export interface Group {
    groupid?: number;
    localized_name?: string;
    dlcappid?: number;
    archived?: boolean;
    developeronly?: boolean;
    order?: number;
    ispublic?: boolean;
  }
}

export interface CAchievements_GetInfo_Request {
  gameid?: bigint;
}

export interface CAchievements_GetInfo_Response {
  achievements?: CAchievements_GetInfo_Response.Info[];
}

export namespace CAchievements_GetInfo_Response {
  export interface Info {
    id?: string;
    name?: string;
    desc?: string;
    image_url_achieved?: string;
    image_url_not_achieved?: string;
    achieved?: boolean;
    unlock_time?: number;
  }
}

export interface CAchievements_GetUserAchievements_Request {
  gameid?: bigint;
}

export interface CAchievements_GetUserAchievements_Response {
  achievements?: CAchievements_GetUserAchievements_Response.Achievement[];
  groups?: CAchievements_GetUserAchievements_Response.Group[];
  schema_version?: number;
}

export namespace CAchievements_GetUserAchievements_Response {
  export interface Achievement {
    internal_key?: number;
    unlocked?: boolean;
    unlock_time?: number;
    progress_int?: number;
    progress_float?: number;
  }

  export interface Group {
    groupid?: number;
    is_achievable?: boolean;
    completed_achievements?: number;
    is_completed?: boolean;
    time_completed?: number;
  }
}

export interface CApp_GetCachedDetails_Request {
  appid?: number;
}

export interface CApp_GetCachedDetails_Response {
  details?: string;
}

export interface CApp_SetCachedDetails_Request {
  appid?: number;
  details?: string;
}

export type CApp_SetCachedDetails_Response = Record<string, never>;

export interface CAppOverview {
  appid?: number;
  display_name?: string;
  visible_in_game_list?: boolean;
  subscribed_to?: boolean;
  sort_as?: string;
  app_type?: Enums.EProtoAppType;
  mru_index?: number;
  rt_recent_activity_time?: number;
  minutes_playtime_forever?: number;
  minutes_playtime_last_two_weeks?: number;
  rt_last_time_played?: number;
  store_tag?: number[];
  store_category?: number[];
  rt_original_release_date?: number;
  rt_steam_release_date?: number;
  icon_hash?: string;
  xbox_controller_support?: Enums.EAppControllerSupportLevel;
  vr_supported?: boolean;
  metacritic_score?: number;
  size_on_disk?: bigint;
  third_party_mod?: boolean;
  icon_data?: string;
  icon_data_format?: string;
  gameid?: string;
  library_capsule_filename?: string;
  per_client_data?: CAppOverview_PerClientData[];
  most_available_clientid?: bigint;
  selected_clientid?: bigint;
  rt_store_asset_mtime?: number;
  rt_custom_image_mtime?: number;
  optional_parent_app_id?: number;
  owner_account_id?: number;
  review_score_with_bombs?: number;
  review_percentage_with_bombs?: number;
  review_score_without_bombs?: number;
  review_percentage_without_bombs?: number;
  library_id?: string;
  vr_only?: boolean;
  mastersub_appid?: number;
  mastersub_includedwith_logo?: string;
  site_license_site_name?: string;
  shortcut_override_appid?: number;
  rt_last_time_locally_played?: number;
  rt_purchased_time?: number;
  header_filename?: string;
  local_cache_version?: number;
  number_of_copies?: number;
  steam_hw_compat_category_packed?: number;
  album_cover_hash?: string;
  display_name_elanguage?: number;
  has_custom_sort_as?: boolean;
  bitfield_supported_languages?: bigint;
  remote_per_client_data?: CAppOverview_PerClientData[];
  content_descriptors?: Enums.EContentDescriptorID[];
  custom_images_found?: number;
}

export interface CAppOverview_Change {
  app_overview?: CAppOverview[];
  removed_appid?: number[];
  full_update?: boolean;
  update_complete?: boolean;
}

export interface CAppOverview_PerClientData {
  clientid?: bigint;
  client_name?: string;
  display_status?: Enums.EDisplayStatus;
  status_percentage?: number;
  active_beta?: string;
  installed?: boolean;
  streaming_to_local_client?: boolean;
  is_available_on_current_platform?: boolean;
  is_invalid_os_type?: boolean;
  playtime_left?: number;
  update_available_but_disabled_by_app?: boolean;
}

export interface CAppPriority {
  priority?: number;
  appid?: number[];
}

export type CAudio_GetBluetoothAudioPreference_Request = Record<string, never>;

export interface CAudio_GetBluetoothAudioPreference_Response {
  preference?: Enums.EBluetoothAudioPreference;
}

export interface CAudio_GetEchoCancellationEnabledForDevice_Request {
  id?: number;
  builtin?: boolean;
}

export interface CAudio_GetEchoCancellationEnabledForDevice_Response {
  enabled?: boolean;
}

export interface CAudio_GetHdmiCecActive_Request {
  sink_id?: number;
}

export interface CAudio_GetHdmiCecActive_Response {
  active?: boolean;
}

export interface CAudio_GetHdmiCecEnabled_Request {
  sink_id?: number;
}

export interface CAudio_GetHdmiCecEnabled_Response {
  enabled?: boolean;
}

export type CAudio_GetMonoDownmixEnabled_Request = Record<string, never>;

export interface CAudio_GetMonoDownmixEnabled_Response {
  enabled?: boolean;
}

export interface CAudio_GetNoiseSuppressionEnabledForDevice_Request {
  id?: number;
  builtin?: boolean;
}

export interface CAudio_GetNoiseSuppressionEnabledForDevice_Response {
  enabled?: boolean;
}

export type CAudio_GetSpatializeEnabled_Request = Record<string, never>;

export interface CAudio_GetSpatializeEnabled_Response {
  enabled?: boolean;
}

export type CAudio_GetSpatializeSurroundEnabled_Request = Record<string, never>;

export interface CAudio_GetSpatializeSurroundEnabled_Response {
  enabled?: boolean;
}

export type CAudio_GetSupportedFeatures_Request = Record<string, never>;

export interface CAudio_GetSupportedFeatures_Response {
  mono_downmix?: boolean;
  use_bluetooth_for_mic?: boolean;
  reset_config?: boolean;
  bluetooth_audio_preference?: boolean;
  spatialize?: boolean;
  spatialize_surround?: boolean;
  per_device_mic_processing?: boolean;
}

export type CAudio_GetUseBluetoothForMic_Request = Record<string, never>;

export interface CAudio_GetUseBluetoothForMic_Response {
  enabled?: boolean;
}

export interface CAudio_PlaySpeakerTestOnChannel_Request {
  channel_num?: number;
}

export interface CAudio_PlaySpeakerTestOnChannel_Response {
  success?: boolean;
}

export type CAudio_ResetConfig_Request = Record<string, never>;

export type CAudio_ResetConfig_Response = Record<string, never>;

export interface CAudio_SendHdmiCecVolume_Request {
  sink_id?: number;
  up?: boolean;
}

export type CAudio_SendHdmiCecVolume_Response = Record<string, never>;

export interface CAudio_SetBluetoothAudioPreference_Request {
  preference?: Enums.EBluetoothAudioPreference;
}

export type CAudio_SetBluetoothAudioPreference_Response = Record<string, never>;

export interface CAudio_SetEchoCancellationEnabledForDevice_Request {
  id?: number;
  builtin?: boolean;
  enabled?: boolean;
}

export type CAudio_SetEchoCancellationEnabledForDevice_Response = Record<string, never>;

export interface CAudio_SetHdmiCecEnabled_Request {
  sink_id?: number;
  enabled?: boolean;
}

export type CAudio_SetHdmiCecEnabled_Response = Record<string, never>;

export interface CAudio_SetMonoDownmixEnabled_Request {
  enabled?: boolean;
}

export type CAudio_SetMonoDownmixEnabled_Response = Record<string, never>;

export interface CAudio_SetNoiseSuppressionEnabledForDevice_Request {
  id?: number;
  builtin?: boolean;
  enabled?: boolean;
}

export type CAudio_SetNoiseSuppressionEnabledForDevice_Response = Record<string, never>;

export interface CAudio_SetSpatializeEnabled_Request {
  enabled?: boolean;
}

export type CAudio_SetSpatializeEnabled_Response = Record<string, never>;

export interface CAudio_SetSpatializeSurroundEnabled_Request {
  enabled?: boolean;
}

export type CAudio_SetSpatializeSurroundEnabled_Response = Record<string, never>;

export interface CAudio_SetSpeakerConfiguration_Request {
  sink_id?: number;
  config?: Enums.ESpeakerConfiguration;
}

export interface CAudio_SetSpeakerConfiguration_Response {
  config?: Enums.ESpeakerConfiguration;
  channels?: number;
  sdescription?: string;
}

export interface CAudio_SetUseBluetoothForMic_Request {
  enabled?: boolean;
}

export type CAudio_SetUseBluetoothForMic_Response = Record<string, never>;

export interface CAudio_SupportsHdmiCec_Request {
  sink_id?: number;
}

export interface CAudio_SupportsHdmiCec_Response {
  enabled?: boolean;
}

export interface CAudio_ToggleHdmiCecMute_Request {
  sink_id?: number;
}

export type CAudio_ToggleHdmiCecMute_Response = Record<string, never>;

export interface CAudioFormat {
  format: Enums.EAudioFormat;
  frequency?: number;
  channels?: number;
}

export interface CAuthentication_AccessToken_GenerateForApp_Request {
  refresh_token?: string;
  steamid?: bigint;
  renewal_type?: Enums.ETokenRenewalType;
}

export interface CAuthentication_AccessToken_GenerateForApp_Response {
  access_token?: string;
  refresh_token?: string;
}

export interface CAuthentication_AllowedConfirmation {
  confirmation_type?: Enums.EAuthSessionGuardType;
  associated_message?: string;
}

export interface CAuthentication_BeginAuthSessionViaCredentials_Request {
  device_friendly_name?: string;
  account_name?: string;
  encrypted_password?: string;
  encryption_timestamp?: bigint;
  remember_login?: boolean;
  platform_type?: Enums.EAuthTokenPlatformType;
  persistence?: Enums.ESessionPersistence;
  website_id?: string;
  device_details?: CAuthentication_DeviceDetails;
  guard_data?: string;
  language?: number;
  qos_level?: number;
}

export interface CAuthentication_BeginAuthSessionViaCredentials_Response {
  client_id?: bigint;
  request_id?: Buffer;
  interval?: number;
  allowed_confirmations?: CAuthentication_AllowedConfirmation[];
  steamid?: bigint;
  weak_token?: string;
  agreement_session_url?: string;
  extended_error_message?: string;
}

export interface CAuthentication_BeginAuthSessionViaQR_Request {
  device_friendly_name?: string;
  platform_type?: Enums.EAuthTokenPlatformType;
  device_details?: CAuthentication_DeviceDetails;
  website_id?: string;
}

export interface CAuthentication_BeginAuthSessionViaQR_Response {
  client_id?: bigint;
  challenge_url?: string;
  request_id?: Buffer;
  interval?: number;
  allowed_confirmations?: CAuthentication_AllowedConfirmation[];
  version?: number;
}

export interface CAuthentication_DeviceDetails {
  device_friendly_name?: string;
  platform_type?: Enums.EAuthTokenPlatformType;
  os_type?: number;
  gaming_device_type?: number;
  client_count?: number;
  machine_id?: Buffer;
  app_type?: Enums.EAuthTokenAppType;
}

export interface CAuthentication_GetAuthSessionInfo_Request {
  client_id?: bigint;
}

export interface CAuthentication_GetAuthSessionInfo_Response {
  ip?: string;
  geoloc?: string;
  city?: string;
  state?: string;
  country?: string;
  platform_type?: Enums.EAuthTokenPlatformType;
  device_friendly_name?: string;
  version?: number;
  login_history?: Enums.EAuthSessionSecurityHistory;
  requestor_location_mismatch?: boolean;
  high_usage_login?: boolean;
  requested_persistence?: Enums.ESessionPersistence;
  device_trust?: number;
  app_type?: Enums.EAuthTokenAppType;
}

export interface CAuthentication_GetAuthSessionRiskInfo_Request {
  client_id?: bigint;
  language?: number;
}

export interface CAuthentication_GetAuthSessionRiskInfo_Response {
  location_confirmer?: string;
  location_requestor?: string;
  location_other?: string;
  platform_type?: Enums.EAuthTokenPlatformType;
}

export type CAuthentication_GetAuthSessionsForAccount_Request = Record<string, never>;

export interface CAuthentication_GetAuthSessionsForAccount_Response {
  client_ids?: bigint[];
}

export interface CAuthentication_GetPasswordRSAPublicKey_Request {
  account_name?: string;
}

export interface CAuthentication_GetPasswordRSAPublicKey_Response {
  publickey_mod?: string;
  publickey_exp?: string;
  timestamp?: bigint;
}

export interface CAuthentication_NotifyRiskQuizResults_Notification {
  client_id?: bigint;
  results?: CAuthentication_NotifyRiskQuizResults_Notification.RiskQuizResults;
  selected_action?: string;
  did_confirm_login?: boolean;
}

export namespace CAuthentication_NotifyRiskQuizResults_Notification {
  export interface RiskQuizResults {
    platform?: boolean;
    location?: boolean;
    action?: boolean;
  }
}

export interface CAuthentication_PollAuthSessionStatus_Request {
  client_id?: bigint;
  request_id?: Buffer;
  token_to_revoke?: bigint;
}

export interface CAuthentication_PollAuthSessionStatus_Response {
  new_client_id?: bigint;
  new_challenge_url?: string;
  refresh_token?: string;
  access_token?: string;
  had_remote_interaction?: boolean;
  account_name?: string;
  new_guard_data?: string;
  agreement_session_url?: string;
}

export interface CAuthentication_RefreshToken_Enumerate_Request {
  include_revoked?: boolean;
}

export interface CAuthentication_RefreshToken_Enumerate_Response {
  refresh_tokens?: CAuthentication_RefreshToken_Enumerate_Response.RefreshTokenDescription[];
  requesting_token?: bigint;
}

export namespace CAuthentication_RefreshToken_Enumerate_Response {
  export interface TokenUsageEvent {
    time?: number;
    ip?: CMsgIPAddress;
    locale?: string;
    country?: string;
    state?: string;
    city?: string;
  }

  export interface RefreshTokenDescription {
    token_id?: bigint;
    token_description?: string;
    time_updated?: number;
    platform_type?: Enums.EAuthTokenPlatformType;
    logged_in?: boolean;
    os_platform?: number;
    auth_type?: number;
    gaming_device_type?: number;
    first_seen?: CAuthentication_RefreshToken_Enumerate_Response.TokenUsageEvent;
    last_seen?: CAuthentication_RefreshToken_Enumerate_Response.TokenUsageEvent;
    os_type?: number;
    authentication_type?: Enums.EAuthenticationType;
    effective_token_state?: Enums.EAuthTokenState;
  }
}

export interface CAuthentication_RefreshToken_Revoke_Request {
  token_id?: bigint;
  steamid?: bigint;
  revoke_action?: Enums.EAuthTokenRevokeAction;
  signature?: Buffer;
}

export type CAuthentication_RefreshToken_Revoke_Response = Record<string, never>;

export interface CAuthentication_Token_Revoke_Request {
  token?: string;
  revoke_action?: Enums.EAuthTokenRevokeAction;
}

export type CAuthentication_Token_Revoke_Response = Record<string, never>;

export interface CAuthentication_UpdateAuthSessionWithMobileConfirmation_Request {
  version?: number;
  client_id?: bigint;
  steamid?: bigint;
  signature?: Buffer;
  confirm?: boolean;
  persistence?: Enums.ESessionPersistence;
}

export type CAuthentication_UpdateAuthSessionWithMobileConfirmation_Response = Record<
  string,
  never
>;

export interface CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request {
  client_id?: bigint;
  steamid?: bigint;
  code?: string;
  code_type?: Enums.EAuthSessionGuardType;
}

export interface CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response {
  agreement_session_url?: string;
}

export interface CAuthenticationRequestMsg {
  token?: Buffer;
  version?: Enums.EStreamVersion;
  steamid?: bigint;
}

export interface CAuthenticationResponseMsg {
  result?: CAuthenticationResponseMsg.AuthenticationResult;
  version?: Enums.EStreamVersion;
}

export namespace CAuthenticationResponseMsg {
  export const AuthenticationResult = {
    SUCCEEDED: 0,
    FAILED: 1,
  } as const;

  export type AuthenticationResult =
    (typeof AuthenticationResult)[keyof typeof AuthenticationResult];
}

export interface CAuthenticationSupport_GetTokenHistory_Request {
  token_id?: bigint;
}

export interface CAuthenticationSupport_GetTokenHistory_Response {
  history?: CSupportRefreshTokenAudit[];
}

export interface CAuthenticationSupport_MarkTokenCompromised_Request {
  steamid?: bigint;
  token_id?: bigint;
}

export type CAuthenticationSupport_MarkTokenCompromised_Response = Record<string, never>;

export interface CAuthenticationSupport_QueryRefreshTokenByID_Request {
  token_id?: bigint;
}

export interface CAuthenticationSupport_QueryRefreshTokenByID_Response {
  refresh_tokens?: CSupportRefreshTokenDescription[];
}

export interface CAuthenticationSupport_QueryRefreshTokensByAccount_Request {
  steamid?: bigint;
  include_revoked_tokens?: boolean;
}

export interface CAuthenticationSupport_QueryRefreshTokensByAccount_Response {
  refresh_tokens?: CSupportRefreshTokenDescription[];
  last_token_reset?: number;
}

export interface CAuthenticationSupport_RevokeToken_Request {
  token_id?: bigint;
  steamid?: bigint;
}

export type CAuthenticationSupport_RevokeToken_Response = Record<string, never>;

export interface CBilling_Address {
  first_name?: string;
  last_name?: string;
  address1?: string;
  address2?: string;
  city?: string;
  us_state?: string;
  country_code?: string;
  postcode?: string;
  zip_plus4?: number;
  phone?: string;
}

export interface CBluetoothManager_CancelPair_Request {
  device?: number;
}

export type CBluetoothManager_CancelPair_Response = Record<string, never>;

export interface CBluetoothManager_Connect_Request {
  device?: number;
}

export type CBluetoothManager_Connect_Response = Record<string, never>;

export interface CBluetoothManager_Disconnect_Request {
  device?: number;
}

export type CBluetoothManager_Disconnect_Response = Record<string, never>;

export interface CBluetoothManager_Forget_Request {
  device?: number;
}

export type CBluetoothManager_Forget_Response = Record<string, never>;

export interface CBluetoothManager_GetAdapterDetails_Request {
  id?: number;
}

export interface CBluetoothManager_GetAdapterDetails_Response {
  adapter?: CMsgBluetoothManagerAdapterDetails;
}

export interface CBluetoothManager_GetDeviceDetails_Request {
  id?: number;
}

export interface CBluetoothManager_GetDeviceDetails_Response {
  device?: CMsgBluetoothManagerDeviceDetails;
}

export type CBluetoothManager_GetState_Request = Record<string, never>;

export interface CBluetoothManager_GetState_Response {
  is_service_available?: boolean;
  is_enabled?: boolean;
  is_discovering?: boolean;
  adapters?: CMsgBluetoothManagerAdapterInfo[];
  devices?: CMsgBluetoothManagerDeviceInfo[];
}

export interface CBluetoothManager_Pair_Request {
  device?: number;
}

export type CBluetoothManager_Pair_Response = Record<string, never>;

export interface CBluetoothManager_SetDiscovering_Request {
  enabled?: boolean;
}

export type CBluetoothManager_SetDiscovering_Response = Record<string, never>;

export interface CBluetoothManager_SetLoginAdvertising_Request {
  enabled?: boolean;
  client_id?: bigint;
  device_id?: number;
}

export type CBluetoothManager_SetLoginAdvertising_Response = Record<string, never>;

export interface CBluetoothManager_SetTrusted_Request {
  device?: number;
  trusted?: boolean;
}

export type CBluetoothManager_SetTrusted_Response = Record<string, never>;

export interface CBluetoothManager_SetWakeAllowed_Request {
  device?: number;
  allowed?: boolean;
}

export type CBluetoothManager_SetWakeAllowed_Response = Record<string, never>;

export type CBluetoothManager_StateChanged_Notification = Record<string, never>;

export interface CBroadcast_BeginBroadcastSession_Request {
  permission?: number;
  gameid?: bigint;
  client_instance_id?: bigint;
  title?: string;
  cellid?: number;
  rtmp_token?: bigint;
  thumbnail_upload?: boolean;
  sysid?: number;
  allow_webrtc?: boolean;
}

export interface CBroadcast_BeginBroadcastSession_Response {
  broadcast_id?: bigint;
  thumbnail_upload_address?: string;
  thumbnail_upload_token?: string;
  thumbnail_interval_seconds?: number;
  heartbeat_interval_seconds?: number;
}

export interface CBroadcast_BroadcastChannelLive_Notification {
  broadcast_channel_id?: bigint;
  broadcast_channel_name?: string;
  broadcast_channel_avatar?: string;
}

export interface CBroadcast_BroadcastStatus_Notification {
  broadcast_id?: bigint;
  num_viewers?: number;
}

export interface CBroadcast_BroadcastUploadStarted_Notification {
  broadcast_id?: bigint;
  upload_token?: string;
  upload_address?: string;
  http_address?: string;
  broadcast_upload_id?: bigint;
  heartbeat_interval_seconds?: number;
  is_rtmp?: boolean;
}

export interface CBroadcast_BroadcastViewerState_Notification {
  steamid?: bigint;
  state?: CBroadcast_BroadcastViewerState_Notification.EViewerState;
}

export namespace CBroadcast_BroadcastViewerState_Notification {
  export const EViewerState = {
    k_EViewerNeedsApproval: 1,
    k_EViewerWatching: 2,
    k_EViewerLeft: 3,
  } as const;

  export type EViewerState = (typeof EViewerState)[keyof typeof EViewerState];
}

export interface CBroadcast_EndBroadcastSession_Request {
  broadcast_id?: bigint;
}

export type CBroadcast_EndBroadcastSession_Response = Record<string, never>;

export interface CBroadcast_GetBroadcastChatInfo_Request {
  steamid?: bigint;
  broadcast_id?: bigint;
  client_ip?: number;
  client_cell?: number;
}

export interface CBroadcast_GetBroadcastChatInfo_Response {
  chat_id?: bigint;
  view_url_template?: string;
  flair_group_ids?: number[];
}

export interface CBroadcast_GetBroadcastChatUserNames_Request {
  chat_id?: bigint;
  user_steamid?: bigint[];
}

export interface CBroadcast_GetBroadcastChatUserNames_Response {
  persona_names?: CBroadcast_GetBroadcastChatUserNames_Response.PersonaName[];
}

export namespace CBroadcast_GetBroadcastChatUserNames_Response {
  export interface PersonaName {
    steam_id?: bigint;
    persona?: string;
  }
}

export interface CBroadcast_GetBroadcastStatus_Request {
  steamid?: bigint;
  broadcast_id?: bigint;
}

export interface CBroadcast_GetBroadcastStatus_Response {
  gameid?: bigint;
  title?: string;
  num_viewers?: number;
  permission?: number;
  is_rtmp?: boolean;
  seconds_delay?: number;
  is_publisher?: boolean;
  thumbnail_url?: string;
  update_interval?: number;
  is_uploading?: boolean;
  duration?: number;
  is_replay?: boolean;
  is_capturing_vod?: boolean;
  is_store_whitelisted?: boolean;
}

export interface CBroadcast_GetBroadcastThumbnail_Request {
  steamid?: bigint;
  broadcast_id?: bigint;
}

export interface CBroadcast_GetBroadcastThumbnail_Response {
  thumbnail_url?: string;
  update_interval?: number;
  num_viewers?: number;
  duration?: number;
}

export interface CBroadcast_GetBroadcastUploadStats_Request {
  row_limit?: number;
  start_time?: number;
  upload_id?: bigint;
  steamid?: bigint;
  session_id?: bigint;
}

export interface CBroadcast_GetBroadcastUploadStats_Response {
  upload_stats?: CBroadcast_GetBroadcastUploadStats_Response.UploadStats[];
}

export namespace CBroadcast_GetBroadcastUploadStats_Response {
  export interface UploadStats {
    upload_result?: number;
    time_stopped?: number;
    seconds_uploaded?: number;
    max_viewers?: number;
    resolution_x?: number;
    resolution_y?: number;
    avg_bandwidth?: number;
    total_bytes?: bigint;
    app_id?: number;
    total_unique_viewers?: number;
    total_seconds_watched?: bigint;
    time_started?: number;
    upload_id?: bigint;
    local_address?: string;
    remote_address?: string;
    frames_per_second?: number;
    num_representations?: number;
    app_name?: string;
    is_replay?: boolean;
    session_id?: bigint;
  }
}

export interface CBroadcast_GetBroadcastViewerStats_Request {
  upload_id?: bigint;
  steamid?: bigint;
}

export interface CBroadcast_GetBroadcastViewerStats_Response {
  viewer_stats?: CBroadcast_GetBroadcastViewerStats_Response.ViewerStats[];
  country_stats?: CBroadcast_GetBroadcastViewerStats_Response.CountryStats[];
}

export namespace CBroadcast_GetBroadcastViewerStats_Response {
  export interface ViewerStats {
    time?: number;
    num_viewers?: number;
  }

  export interface CountryStats {
    country_code?: string;
    num_viewers?: number;
  }
}

export interface CBroadcast_GetBuildClipStatus_Request {
  broadcast_clip_id?: bigint;
}

export type CBroadcast_GetBuildClipStatus_Response = Record<string, never>;

export interface CBroadcast_GetClipDetails_Request {
  broadcast_clip_id?: bigint;
}

export interface CBroadcast_GetClipDetails_Response {
  broadcast_clip_id?: bigint;
  video_id?: bigint;
  channel_id?: bigint;
  app_id?: number;
  accountid_broadcaster?: number;
  accountid_clipmaker?: number;
  video_description?: string;
  start_time?: number;
  length_milliseconds?: number;
  thumbnail_path?: string;
}

export interface CBroadcast_GetRTMPInfo_Request {
  ip?: number;
  steamid?: bigint;
}

export interface CBroadcast_GetRTMPInfo_Response {
  broadcast_permission?: number;
  rtmp_host?: string;
  rtmp_token?: string;
  broadcast_delay?: number;
  app_id?: number;
  required_app_id?: number;
  broadcast_chat_permission?: Enums.EBroadcastChatPermission;
  broadcast_buffer?: number;
  steamid?: bigint;
  chat_rate_limit?: number;
  enable_replay?: boolean;
  is_partner_chat_only?: boolean;
  wordban_list?: string;
}

export interface CBroadcast_HeartbeatBroadcast_Notification {
  steamid?: bigint;
  broadcast_id?: bigint;
  viewer_token?: bigint;
  representation?: number;
}

export interface CBroadcast_InviteToBroadcast_Request {
  steamid?: bigint;
  approval_response?: boolean;
}

export interface CBroadcast_InviteToBroadcast_Response {
  success?: boolean;
}

export interface CBroadcast_MuteBroadcastChatUser_Request {
  chat_id?: bigint;
  user_steamid?: bigint;
  muted?: boolean;
}

export type CBroadcast_MuteBroadcastChatUser_Response = Record<string, never>;

export interface CBroadcast_NotifyBroadcastSessionHeartbeat_Notification {
  broadcast_id?: bigint;
}

export interface CBroadcast_NotifyBroadcastUploadStop_Notification {
  broadcast_upload_id?: bigint;
  upload_result?: number;
}

export interface CBroadcast_PostChatMessage_Request {
  chat_id?: bigint;
  message?: string;
  instance_id?: number;
  language?: number;
  country_code?: string;
}

export interface CBroadcast_PostChatMessage_Response {
  persona_name?: string;
  in_game?: boolean;
  result?: number;
  cooldown_time_seconds?: number;
}

export interface CBroadcast_RemoveUserChatText_Request {
  chat_id?: bigint;
  user_steamid?: bigint;
}

export type CBroadcast_RemoveUserChatText_Response = Record<string, never>;

export interface CBroadcast_SendBroadcastStateToServer_Request {
  permission?: number;
  gameid?: bigint;
  title?: string;
  game_data_config?: string;
}

export type CBroadcast_SendBroadcastStateToServer_Response = Record<string, never>;

export interface CBroadcast_SendThumbnailToRelay_Notification {
  thumbnail_upload_token?: string;
  thumbnail_broadcast_session_id?: bigint;
  thumbnail_data?: Buffer;
  thumbnail_width?: number;
  thumbnail_height?: number;
}

export interface CBroadcast_SessionClosed_Notification {
  broadcast_id?: bigint;
}

export interface CBroadcast_SetClipDetails_Request {
  broadcast_clip_id?: bigint;
  start_time?: number;
  end_time?: number;
  video_description?: string;
}

export type CBroadcast_SetClipDetails_Response = Record<string, never>;

export interface CBroadcast_SetRTMPInfo_Request {
  broadcast_permission?: number;
  update_token?: boolean;
  broadcast_delay?: number;
  app_id?: number;
  required_app_id?: number;
  broadcast_chat_permission?: Enums.EBroadcastChatPermission;
  broadcast_buffer?: number;
  steamid?: bigint;
  chat_rate_limit?: number;
  enable_replay?: boolean;
  is_partner_chat_only?: boolean;
  wordban_list?: string;
}

export type CBroadcast_SetRTMPInfo_Response = Record<string, never>;

export interface CBroadcast_StartBroadcastUpload_Request {
  broadcast_id?: bigint;
  cellid?: number;
  as_rtmp?: boolean;
  delay_seconds?: number;
  rtmp_token?: bigint;
  upload_ip_address?: number;
  is_replay?: boolean;
  sysid?: number;
}

export interface CBroadcast_StartBroadcastUpload_Response {
  upload_token?: string;
  upload_address?: string;
  broadcast_upload_id?: bigint;
  enable_replay?: boolean;
  http_address?: string;
}

export interface CBroadcast_StartBuildClip_Request {
  steamid?: bigint;
  broadcast_session_id?: bigint;
  first_segment?: number;
  num_segments?: number;
  clip_description?: string;
}

export interface CBroadcast_StartBuildClip_Response {
  broadcast_clip_id?: bigint;
}

export interface CBroadcast_StopBroadcastUpload_Notification {
  broadcast_id?: bigint;
  broadcast_relay_id?: bigint;
  upload_result?: number;
  too_many_poor_uploads?: boolean;
}

export interface CBroadcast_StopWatchingBroadcast_Notification {
  steamid?: bigint;
  broadcast_id?: bigint;
  viewer_token?: bigint;
}

export interface CBroadcast_UpdateChatMessageFlair_Request {
  chat_id?: bigint;
  flair?: string;
}

export interface CBroadcast_UpdateChatMessageFlair_Response {
  result?: number;
  chat_id?: bigint;
  flair?: string;
}

export interface CBroadcast_ViewerBroadcastInvite_Notification {
  broadcaster_steamid?: bigint;
}

export interface CBroadcast_WaitingBroadcastViewer_Notification {
  broadcast_id?: bigint;
}

export interface CBroadcast_WatchBroadcast_Request {
  steamid?: bigint;
  existing_broadcast_id?: bigint;
  viewer_token?: bigint;
  client_cell?: number;
  watch_location?: Enums.EBroadcastWatchLocation;
  is_webrtc?: boolean;
}

export interface CBroadcast_WatchBroadcast_Response {
  response?: CBroadcast_WatchBroadcast_Response.EWatchResponse;
  mpd_url?: string;
  broadcast_id?: bigint;
  gameid?: bigint;
  title?: string;
  num_viewers?: number;
  permission?: number;
  is_rtmp?: boolean;
  seconds_delay?: number;
  viewer_token?: bigint;
  hls_m3u8_master_url?: string;
  heartbeat_interval?: number;
  thumbnail_url?: string;
  is_webrtc?: boolean;
  webrtc_session_id?: bigint;
  webrtc_offer_sdp?: string;
  webrtc_turn_server?: string;
  is_replay?: boolean;
  duration?: number;
  cdn_auth_url_parameters?: string;
}

export namespace CBroadcast_WatchBroadcast_Response {
  export const EWatchResponse = {
    k_EWatchResponseReady: 1,
    k_EWatchResponseNotAvailable: 2,
    k_EWatchResponseWaitingForApproval: 3,
    k_EWatchResponseWaitingForStart: 4,
    k_EWatchResponseInvalidSession: 5,
    k_EWatchResponseTooManyBroadcasts: 6,
    k_EWatchResponseWaitingForReconnect: 7,
    k_EWatchResponseSystemNotSupported: 8,
    k_EWatchResponseUserRestricted: 9,
    k_EWatchResponseClientOutOfDate: 10,
    k_EWatchResponsePoorUploadQuality: 11,
    k_EWatchResponseMissingSubscription: 12,
    k_EWatchResponseTooManyViewers: 13,
  } as const;

  export type EWatchResponse = (typeof EWatchResponse)[keyof typeof EWatchResponse];
}

export interface CBroadcast_WebRTC_Candidate {
  sdp_mid?: string;
  sdp_mline_index?: number;
  candidate?: string;
}

export interface CBroadcast_WebRTCAddHostCandidate_Request {
  webrtc_session_id?: bigint;
  candidate?: CBroadcast_WebRTC_Candidate;
}

export type CBroadcast_WebRTCAddHostCandidate_Response = Record<string, never>;

export interface CBroadcast_WebRTCAddViewerCandidate_Notification {
  broadcast_session_id?: bigint;
  webrtc_session_id?: bigint;
  candidate?: CBroadcast_WebRTC_Candidate;
}

export interface CBroadcast_WebRTCAddViewerCandidate_Request {
  broadcaster_steamid?: bigint;
  webrtc_session_id?: bigint;
  candidate?: CBroadcast_WebRTC_Candidate;
}

export type CBroadcast_WebRTCAddViewerCandidate_Response = Record<string, never>;

export interface CBroadcast_WebRTCGetHostCandidates_Request {
  broadcaster_steamid?: bigint;
  webrtc_session_id?: bigint;
  candidate_generation?: number;
}

export interface CBroadcast_WebRTCGetHostCandidates_Response {
  candidate_generation?: number;
  candidates?: CBroadcast_WebRTC_Candidate[];
}

export interface CBroadcast_WebRTCHaveTURNServer_Notification {
  broadcast_session_id?: bigint;
  turn_server?: string;
}

export interface CBroadcast_WebRTCLookupTURNServer_Request {
  cellid?: number;
}

export interface CBroadcast_WebRTCLookupTURNServer_Response {
  turn_server?: string;
}

export interface CBroadcast_WebRTCNeedTURNServer_Notification {
  broadcast_session_id?: bigint;
}

export interface CBroadcast_WebRTCSetAnswer_Notification {
  broadcast_session_id?: bigint;
  webrtc_session_id?: bigint;
  answer?: string;
}

export interface CBroadcast_WebRTCSetAnswer_Request {
  broadcaster_steamid?: bigint;
  webrtc_session_id?: bigint;
  answer?: string;
}

export type CBroadcast_WebRTCSetAnswer_Response = Record<string, never>;

export interface CBroadcast_WebRTCStart_Notification {
  broadcast_session_id?: bigint;
  webrtc_session_id?: bigint;
  viewer_steamid?: bigint;
  viewer_token?: bigint;
}

export interface CBroadcast_WebRTCStartResult_Request {
  webrtc_session_id?: bigint;
  started?: boolean;
  offer?: string;
  resolution_x?: number;
  resolution_y?: number;
  fps?: number;
}

export type CBroadcast_WebRTCStartResult_Response = Record<string, never>;

export interface CBroadcast_WebRTCStopped_Request {
  webrtc_session_id?: bigint;
}

export type CBroadcast_WebRTCStopped_Response = Record<string, never>;

export interface CCaptureFailedMsg {
  reason?: Enums.ECaptureFailedReason;
}

export interface CCDDBAppDetailCommon {
  appid?: number;
  name?: string;
  icon?: string;
  tool?: boolean;
  demo?: boolean;
  media?: boolean;
  community_visible_stats?: boolean;
  friendly_name?: string;
  propagation?: string;
  has_adult_content?: boolean;
  is_visible_in_steam_china?: boolean;
  app_type?: number;
  has_adult_content_sex?: boolean;
  has_adult_content_violence?: boolean;
  content_descriptorids?: number[];
  content_descriptorids_including_dlc?: number[];
}

export type CChat_RequestFriendPersonaStates_Request = Record<string, never>;

export type CChat_RequestFriendPersonaStates_Response = Record<string, never>;

export interface CChatMentions {
  mention_all?: boolean;
  mention_here?: boolean;
  mention_accountids?: number[];
}

export interface CChatPartyBeacon {
  app_id?: number;
  steamid_owner?: bigint;
  beacon_id?: bigint;
  game_metadata?: string;
}

export interface CChatRole {
  role_id?: bigint;
  name?: string;
  ordinal?: number;
}

export interface CChatRoleActions {
  role_id?: bigint;
  can_create_rename_delete_channel?: boolean;
  can_kick?: boolean;
  can_ban?: boolean;
  can_invite?: boolean;
  can_change_tagline_avatar_name?: boolean;
  can_chat?: boolean;
  can_view_history?: boolean;
  can_change_group_roles?: boolean;
  can_change_user_roles?: boolean;
  can_mention_all?: boolean;
  can_set_watching_broadcast?: boolean;
}

export interface CChatRoom_AckChatMessage_Notification {
  chat_group_id?: bigint;
  chat_id?: bigint;
  timestamp?: number;
}

export interface CChatRoom_AddRoleToUser_Request {
  chat_group_id?: bigint;
  role_id?: bigint;
  steamid?: bigint;
}

export type CChatRoom_AddRoleToUser_Response = Record<string, never>;

export interface CChatRoom_ChatMessageModified_Notification {
  chat_group_id?: bigint;
  chat_id?: bigint;
  messages?: CChatRoom_ChatMessageModified_Notification.ChatMessage[];
}

export namespace CChatRoom_ChatMessageModified_Notification {
  export interface ChatMessage {
    server_timestamp?: number;
    ordinal?: number;
    deleted?: boolean;
  }
}

export interface CChatRoom_ChatRoomGroupRoomsChange_Notification {
  chat_group_id?: bigint;
  default_chat_id?: bigint;
  chat_rooms?: CChatRoomState[];
}

export interface CChatRoom_ChatRoomHeaderState_Notification {
  header_state?: CChatRoomGroupHeaderState;
}

export interface CChatRoom_ChatRoomNotice_Notification {
  chat_group_id?: bigint;
  steamid_sender?: bigint;
  notice_type?: Enums.EChatRoomNotice;
  active?: boolean;
}

export interface CChatRoom_CreateChatRoom_Request {
  chat_group_id?: bigint;
  name?: string;
  allow_voice?: boolean;
}

export interface CChatRoom_CreateChatRoom_Response {
  chat_room?: CChatRoomState;
}

export interface CChatRoom_CreateChatRoomGroup_Request {
  steamid_partner?: bigint;
  steamid_invited?: bigint;
  name?: string;
  steamid_invitees?: bigint[];
  watching_broadcast_accountid?: number;
  watching_broadcast_channel_id?: bigint;
}

export interface CChatRoom_CreateChatRoomGroup_Response {
  chat_group_id?: bigint;
  state?: CChatRoomGroupState;
  user_chat_state?: CUserChatRoomGroupState;
}

export interface CChatRoom_CreateInviteLink_Request {
  chat_group_id?: bigint;
  seconds_valid?: number;
  chat_id?: bigint;
}

export interface CChatRoom_CreateInviteLink_Response {
  invite_code?: string;
  seconds_valid?: number;
}

export interface CChatRoom_CreateRole_Request {
  chat_group_id?: bigint;
  name?: string;
}

export interface CChatRoom_CreateRole_Response {
  actions?: CChatRoleActions;
}

export interface CChatRoom_DeleteChatMessages_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
  messages?: CChatRoom_DeleteChatMessages_Request.Message[];
}

export namespace CChatRoom_DeleteChatMessages_Request {
  export interface Message {
    server_timestamp?: number;
    ordinal?: number;
  }
}

export type CChatRoom_DeleteChatMessages_Response = Record<string, never>;

export interface CChatRoom_DeleteChatRoom_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
}

export type CChatRoom_DeleteChatRoom_Response = Record<string, never>;

export interface CChatRoom_DeleteInviteLink_Request {
  chat_group_id?: bigint;
  invite_code?: string;
}

export type CChatRoom_DeleteInviteLink_Response = Record<string, never>;

export interface CChatRoom_DeleteRole_Request {
  chat_group_id?: bigint;
  role_id?: bigint;
}

export type CChatRoom_DeleteRole_Response = Record<string, never>;

export interface CChatRoom_DeleteRoleFromUser_Request {
  chat_group_id?: bigint;
  role_id?: bigint;
  steamid?: bigint;
}

export type CChatRoom_DeleteRoleFromUser_Response = Record<string, never>;

export interface CChatRoom_DismissChatRoomNotice_Notification {
  chat_group_id?: bigint;
  steamid_sender?: bigint;
  notice_type?: Enums.EChatRoomNotice;
}

export interface CChatRoom_EndMiniGameForChatRoomGroup_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
  minigame_id?: bigint;
}

export type CChatRoom_EndMiniGameForChatRoomGroup_Response = Record<string, never>;

export interface CChatRoom_GetBanList_Request {
  chat_group_id?: bigint;
}

export interface CChatRoom_GetBanList_Response {
  bans?: CChatRoom_GetBanList_Response.BanInfo[];
}

export namespace CChatRoom_GetBanList_Response {
  export interface BanInfo {
    accountid?: number;
    accountid_actor?: number;
    time_banned?: number;
    ban_reason?: string;
  }
}

export interface CChatRoom_GetChatRoomGroupState_Request {
  chat_group_id?: bigint;
}

export interface CChatRoom_GetChatRoomGroupState_Response {
  state?: CChatRoomGroupState;
}

export interface CChatRoom_GetChatRoomGroupSummary_Response {
  chat_group_id?: bigint;
  chat_group_name?: string;
  active_member_count?: number;
  active_voice_member_count?: number;
  default_chat_id?: bigint;
  chat_rooms?: CChatRoomState[];
  clanid?: number;
  chat_group_tagline?: string;
  accountid_owner?: number;
  top_members?: number[];
  chat_group_avatar_sha?: Buffer;
  rank?: Enums.EChatRoomGroupRank;
  default_role_id?: bigint;
  role_ids?: bigint[];
  role_actions?: CChatRoleActions[];
  watching_broadcast_accountid?: number;
  appid?: number;
  party_beacons?: CChatPartyBeacon[];
  watching_broadcast_channel_id?: bigint;
  active_minigame_id?: bigint;
  avatar_ugc_url?: string;
  disabled?: boolean;
}

export interface CChatRoom_GetInviteInfo_Request {
  steamid_invitee?: bigint;
  chat_group_id?: bigint;
  chat_id?: bigint;
  invite_code?: string;
}

export interface CChatRoom_GetInviteInfo_Response {
  group_summary?: CChatRoom_GetChatRoomGroupSummary_Response;
  time_kick_expire?: number;
  banned?: boolean;
}

export interface CChatRoom_GetInviteLinkInfo_Request {
  invite_code?: string;
}

export interface CChatRoom_GetInviteLinkInfo_Response {
  steamid_sender?: bigint;
  time_expires?: number;
  chat_id?: bigint;
  group_summary?: CChatRoom_GetChatRoomGroupSummary_Response;
  user_chat_group_state?: CUserChatRoomGroupState;
  time_kick_expire?: number;
  banned?: boolean;
}

export interface CChatRoom_GetInviteLinksForGroup_Request {
  chat_group_id?: bigint;
}

export interface CChatRoom_GetInviteLinksForGroup_Response {
  invite_links?: CChatRoom_GetInviteLinksForGroup_Response.LinkInfo[];
}

export namespace CChatRoom_GetInviteLinksForGroup_Response {
  export interface LinkInfo {
    invite_code?: string;
    steamid_creator?: bigint;
    time_expires?: number;
    chat_id?: bigint;
  }
}

export interface CChatRoom_GetInviteList_Request {
  chat_group_id?: bigint;
}

export interface CChatRoom_GetInviteList_Response {
  invites?: CChatRoomGroupInvite[];
}

export interface CChatRoom_GetMessageHistory_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
  last_time?: number;
  last_ordinal?: number;
  start_time?: number;
  start_ordinal?: number;
  max_count?: number;
}

export interface CChatRoom_GetMessageHistory_Response {
  messages?: CChatRoom_GetMessageHistory_Response.ChatMessage[];
  more_available?: boolean;
}

export namespace CChatRoom_GetMessageHistory_Response {
  export interface ChatMessage {
    sender?: number;
    server_timestamp?: number;
    message?: string;
    ordinal?: number;
    server_message?: ServerMessage;
    deleted?: boolean;
    reactions?: CChatRoom_GetMessageHistory_Response.ChatMessage.MessageReaction[];
  }

  export namespace ChatMessage {
    export interface MessageReaction {
      reaction_type?: Enums.EChatRoomMessageReactionType;
      reaction?: string;
      num_reactors?: number;
      has_user_reacted?: boolean;
    }
  }
}

export interface CChatRoom_GetMessageReactionReactors_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
  server_timestamp?: number;
  ordinal?: number;
  reaction_type?: Enums.EChatRoomMessageReactionType;
  reaction?: string;
  limit?: number;
}

export interface CChatRoom_GetMessageReactionReactors_Response {
  reactors?: number[];
}

export type CChatRoom_GetMyChatRoomGroups_Request = Record<string, never>;

export interface CChatRoom_GetMyChatRoomGroups_Response {
  chat_room_groups?: CChatRoomSummaryPair[];
}

export interface CChatRoom_GetRoleActions_Request {
  chat_group_id?: bigint;
  role_id?: bigint;
}

export interface CChatRoom_GetRoleActions_Response {
  actions?: CChatRoleActions[];
}

export interface CChatRoom_GetRoles_Request {
  chat_group_id?: bigint;
}

export interface CChatRoom_GetRoles_Response {
  roles?: CChatRole[];
}

export interface CChatRoom_GetRolesForUser_Request {
  chat_group_id?: bigint;
  steamid?: bigint;
}

export interface CChatRoom_GetRolesForUser_Response {
  role_ids?: bigint[];
}

export interface CChatRoom_IncomingChatMessage_Notification {
  chat_group_id?: bigint;
  chat_id?: bigint;
  steamid_sender?: bigint;
  message?: string;
  timestamp?: number;
  mentions?: CChatMentions;
  ordinal?: number;
  server_message?: ServerMessage;
  message_no_bbcode?: string;
  chat_name?: string;
  notification_key?: string;
}

export interface CChatRoom_InviteFriendToChatRoomGroup_Request {
  chat_group_id?: bigint;
  steamid?: bigint;
  chat_id?: bigint;
  skip_friendsui_check?: boolean;
}

export type CChatRoom_InviteFriendToChatRoomGroup_Response = Record<string, never>;

export interface CChatRoom_JoinChatRoomGroup_Request {
  chat_group_id?: bigint;
  invite_code?: string;
  chat_id?: bigint;
}

export interface CChatRoom_JoinChatRoomGroup_Response {
  state?: CChatRoomGroupState;
  user_chat_state?: CUserChatRoomGroupState;
  join_chat_id?: bigint;
  time_expire?: number;
}

export interface CChatRoom_JoinMiniGameForChatRoomGroup_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
}

export interface CChatRoom_JoinMiniGameForChatRoomGroup_Response {
  minigame_id?: bigint;
}

export interface CChatRoom_JoinVoiceChat_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
}

export interface CChatRoom_JoinVoiceChat_Response {
  voice_chatid?: bigint;
}

export interface CChatRoom_KickUser_Request {
  chat_group_id?: bigint;
  steamid?: bigint;
  expiration?: number;
}

export type CChatRoom_KickUser_Response = Record<string, never>;

export interface CChatRoom_LeaveChatRoomGroup_Request {
  chat_group_id?: bigint;
}

export type CChatRoom_LeaveChatRoomGroup_Response = Record<string, never>;

export interface CChatRoom_LeaveVoiceChat_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
}

export type CChatRoom_LeaveVoiceChat_Response = Record<string, never>;

export interface CChatRoom_MemberStateChange_Notification {
  chat_group_id?: bigint;
  member?: CChatRoomMember;
  change?: Enums.EChatRoomMemberStateChange;
}

export interface CChatRoom_MessageReaction_Notification {
  chat_group_id?: bigint;
  chat_id?: bigint;
  server_timestamp?: number;
  ordinal?: number;
  reactor?: bigint;
  reaction_type?: Enums.EChatRoomMessageReactionType;
  reaction?: string;
  is_add?: boolean;
}

export interface CChatRoom_MuteUser_Request {
  chat_group_id?: bigint;
  steamid?: bigint;
  expiration?: number;
}

export type CChatRoom_MuteUser_Response = Record<string, never>;

export interface CChatRoom_NotifyShouldRejoinChatRoomVoiceChat_Notification {
  chat_id?: bigint;
  chat_group_id?: bigint;
}

export interface CChatRoom_RenameChatRoom_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
  name?: string;
}

export type CChatRoom_RenameChatRoom_Response = Record<string, never>;

export interface CChatRoom_RenameChatRoomGroup_Request {
  chat_group_id?: bigint;
  name?: string;
}

export interface CChatRoom_RenameChatRoomGroup_Response {
  name?: string;
}

export interface CChatRoom_RenameRole_Request {
  chat_group_id?: bigint;
  role_id?: bigint;
  name?: string;
}

export type CChatRoom_RenameRole_Response = Record<string, never>;

export interface CChatRoom_ReorderChatRoom_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
  move_after_chat_id?: bigint;
}

export type CChatRoom_ReorderChatRoom_Response = Record<string, never>;

export interface CChatRoom_ReorderRole_Request {
  chat_group_id?: bigint;
  role_id?: bigint;
  ordinal?: number;
}

export type CChatRoom_ReorderRole_Response = Record<string, never>;

export interface CChatRoom_ReplaceRoleActions_Request {
  chat_group_id?: bigint;
  role_id?: bigint;
  actions?: CChatRoleActions;
}

export type CChatRoom_ReplaceRoleActions_Response = Record<string, never>;

export interface CChatRoom_ReportMessage_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
  steamid_from?: bigint;
  timestamp?: number;
  ordinal?: number;
  report_reason?: Enums.EContentReportReason;
  report_text?: string;
  language?: string;
  subject_type?: Enums.EContentReportSubjectType;
}

export type CChatRoom_ReportMessage_Response = Record<string, never>;

export interface CChatRoom_ResolveReport_Request {
  subject_group_id?: bigint;
  subject_id?: bigint;
  resolution?: Enums.EContentReportResolution;
  reason?: Enums.EContentReportReason;
  subject_type?: Enums.EContentReportSubjectType;
  chat_group_id?: bigint;
  kick_expiration_time?: number;
  skip_lock?: boolean;
  reported_content_id?: bigint;
}

export type CChatRoom_ResolveReport_Response = Record<string, never>;

export interface CChatRoom_RevokeInvite_Request {
  chat_group_id?: bigint;
  steamid?: bigint;
}

export type CChatRoom_RevokeInvite_Response = Record<string, never>;

export interface CChatRoom_SaveChatRoomGroup_Request {
  chat_group_id?: bigint;
  name?: string;
}

export type CChatRoom_SaveChatRoomGroup_Response = Record<string, never>;

export interface CChatRoom_SearchMembers_Request {
  chat_group_id?: bigint;
  search_id?: bigint;
  search_text?: string;
  max_results?: number;
}

export interface CChatRoom_SearchMembers_Response {
  matching_members?: CChatRoom_SearchMembers_Response.MemberMatch[];
  status_flags?: number;
}

export namespace CChatRoom_SearchMembers_Response {
  export interface MemberMatch {
    accountid?: number;
    persona?: CMsgClientPersonaState.Friend;
  }
}

export interface CChatRoom_SendChatMessage_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
  message?: string;
  echo_to_sender?: boolean;
}

export interface CChatRoom_SendChatMessage_Response {
  modified_message?: string;
  server_timestamp?: number;
  ordinal?: number;
  message_without_bb_code?: string;
}

export interface CChatRoom_SetAppChatRoomGroupForceActive_Request {
  chat_group_id?: bigint;
  requesting_app_id?: number;
}

export interface CChatRoom_SetAppChatRoomGroupForceActive_Response {
  result?: number;
  accounts_in_channel?: number[];
}

export interface CChatRoom_SetAppChatRoomGroupStopForceActive_Notification {
  chat_group_id?: bigint;
  requesting_app_id?: number;
}

export interface CChatRoom_SetChatRoomGroupAvatar_Request {
  chat_group_id?: bigint;
  avatar_sha?: Buffer;
}

export type CChatRoom_SetChatRoomGroupAvatar_Response = Record<string, never>;

export interface CChatRoom_SetChatRoomGroupTagline_Request {
  chat_group_id?: bigint;
  tagline?: string;
}

export type CChatRoom_SetChatRoomGroupTagline_Response = Record<string, never>;

export interface CChatRoom_SetChatRoomGroupWatchingBroadcast_Request {
  chat_group_id?: bigint;
  watching_broadcast_accountid?: number;
  watching_broadcast_channel_id?: bigint;
}

export type CChatRoom_SetChatRoomGroupWatchingBroadcast_Response = Record<string, never>;

export interface CChatRoom_SetSessionActiveChatRoomGroups_Request {
  chat_group_ids?: bigint[];
  chat_groups_data_requested?: bigint[];
  virtualize_members_threshold?: number;
}

export interface CChatRoom_SetSessionActiveChatRoomGroups_Response {
  chat_states?: CChatRoomGroupState[];
  virtualize_members_chat_group_ids?: bigint[];
  chat_group_notices?: CChatRoomGroupMemberNotices[];
}

export interface CChatRoom_SetUserBanState_Request {
  chat_group_id?: bigint;
  steamid?: bigint;
  ban_state?: boolean;
}

export type CChatRoom_SetUserBanState_Response = Record<string, never>;

export interface CChatRoom_SetUserChatGroupPreferences_Request {
  chat_group_id?: bigint;
  chat_group_preferences?: CChatRoom_SetUserChatGroupPreferences_Request.ChatGroupPreferences;
  chat_room_preferences?: CChatRoom_SetUserChatGroupPreferences_Request.ChatRoomPreferences[];
}

export namespace CChatRoom_SetUserChatGroupPreferences_Request {
  export interface ChatGroupPreferences {
    desktop_notification_level?: Enums.EChatRoomNotificationLevel;
    mobile_notification_level?: Enums.EChatRoomNotificationLevel;
    unread_indicator_muted?: boolean;
    direct_messages_allowed?: boolean;
  }

  export interface ChatRoomPreferences {
    chat_id?: bigint;
    desktop_notification_level?: Enums.EChatRoomNotificationLevel;
    mobile_notification_level?: Enums.EChatRoomNotificationLevel;
    unread_indicator_muted?: boolean;
  }
}

export type CChatRoom_SetUserChatGroupPreferences_Response = Record<string, never>;

export interface CChatRoom_UpdateMemberListView_Notification {
  chat_group_id?: bigint;
  view_id?: bigint;
  start?: number;
  end?: number;
  client_changenumber?: number;
  delete_view?: boolean;
  persona_subscribe_accountids?: number[];
  persona_unsubscribe_accountids?: number[];
}

export interface CChatRoom_UpdateMessageReaction_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
  server_timestamp?: number;
  ordinal?: number;
  reaction_type?: Enums.EChatRoomMessageReactionType;
  reaction?: string;
  is_add?: boolean;
}

export interface CChatRoom_UpdateMessageReaction_Response {
  num_reactors?: number;
}

export interface CChatRoomClient_MemberListViewUpdated_Notification {
  chat_group_id?: bigint;
  view_id?: bigint;
  view?: CChatRoomMemberListView;
  members?: CChatRoomClient_MemberListViewUpdated_Notification.MemberListViewEntry[];
  status_flags?: number;
  member_summary?: CChatRoomMemberSummaryCounts;
  subscribed_personas?: CMsgClientPersonaState.Friend[];
}

export namespace CChatRoomClient_MemberListViewUpdated_Notification {
  export interface MemberListViewEntry {
    rank?: number;
    accountid?: number;
    persona?: CMsgClientPersonaState.Friend;
  }
}

export interface CChatRoomGroupHeaderState {
  chat_group_id?: bigint;
  chat_name?: string;
  clanid?: number;
  accountid_owner?: number;
  appid?: number;
  tagline?: string;
  avatar_sha?: Buffer;
  default_role_id?: bigint;
  roles?: CChatRole[];
  role_actions?: CChatRoleActions[];
  watching_broadcast_accountid?: number;
  party_beacons?: CChatPartyBeacon[];
  watching_broadcast_channel_id?: bigint;
  active_minigame_id?: bigint;
  avatar_ugc_url?: string;
  disabled?: boolean;
}

export interface CChatRoomGroupInvite {
  accountid?: number;
  accountid_actor?: number;
  time_invited?: number;
}

export interface CChatRoomGroupMemberNotices {
  chat_group_id?: bigint;
  member_notices?: CChatRoomMemberNotice[];
}

export interface CChatRoomGroupState {
  header_state?: CChatRoomGroupHeaderState;
  members?: CChatRoomMember[];
  default_chat_id?: bigint;
  chat_rooms?: CChatRoomState[];
  kicked?: CChatRoomMember[];
}

export interface CChatRoomMember {
  accountid?: number;
  state?: Enums.EChatRoomJoinState;
  rank?: Enums.EChatRoomGroupRank;
  time_kick_expire?: number;
  role_ids?: bigint[];
}

export interface CChatRoomMemberListView {
  start?: number;
  end?: number;
  total_count?: number;
  client_changenumber?: number;
  server_changenumber?: number;
}

export interface CChatRoomMemberNotice {
  accountid?: number;
  notice_type?: Enums.EChatRoomNotice;
}

export interface CChatRoomMemberSummaryCounts {
  ingame?: number;
  online?: number;
  offline?: number;
}

export interface CChatRoomState {
  chat_id?: bigint;
  chat_name?: string;
  voice_allowed?: boolean;
  members_in_voice?: number[];
  time_last_message?: number;
  sort_order?: number;
  last_message?: string;
  accountid_last_message?: number;
}

export interface CChatRoomSummaryPair {
  user_chat_group_state?: CUserChatRoomGroupState;
  group_summary?: CChatRoom_GetChatRoomGroupSummary_Response;
}

export interface CChatUsability_ClientUsabilityMetrics_Notification {
  metrics_run_id?: number;
  client_build?: number;
  metrics_version?: number;
  in_web?: boolean;
  settings?: CChatUsability_ClientUsabilityMetrics_Notification.Settings;
  voice_settings?: CChatUsability_ClientUsabilityMetrics_Notification.VoiceSettings;
  ui_state?: CChatUsability_ClientUsabilityMetrics_Notification.UIState;
  metrics?: CChatUsability_ClientUsabilityMetrics_Notification.Metrics;
}

export namespace CChatUsability_ClientUsabilityMetrics_Notification {
  export interface Settings {
    notifications_show_ingame?: boolean;
    notifications_show_online?: boolean;
    notifications_show_message?: boolean;
    notifications_events_and_announcements?: boolean;
    sounds_play_ingame?: boolean;
    sounds_play_online?: boolean;
    sounds_play_message?: boolean;
    sounds_events_and_announcements?: boolean;
    always_new_chat_window?: boolean;
    force_alphabetic_friend_sorting?: boolean;
    chat_flash_mode?: number;
    remember_open_chats?: boolean;
    compact_quick_access?: boolean;
    compact_friends_list?: boolean;
    notifications_show_chat_room_notification?: boolean;
    sounds_play_chat_room_notification?: boolean;
    hide_offline_friends_in_tag_groups?: boolean;
    hide_categorized_friends?: boolean;
    categorize_in_game_friends_by_game?: boolean;
    chat_font_size?: number;
    use24hour_clock?: boolean;
    do_not_disturb_mode?: boolean;
    disable_embed_inlining?: boolean;
    sign_into_friends?: boolean;
    animated_avatars?: boolean;
  }

  export interface VoiceSettings {
    voice_input_gain?: number;
    voice_output_gain?: number;
    noise_gate_level?: number;
    voice_use_echo_cancellation?: boolean;
    voice_use_noise_cancellation?: boolean;
    voice_use_auto_gain_control?: boolean;
    selected_non_default_mic?: boolean;
    selected_non_default_output?: boolean;
    push_to_talk_enabled?: boolean;
    push_to_mute_enabled?: boolean;
    play_ptt_sounds?: boolean;
  }

  export interface UIState {
    friends_list_height?: number;
    friends_list_width?: number;
    friends_list_docked?: boolean;
    friends_list_collapsed?: boolean;
    friends_list_group_chats_height?: number;
    friends_list_visible?: boolean;
    chat_popups_opened?: number;
    group_chat_tabs_opened?: number;
    friend_chat_tabs_opened?: number;
    chat_window_width?: number;
    chat_window_height?: number;
    category_collapse?: CChatUsability_ClientUsabilityMetrics_Notification.UIState.CategoryCollapseState;
    group_chat_left_col_collapsed?: number;
    group_chat_right_col_collapsed?: number;
    in_one_on_one_voice_chat?: boolean;
    in_group_voice_chat?: boolean;
  }

  export namespace UIState {
    export interface CategoryCollapseState {
      in_game_collapsed?: boolean;
      online_collapsed?: boolean;
      offline_collapsed?: boolean;
      game_groups_collapsed?: number;
      categories_collapsed?: number;
    }
  }

  export interface Metrics {
    friends_count?: number;
    friends_category_count?: number;
    friends_categorized_count?: number;
    friends_online_count?: number;
    friends_in_game_count?: number;
    friends_in_game_singleton_count?: number;
    game_group_count?: number;
    friends_favorite_count?: number;
    group_chat_count?: number;
    group_chat_favorite_count?: number;
  }
}

export interface CChatUsability_RequestClientUsabilityMetrics_Notification {
  metrics_run_id?: number;
}

export interface CClanChatRooms_GetClanChatRoomInfo_Request {
  steamid?: bigint;
  autocreate?: boolean;
}

export interface CClanChatRooms_GetClanChatRoomInfo_Response {
  chat_group_summary?: CChatRoom_GetChatRoomGroupSummary_Response;
}

export interface CClanChatRooms_SetClanChatRoomPrivate_Request {
  steamid?: bigint;
  chat_room_private?: boolean;
}

export interface CClanChatRooms_SetClanChatRoomPrivate_Response {
  chat_room_private?: boolean;
}

export interface CClanEventData {
  gid?: bigint;
  clan_steamid?: bigint;
  event_name?: string;
  event_type?: Enums.EProtoClanEventType;
  appid?: number;
  server_address?: string;
  server_password?: string;
  rtime32_start_time?: number;
  rtime32_end_time?: number;
  comment_count?: number;
  creator_steamid?: bigint;
  last_update_steamid?: bigint;
  event_notes?: string;
  jsondata?: string;
  announcement_body?: CCommunity_ClanAnnouncementInfo;
  published?: boolean;
  hidden?: boolean;
  rtime32_visibility_start?: number;
  rtime32_visibility_end?: number;
  broadcaster_accountid?: number;
  follower_count?: number;
  ignore_count?: number;
  forum_topic_id?: bigint;
  rtime32_last_modified?: number;
  news_post_gid?: bigint;
  rtime_mod_reviewed?: number;
  featured_app_tagid?: number;
  referenced_appids?: number[];
  build_id?: number;
  build_branch?: string;
  unlisted?: boolean;
  rtime_created?: number;
}

export interface CClanEventUserNewsTuple {
  clanid?: number;
  event_gid?: bigint;
  announcement_gid?: bigint;
  rtime_start?: number;
  rtime_end?: number;
  priority_score?: number;
  type?: number;
  clamp_range_slot?: number;
  appid?: number;
  rtime32_last_modified?: number;
}

export interface CClanMatchEventByRange {
  rtime_before?: number;
  rtime_after?: number;
  qualified?: number;
  events?: CClanEventUserNewsTuple[];
}

export interface CClientHandshakeMsg {
  info: CStreamingClientHandshakeInfo;
}

export interface CClientMetrics_AppInterfaceCreation {
  raw_version?: string;
  requested_interface_type?: string;
}

export interface CClientMetrics_AppInterfaceMethodCounts {
  interface_name?: string;
  method_name?: string;
  call_count?: number;
}

export interface CClientMetrics_AppInterfaceStats_Notification {
  game_id?: bigint;
  interfaces_created?: CClientMetrics_AppInterfaceCreation[];
  methods_called?: CClientMetrics_AppInterfaceMethodCounts[];
  session_length_seconds?: number;
}

export interface CClientMetrics_ClientBootstrap_Notification {
  summary?: CClientMetrics_ClientBootstrap_Summary;
}

export interface CClientMetrics_ClientBootstrap_RequestInfo {
  original_hostname?: string;
  actual_hostname?: string;
  path?: string;
  base_name?: string;
  success?: boolean;
  status_code?: number;
  address_of_request_url?: string;
  response_time_ms?: number;
  bytes_received?: bigint;
  num_retries?: number;
}

export interface CClientMetrics_ClientBootstrap_Summary {
  launcher_type?: number;
  steam_realm?: number;
  beta_name?: string;
  download_completed?: boolean;
  total_time_ms?: number;
  manifest_requests?: CClientMetrics_ClientBootstrap_RequestInfo[];
  package_requests?: CClientMetrics_ClientBootstrap_RequestInfo[];
}

export interface CClientMetrics_ClipRange_Notification {
  original_range_method?: Enums.EClipRangeMethod;
  start?: CClientMetrics_ClipRange_Notification.RelativeRangeEdge;
  end?: CClientMetrics_ClipRange_Notification.RelativeRangeEdge;
  seconds?: number;
  gameid?: bigint;
}

export namespace CClientMetrics_ClipRange_Notification {
  export interface RelativeRangeEdge {
    original_range_method?: Enums.EClipRangeMethod;
    latest_range_method?: Enums.EClipRangeMethod;
    delta_ms?: number;
  }
}

export interface CClientMetrics_ClipShare_Notification {
  eresult?: number;
  share_method?: Enums.EClipShareMethod;
  seconds?: number;
  bytes?: bigint;
  gameid?: bigint;
}

export interface CClientMetrics_CloudAppSyncStats_Notification {
  app_id?: number;
  platform_type?: number;
  preload?: boolean;
  blocking_app_launch?: boolean;
  files_uploaded?: number;
  files_downloaded?: number;
  files_deleted?: number;
  bytes_uploaded?: bigint;
  bytes_downloaded?: bigint;
  microsec_total?: bigint;
  microsec_init_caches?: bigint;
  microsec_validate_state?: bigint;
  microsec_ac_launch?: bigint;
  microsec_ac_prep_user_files?: bigint;
  microsec_ac_exit?: bigint;
  microsec_build_sync_list?: bigint;
  microsec_delete_files?: bigint;
  microsec_download_files?: bigint;
  microsec_upload_files?: bigint;
  hardware_type?: number;
  files_managed?: number;
}

export interface CClientMetrics_ContentDownloadResponse_Counts {
  class_100?: number;
  class_200?: number;
  class_300?: number;
  class_400?: number;
  class_500?: number;
  no_response?: number;
  class_unknown?: number;
}

export interface CClientMetrics_ContentDownloadResponse_Counts_Notification {
  cell_id?: number;
  data?: CClientMetrics_ContentDownloadResponse_Hosts;
}

export interface CClientMetrics_ContentDownloadResponse_HostCounts {
  hostname?: string;
  source_type?: number;
  counts?: CClientMetrics_ContentDownloadResponse_Counts;
}

export interface CClientMetrics_ContentDownloadResponse_Hosts {
  hosts?: CClientMetrics_ContentDownloadResponse_HostCounts[];
}

export interface CClientMetrics_ContentValidation_Notification {
  validation_result?: number;
  app_id?: number;
  staged_files?: boolean;
  user_initiated?: boolean;
  early_out?: boolean;
  chunks_scanned?: number;
  chunks_corrupt?: number;
  bytes_scanned?: bigint;
  chunk_bytes_corrupt?: bigint;
  total_file_size_corrupt?: bigint;
}

export interface CClientMetrics_DownloadRates_Notification {
  cell_id?: number;
  stats?: CClientMetrics_DownloadRates_Notification.StatsInfo[];
  throttling_kbps?: number;
  os_type?: number;
  device_type?: number;
}

export namespace CClientMetrics_DownloadRates_Notification {
  export interface StatsInfo {
    source_type?: number;
    source_id?: number;
    bytes?: bigint;
    host_name?: string;
    microseconds?: bigint;
    used_ipv6?: boolean;
    proxied?: boolean;
    used_http2?: boolean;
    cache_hits?: number;
    cache_misses?: number;
    hit_bytes?: bigint;
    miss_bytes?: bigint;
    chunks_scored?: number;
    sum_chunk_scores?: number;
  }
}

export interface CClientMetrics_EndGameRecording_Notification {
  recording_type?: Enums.EGameRecordingType;
  seconds?: number;
  bytes?: bigint;
  gameid?: bigint;
  instant_clip?: boolean;
}

export interface CClientMetrics_GamePerformance_Notification {
  frame_rates?: CClientMetrics_GamePerformance_Notification.FrameRate[];
  system_info?: UserSystemInformation;
}

export namespace CClientMetrics_GamePerformance_Notification {
  export interface FrameRate {
    gameid?: bigint;
    frame_rate?: number;
    session_seconds?: number;
    framegen_frame_rate?: number;
    game_settings?: GamePerformanceSettings;
    seconds_since_active?: number;
    frame_rate_limit?: number;
  }
}

export interface CClientMetrics_IPv6Connectivity_Notification {
  cell_id?: number;
  results?: CClientMetrics_IPv6Connectivity_Result[];
  private_ip_is_rfc6598?: boolean;
}

export interface CClientMetrics_IPv6Connectivity_Result {
  protocol_tested?: number;
  connectivity_state?: number;
}

export interface CClientMetrics_ReportAccessibilitySettings_Notification {
  accessibility_desktop_ui_scale?: number;
  accessibility_screen_reader_enabled?: boolean;
  accessibility_high_contrast_mode?: boolean;
  accessibility_reduce_motion?: boolean;
  accessibility_color_filter_name?: string;
}

export interface CClientMetrics_ReportClientArgs_Notification {
  client_args?: string[];
  gpu_webview_regkey_disabled?: boolean;
  suppress_gpu_chrome?: boolean;
  browser_not_supported?: boolean;
  hw_accel_video_regkey_disabled?: boolean;
  mini_mode_enabled?: boolean;
  fps_counter_enabled?: boolean;
  library_low_bandwidth_mode_enabled?: boolean;
  library_low_perf_mode_enabled?: boolean;
  gr_mode?: Enums.EGRMode;
}

export interface CClientMetrics_ReportClientError_Notification {
  product?: string;
  version?: string;
  errors?: CClientMetrics_ReportClientError_Notification.Error[];
  tags?: string[];
}

export namespace CClientMetrics_ReportClientError_Notification {
  export interface Error {
    identifier?: string;
    message?: string;
    count?: number;
    context?: string;
    url?: string;
  }
}

export interface CClientMetrics_ReportLinuxStats_Notification {
  glibc_version_major?: number;
  glibc_version_minor?: number;
  account_type?: number;
  launcher_type?: number;
  game_server_appid?: number;
  process_name?: string;
  kernel_version_major?: number;
  kernel_version_minor?: number;
}

export interface CClientMetrics_ReportReactUsage_Notification {
  product?: string;
  version?: string;
  routes?: CClientMetrics_ReportReactUsage_Notification.RouteData[];
  components?: CClientMetrics_ReportReactUsage_Notification.ComponentData[];
  actions?: CClientMetrics_ReportReactUsage_Notification.ActionData[];
}

export namespace CClientMetrics_ReportReactUsage_Notification {
  export interface RouteData {
    route?: string;
    count?: number;
  }

  export interface ComponentData {
    component?: string;
    count?: number;
  }

  export interface ActionData {
    action?: string;
    count?: number;
  }
}

export interface CClientMetrics_SteamPipeWorkStats_Notification {
  appid?: number;
  depotid?: number;
  work_type?: Enums.ESteamPipeWorkType;
  operations?: CClientMetrics_SteamPipeWorkStats_Operation[];
  hardware_type?: number;
}

export interface CClientMetrics_SteamPipeWorkStats_Operation {
  type?: Enums.ESteamPipeOperationType;
  num_ops?: number;
  num_bytes?: bigint;
  busy_time_ms?: bigint;
  idle_time_ms?: bigint;
  sum_run_time_ms?: bigint;
  sum_wait_time_ms?: bigint;
}

export interface CClientNotificationAchievement {
  achievement_id?: string;
  appid?: number;
  name?: string;
  description?: string;
  image_url?: string;
  achieved?: boolean;
  rtime_unlocked?: number;
  min_progress?: number;
  current_progress?: number;
  max_progress?: number;
  global_achieved_pct?: number;
}

export interface CClientNotificationBatteryTemperature {
  temperature?: number;
  notification_type?: string;
}

export interface CClientNotificationBroadcastAvailableToWatch {
  broadcast_permission?: number;
}

export interface CClientNotificationCannotReadControllerGuideButton {
  controller_index?: number;
}

export type CClientNotificationClaimSteamDeckRewards = Record<string, never>;

export interface CClientNotificationCloudSyncConflict {
  appid?: number;
}

export interface CClientNotificationCloudSyncFailure {
  appid?: number;
}

export interface CClientNotificationControllerConnected {
  controller_index?: number;
}

export interface CClientNotificationControllerDisconnected {
  controller_type?: number;
  controller_name?: string;
}

export interface CClientNotificationControllerLowBattery {
  controller_type?: number;
  pct_remaining?: number;
}

export type CClientNotificationDockUnsupportedFirmware = Record<string, never>;

export interface CClientNotificationDownloadCompleted {
  appid?: number;
  dlc_appid?: number;
  remote_client_name?: string;
}

export interface CClientNotificationFamilySharingDeviceAuthorizationChanged {
  accountid_owner?: number;
  authorized?: boolean;
}

export interface CClientNotificationFamilySharingLibraryAvailable {
  accountid_owner?: number;
}

export interface CClientNotificationFamilySharingStopPlaying {
  accountid_owner?: number;
  seconds_remaining?: number;
  appid?: number;
}

export interface CClientNotificationFriendInGame {
  steamid?: bigint;
  game_name?: string;
}

export interface CClientNotificationFriendInvite {
  steamid?: bigint;
}

export interface CClientNotificationFriendInviteRollup {
  new_invite_count?: number;
}

export interface CClientNotificationFriendMessage {
  tag?: string;
  steamid?: string;
  title?: string;
  body?: string;
  icon?: string;
  notificationid?: number;
  response_steamurl?: string;
}

export interface CClientNotificationFriendOnline {
  steamid?: bigint;
}

export interface CClientNotificationGameRecordingError {
  game_id?: bigint;
  error_type?: Enums.EGameRecordingErrorType;
}

export interface CClientNotificationGameRecordingInstantClip {
  game_id?: bigint;
  clip_id?: string;
  duration_secs?: number;
}

export interface CClientNotificationGameRecordingStart {
  game_id?: bigint;
}

export interface CClientNotificationGameRecordingStop {
  game_id?: bigint;
  clip_id?: string;
  duration_secs?: number;
}

export interface CClientNotificationGameRecordingUserMarkerAdded {
  game_id?: bigint;
}

export interface CClientNotificationGiftReceived {
  sender_name?: string;
}

export interface CClientNotificationGroupChatMessage {
  tag?: string;
  steamid_sender?: string;
  chat_group_id?: string;
  chat_id?: string;
  title?: string;
  body?: string;
  rawbody?: string;
  icon?: string;
  notificationid?: number;
}

export type CClientNotificationHardwareSurveyPending = Record<string, never>;

export interface CClientNotificationHardwareUpdateAvailable {
  etype?: number[];
}

export interface CClientNotificationIncomingVoiceChat {
  steamid?: bigint;
}

export interface CClientNotificationItemAnnouncement {
  new_item_count?: number;
  new_backpack_items?: boolean;
}

export type CClientNotificationLoggedInAsUser = Record<string, never>;

export type CClientNotificationLoginRefresh = Record<string, never>;

export interface CClientNotificationLowBattery {
  pct_remaining?: number;
}

export interface CClientNotificationLowDiskSpace {
  folder_index?: number;
}

export type CClientNotificationOverlaySplashScreen = Record<string, never>;

export interface CClientNotificationPeerContentUpload {
  appid?: number;
  peer_name?: string;
}

export interface CClientNotificationPlaytimeWarning {
  type?: string;
  playtime_remaining?: number;
}

export type CClientNotificationRedeemFramePromo = Record<string, never>;

export interface CClientNotificationRemoteClientConnection {
  machine?: string;
  connected?: boolean;
}

export interface CClientNotificationRemoteClientStartStream {
  machine?: string;
  game_name?: string;
}

export type CClientNotificationRestartNeeded = Record<string, never>;

export interface CClientNotificationScreenshot {
  screenshot_handle?: string;
  description?: string;
  local_url?: string;
}

export interface CClientNotificationSteamInputActionSetChanged {
  controller_index?: number;
  action_set_name?: string;
}

export interface CClientNotificationStreamingClientConnection {
  hostname?: string;
  machine?: string;
  guest_id?: number;
  connected?: boolean;
}

export interface CClientNotificationSystemUpdate {
  type?: Enums.ESystemUpdateNotificationType;
}

export interface CClientNotificationTimedTrialRemaining {
  appid?: number;
  icon?: string;
  offline?: boolean;
  allowed_seconds?: number;
  played_seconds?: number;
}

export type CClientNotificationTimerExpired = Record<string, never>;

export interface CCloud_AppCloudStateChange_Notification {
  appid?: number;
  app_change_number?: bigint;
}

export interface CCloud_AppExitSyncDone_Notification {
  appid?: number;
  client_id?: bigint;
  uploads_completed?: boolean;
  uploads_required?: boolean;
}

export interface CCloud_AppFileInfo {
  file_name?: string;
  sha_file?: Buffer;
  time_stamp?: bigint;
  raw_file_size?: number;
  persist_state?: Enums.ECloudStoragePersistState;
  platforms_to_sync?: number;
  path_prefix_index?: number;
  machine_name_index?: number;
  reupload_requested?: boolean;
}

export interface CCloud_AppLaunchIntent_Request {
  appid?: number;
  client_id?: bigint;
  machine_name?: string;
  ignore_pending_operations?: boolean;
  os_type?: number;
  device_type?: number;
}

export interface CCloud_AppLaunchIntent_Response {
  pending_remote_operations?: CCloud_PendingRemoteOperation[];
}

export interface CCloud_AppSessionResume_Request {
  appid?: number;
  client_id?: bigint;
}

export type CCloud_AppSessionResume_Response = Record<string, never>;

export interface CCloud_AppSessionSuspend_Request {
  appid?: number;
  client_id?: bigint;
  machine_name?: string;
  cloud_sync_completed?: boolean;
}

export type CCloud_AppSessionSuspend_Response = Record<string, never>;

export interface CCloud_BeginAppUploadBatch_Request {
  appid?: number;
  machine_name?: string;
  files_to_upload?: string[];
  files_to_delete?: string[];
  client_id?: bigint;
  app_build_id?: bigint;
}

export interface CCloud_BeginAppUploadBatch_Response {
  batch_id?: bigint;
  app_change_number?: bigint;
}

export interface CCloud_BeginHTTPUpload_Request {
  appid?: number;
  file_size?: number;
  filename?: string;
  file_sha?: string;
  is_public?: boolean;
  platforms_to_sync?: string[];
  request_headers_names?: string[];
  request_headers_values?: string[];
  upload_batch_id?: bigint;
}

export interface CCloud_BeginHTTPUpload_Response {
  ugcid?: bigint;
  timestamp?: number;
  url_host?: string;
  url_path?: string;
  use_https?: boolean;
  request_headers?: CCloud_BeginHTTPUpload_Response.HTTPHeaders[];
}

export namespace CCloud_BeginHTTPUpload_Response {
  export interface HTTPHeaders {
    name?: string;
    value?: string;
  }
}

export interface CCloud_BeginUGCUpload_Request {
  appid?: number;
  file_size?: number;
  filename?: string;
  file_sha?: string;
  content_type?: string;
  is_public?: boolean;
  timestamp?: bigint;
}

export interface CCloud_BeginUGCUpload_Response {
  storage_system?: Enums.EPublishedFileStorageSystem;
  ugcid?: bigint;
  timestamp?: number;
  url_host?: string;
  url_path?: string;
  use_https?: boolean;
  request_headers?: CCloud_BeginUGCUpload_Response.HTTPHeaders[];
}

export namespace CCloud_BeginUGCUpload_Response {
  export interface HTTPHeaders {
    name?: string;
    value?: string;
  }
}

export interface CCloud_CDNReport_Notification {
  steamid?: bigint;
  url?: string;
  success?: boolean;
  http_status_code?: number;
  expected_bytes?: bigint;
  received_bytes?: bigint;
  duration?: number;
}

export interface CCloud_ClientBeginFileUpload_Request {
  appid?: number;
  file_size?: number;
  raw_file_size?: number;
  file_sha?: Buffer;
  time_stamp?: bigint;
  filename?: string;
  platforms_to_sync?: number;
  cell_id?: number;
  can_encrypt?: boolean;
  is_shared_file?: boolean;
  deprecated_realm?: number;
  upload_batch_id?: bigint;
}

export interface CCloud_ClientBeginFileUpload_Response {
  encrypt_file?: boolean;
  block_requests?: ClientCloudFileUploadBlockDetails[];
}

export interface CCloud_ClientCommitFileUpload_Request {
  transfer_succeeded?: boolean;
  appid?: number;
  file_sha?: Buffer;
  filename?: string;
}

export interface CCloud_ClientCommitFileUpload_Response {
  file_committed?: boolean;
}

export interface CCloud_ClientConflictResolution_Notification {
  appid?: number;
  chose_local_files?: boolean;
}

export interface CCloud_ClientDeleteFile_Request {
  appid?: number;
  filename?: string;
  is_explicit_delete?: boolean;
  upload_batch_id?: bigint;
}

export type CCloud_ClientDeleteFile_Response = Record<string, never>;

export interface CCloud_ClientFileDownload_Request {
  appid?: number;
  filename?: string;
  realm?: number;
  force_proxy?: boolean;
}

export interface CCloud_ClientFileDownload_Response {
  appid?: number;
  file_size?: number;
  raw_file_size?: number;
  sha_file?: Buffer;
  time_stamp?: bigint;
  is_explicit_delete?: boolean;
  url_host?: string;
  url_path?: string;
  use_https?: boolean;
  request_headers?: CCloud_ClientFileDownload_Response.HTTPHeaders[];
  encrypted?: boolean;
}

export namespace CCloud_ClientFileDownload_Response {
  export interface HTTPHeaders {
    name?: string;
    value?: string;
  }
}

export interface CCloud_ClientGetAppQuotaUsage_Request {
  appid?: number;
}

export interface CCloud_ClientGetAppQuotaUsage_Response {
  existing_files?: number;
  existing_bytes?: bigint;
  max_num_files?: number;
  max_num_bytes?: bigint;
}

export interface CCloud_ClientLogUploadCheck_Notification {
  client_id?: bigint;
}

export interface CCloud_ClientLogUploadComplete_Notification {
  client_id?: bigint;
  request_id?: bigint;
}

export interface CCloud_ClientLogUploadRequest_Notification {
  request_id?: bigint;
}

export interface CCloud_CommitHTTPUpload_Request {
  transfer_succeeded?: boolean;
  appid?: number;
  file_sha?: string;
  filename?: string;
}

export interface CCloud_CommitHTTPUpload_Response {
  file_committed?: boolean;
}

export interface CCloud_CommitUGCUpload_Request {
  transfer_succeeded?: boolean;
  appid?: number;
  ugcid?: bigint;
}

export interface CCloud_CommitUGCUpload_Response {
  file_committed?: boolean;
}

export interface CCloud_CompleteAppUploadBatch_Notification {
  appid?: number;
  batch_id?: bigint;
  batch_eresult?: number;
}

export interface CCloud_CompleteAppUploadBatch_Request {
  appid?: number;
  batch_id?: bigint;
  batch_eresult?: number;
}

export type CCloud_CompleteAppUploadBatch_Response = Record<string, never>;

export interface CCloud_Delete_Request {
  filename?: string;
  appid?: number;
  upload_batch_id?: bigint;
}

export type CCloud_Delete_Response = Record<string, never>;

export interface CCloud_EnumerateUserFiles_Request {
  appid?: number;
  extended_details?: boolean;
  count?: number;
  start_index?: number;
}

export interface CCloud_EnumerateUserFiles_Response {
  files?: CCloud_UserFile[];
  total_files?: number;
}

export interface CCloud_ExternalStorageTransferReport_Notification {
  host?: string;
  path?: string;
  is_upload?: boolean;
  success?: boolean;
  http_status_code?: number;
  bytes_expected?: bigint;
  bytes_actual?: bigint;
  duration_ms?: number;
  cellid?: number;
  proxied?: boolean;
  ipv6_local?: boolean;
  ipv6_remote?: boolean;
  time_to_connect_ms?: number;
  time_to_send_req_ms?: number;
  time_to_first_byte_ms?: number;
  time_to_last_byte_ms?: number;
}

export interface CCloud_GetAppFileChangelist_Request {
  appid?: number;
  synced_change_number?: bigint;
}

export interface CCloud_GetAppFileChangelist_Response {
  current_change_number?: bigint;
  files?: CCloud_AppFileInfo[];
  is_only_delta?: boolean;
  path_prefixes?: string[];
  machine_names?: string[];
  app_buildid_hwm?: bigint;
}

export type CCloud_GetClientEncryptionKey_Request = Record<string, never>;

export interface CCloud_GetClientEncryptionKey_Response {
  key?: Buffer;
  crc?: number;
}

export interface CCloud_GetFileDetails_Request {
  ugcid?: bigint;
  appid?: number;
}

export interface CCloud_GetFileDetails_Response {
  details?: CCloud_UserFile;
  rangecheck_host?: string;
}

export interface CCloud_GetSingleFileInfo_Request {
  app_id?: number;
  file_name?: string;
}

export interface CCloud_GetSingleFileInfo_Response {
  app_id?: number;
  file_name?: string;
  sha_file?: Buffer;
  time_stamp?: bigint;
  raw_file_size?: number;
  is_explicit_delete?: boolean;
}

export interface CCloud_PendingRemoteOperation {
  operation?: Enums.ECloudPendingRemoteOperation;
  machine_name?: string;
  client_id?: bigint;
  time_last_updated?: number;
  os_type?: number;
  device_type?: number;
}

export interface CCloud_ShareFile_Request {
  app_id?: number;
  file_name?: string;
}

export interface CCloud_ShareFile_Response {
  hcontent?: bigint;
}

export interface CCloud_UserFile {
  appid?: number;
  ugcid?: bigint;
  filename?: string;
  timestamp?: bigint;
  file_size?: number;
  url?: string;
  steamid_creator?: bigint;
  flags?: number;
  platforms_to_sync?: string[];
  file_sha?: string;
  compressed_file_size?: number;
}

export interface CCloudGaming_GetTimeRemaining_Request {
  platform?: string;
  appid_list?: number[];
}

export interface CCloudGaming_GetTimeRemaining_Response {
  entries?: CCloudGaming_TimeRemaining[];
}

export interface CCloudGaming_TimeRemaining {
  appid?: number;
  minutes_remaining?: number;
}

export interface CCMRemoteClient_ClientMessage {
  /** oneof Message */
  create_session_request?: CRemoteClient_CreateSession_Request;
  /** oneof Message */
  start_pairing_request?: CRemoteClient_StartPairing_Request;
  /** oneof Message */
  set_pairing_info_request?: CRemoteClient_SetPairingInfo_Request;
  /** oneof Message */
  cancel_pairing_request?: CRemoteClient_CancelPairing_Request;
  /** oneof Message */
  register_status_update?: CRemoteClient_RegisterStatusUpdate_Notification;
  /** oneof Message */
  unregister_status_update?: CRemoteClient_UnregisterStatusUpdate_Notification;
  /** oneof Message */
  remote_packet?: CRemoteClient_RemotePacket_Notification;
}

export interface CCMRemoteClient_ServerMessage {
  result?: number;
  /** oneof Message */
  create_session_response?: CRemoteClient_CreateSession_Response;
  /** oneof Message */
  start_pairing_response?: CRemoteClient_StartPairing_Response;
  /** oneof Message */
  set_pairing_info_response?: CRemoteClient_SetPairingInfo_Response;
  /** oneof Message */
  cancel_pairing_response?: CRemoteClient_CancelPairing_Response;
  /** oneof Message */
  reply_packet?: CRemoteClient_GetReplies_Response;
  /** oneof Message */
  offline?: CRemoteClient_Offline_Notification;
}

export interface CCommentModeration_UpdateCommentReportState_Request {
  resolve?: boolean;
  reportid?: bigint;
  report_action?: Enums.ECommentReportAction;
  gidcomment?: bigint;
  commentthreadtype?: string;
  steamid?: bigint;
  gidfeature?: bigint;
  gidfeature2?: bigint;
  classification?: CommentClassification;
  reason?: number;
  comment_thread_id?: bigint;
  sanctions?: CCommentModeration_UpdateCommentReportState_Request.Sanction[];
  note?: string;
  skip_lock?: boolean;
}

export namespace CCommentModeration_UpdateCommentReportState_Request {
  export interface Sanction {
    sanction?: Enums.EContentModerationSanction;
    days?: number;
    escalate_to?: Enums.EContentModeratorLevel;
  }
}

export type CCommentModeration_UpdateCommentReportState_Response = Record<string, never>;

export interface CCommunity_ClanAnnouncementInfo {
  gid?: bigint;
  clanid?: bigint;
  posterid?: bigint;
  headline?: string;
  posttime?: number;
  updatetime?: number;
  body?: string;
  commentcount?: number;
  tags?: string[];
  language?: number;
  hidden?: boolean;
  forum_topic_id?: bigint;
  event_gid?: bigint;
  voteupcount?: number;
  votedowncount?: number;
  ban_check_result?: Enums.EBanContentCheckResult;
  banned?: boolean;
}

export interface CCommunity_ClanLocGroupImage {
  loc_group_id?: bigint;
  image_hash?: string;
  thumbnail_hash?: string;
  file_type?: Enums.EClanImageFileType;
  group?: Enums.EClanImageGroup;
  width?: number;
  height?: number;
  extensions?: string;
}

export interface CCommunity_ClearSinglePartnerEventsAppPriority_Request {
  appid?: number;
}

export type CCommunity_ClearSinglePartnerEventsAppPriority_Response = Record<string, never>;

export type CCommunity_ClearUserPartnerEventsAppPriorities_Request = Record<string, never>;

export type CCommunity_ClearUserPartnerEventsAppPriorities_Response = Record<string, never>;

export interface CCommunity_Comment {
  gidcomment?: bigint;
  steamid?: bigint;
  timestamp?: number;
  text?: string;
  upvotes?: number;
  hidden?: boolean;
  hidden_by_user?: boolean;
  deleted?: boolean;
  ipaddress?: CMsgIPAddress;
  total_hidden?: number;
  upvoted_by_user?: boolean;
  reactions?: CCommunity_Comment.Reaction[];
  gidparentcomment?: bigint;
  delete_reason?: Enums.ECommentDeleteReason;
}

export namespace CCommunity_Comment {
  export interface Reaction {
    reactionid?: number;
    count?: number;
  }
}

export interface CCommunity_DeleteCommentFromThread_Request {
  steamid?: bigint;
  comment_thread_type?: Enums.ECommentThreadType;
  gidfeature?: bigint;
  gidfeature2?: bigint;
  gidcomment?: bigint;
  undelete?: boolean;
}

export type CCommunity_DeleteCommentFromThread_Response = Record<string, never>;

export interface CCommunity_FetchTranslationFromCrowdIn_Request {
  steamid?: bigint;
  itemid?: bigint;
  language?: number;
}

export type CCommunity_FetchTranslationFromCrowdIn_Response = Record<string, never>;

export interface CCommunity_GetAppRichPresenceLocalization_Request {
  appid?: number;
  language?: string;
}

export interface CCommunity_GetAppRichPresenceLocalization_Response {
  appid?: number;
  token_lists?: CCommunity_GetAppRichPresenceLocalization_Response.TokenList[];
}

export namespace CCommunity_GetAppRichPresenceLocalization_Response {
  export interface Token {
    name?: string;
    value?: string;
  }

  export interface TokenList {
    language?: string;
    tokens?: CCommunity_GetAppRichPresenceLocalization_Response.Token[];
  }
}

export interface CCommunity_GetApps_Request {
  appids?: number[];
  language?: number;
}

export interface CCommunity_GetApps_Response {
  apps?: CCDDBAppDetailCommon[];
}

export interface CCommunity_GetAvatarHistory_Request {
  steamid?: bigint;
  filter_user_uploaded_only?: boolean;
}

export interface CCommunity_GetAvatarHistory_Response {
  avatars?: CCommunity_GetAvatarHistory_Response.AvatarData[];
}

export namespace CCommunity_GetAvatarHistory_Response {
  export interface AvatarData {
    avatar_sha1?: string;
    user_uploaded?: boolean;
    timestamp?: number;
  }
}

export interface CCommunity_GetBestEventsForUser_Request {
  include_steam_blog?: boolean;
  filter_to_played_within_days?: number;
  include_only_game_updates?: boolean;
}

export interface CCommunity_GetBestEventsForUser_Response {
  results?: CCommunity_PartnerEventResult[];
}

export interface CCommunity_GetClanAnnouncementVoteForUser_Request {
  announcementid?: bigint;
}

export interface CCommunity_GetClanAnnouncementVoteForUser_Response {
  voted_up?: boolean;
  voted_down?: boolean;
}

export interface CCommunity_GetClanCrowdInMetadata_Request {
  steamid?: bigint;
}

export interface CCommunity_GetClanCrowdInMetadata_Response {
  crowdin_project_id?: bigint;
  crowdin_directory_id?: bigint;
  push_by_default?: boolean;
}

export interface CCommunity_GetClanEventCrowdInMetadata_Request {
  steamid?: bigint;
  itemid?: bigint;
}

export interface CCommunity_GetClanEventCrowdInMetadata_Response {
  crowdin_project_id?: bigint;
  crowdin_file_id?: bigint;
}

export interface CCommunity_GetClanLocGroupImages_Request {
  steamid?: bigint;
  group?: Enums.EClanImageGroup;
  language?: number;
  loc_group_ids?: bigint[];
}

export interface CCommunity_GetClanLocGroupImages_Response {
  images?: CCommunity_ClanLocGroupImage[];
}

export interface CCommunity_GetClanMetadata_Request {
  steamid?: bigint;
}

export interface CCommunity_GetClanMetadata_Response {
  is_ogg?: boolean;
  name?: string;
  profile_url?: string;
  appid?: number;
}

export interface CCommunity_GetComment_Request {
  steamid?: bigint;
  comment_thread_type?: Enums.ECommentThreadType;
  gidfeature?: bigint;
  gidfeature2?: bigint;
  gidcomment?: bigint;
  comment_thread_id?: bigint;
}

export interface CCommunity_GetComment_Response {
  comment?: CCommunity_Comment;
  comment_thread_type?: Enums.ECommentThreadType;
  gidfeature?: bigint;
  gidfeature2?: bigint;
}

export interface CCommunity_GetCommentThread_Request {
  steamid?: bigint;
  comment_thread_type?: Enums.ECommentThreadType;
  gidfeature?: bigint;
  gidfeature2?: bigint;
  commentthreadid?: bigint;
  start?: number;
  count?: number;
  upvoters?: number;
  include_deleted?: boolean;
  gidcomment?: bigint;
  time_oldest?: number;
  oldest_first?: boolean;
}

export interface CCommunity_GetCommentThread_Response {
  comments?: CCommunity_Comment[];
  deleted_comments?: CCommunity_Comment[];
  steamid?: bigint;
  commentthreadid?: bigint;
  start?: number;
  count?: number;
  total_count?: number;
  upvotes?: number;
  upvoters?: number[];
  user_subscribed?: boolean;
  user_upvoted?: boolean;
  answer_commentid?: bigint;
  answer_actor?: number;
  answer_actor_rank?: number;
  can_post?: boolean;
  comment_thread_type?: number;
  gidfeature?: bigint;
  gidfeature2?: bigint;
}

export interface CCommunity_GetCommentThreadRatings_Request {
  commentthreadtype?: string;
  steamid?: bigint;
  gidfeature?: bigint;
  gidfeature2?: bigint;
  gidcomment?: bigint;
  max_results?: number;
}

export interface CCommunity_GetCommentThreadRatings_Response {
  commentthreadid?: bigint;
  gidcomment?: bigint;
  upvotes?: number;
  has_upvoted?: boolean;
  upvoter_accountids?: number[];
}

export interface CCommunity_GetLinkFilterHashes_Request {
  hit_type?: number;
  count?: number;
  start?: bigint;
}

export interface CCommunity_GetLinkFilterHashes_Response {
  hashes?: Buffer[];
}

export interface CCommunity_GetLinkFilterHashPrefixes_Request {
  hit_type?: number;
  count?: number;
  start?: bigint;
}

export interface CCommunity_GetLinkFilterHashPrefixes_Response {
  hash_prefixes?: number[];
}

export interface CCommunity_GetLinkFilterListVersion_Request {
  hit_type?: number;
}

export interface CCommunity_GetLinkFilterListVersion_Response {
  version?: string;
  count?: bigint;
}

export interface CCommunity_GetUserPartnerEventNews_Request {
  count?: number;
  offset?: number;
  rtime32_start_time?: number;
  rtime32_end_time?: number;
  language_preference?: number[];
  filter_event_type?: Enums.EProtoClanEventType[];
  filter_to_appid?: boolean;
  app_list?: CAppPriority[];
  count_after?: number;
  count_before?: number;
}

export interface CCommunity_GetUserPartnerEventNews_Response {
  results?: CClanMatchEventByRange[];
}

export type CCommunity_GetUserPartnerEventsAppPriorities_Request = Record<string, never>;

export interface CCommunity_GetUserPartnerEventsAppPriorities_Response {
  priorities?: CCommunity_PartnerEventsAppPriority[];
}

export interface CCommunity_GetUserPartnerEventViewStatus_Request {
  event_gids?: bigint[];
  include_read_events_only?: boolean;
}

export interface CCommunity_GetUserPartnerEventViewStatus_Response {
  events?: CCommunity_GetUserPartnerEventViewStatus_Response.PartnerEvent[];
}

export namespace CCommunity_GetUserPartnerEventViewStatus_Response {
  export interface PartnerEvent {
    event_gid?: bigint;
    last_shown_time?: number;
    last_read_time?: number;
    clan_account_id?: number;
  }
}

export interface CCommunity_HideAndReportComment_Request {
  gidfeature?: bigint;
  gidfeature2?: bigint;
  gidcomment?: bigint;
  steamid?: bigint;
  commentthreadtype?: string;
  hide?: boolean;
  report_reason?: Enums.EContentReportReason;
  report_text?: string;
}

export type CCommunity_HideAndReportComment_Response = Record<string, never>;

export interface CCommunity_MarkPartnerEventsForUser_Request {
  markings?: CCommunity_MarkPartnerEventsForUser_Request.PartnerEventMarking[];
}

export namespace CCommunity_MarkPartnerEventsForUser_Request {
  export interface PartnerEventMarking {
    clanid?: number;
    event_gid?: bigint;
    display_location?: Enums.EPartnerEventDisplayLocation;
    mark_shown?: boolean;
    mark_read?: boolean;
  }
}

export type CCommunity_MarkPartnerEventsForUser_Response = Record<string, never>;

export interface CCommunity_PartnerEventResult {
  clanid?: number;
  event_gid?: bigint;
  announcement_gid?: bigint;
  appid?: number;
  possible_takeover?: boolean;
  rtime32_last_modified?: number;
  user_app_priority?: number;
}

export interface CCommunity_PartnerEventsAppPriority {
  appid?: number;
  user_app_priority?: number;
}

export interface CCommunity_PartnerEventsShowLessForApp_Request {
  appid?: number;
}

export type CCommunity_PartnerEventsShowLessForApp_Response = Record<string, never>;

export interface CCommunity_PartnerEventsShowMoreForApp_Request {
  appid?: number;
}

export type CCommunity_PartnerEventsShowMoreForApp_Response = Record<string, never>;

export interface CCommunity_PostCommentToThread_Request {
  steamid?: bigint;
  comment_thread_type?: Enums.ECommentThreadType;
  gidfeature?: bigint;
  gidfeature2?: bigint;
  text?: string;
  gidparentcomment?: bigint;
  suppress_notifications?: boolean;
  is_report?: boolean;
  start_hidden?: boolean;
}

export interface CCommunity_PostCommentToThread_Response {
  gidcomment?: bigint;
  commentthreadid?: bigint;
  count?: number;
  upvotes?: number;
}

export interface CCommunity_RateClanAnnouncement_Request {
  announcementid?: bigint;
  vote_up?: boolean;
  clan_accountid?: number;
}

export type CCommunity_RateClanAnnouncement_Response = Record<string, never>;

export interface CCommunity_RateCommentThread_Request {
  commentthreadtype?: string;
  steamid?: bigint;
  gidfeature?: bigint;
  gidfeature2?: bigint;
  gidcomment?: bigint;
  rate_up?: boolean;
  suppress_notifications?: boolean;
}

export interface CCommunity_RateCommentThread_Response {
  gidcomment?: bigint;
  commentthreadid?: bigint;
  count?: number;
  upvotes?: number;
  has_upvoted?: boolean;
}

export interface CCommunity_SanctionComment_Request {
  steamid?: bigint;
  comment_thread_id?: bigint;
  gidcomment?: bigint;
  reason?: Enums.EContentReportReason;
  note?: string;
  sanctions?: CCommunity_SanctionComment_Request.Sanction[];
  skip_lock?: boolean;
}

export namespace CCommunity_SanctionComment_Request {
  export interface Sanction {
    sanction?: Enums.EContentModerationSanction;
    days?: number;
    escalate_to?: Enums.EContentModeratorLevel;
  }
}

export type CCommunity_SanctionComment_Response = Record<string, never>;

export interface CCommunity_SetRecommendationBotReviewStatus_Request {
  review_labels?: CCommunity_SetRecommendationBotReviewStatus_Request.ReviewLabel[];
}

export namespace CCommunity_SetRecommendationBotReviewStatus_Request {
  export interface ReviewLabel {
    appid?: number;
    recommendationid?: bigint;
    is_bot_review?: boolean;
  }
}

export type CCommunity_SetRecommendationBotReviewStatus_Response = Record<string, never>;

export interface CCommunity_VerifyClanMembership_Request {
  steamid?: bigint;
  steamids_verifymembership?: bigint[];
}

export interface CCommunity_VerifyClanMembership_Response {
  steamids_nonmembers?: bigint[];
}

export interface CCompatManager_GetCompatTools_Request {
  appid?: number;
}

export interface CCompatManager_GetCompatTools_Response {
  tools?: CMsgCompatManagerTool[];
  aliases?: CMsgCompatManagerAlias[];
  selected_tool_identifier?: string;
  default_tool_identifier?: string;
}

export interface CCompatManager_SpecifyCompatTool_Request {
  appid?: number;
  tool_name?: string;
}

export type CCompatManager_SpecifyCompatTool_Response = Record<string, never>;

export type CCompatManager_StateChanged_Notification = Record<string, never>;

export interface CContentBuilder_CommitAppBuild_Request {
  appid?: number;
  depot_manifests?: CContentBuilder_CommitAppBuild_Request.Depots[];
  build_notes?: string;
  live_branch?: string;
  for_local_cs?: boolean;
  web_upload?: boolean;
}

export namespace CContentBuilder_CommitAppBuild_Request {
  export interface Depots {
    depotid?: number;
    manifestid?: bigint;
  }
}

export interface CContentBuilder_CommitAppBuild_Response {
  buildid?: number;
}

export interface CContentBuilder_FinishDepotUpload_Request {
  appid?: number;
  depot_build_handle?: bigint;
}

export interface CContentBuilder_FinishDepotUpload_Response {
  manifestid?: bigint;
  prev_reused?: boolean;
  manifest_request_code?: bigint;
}

export interface CContentBuilder_GetMissingDepotChunks_Request {
  appid?: number;
  depot_build_handle?: bigint;
}

export interface CContentBuilder_GetMissingDepotChunks_Response {
  missing_chunks?: CContentBuilder_GetMissingDepotChunks_Response.Chunks[];
  total_missing_chunks?: number;
  total_missing_bytes?: bigint;
}

export namespace CContentBuilder_GetMissingDepotChunks_Response {
  export interface Chunks {
    sha?: Buffer;
  }
}

export interface CContentBuilder_InitDepotBuild_Request {
  appid?: number;
  depotid?: number;
  workshop_itemid?: bigint;
  for_local_cs?: boolean;
  target_branch?: string;
  shader_depot?: boolean;
  baseline_manifest_id?: bigint;
}

export interface CContentBuilder_InitDepotBuild_Response {
  baseline_manifestid?: bigint;
  chunk_size?: number;
  aes_key?: Buffer;
  rsa_key?: Buffer;
  deprecated_url_host?: string;
  offset_detection_enabled?: boolean;
  offset_detection_min_clean_chunk?: number;
  offset_detection_blast_radius_pre?: number;
  offset_detection_blast_radius_post?: number;
  offset_detection_max_distance_pre?: number;
  offset_detection_max_distance_post?: number;
  compression_method?: number;
  download_host?: string;
  manifest_request_code?: bigint;
  chunk_upload_host?: string;
  manifest_upload_host?: string;
}

export interface CContentBuilder_SignInstallScript_Request {
  appid?: number;
  depotid?: number;
  install_script?: string;
}

export interface CContentBuilder_SignInstallScript_Response {
  signed_install_script?: string;
}

export interface CContentBuilder_StartDepotUpload_Request {
  appid?: number;
  depotid?: number;
  workshop_itemid?: bigint;
  for_local_cs?: boolean;
  baseline_manifestid?: bigint;
  manifest_size?: number;
}

export interface CContentBuilder_StartDepotUpload_Response {
  depot_build_handle?: bigint;
}

export interface CContentServerDirectory_ConnectedSteamPipeServerInfo {
  type?: string;
  source_id?: number;
  hostname?: string;
}

export interface CContentServerDirectory_GetCDNAuthToken_Request {
  depot_id?: number;
  host_name?: string;
  app_id?: number;
}

export interface CContentServerDirectory_GetCDNAuthToken_Response {
  token?: string;
  expiration_time?: number;
}

export interface CContentServerDirectory_GetClientUpdateHosts_Request {
  cached_signature?: string;
}

export interface CContentServerDirectory_GetClientUpdateHosts_Response {
  hosts_kv?: string;
  valid_until_time?: bigint;
  ip_country?: string;
}

export interface CContentServerDirectory_GetDepotPatchInfo_Request {
  appid?: number;
  depotid?: number;
  source_manifestid?: bigint;
  target_manifestid?: bigint;
}

export interface CContentServerDirectory_GetDepotPatchInfo_Response {
  is_available?: boolean;
  patch_size?: bigint;
  patched_chunks_size?: bigint;
}

export interface CContentServerDirectory_GetManifestRequestCode_Request {
  app_id?: number;
  depot_id?: number;
  manifest_id?: bigint;
  app_branch?: string;
  branch_password_hash?: string;
}

export interface CContentServerDirectory_GetManifestRequestCode_Response {
  manifest_request_code?: bigint;
}

export interface CContentServerDirectory_GetPeerContentInfo_Request {
  remote_client_id?: bigint;
  steamid?: bigint;
  server_remote_client_id?: bigint;
}

export interface CContentServerDirectory_GetPeerContentInfo_Response {
  appids?: number[];
  ip_public?: string;
}

export interface CContentServerDirectory_GetServersForSteamPipe_Request {
  cell_id?: number;
  max_servers?: number;
  ip_override?: string;
  launcher_type?: number;
  ipv6_public?: string;
  current_connections?: CContentServerDirectory_ConnectedSteamPipeServerInfo[];
}

export interface CContentServerDirectory_GetServersForSteamPipe_Response {
  servers?: CContentServerDirectory_ServerInfo[];
  no_change?: boolean;
}

export interface CContentServerDirectory_RequestPeerContentServer_Request {
  remote_client_id?: bigint;
  steamid?: bigint;
  server_remote_client_id?: bigint;
  app_id?: number;
  current_build_id?: number;
}

export interface CContentServerDirectory_RequestPeerContentServer_Response {
  server_port?: number;
  installed_depots?: number[];
  access_token?: bigint;
}

export interface CContentServerDirectory_ServerInfo {
  type?: string;
  source_id?: number;
  cell_id?: number;
  load?: number;
  weighted_load?: number;
  num_entries_in_client_list?: number;
  steam_china_only?: boolean;
  host?: string;
  vhost?: string;
  use_as_proxy?: boolean;
  proxy_request_path_template?: string;
  https_support?: string;
  allowed_app_ids?: number[];
  priority_class?: number;
  bypass_proxies_of_type?: string[];
  group?: string;
}

export interface CControllerAccessibilityString {
  key?: CControllerOriginKey;
  localized_string?: string;
}

export interface CControllerConfigMsg {
  type: Enums.EStreamControllerConfigMsg;
  controllerPath?: string;
  appid?: number;
  personalizationResponse?: CControllerConfigMsg.ControllerPersonalizationResponse;
  configResponse?: CControllerConfigMsg.ControllerConfigResponse[];
  activeConfigChangeMsg?: CControllerConfigMsg.ControllerActiveConfigMsg;
}

export namespace CControllerConfigMsg {
  export interface ControllerConfigResponse {
    appid?: number;
    configURL?: string;
    controllerType?: number;
    controllerData?: string;
    selectionOrder?: number;
    actionBlock?: boolean;
  }

  export interface ControllerPersonalizationResponse {
    personalizationData?: string;
  }

  export interface ControllerActiveConfigChangeResponse {
    configURL?: string;
    controllerType?: number;
    controllerData?: string;
    selectionOrder?: number;
  }

  export interface ControllerActiveConfigMsg {
    appid?: number;
    configURL?: string;
    controllerType?: number;
    controllerData?: string;
  }
}

export interface CControllerOriginKey {
  controller_type?: number;
  controller_style?: number;
  source?: number;
  input?: number;
}

export interface CControllerPersonalizationUpdateMsg {
  controller_path?: string;
  controller_name?: string;
  reverse_diamond_button_layout?: boolean;
}

export interface CCookie {
  name?: string;
  value?: string;
  domain?: string;
  path?: string;
}

export type CCredentials_GetAccountAuthSecret_Request = Record<string, never>;

export interface CCredentials_GetAccountAuthSecret_Response {
  secret_id?: number;
  secret?: Buffer;
}

export interface CCredentials_GetSteamGuardDetails_Request {
  webcookie?: string;
  timestamp_minimum_wanted?: number;
  deprecated_ipaddress?: number;
  ip_address?: CMsgIPAddress;
}

export interface CCredentials_GetSteamGuardDetails_Response {
  is_steamguard_enabled?: boolean;
  timestamp_steamguard_enabled?: number;
  deprecated_machine_name_userchosen?: string;
  deprecated_timestamp_machine_steamguard_enabled?: number;
  deprecated_authentication_exists_from_geoloc_before_mintime?: boolean;
  deprecated_machine_id?: bigint;
  session_data?: CCredentials_GetSteamGuardDetails_Response.SessionData[];
  is_twofactor_enabled?: boolean;
  timestamp_twofactor_enabled?: number;
  is_phone_verified?: boolean;
}

export namespace CCredentials_GetSteamGuardDetails_Response {
  export interface SessionData {
    machine_id?: bigint;
    machine_name_userchosen?: string;
    timestamp_machine_steamguard_enabled?: number;
    authentication_exists_from_geoloc_before_mintime?: boolean;
    authentication_exists_from_same_ip_before_mintime?: boolean;
    public_ipv4?: number;
    public_ip_address?: string;
  }
}

export interface CCredentials_LastCredentialChangeTime_Request {
  user_changes_only?: boolean;
}

export interface CCredentials_LastCredentialChangeTime_Response {
  timestamp_last_password_change?: number;
  timestamp_last_email_change?: number;
  timestamp_last_password_reset?: number;
}

export interface CCredentials_SteamGuardPhishingReport_Request {
  param_string?: string;
  ipaddress_actual?: string;
}

export interface CCredentials_SteamGuardPhishingReport_Response {
  ipaddress_loginattempt?: string;
  countryname_loginattempt?: string;
  statename_loginattempt?: string;
  cityname_loginattempt?: string;
  ipaddress_actual?: string;
  countryname_actual?: string;
  statename_actual?: string;
  cityname_actual?: string;
  steamguard_code?: string;
}

export interface CCredentials_ValidateEmailAddress_Request {
  stoken?: string;
}

export interface CCredentials_ValidateEmailAddress_Response {
  was_validated?: boolean;
}

export interface CCuratorPreferences {
  platform_windows?: boolean;
  platform_mac?: boolean;
  platform_linux?: boolean;
  vr_content?: boolean;
  adult_content_violence?: boolean;
  adult_content_sex?: boolean;
  timestamp_updated?: number;
  tagids_curated?: number[];
  tagids_filtered?: number[];
  website_title?: string;
  website_url?: string;
  discussion_url?: string;
  show_broadcast?: boolean;
}

export interface CDataPublisher_AddVRDeviceInfo_Request {
  manufacturer?: string;
  model?: string;
  driver?: string;
  controller_type?: string;
  device_class?: number;
}

export interface CDataPublisher_AddVRDeviceInfo_Response {
  result?: number;
  ref?: number;
}

export interface CDataPublisher_ClientContentCorruptionReport_Notification {
  appid?: number;
  depotid?: number;
  download_source?: string;
  objectid?: string;
  cellid?: number;
  is_manifest?: boolean;
  object_size?: bigint;
  corruption_type?: number;
  used_https?: boolean;
  oc_proxy_detected?: boolean;
}

export interface CDataPublisher_ClientUpdateAppJob_Notification {
  app_id?: number;
  depot_ids?: number[];
  app_state?: number;
  job_app_error?: number;
  error_details?: string;
  job_duration?: number;
  files_validation_failed?: number;
  job_bytes_downloaded?: bigint;
  job_bytes_staged?: bigint;
  bytes_comitted?: bigint;
  start_app_state?: number;
  stats_machine_id?: bigint;
  branch_name?: string;
  total_bytes_downloaded?: bigint;
  total_bytes_staged?: bigint;
  total_bytes_restored?: bigint;
  is_borrowed?: boolean;
  is_free_weekend?: boolean;
  total_bytes_patched?: bigint;
  total_bytes_saved?: bigint;
  cell_id?: number;
  is_workshop?: boolean;
  is_shader?: boolean;
  seconds_not_played?: number;
}

export interface CDataPublisher_GetVRDeviceInfo_Request {
  month_count?: number;
}

export interface CDataPublisher_GetVRDeviceInfo_Response {
  device?: CDataPublisher_GetVRDeviceInfo_Response.Device[];
}

export namespace CDataPublisher_GetVRDeviceInfo_Response {
  export interface Device {
    name?: string;
    ref?: number;
    aggregation_ref?: number;
    total?: number;
    driver?: string;
    device_class?: number;
  }
}

export interface CDataPublisher_SetVRDeviceInfoAggregationReference_Request {
  ref?: number;
  aggregation_ref?: number;
}

export interface CDataPublisher_SetVRDeviceInfoAggregationReference_Response {
  result?: number;
}

export interface CDebugDumpMsg {
  screenshot?: Buffer;
}

export interface CDeleteCursorMsg {
  cursor_id: bigint;
}

export interface CDepotContentDetection_GetAllDetectedAppContent_Request {
  detection_type?: Enums.EAppContentDetectionType;
}

export interface CDepotContentDetection_GetAllDetectedAppContent_Response {
  detected_app_content?: DetectedAppContent[];
}

export type CDisableHighResCaptureMsg = Record<string, never>;

export interface CDiscoveryPingRequest {
  sequence?: number;
  packet_size_requested?: number;
}

export interface CDiscoveryPingResponse {
  sequence?: number;
  packet_size_received?: number;
}

export interface CDisplayMarketingMessage {
  gid?: bigint;
  title?: string;
  type?: Enums.EMarketingMessageType;
  associated_item_id?: StoreItemID;
  associated_item?: StoreItem;
  associated_name?: string;
  template_type?: string;
  template_vars_json?: string;
  recommended_items?: StoreItemID[];
  sale_item_count?: number;
  recommended_items_include_dlc?: boolean;
}

export interface CEcon_Asset {
  appid?: number;
  contextid?: bigint;
  assetid?: bigint;
  classid?: bigint;
  instanceid?: bigint;
  currencyid?: number;
  amount?: bigint;
  missing?: boolean;
  est_usd?: bigint;
}

export interface CEcon_ClientGetItemShopOverlayAuthURL_Request {
  return_url?: string;
}

export interface CEcon_ClientGetItemShopOverlayAuthURL_Response {
  url?: string;
}

export interface CEcon_GetAssetClassInfo_Request {
  language?: string;
  appid?: number;
  classes?: CEconItem_ClassIdentifiers[];
  high_pri?: boolean;
}

export interface CEcon_GetAssetClassInfo_Response {
  descriptions?: CEconItem_Description[];
}

export interface CEcon_GetAssetPropertySchema_Request {
  appid?: number;
  language?: string;
}

export interface CEcon_GetAssetPropertySchema_Response {
  property_schemas?: CEconItem_AssetPropertySchema[];
}

export interface CEcon_GetInventoryItemsWithDescriptions_Request {
  steamid?: bigint;
  appid?: number;
  contextid?: bigint;
  get_descriptions?: boolean;
  get_asset_properties?: boolean;
  for_trade_offer_verification?: boolean;
  language?: string;
  filters?: CEcon_GetInventoryItemsWithDescriptions_Request.FilterOptions;
  start_assetid?: bigint;
  count?: number;
}

export namespace CEcon_GetInventoryItemsWithDescriptions_Request {
  export interface FilterOptions {
    assetids?: bigint[];
    currencyids?: number[];
    tradable_only?: boolean;
    marketable_only?: boolean;
  }
}

export interface CEcon_GetInventoryItemsWithDescriptions_Response {
  assets?: CEcon_Asset[];
  descriptions?: CEconItem_Description[];
  missing_assets?: CEcon_Asset[];
  asset_properties?: CEconItem_AssetProperties[];
  more_items?: boolean;
  last_assetid?: bigint;
  total_inventory_count?: number;
}

export interface CEcon_GetTradeOfferAccessToken_Request {
  generate_new_token?: boolean;
}

export interface CEcon_GetTradeOfferAccessToken_Response {
  trade_offer_access_token?: string;
}

export interface CEconItem_Action {
  link?: string;
  name?: string;
}

export interface CEconItem_AssetAccessory {
  classid?: bigint;
  instanceid?: bigint;
  standalone_properties?: CEconItem_AssetProperty[];
  parent_relationship_properties?: CEconItem_AssetProperty[];
  nested_accessories?: CEconItem_AssetAccessory[];
}

export interface CEconItem_AssetProperties {
  appid?: number;
  contextid?: bigint;
  assetid?: bigint;
  asset_properties?: CEconItem_AssetProperty[];
  asset_accessories?: CEconItem_AssetAccessory[];
}

export interface CEconItem_AssetProperty {
  propertyid?: number;
  int_value?: bigint;
  float_value?: number;
  string_value?: string;
}

export interface CEconItem_AssetPropertySchema {
  id?: number;
  name?: string;
  type?: Enums.EAssetPropertyType;
  float_min?: number;
  float_max?: number;
  int_min?: bigint;
  int_max?: bigint;
  localized_label?: string;
  hide_from_description?: boolean;
}

export interface CEconItem_ClassIdentifiers {
  classid?: bigint;
  instanceid?: bigint;
}

export interface CEconItem_ContainerProperties {
  contained_items?: CEconItem_ClassIdentifiers[];
  search_tags?: CEconItem_Tag[];
}

export interface CEconItem_Description {
  appid?: number;
  classid?: bigint;
  instanceid?: bigint;
  currency?: boolean;
  background_color?: string;
  icon_url?: string;
  icon_url_large?: string;
  descriptions?: CEconItem_DescriptionLine[];
  tradable?: boolean;
  actions?: CEconItem_Action[];
  owner_descriptions?: CEconItem_DescriptionLine[];
  owner_actions?: CEconItem_Action[];
  fraudwarnings?: string[];
  name?: string;
  name_color?: string;
  type?: string;
  market_name?: string;
  market_hash_name?: string;
  market_fee?: string;
  market_fee_app?: number;
  contained_item?: CEconItem_Description;
  market_actions?: CEconItem_Action[];
  commodity?: boolean;
  market_tradable_restriction?: number;
  market_marketable_restriction?: number;
  marketable?: boolean;
  tags?: CEconItem_Tag[];
  item_expiration?: string;
  market_buy_country_restriction?: string;
  market_sell_country_restriction?: string;
  sealed?: boolean;
  container_properties?: CEconItem_ContainerProperties;
  market_bucket_group_name?: string;
  market_bucket_group_id?: string;
  sealed_type?: number;
  market_name_inside_group?: string;
  market_bucket_id?: string;
}

export interface CEconItem_DescriptionLine {
  type?: string;
  value?: string;
  color?: string;
  label?: string;
  name?: string;
}

export interface CEconItem_Tag {
  appid?: number;
  category?: string;
  internal_name?: string;
  localized_category_name?: string;
  localized_tag_name?: string;
  color?: string;
}

export interface CEconMarket_IsMarketplaceAllowed_Request {
  webcookie?: string;
}

export interface CEconMarket_IsMarketplaceAllowed_Response {
  allowed?: boolean;
  reason?: number;
  allowed_at_time?: number;
  steamguard_required_days?: number;
  forms_requested?: boolean;
  forms_require_verification?: boolean;
  new_device_cooldown_days?: number;
}

export interface CEmbeddedClient_AuthorizeCurrentDevice_Request {
  steamid?: bigint;
  appid?: number;
  device_info?: string;
  deviceid?: number;
}

export interface CEmbeddedClient_AuthorizeDevice_Response {
  result?: number;
  token?: CEmbeddedClient_Token;
}

export interface CEmbeddedClient_Token {
  steamid?: bigint;
  client_token?: Buffer;
  expiry?: number;
  deviceid?: number;
}

export type CEnableHighResCaptureMsg = Record<string, never>;

export interface CFamilyGroups_CancelFamilyGroupInvite_Request {
  family_groupid?: bigint;
  steamid_to_cancel?: bigint;
}

export type CFamilyGroups_CancelFamilyGroupInvite_Response = Record<string, never>;

export interface CFamilyGroups_ClearCooldownSkip_Request {
  steamid?: bigint;
  invite_id?: bigint;
}

export type CFamilyGroups_ClearCooldownSkip_Response = Record<string, never>;

export interface CFamilyGroups_ConfirmInviteToFamilyGroup_Request {
  family_groupid?: bigint;
  invite_id?: bigint;
  nonce?: bigint;
}

export type CFamilyGroups_ConfirmInviteToFamilyGroup_Response = Record<string, never>;

export interface CFamilyGroups_ConfirmJoinFamilyGroup_Request {
  family_groupid?: bigint;
  invite_id?: bigint;
  nonce?: bigint;
}

export type CFamilyGroups_ConfirmJoinFamilyGroup_Response = Record<string, never>;

export interface CFamilyGroups_CreateFamilyGroup_Request {
  name?: string;
  steamid?: bigint;
}

export interface CFamilyGroups_CreateFamilyGroup_Response {
  family_groupid?: bigint;
  cooldown_skip_granted?: boolean;
}

export interface CFamilyGroups_DeleteFamilyGroup_Request {
  family_groupid?: bigint;
}

export type CFamilyGroups_DeleteFamilyGroup_Response = Record<string, never>;

export interface CFamilyGroups_ForceAcceptInvite_Request {
  family_groupid?: bigint;
  steamid?: bigint;
}

export type CFamilyGroups_ForceAcceptInvite_Response = Record<string, never>;

export interface CFamilyGroups_GetChangeLog_Request {
  family_groupid?: bigint;
}

export interface CFamilyGroups_GetChangeLog_Response {
  changes?: CFamilyGroups_GetChangeLog_Response.Change[];
}

export namespace CFamilyGroups_GetChangeLog_Response {
  export interface Change {
    timestamp?: bigint;
    actor_steamid?: bigint;
    type?: Enums.EFamilyGroupChangeLogType;
    body?: string;
    by_support?: boolean;
  }
}

export interface CFamilyGroups_GetFamilyGroup_Request {
  family_groupid?: bigint;
  send_running_apps?: boolean;
}

export interface CFamilyGroups_GetFamilyGroup_Response {
  name?: string;
  members?: FamilyGroupMember[];
  pending_invites?: FamilyGroupPendingInvite[];
  free_spots?: number;
  country?: string;
  slot_cooldown_remaining_seconds?: number;
  former_members?: FamilyGroupFormerMember[];
  slot_cooldown_overrides?: number;
}

export interface CFamilyGroups_GetFamilyGroupForUser_Request {
  steamid?: bigint;
  include_family_group_response?: boolean;
}

export interface CFamilyGroups_GetFamilyGroupForUser_Response {
  family_groupid?: bigint;
  is_not_member_of_any_group?: boolean;
  latest_time_joined?: number;
  latest_joined_family_groupid?: bigint;
  pending_group_invites?: FamilyGroupPendingInviteForUser[];
  role?: number;
  cooldown_seconds_remaining?: number;
  family_group?: CFamilyGroups_GetFamilyGroup_Response;
  can_undelete_last_joined_family?: boolean;
  membership_history?: FamilyGroupMembership[];
}

export interface CFamilyGroups_GetInviteCheckResults_Request {
  family_groupid?: bigint;
  steamid?: bigint;
}

export interface CFamilyGroups_GetInviteCheckResults_Response {
  wallet_country_matches?: boolean;
  ip_match?: boolean;
  join_restriction?: number;
}

export interface CFamilyGroups_GetPlaytimeSummary_Request {
  family_groupid?: bigint;
}

export interface CFamilyGroups_GetPlaytimeSummary_Response {
  entries?: CFamilyGroups_PlaytimeEntry[];
  entries_by_owner?: CFamilyGroups_PlaytimeEntry[];
}

export interface CFamilyGroups_GetPreferredLenders_Request {
  family_groupid?: bigint;
}

export interface CFamilyGroups_GetPreferredLenders_Response {
  members?: CFamilyGroups_GetPreferredLenders_Response.FamilyMember[];
}

export namespace CFamilyGroups_GetPreferredLenders_Response {
  export interface FamilyMember {
    steamid?: bigint;
    preferred_appids?: number[];
  }
}

export interface CFamilyGroups_GetPurchaseRequests_Request {
  family_groupid?: bigint;
  request_ids?: bigint[];
  rt_include_completed_since?: number;
}

export interface CFamilyGroups_GetPurchaseRequests_Response {
  requests?: PurchaseRequest[];
}

export interface CFamilyGroups_GetSharedLibraryApps_Request {
  family_groupid?: bigint;
  include_own?: boolean;
  include_excluded?: boolean;
  language?: string;
  max_apps?: number;
  include_non_games?: boolean;
  steamid?: bigint;
}

export interface CFamilyGroups_GetSharedLibraryApps_Response {
  apps?: CFamilyGroups_GetSharedLibraryApps_Response.SharedApp[];
  owner_steamid?: bigint;
}

export namespace CFamilyGroups_GetSharedLibraryApps_Response {
  export interface SharedApp {
    appid?: number;
    owner_steamids?: bigint[];
    name?: string;
    sort_as?: string;
    capsule_filename?: string;
    img_icon_hash?: string;
    exclude_reason?: Enums.ESharedLibraryExcludeReason;
    rt_time_acquired?: number;
    rt_last_played?: number;
    rt_playtime?: number;
    app_type?: Enums.EProtoAppType;
    content_descriptors?: number[];
  }
}

export interface CFamilyGroups_GetUsersSharingDevice_Request {
  family_groupid?: bigint;
  client_instance_id?: bigint;
}

export interface CFamilyGroups_GetUsersSharingDevice_Response {
  users?: bigint[];
}

export interface CFamilyGroups_InviteToFamilyGroup_Request {
  family_groupid?: bigint;
  receiver_steamid?: bigint;
  receiver_role?: Enums.EFamilyGroupRole;
}

export interface CFamilyGroups_InviteToFamilyGroup_Response {
  invite_id?: bigint;
  two_factor_method?: Enums.EFamilyGroupsTwoFactorMethod;
}

export interface CFamilyGroups_JoinFamilyGroup_Request {
  family_groupid?: bigint;
  nonce?: bigint;
}

export interface CFamilyGroups_JoinFamilyGroup_Response {
  two_factor_method?: Enums.EFamilyGroupsTwoFactorMethod;
  cooldown_skip_granted?: boolean;
  invite_already_accepted?: boolean;
  cooldown_seconds_remaining?: number;
}

export interface CFamilyGroups_ModifyFamilyGroupDetails_Request {
  family_groupid?: bigint;
  name?: string;
}

export type CFamilyGroups_ModifyFamilyGroupDetails_Response = Record<string, never>;

export interface CFamilyGroups_PlaytimeEntry {
  steamid?: bigint;
  appid?: number;
  first_played?: number;
  latest_played?: number;
  seconds_played?: number;
}

export interface CFamilyGroups_RemoveFromFamilyGroup_Request {
  family_groupid?: bigint;
  steamid_to_remove?: bigint;
}

export type CFamilyGroups_RemoveFromFamilyGroup_Response = Record<string, never>;

export interface CFamilyGroups_RequestPurchase_Request {
  family_groupid?: bigint;
  gidshoppingcart?: bigint;
  store_country_code?: string;
  use_account_cart?: boolean;
}

export interface CFamilyGroups_RequestPurchase_Response {
  gidshoppingcart?: bigint;
  request_id?: bigint;
}

export interface CFamilyGroups_ResendInvitationToFamilyGroup_Request {
  family_groupid?: bigint;
  steamid?: bigint;
}

export type CFamilyGroups_ResendInvitationToFamilyGroup_Response = Record<string, never>;

export interface CFamilyGroups_RespondToRequestedPurchase_Request {
  family_groupid?: bigint;
  action?: Enums.EPurchaseRequestAction;
  request_id?: bigint;
}

export type CFamilyGroups_RespondToRequestedPurchase_Response = Record<string, never>;

export interface CFamilyGroups_RollbackFamilyGroup_Request {
  family_groupid?: bigint;
  rtime32_target?: number;
}

export type CFamilyGroups_RollbackFamilyGroup_Response = Record<string, never>;

export interface CFamilyGroups_SetFamilyCooldownOverrides_Request {
  family_groupid?: bigint;
  cooldown_count?: number;
}

export type CFamilyGroups_SetFamilyCooldownOverrides_Response = Record<string, never>;

export interface CFamilyGroups_SetPreferredLender_Request {
  family_groupid?: bigint;
  appid?: number;
  lender_steamid?: bigint;
}

export type CFamilyGroups_SetPreferredLender_Response = Record<string, never>;

export interface CFamilyGroups_UndeleteFamilyGroup_Request {
  family_groupid?: bigint;
}

export type CFamilyGroups_UndeleteFamilyGroup_Response = Record<string, never>;

export interface CFamilyGroupsClient_GroupChanged_Notification {
  family_groupid?: bigint;
}

export type CFamilyGroupsClient_InviteStatus_Notification = Record<string, never>;

export interface CFamilyGroupsClient_NotifyRunningApps_Notification {
  family_groupid?: bigint;
  running_apps?: CFamilyGroupsClient_NotifyRunningApps_Notification.RunningApp[];
}

export namespace CFamilyGroupsClient_NotifyRunningApps_Notification {
  export interface PlayingMember {
    member_steamid?: bigint;
    owner_steamid?: bigint;
  }

  export interface RunningApp {
    appid?: number;
    playing_members?: CFamilyGroupsClient_NotifyRunningApps_Notification.PlayingMember[];
  }
}

export interface CFileVerification_SignatureCheck_Request {
  steamid?: bigint;
  appid?: number;
  file_size?: bigint;
  file_timestamp?: number;
  file_timestamp2?: number;
  signature_result?: number;
  filename?: string;
  client_package_version?: number;
  sha1hash?: Buffer;
}

export interface CFileVerification_SignatureCheck_Response {
  deny_operation?: boolean;
}

export interface CFileVerification_SteamServiceCheck_Request {
  service_status?: number;
  client_package_version?: number;
  launcher_type?: number;
  os_type?: number;
  service_repair?: number;
}

export interface CFileVerification_SteamServiceCheck_Response {
  attempt_repair?: boolean;
}

export interface CFovasVideo_ClientGetOPFSettings_Request {
  app_id?: number;
  client_cellid?: number;
}

export interface CFovasVideo_ClientGetOPFSettings_Response {
  app_id?: number;
  opf_settings?: string;
}

export interface CFrameEvent {
  event_id: Enums.EStreamFrameEvent;
  timestamp: number;
}

export interface CFrameStatAccumulatedValue {
  stat_type: Enums.EFrameAccumulatedStat;
  count: number;
  average: number;
  stddev?: number;
}

export interface CFrameStats {
  frame_id: number;
  input_mark?: number;
  events?: CFrameEvent[];
  result: Enums.EStreamFrameResult;
  frame_start_delta?: number;
  frame_display_delta?: number;
  ping_time?: number;
  server_bitrate?: number;
  client_bitrate?: number;
  link_bandwidth?: number;
  packet_loss?: number;
  frame_size?: number;
}

export interface CFrameStatsListMsg {
  data_type: Enums.EStreamingDataType;
  stats?: CFrameStats[];
  accumulated_stats?: CFrameStatAccumulatedValue[];
  latest_frame_id: number;
}

export interface CFriendMessages_AckMessage_Notification {
  steamid_partner?: bigint;
  timestamp?: number;
}

export interface CFriendMessages_DismissSessionNotice_Notification {
  steamid_friend?: bigint;
  notice_type?: Enums.EChatSessionNotice;
}

export interface CFriendMessages_GetPartnerSharedChatGroup_Request {
  steamid?: bigint;
}

export interface CFriendMessages_GetPartnerSharedChatGroup_Response {
  chat_group_id?: bigint;
}

export interface CFriendMessages_GetRecentMessages_Request {
  steamid1?: bigint;
  steamid2?: bigint;
  count?: number;
  most_recent_conversation?: boolean;
  rtime32_start_time?: number;
  bbcode_format?: boolean;
  start_ordinal?: number;
  time_last?: number;
  ordinal_last?: number;
}

export interface CFriendMessages_GetRecentMessages_Response {
  messages?: CFriendMessages_GetRecentMessages_Response.FriendMessage[];
  more_available?: boolean;
}

export namespace CFriendMessages_GetRecentMessages_Response {
  export interface FriendMessage {
    accountid?: number;
    timestamp?: number;
    message?: string;
    ordinal?: number;
    reactions?: CFriendMessages_GetRecentMessages_Response.FriendMessage.MessageReaction[];
  }

  export namespace FriendMessage {
    export interface MessageReaction {
      reaction_type?: Enums.EMessageReactionType;
      reaction?: string;
      reactors?: number[];
    }
  }
}

export interface CFriendMessages_IncomingMessage_Notification {
  steamid_friend?: bigint;
  chat_entry_type?: number;
  from_limited_account?: boolean;
  message?: string;
  rtime32_server_timestamp?: number;
  ordinal?: number;
  local_echo?: boolean;
  message_no_bbcode?: string;
  low_priority?: boolean;
}

export interface CFriendMessages_IsInFriendsUIBeta_Request {
  steamid?: bigint;
}

export interface CFriendMessages_IsInFriendsUIBeta_Response {
  online_in_friendsui?: boolean;
  has_used_friendsui?: boolean;
}

export interface CFriendMessages_MessageReaction_Notification {
  steamid_friend?: bigint;
  server_timestamp?: number;
  ordinal?: number;
  reactor?: bigint;
  reaction_type?: Enums.EMessageReactionType;
  reaction?: string;
  is_add?: boolean;
}

export interface CFriendMessages_ReportMessage_Request {
  steamid_from?: bigint;
  steamid_to?: bigint;
  timestamp?: number;
  ordinal?: number;
  report_reason?: Enums.EContentReportReason;
  report_text?: string;
  language?: string;
}

export type CFriendMessages_ReportMessage_Response = Record<string, never>;

export interface CFriendMessages_ResolveReport_Request {
  steamid_from?: bigint;
  steamid_to?: bigint;
  subject_group_id?: bigint;
  subject_id?: bigint;
  resolution?: Enums.EContentReportResolution;
  reason?: Enums.EContentReportReason;
  skip_lock?: boolean;
  reported_content_id?: bigint;
}

export type CFriendMessages_ResolveReport_Response = Record<string, never>;

export interface CFriendMessages_SendMessage_Request {
  steamid?: bigint;
  chat_entry_type?: number;
  message?: string;
  contains_bbcode?: boolean;
  echo_to_sender?: boolean;
  low_priority?: boolean;
  client_message_id?: string;
}

export interface CFriendMessages_SendMessage_Response {
  modified_message?: string;
  server_timestamp?: number;
  ordinal?: number;
  message_without_bb_code?: string;
}

export interface CFriendMessages_SessionNotice_Notification {
  steamid_friend?: bigint;
  notice_type?: Enums.EChatSessionNotice;
  active?: boolean;
}

export interface CFriendMessages_UpdateMessageReaction_Request {
  steamid?: bigint;
  server_timestamp?: number;
  ordinal?: number;
  reaction_type?: Enums.EMessageReactionType;
  reaction?: string;
  is_add?: boolean;
}

export interface CFriendMessages_UpdateMessageReaction_Response {
  reactors?: number[];
}

export interface CFriendsMessages_GetActiveMessageSessions_Request {
  lastmessage_since?: number;
  only_sessions_with_messages?: boolean;
}

export interface CFriendsMessages_GetActiveMessageSessions_Response {
  message_sessions?: CFriendsMessages_GetActiveMessageSessions_Response.FriendMessageSession[];
  timestamp?: number;
}

export namespace CFriendsMessages_GetActiveMessageSessions_Response {
  export interface FriendMessageSession {
    accountid_friend?: number;
    last_message?: number;
    last_view?: number;
    unread_message_count?: number;
    notices?: Enums.EChatSessionNotice[];
  }
}

export interface CGameNetworking_AllocateFakeIP_Request {
  app_id?: number;
  num_fake_ports?: number;
}

export interface CGameNetworking_AllocateFakeIP_Response {
  fake_ip?: number;
  fake_ports?: number[];
}

export interface CGameNetworking_ReleaseFakeIP_Notification {
  app_id?: number;
  fake_ip?: number;
  fake_ports?: number[];
}

export interface CGameNetworkingUI_AppSummary {
  appid?: number;
  ip_was_shared_with_friend?: boolean;
  ip_was_shared_with_nonfriend?: boolean;
  active_connections?: number;
  main_cxn?: CGameNetworkingUI_ConnectionSummary;
}

export interface CGameNetworkingUI_ConnectionState {
  connection_key?: string;
  appid?: number;
  connection_id_local?: number;
  identity_local?: string;
  identity_remote?: string;
  connection_state?: number;
  start_time?: number;
  close_time?: number;
  close_reason?: number;
  close_message?: string;
  status_loc_token?: string;
  transport_kind?: number;
  sdrpopid_local?: string;
  sdrpopid_remote?: string;
  address_remote?: string;
  p2p_routing?: CMsgSteamDatagramP2PRoutingSummary;
  ping_interior?: number;
  ping_remote_front?: number;
  ping_default_internet_route?: number;
  e2e_quality_local?: CMsgSteamDatagramConnectionQuality;
  e2e_quality_remote?: CMsgSteamDatagramConnectionQuality;
  e2e_quality_remote_instantaneous_time?: bigint;
  e2e_quality_remote_lifetime_time?: bigint;
  front_quality_local?: CMsgSteamDatagramConnectionQuality;
  front_quality_remote?: CMsgSteamDatagramConnectionQuality;
  front_quality_remote_instantaneous_time?: bigint;
  front_quality_remote_lifetime_time?: bigint;
}

export interface CGameNetworkingUI_ConnectionSummary {
  transport_kind?: number;
  connection_state?: number;
  sdrpop_local?: string;
  sdrpop_remote?: string;
  ping_ms?: number;
  packet_loss?: number;
  ping_default_internet_route?: number;
  ip_was_shared?: boolean;
}

export type CGameNetworkingUI_GlobalState = Record<string, never>;

export interface CGameNetworkingUI_Message {
  connection_state?: CGameNetworkingUI_ConnectionState[];
}

export interface CGameNotes_UploadImage_Request {
  file_prefix?: string;
  mime_type?: string;
  data?: Buffer;
}

export interface CGameNotes_UploadImage_Response {
  filename?: string;
}

export interface CGameNotifications_CreateSession_Request {
  appid?: number;
  context?: bigint;
  title?: CGameNotifications_LocalizedText;
  users?: CGameNotifications_UserStatus[];
  steamid?: bigint;
}

export interface CGameNotifications_CreateSession_Response {
  sessionid?: bigint;
}

export interface CGameNotifications_DeleteSession_Request {
  sessionid?: bigint;
  appid?: number;
  steamid?: bigint;
}

export type CGameNotifications_DeleteSession_Response = Record<string, never>;

export interface CGameNotifications_EnumerateSessions_Request {
  appid?: number;
  include_all_user_messages?: boolean;
  include_auth_user_message?: boolean;
  language?: string;
}

export interface CGameNotifications_EnumerateSessions_Response {
  sessions?: CGameNotifications_Session[];
}

export interface CGameNotifications_GetSessionDetails_Request {
  sessions?: CGameNotifications_GetSessionDetails_Request.RequestedSession[];
  appid?: number;
  language?: string;
}

export namespace CGameNotifications_GetSessionDetails_Request {
  export interface RequestedSession {
    sessionid?: bigint;
    include_auth_user_message?: boolean;
  }
}

export interface CGameNotifications_GetSessionDetails_Response {
  sessions?: CGameNotifications_Session[];
}

export interface CGameNotifications_LocalizedText {
  token?: string;
  variables?: CGameNotifications_Variable[];
  rendered_text?: string;
}

export interface CGameNotifications_OnNotificationsRequested_Notification {
  steamid?: bigint;
  appid?: number;
}

export interface CGameNotifications_OnUserStatusChanged_Notification {
  steamid?: bigint;
  sessionid?: bigint;
  appid?: number;
  status?: CGameNotifications_UserStatus;
  removed?: boolean;
}

export interface CGameNotifications_Session {
  sessionid?: bigint;
  appid?: bigint;
  context?: bigint;
  title?: CGameNotifications_LocalizedText;
  time_created?: number;
  time_updated?: number;
  user_status?: CGameNotifications_UserStatus[];
}

export interface CGameNotifications_UpdateNotificationSettings_Request {
  game_notification_settings?: GameNotificationSettings[];
}

export type CGameNotifications_UpdateNotificationSettings_Response = Record<string, never>;

export interface CGameNotifications_UpdateSession_Request {
  sessionid?: bigint;
  appid?: number;
  title?: CGameNotifications_LocalizedText;
  users?: CGameNotifications_UserStatus[];
  steamid?: bigint;
}

export type CGameNotifications_UpdateSession_Response = Record<string, never>;

export interface CGameNotifications_UserStatus {
  steamid?: bigint;
  state?: string;
  title?: CGameNotifications_LocalizedText;
  message?: CGameNotifications_LocalizedText;
}

export interface CGameNotifications_Variable {
  key?: string;
  value?: string;
}

export interface CGameRecording_AudioSessionsChanged_Notification {
  sessions?: CGameRecording_AudioSessionsChanged_Notification.Session[];
}

export namespace CGameRecording_AudioSessionsChanged_Notification {
  export interface Session {
    id?: string;
    name?: string;
    is_system?: boolean;
    is_muted?: boolean;
    is_active?: boolean;
    is_captured?: boolean;
    recent_peak?: number;
    is_game?: boolean;
    is_steam?: boolean;
    is_saved?: boolean;
  }
}

export type CGameRecording_CleanupBackgroundRecordings_Request = Record<string, never>;

export type CGameRecording_CleanupBackgroundRecordings_Response = Record<string, never>;

export interface CGameRecording_ClipCreated_Notification {
  summary?: CGameRecording_ClipSummary;
}

export interface CGameRecording_ClipDeleted_Notification {
  clip_id?: string;
  game_id?: bigint;
}

export interface CGameRecording_ClipSummary {
  clip_id?: string;
  game_id?: bigint;
  duration_ms?: bigint;
  date_recorded?: number;
  start_timeline_id?: string;
  start_offset_ms?: bigint;
  published_file_id?: bigint;
  file_size?: bigint;
  name?: string;
  date_clipped?: number;
  temporary?: boolean;
  original_device?: string;
  original_gaming_device_type?: number;
  date_downloaded?: number;
  thumbnail_url?: string;
  thumbnail_width?: number;
  thumbnail_height?: number;
}

export interface CGameRecording_CreateShareClip_Request {
  clip?: CGameRecordingClip;
  video_def?: CMsgVideoGameRecordingDef[];
}

export interface CGameRecording_CreateShareClip_Response {
  clip?: CGameRecordingClip;
}

export interface CGameRecording_DeleteClip_Request {
  clip_id?: string;
}

export type CGameRecording_DeleteClip_Response = Record<string, never>;

export interface CGameRecording_DeletePerGameSettings_Request {
  gameid?: bigint;
}

export type CGameRecording_DeletePerGameSettings_Response = Record<string, never>;

export interface CGameRecording_DeleteSharedClip_Request {
  clip_id?: bigint;
}

export type CGameRecording_DeleteSharedClip_Response = Record<string, never>;

export interface CGameRecording_ExportClip_Request {
  clip_id?: string;
  export_mp4_path?: string;
  settings?: CGameRecording_ExportClip_Settings;
  use_unique_filename?: boolean;
}

export interface CGameRecording_ExportClip_Response {
  result?: number;
}

export interface CGameRecording_ExportClip_Settings {
  bitrate_kbps?: number;
  width?: number;
  height?: number;
  frames_per_second?: number;
  codec?: Enums.EExportCodec;
}

export interface CGameRecording_ExportClipPreview_Request {
  clip_id?: string;
  settings?: CGameRecording_ExportClip_Settings;
  run_policy_checks?: boolean;
}

export interface CGameRecording_ExportClipPreview_Response {
  estimated_size?: bigint;
  settings?: CGameRecording_ExportClip_Settings;
  result?: number;
}

export interface CGameRecording_ExportProgress_Notification {
  progress?: number;
  clip_id?: string;
}

export interface CGameRecording_GetAndTrimPostGameHighlights_Request {
  game_id?: bigint;
  created_after?: number;
}

export interface CGameRecording_GetAndTrimPostGameHighlights_Response {
  events?: CGameRecordingTimelineEvent[];
}

export type CGameRecording_GetAppsWithBackgroundVideo_Request = Record<string, never>;

export interface CGameRecording_GetAppsWithBackgroundVideo_Response {
  apps?: CGameRecording_GetAppsWithBackgroundVideo_Response.App[];
}

export namespace CGameRecording_GetAppsWithBackgroundVideo_Response {
  export interface App {
    game_id?: bigint;
    most_recent_start_time?: number;
    recording_type?: Enums.EGameRecordingType;
    video_duration_seconds?: number;
    timeline_duration_seconds?: number;
    is_active?: boolean;
    file_size?: bigint;
  }
}

export type CGameRecording_GetAvailableDiskSpace_Request = Record<string, never>;

export interface CGameRecording_GetAvailableDiskSpace_Response {
  size?: number;
}

export interface CGameRecording_GetClips_Request {
  game_id?: bigint;
  created_after?: number;
  include_temporary?: boolean;
}

export interface CGameRecording_GetClips_Response {
  clip?: CGameRecording_ClipSummary[];
}

export type CGameRecording_GetEnoughDiskSpace_Request = Record<string, never>;

export interface CGameRecording_GetEnoughDiskSpace_Response {
  enough_space?: boolean;
}

export type CGameRecording_GetPerGameSettings_Request = Record<string, never>;

export interface CGameRecording_GetPerGameSettings_Response {
  settings?: CGameRecording_PerGameSettings[];
}

export type CGameRecording_GetPlatformCapabilities_Request = Record<string, never>;

export interface CGameRecording_GetPlatformCapabilities_Response {
  per_process_audio_capture?: boolean;
}

export interface CGameRecording_GetRecordingSize_Request {
  game_id?: bigint;
}

export interface CGameRecording_GetRecordingSize_Response {
  file_size?: bigint;
}

export interface CGameRecording_GetSingleSharedClip_Request {
  clip_id?: bigint;
}

export interface CGameRecording_GetSingleSharedClip_Response {
  clip?: CGameRecordingClip;
}

export type CGameRecording_GetState_Request = Record<string, never>;

export interface CGameRecording_GetState_Response {
  is_h265_enabled?: boolean;
}

export interface CGameRecording_GetTags_Request {
  game_id?: bigint;
}

export interface CGameRecording_GetTags_Response {
  tags?: CTimelineTag[];
}

export interface CGameRecording_GetThumbnails_Request {
  recording_id?: string;
  clip_id?: string;
  timeline_id?: string;
  start_offset_us?: bigint[];
  major_axis?: number;
  time_precision?: Enums.EThumbnailTimePrecision;
  format?: Enums.EThumbnailFormat;
}

export interface CGameRecording_GetThumbnails_Response {
  thumbnails?: CGameRecording_GetThumbnails_Response.Thumbnail[];
}

export namespace CGameRecording_GetThumbnails_Response {
  export interface Thumbnail {
    image_data?: Buffer;
    width?: number;
    height?: number;
  }
}

export interface CGameRecording_GetTimelinesForApp_Request {
  game_id?: bigint;
}

export interface CGameRecording_GetTimelinesForApp_Response {
  timelines?: CGameRecordingTimelineMetadata[];
}

export interface CGameRecording_GetTimelinesForClip_Request {
  clip_id?: string;
}

export interface CGameRecording_GetTimelinesForClip_Response {
  game_id?: bigint;
  timelines?: CGameRecordingTimelineMetadata[];
  first_timeline_start_offset_ms?: bigint;
}

export interface CGameRecording_GetTotalDiskSpaceUsage_Request {
  folder_path?: string;
  type?: Enums.EDiskSpaceType;
}

export interface CGameRecording_GetTotalDiskSpaceUsage_Response {
  size?: bigint;
}

export type CGameRecording_LowDiskSpace_Notification = Record<string, never>;

export interface CGameRecording_ManuallyDeleteRecordingsForApps_Request {
  game_ids?: bigint[];
}

export type CGameRecording_ManuallyDeleteRecordingsForApps_Response = Record<string, never>;

export interface CGameRecording_OpenOverlayToGamePhase_Notification {
  game_id?: bigint;
  phase_id?: string;
}

export interface CGameRecording_OpenOverlayToTimelineEvent_Notification {
  game_id?: bigint;
  entry_id?: bigint;
}

export interface CGameRecording_PerGameSettings {
  gameid?: bigint;
  enabled?: boolean;
  minutes?: number;
  bitrate?: string;
  infinite?: boolean;
}

export type CGameRecording_PhaseListChanged_Notification = Record<string, never>;

export interface CGameRecording_PostGameHighlightsChanged_Notification {
  game_id?: bigint;
}

export interface CGameRecording_QueryPhases_Request {
  page?: number;
  count?: number;
  filter_gameid?: bigint;
  filter_search_string?: string;
  filter_tags?: CGameRecording_QueryPhases_Request.Tag[];
  filter_phase_id?: string;
}

export namespace CGameRecording_QueryPhases_Request {
  export interface Tag {
    group?: string;
    name?: string;
  }
}

export interface CGameRecording_QueryPhases_Response {
  phases?: CGameRecording_QueryPhases_Response.Phase[];
  total_count?: number;
}

export namespace CGameRecording_QueryPhases_Response {
  export interface Phase {
    game_id?: bigint;
    date_recorded?: number;
    duration_ms?: bigint;
    tags?: CTimelineTag[];
    contained_tags?: CTimelineTag[];
    background_recording?: CGameRecording_QueryPhases_Response.Phase.BackgroundRecording;
    clip_ids?: string[];
    type?: Enums.EPhaseResultType;
    start_ms?: bigint;
    screenshots?: number[];
    active?: boolean;
    phase_id?: string;
    significant_events?: CTimelineEntry[];
    attributes?: CPhaseAttribute[];
  }

  export namespace Phase {
    export interface BackgroundRecording {
      timeline_id?: string;
      offset?: bigint;
      duration_ms?: bigint;
    }
  }
}

export interface CGameRecording_RecordingSessionChanged_Notification {
  notification_type?: Enums.ERecordingSessionChangeNotificationType;
  timeline_id?: string;
  game_id?: bigint;
  session_id?: string;
  start_offset?: bigint;
  duration_ms?: bigint;
  recording_type?: Enums.EGameRecordingType;
}

export interface CGameRecording_SaveClip_Request {
  game_id?: bigint;
  start?: CGameRecording_SaveClip_Request.Position;
  end?: CGameRecording_SaveClip_Request.Position;
  name?: string;
  src_clip_id?: string;
  temporary?: boolean;
  force_thumbnail?: boolean;
}

export namespace CGameRecording_SaveClip_Request {
  export interface Position {
    timeline_id?: string;
    offset_ms?: bigint;
  }
}

export interface CGameRecording_SaveClip_Response {
  summary?: CGameRecording_ClipSummary;
}

export interface CGameRecording_SetPerGameSettings_Request {
  game_settings?: CGameRecording_PerGameSettings;
}

export type CGameRecording_SetPerGameSettings_Response = Record<string, never>;

export interface CGameRecording_StartRecording_Request {
  game_id?: bigint;
}

export type CGameRecording_StartRecording_Response = Record<string, never>;

export type CGameRecording_StateChanged_Notification = Record<string, never>;

export interface CGameRecording_StopRecording_Request {
  game_id?: bigint;
}

export interface CGameRecording_StopRecording_Response {
  summary?: CGameRecording_ClipSummary;
}

export interface CGameRecording_SwitchBackgroundRecordingGame_Request {
  game_id?: bigint;
}

export type CGameRecording_SwitchBackgroundRecordingGame_Response = Record<string, never>;

export interface CGameRecording_TakeScreenshot_Request {
  game_id?: bigint;
  timeline_id?: string;
  timeline_offset_ms?: bigint;
  source_clip_id?: string;
}

export interface CGameRecording_TakeScreenshot_Response {
  screenshot_id?: bigint;
}

export interface CGameRecording_TimelineChanged_Notification {
  notification_type?: Enums.ETimelineChangeNotificationType;
  timeline_id?: string;
  game_id?: bigint;
  start_time?: number;
  duration_ms?: bigint;
}

export interface CGameRecording_TimelineEntryChanged_Notification {
  entry?: CTimelineEntry;
  game_id?: bigint;
}

export interface CGameRecording_TimelineEntryRemoved_Notification {
  game_id?: bigint;
  timeline_id?: string;
  entry_id?: bigint;
}

export interface CGameRecording_UploadClipToSteam_Request {
  clip_id?: string;
  title?: string;
  desc?: string;
  visibility?: number;
}

export interface CGameRecording_UploadClipToSteam_Response {
  summary?: CGameRecording_ClipSummary;
}

export interface CGameRecording_UploadProgress_Notification {
  progress?: number;
  clip_id?: string;
  eresult?: number;
}

export interface CGameRecording_UserAddTimelineEntry_Request {
  game_id?: bigint;
  entry?: CTimelineEntry;
  clip_id?: string;
}

export interface CGameRecording_UserAddTimelineEntry_Response {
  entry_id?: bigint;
}

export interface CGameRecording_UserRemoveTimelineEntry_Request {
  game_id?: bigint;
  timeline_id?: string;
  entry_id?: bigint;
  clip_id?: string;
}

export type CGameRecording_UserRemoveTimelineEntry_Response = Record<string, never>;

export interface CGameRecording_UserUpdateTimelineEntry_Request {
  game_id?: bigint;
  entry?: CTimelineEntry;
  clip_id?: string;
}

export type CGameRecording_UserUpdateTimelineEntry_Response = Record<string, never>;

export interface CGameRecording_ZipClip_Request {
  clip_id?: string;
}

export interface CGameRecording_ZipClip_Response {
  zip_path?: string;
}

export interface CGameRecordingClip {
  clip_id?: bigint;
  gameid?: bigint;
  date_recorded?: number;
  total_file_size_bytes?: bigint;
  video_ids?: CVideoManagerClipID[];
  owner_steamid?: bigint;
  upload_complete?: boolean;
  duration_ms?: number;
}

export interface CGameRecordingClipFile {
  timelines?: CGameRecordingTimelineMetadata[];
  first_timeline_start_offset_ms?: bigint;
  date_recorded?: number;
  game_id?: bigint;
  published_file_id?: bigint;
  size_in_bytes?: bigint;
  name?: string;
  temporary?: boolean;
  original_device?: string;
  original_gaming_device_type?: number;
  date_downloaded?: number;
  thumbnail_width?: number;
  thumbnail_height?: number;
  tags?: CGameRecordingTag[];
  phases?: CGameRecordingPhase[];
}

export interface CGameRecordingFile {
  timelines?: CGameRecordingTimelineMetadata[];
  postgame_events?: CGameRecordingPostGameSummary[];
  temporary_clips?: string[];
  tags?: CGameRecordingTag[];
}

export interface CGameRecordingPhase {
  phase_id?: string;
  duration_ms?: bigint;
  tags?: CGameRecordingPhase.Tag[];
  contained_tags?: CGameRecordingPhase.Tag[];
  background_timeline_offset?: bigint;
  attributes?: CPhaseAttribute[];
}

export namespace CGameRecordingPhase {
  export interface Tag {
    name?: string;
    group?: string;
  }
}

export interface CGameRecordingPostGameSummary {
  game_id?: bigint;
  events?: CGameRecordingTimelineEvent[];
}

export interface CGameRecordingTag {
  game_id?: bigint;
  tag?: CTimelineTag;
  references?: CGameRecordingTag.Timeline[];
}

export namespace CGameRecordingTag {
  export interface Timeline {
    clip_id?: string;
    timeline_id?: string;
    offset_ms?: bigint;
  }
}

export interface CGameRecordingTagInstance {
  timeline_id?: string;
  entry_id?: bigint;
  timeline_offset_ms?: bigint;
  duration_ms?: bigint;
}

export interface CGameRecordingTimelineEvent {
  game_id?: bigint;
  rt_created?: number;
  possible_clip?: number;
  timeline_id?: string;
  entry_id?: bigint;
  timeline_offset_ms?: bigint;
  duration_ms?: bigint;
  marker_icon?: string;
  marker_title?: string;
  user_marker?: boolean;
}

export interface CGameRecordingTimelineMetadata {
  timeline_id?: string;
  game_id?: bigint;
  date_recorded?: number;
  duration_ms?: bigint;
  recordings?: CGameRecordingTimelineMetadata.Recording[];
  phases?: CGameRecordingPhase[];
  significant_events?: CGameRecordingTimelineEvent[];
}

export namespace CGameRecordingTimelineMetadata {
  export interface Recording {
    recording_id?: string;
    start_offset_ms?: bigint;
    duration_ms?: bigint;
    recording_type?: Enums.EGameRecordingType;
    delete_on_cleanup?: boolean;
    video_manager_clip_id?: bigint;
    video_manager_video_id?: bigint;
    cdn_manifest_url?: string;
    file_size?: bigint;
    recording_zero_timeline_offset_ms?: bigint;
  }
}

export type CGamescope_GetState_Request = Record<string, never>;

export interface CGamescope_GetState_Response {
  state?: CMsgGamescopeState;
}

export type CGamescope_ReArmMuraCalibration_Request = Record<string, never>;

export type CGamescope_ReArmMuraCalibration_Response = Record<string, never>;

export interface CGamescope_SetBlurParams_Request {
  mode?: Enums.EGamescopeBlurMode;
  radius?: number;
  fade_duration_ms?: number;
}

export type CGamescope_SetBlurParams_Response = Record<string, never>;

export interface CGamescope_SetDisplayPowerState_Request {
  estate?: Enums.EDisplayPowerState;
}

export type CGamescope_SetDisplayPowerState_Response = Record<string, never>;

export type CGamescope_StateChanged_Notification = Record<string, never>;

export interface CGameServers_FriendsQuery_Request {
  servers?: CGameServers_FriendsQuery_Request.Server[];
  friends?: bigint[];
  appid?: number;
}

export namespace CGameServers_FriendsQuery_Request {
  export interface Server {
    server_ip?: number;
    server_port?: number;
    steamid?: bigint;
  }
}

export interface CGameServers_FriendsQuery_Response {
  servers?: CGameServers_FriendsQuery_Response.Server[];
}

export namespace CGameServers_FriendsQuery_Response {
  export interface Server {
    friends?: CGameServers_FriendsQuery_Response.Server.Friend[];
    steamid_server?: bigint;
    app_id?: number;
  }

  export namespace Server {
    export interface Friend {
      steamid?: bigint;
      time_played?: number;
      time_current?: number;
    }
  }
}

export interface CGameServers_GameServerQuery_Response {
  ping_data?: CMsgGameServerPingQueryData;
  players_data?: CMsgGameServerPlayersQueryData;
  rules_data?: CMsgGameServerRulesQueryData;
}

export interface CGameServers_GetServerIPsBySteamID_Request {
  server_steamids?: bigint[];
}

export interface CGameServers_GetServerSteamIDsByIP_Request {
  server_ips?: string[];
}

export interface CGameServers_IPsWithSteamIDs_Response {
  servers?: CGameServers_IPsWithSteamIDs_Response.Server[];
}

export namespace CGameServers_IPsWithSteamIDs_Response {
  export interface Server {
    addr?: string;
    steamid?: bigint;
  }
}

export interface CGameServers_MasterServerQuery_Request {
  appid?: number;
  query_data?: CMsgClientGMSServerQuery;
}

export interface CGameServers_MasterServerQuery_Response {
  query_response?: CMsgGMSClientServerQueryResponse;
}

export interface CGameServers_QueryByFakeIP_Request {
  fake_ip?: number;
  fake_port?: number;
  app_id?: number;
  query_type?: CGameServers_QueryByFakeIP_Request.EQueryType;
}

export namespace CGameServers_QueryByFakeIP_Request {
  export const EQueryType = {
    Query_Invalid: 0,
    Query_Ping: 1,
    Query_Players: 2,
    Query_Rules: 3,
  } as const;

  export type EQueryType = (typeof EQueryType)[keyof typeof EQueryType];
}

export interface CGameServers_QueryListedServer_Request {
  appid?: number;
  steamid_gs?: bigint;
  query_type?: CGameServers_QueryByFakeIP_Request.EQueryType;
}

export interface CGameServers_ReportServerPingReply_Notification {
  server_data?: CMsgGameServerPingQueryData;
  ping_ms?: number;
  client_sdr_location_string?: string;
}

export interface CGameServers_RestrictPlayersToSteamClan_Request {
  steamid?: bigint;
  steamidclan?: bigint;
}

export type CGameServers_RestrictPlayersToSteamClan_Response = Record<string, never>;

export interface CGetCursorImageMsg {
  cursor_id: bigint;
}

export interface CGetTouchConfigDataMsg {
  appid?: number;
}

export interface CGetTouchIconDataMsg {
  appid?: number;
  icon?: string;
}

export interface CHardwarePackageDetails {
  packageid?: number;
  inventory_available?: boolean;
  high_pending_orders?: boolean;
  account_restricted_from_purchasing?: boolean;
  requires_reservation?: boolean;
  rtime_estimated_notification?: number;
  notificaton_token?: string;
  reservation_state?: number;
  expired?: boolean;
  time_expires?: number;
  time_reserved?: number;
  allow_quantity_purchase?: boolean;
  max_quantity_per_purchase?: number;
  allow_purchase_in_country?: boolean;
  estimated_delivery_soonest_business_days?: number;
  estimated_delivery_latest_business_days?: number;
  not_allowed_to_reserved_because_already_owned?: boolean;
  appid_ownership_not_allowed_to_reserve?: number;
  account_first_date_purchase_requirement?: number;
  position_is_waitlist?: boolean;
  user_waitlist_token?: string;
  queue_in_waitlist?: boolean;
  queue_waitlist_token?: string;
  collection_time_active?: number;
  reservation_not_allowed?: boolean;
  requires_signature?: boolean;
  new_reservations_disabled?: boolean;
}

export type CHardwareUpdate_CheckForUpdates_Request = Record<string, never>;

export interface CHardwareUpdate_CheckForUpdates_Response {
  updates?: CMsgAvailableHardwareUpdate[];
}

export type CHardwareUpdate_EnumerateDevices_Request = Record<string, never>;

export interface CHardwareUpdate_EnumerateDevices_Response {
  devices?: CHardwareUpdate_EnumerateDevices_Response.Device[];
}

export namespace CHardwareUpdate_EnumerateDevices_Response {
  export interface Device {
    etype?: Enums.EHardwareUpdateDeviceType;
    serial_number?: string;
    current_ts?: bigint;
  }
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

export interface ChatRoomClient_NotifyChatGroupUserStateChanged_Notification {
  chat_group_id?: bigint;
  user_chat_group_state?: CUserChatRoomGroupState;
  group_summary?: CChatRoom_GetChatRoomGroupSummary_Response;
  user_action?: Enums.EChatRoomMemberStateChange;
}

export interface ChatRoomClient_NotifyChatRoomDisconnect_Notification {
  chat_group_ids?: bigint[];
}

export interface CHIDDeviceInfo {
  location?: Enums.EHIDDeviceLocation;
  path?: string;
  vendor_id?: number;
  product_id?: number;
  serial_number?: string;
  release_number?: number;
  manufacturer_string?: string;
  product_string?: string;
  usage_page?: number;
  usage?: number;
  interface_number?: number;
  ostype?: number;
  is_generic_gamepad?: boolean;
  is_generic_joystick?: boolean;
  caps_bits?: number;
  session_id?: number;
  eControllerType_OBSOLETE?: number;
  is_xinput_device_OBSOLETE?: boolean;
  session_remote_play_together_appid?: number;
  is_steamvr_device?: boolean;
  caps_bits2?: number;
}

export interface CHIDDeviceInputReport {
  full_report?: Buffer;
  delta_report?: Buffer;
  delta_report_size?: number;
  delta_report_crc?: number;
}

export type CHideCursorMsg = Record<string, never>;

export interface CHIDMessageFromRemote {
  /** oneof command */
  update_device_list?: CHIDMessageFromRemote.UpdateDeviceList;
  /** oneof command */
  response?: CHIDMessageFromRemote.RequestResponse;
  /** oneof command */
  reports?: CHIDMessageFromRemote.DeviceInputReports;
  /** oneof command */
  close_device?: CHIDMessageFromRemote.CloseDevice;
  /** oneof command */
  close_all_devices?: CHIDMessageFromRemote.CloseAllDevices;
}

export namespace CHIDMessageFromRemote {
  export interface UpdateDeviceList {
    devices?: CHIDDeviceInfo[];
  }

  export interface RequestResponse {
    request_id?: number;
    result?: number;
    data?: Buffer;
  }

  export interface DeviceInputReports {
    device_reports?: CHIDMessageFromRemote.DeviceInputReports.DeviceInputReport[];
  }

  export namespace DeviceInputReports {
    export interface DeviceInputReport {
      device?: number;
      reports?: CHIDDeviceInputReport[];
    }
  }

  export interface CloseDevice {
    device?: number;
  }

  export type CloseAllDevices = Record<string, never>;
}

export interface CHIDMessageToRemote {
  request_id?: number;
  /** oneof command */
  device_open?: CHIDMessageToRemote.DeviceOpen;
  /** oneof command */
  device_close?: CHIDMessageToRemote.DeviceClose;
  /** oneof command */
  device_write?: CHIDMessageToRemote.DeviceWrite;
  /** oneof command */
  device_read?: CHIDMessageToRemote.DeviceRead;
  /** oneof command */
  device_send_feature_report?: CHIDMessageToRemote.DeviceSendFeatureReport;
  /** oneof command */
  device_get_feature_report?: CHIDMessageToRemote.DeviceGetFeatureReport;
  /** oneof command */
  device_get_vendor_string?: CHIDMessageToRemote.DeviceGetVendorString;
  /** oneof command */
  device_get_product_string?: CHIDMessageToRemote.DeviceGetProductString;
  /** oneof command */
  device_get_serial_number_string?: CHIDMessageToRemote.DeviceGetSerialNumberString;
  /** oneof command */
  device_start_input_reports?: CHIDMessageToRemote.DeviceStartInputReports;
  /** oneof command */
  device_request_full_report?: CHIDMessageToRemote.DeviceRequestFullReport;
  /** oneof command */
  device_disconnect?: CHIDMessageToRemote.DeviceDisconnect;
}

export namespace CHIDMessageToRemote {
  export interface DeviceOpen {
    info?: CHIDDeviceInfo;
  }

  export interface DeviceClose {
    device?: number;
  }

  export interface DeviceWrite {
    device?: number;
    data?: Buffer;
  }

  export interface DeviceRead {
    device?: number;
    length?: number;
    timeout_ms?: number;
  }

  export interface DeviceSendFeatureReport {
    device?: number;
    data?: Buffer;
  }

  export interface DeviceGetFeatureReport {
    device?: number;
    report_number?: Buffer;
    length?: number;
  }

  export interface DeviceGetVendorString {
    device?: number;
  }

  export interface DeviceGetProductString {
    device?: number;
  }

  export interface DeviceGetSerialNumberString {
    device?: number;
  }

  export interface DeviceStartInputReports {
    device?: number;
    length?: number;
  }

  export interface DeviceRequestFullReport {
    device?: number;
  }

  export interface DeviceDisconnect {
    device?: number;
    disconnectMethod?: Enums.EHIDDeviceDisconnectMethod;
    data?: Buffer;
  }
}

export interface CHistoryEntry {
  url?: string;
}

export interface CHTMLHeader {
  key?: string;
  value?: string;
}

export interface CHTMLPageSecurityInfo {
  bIsSecure?: boolean;
  bHasCertError?: boolean;
  issuerName?: string;
  certName?: string;
  certExpiry?: number;
  nCertBits?: number;
  bIsEVCert?: boolean;
}

export interface CInputKeyDownMsg {
  input_mark?: number;
  scancode: number;
  modifiers?: number;
  keycode?: number;
}

export interface CInputKeyUpMsg {
  input_mark?: number;
  scancode: number;
  modifiers?: number;
  keycode?: number;
}

export interface CInputMouseDownMsg {
  input_mark?: number;
  button: Enums.EStreamMouseButton;
}

export interface CInputMouseMotionMsg {
  input_mark?: number;
  x_normalized?: number;
  y_normalized?: number;
  dx?: number;
  dy?: number;
}

export interface CInputMouseUpMsg {
  input_mark?: number;
  button: Enums.EStreamMouseButton;
}

export interface CInputMouseWheelMsg {
  input_mark?: number;
  direction: Enums.EStreamMouseWheelDirection;
  amount?: number;
}

export interface CInputTextMsg {
  input_mark?: number;
  text_utf8: string;
}

export interface CInputTouchFingerDownMsg {
  input_mark?: number;
  fingerid?: bigint;
  x_normalized?: number;
  y_normalized?: number;
}

export interface CInputTouchFingerMotionMsg {
  input_mark?: number;
  fingerid?: bigint;
  x_normalized?: number;
  y_normalized?: number;
}

export interface CInputTouchFingerUpMsg {
  input_mark?: number;
  fingerid?: bigint;
  x_normalized?: number;
  y_normalized?: number;
  canceled?: boolean;
}

export interface CInventory_AddItem_Request {
  appid?: number;
  itemdefid?: bigint[];
  itempropsjson?: string[];
  itemquantity?: number[];
  steamid?: bigint;
  notify?: boolean;
  requestid?: bigint;
  trade_restriction?: boolean;
  is_purchase?: boolean;
}

export interface CInventory_CombineItemStacks_Request {
  appid?: number;
  fromitemid?: bigint;
  destitemid?: bigint;
  quantity?: number;
  steamid?: bigint;
}

export interface CInventory_ConsumeItem_Request {
  appid?: number;
  itemid?: bigint;
  quantity?: number;
  timestamp?: string;
  steamid?: bigint;
  requestid?: bigint;
}

export interface CInventory_ConsumePlaytime_Request {
  appid?: number;
  itemdefid?: bigint;
}

export interface CInventory_DevSetNextDrop_Request {
  appid?: number;
  itemdefid?: bigint;
  droptime?: string;
}

export interface CInventory_ExchangeItem_Request {
  appid?: number;
  steamid?: bigint;
  materialsitemid?: bigint[];
  materialsquantity?: number[];
  outputitemdefid?: bigint;
}

export interface CInventory_GetEligiblePromoItemDefIDs_Request {
  appid?: number;
  steamid?: bigint;
}

export interface CInventory_GetEligiblePromoItemDefIDs_Response {
  itemdefids?: bigint[];
}

export interface CInventory_GetInventory_Request {
  appid?: number;
  steamid?: bigint;
}

export interface CInventory_GetItemDefMeta_Request {
  appid?: number;
}

export interface CInventory_GetItemDefMeta_Response {
  modified?: number;
  digest?: string;
}

export type CInventory_GetUserPurchaseInfo_Request = Record<string, never>;

export interface CInventory_GetUserPurchaseInfo_Response {
  ecurrency?: number;
}

export interface CInventory_InspectItem_Request {
  itemdefid?: bigint;
  itemid?: bigint;
  tags?: string;
}

export interface CInventory_ModifyItems_Request {
  appid?: number;
  steamid?: bigint;
  updates?: CInventory_ModifyItems_Request.ItemPropertyUpdate[];
  timestamp?: number;
}

export namespace CInventory_ModifyItems_Request {
  export interface ItemPropertyUpdate {
    itemid?: bigint;
    remove_property?: boolean;
    property_name?: string;
    property_value_bool?: boolean;
    property_value_int?: bigint;
    property_value_string?: string;
    property_value_float?: number;
  }
}

export interface CInventory_PurchaseFinalize_Request {
  appid?: number;
  language?: number;
  orderid?: bigint;
}

export interface CInventory_PurchaseInit_Request {
  appid?: number;
  language?: number;
  line_items?: CInventory_PurchaseInit_Request.LineItem[];
}

export namespace CInventory_PurchaseInit_Request {
  export interface LineItem {
    itemdefid?: bigint;
    quantity?: number;
  }
}

export interface CInventory_PurchaseInit_Response {
  orderid?: bigint;
  transid?: bigint;
}

export interface CInventory_Response {
  etag?: string;
  removeditemids?: bigint[];
  item_json?: string;
  itemdef_json?: string;
  ticket?: Buffer;
  replayed?: boolean;
}

export interface CInventory_SplitItemStack_Request {
  appid?: number;
  itemid?: bigint;
  quantity?: number;
  steamid?: bigint;
}

export interface CInventoryClient_NewItems_Notification {
  appid?: number;
  inventory_response?: CInventory_Response;
}

export type CKeepAliveMsg = Record<string, never>;

export interface CKeyEscrow_Request {
  rsa_oaep_sha_ticket?: Buffer;
  password?: Buffer;
  usage?: Enums.EKeyEscrowUsage;
  device_name?: string;
}

export interface CKeyEscrow_Response {
  ticket?: CKeyEscrow_Ticket;
}

export interface CKeyEscrow_Ticket {
  password?: Buffer;
  identifier?: bigint;
  payload?: Buffer;
  timestamp?: number;
  usage?: Enums.EKeyEscrowUsage;
  device_name?: string;
  device_model?: string;
  device_serial?: string;
  device_provisioning_id?: number;
}

export type CLEDManager_GetState_Request = Record<string, never>;

export interface CLEDManager_GetState_Response {
  state?: CMsgLEDManagerState;
}

export interface CLEDManager_SetBrightness_Request {
  device_id?: number;
  brightness?: number;
}

export type CLEDManager_SetBrightness_Response = Record<string, never>;

export interface CLEDManager_SetColor_Request {
  device_id?: number;
  color?: CMsgLEDColor;
  color_index?: number;
}

export type CLEDManager_SetColor_Response = Record<string, never>;

export interface CLEDManager_SetEffect_Request {
  device_id?: number;
  effect?: string;
}

export type CLEDManager_SetEffect_Response = Record<string, never>;

export interface CLEDManager_SetEnabled_Request {
  device_id?: number;
  enabled?: boolean;
}

export type CLEDManager_SetEnabled_Response = Record<string, never>;

export interface CLEDManager_SetManagerMode_Request {
  mode?: Enums.ELEDManagerMode;
}

export type CLEDManager_SetManagerMode_Response = Record<string, never>;

export interface CLEDManager_SetSpeed_Request {
  device_id?: number;
  speed?: number;
}

export type CLEDManager_SetSpeed_Response = Record<string, never>;

export interface CLEDManager_SetStartupBrightness_Request {
  device_id?: number;
  brightness?: number;
}

export type CLEDManager_SetStartupBrightness_Response = Record<string, never>;

export type CLEDManager_StateChanged_Notification = Record<string, never>;

export interface ClientCloudFileUploadBlockDetails {
  url_host?: string;
  url_path?: string;
  use_https?: boolean;
  http_method?: number;
  request_headers?: ClientCloudFileUploadBlockDetails.HTTPHeaders[];
  block_offset?: bigint;
  block_length?: number;
  explicit_body_data?: Buffer;
  may_parallelize?: boolean;
}

export namespace ClientCloudFileUploadBlockDetails {
  export interface HTTPHeaders {
    name?: string;
    value?: string;
  }
}

export interface CLocalizationToken {
  language?: number;
  localized_string?: string;
}

export interface CLogMsg {
  type?: number;
  message?: string;
}

export interface CLogUploadMsg {
  type?: Enums.ELogFileType;
  data?: Buffer;
}

export interface CMarketingMessage_GetMarketingMessagesForApps_Request {
  appids?: number[];
}

export interface CMarketingMessage_GetMarketingMessagesForApps_Response {
  messages?: CMarketingMessageProto[];
}

export interface CMarketingMessage_GetMarketingMessagesForPartner_Request {
  partnerid?: number;
}

export interface CMarketingMessage_GetMarketingMessagesForPartner_Response {
  messages?: CMarketingMessageProto[];
}

export interface CMarketingMessageClickedHourlyStats {
  rt_time_hour?: number;
  clicked_count?: number;
  display_index?: number;
  template_type?: Enums.EMarketingMessageTemplateType;
  click_location?: Enums.EMarketingMessageClickLocation;
}

export interface CMarketingMessageHourlyStats {
  rt_time_hour?: number;
  seen_count?: number;
  template_type?: Enums.EMarketingMessageTemplateType;
  display_index?: number;
}

export interface CMarketingMessageProto {
  gid?: bigint;
  title?: string;
  type?: Enums.EMarketingMessageType;
  visibility?: Enums.EMarketingMessageVisibility;
  priority?: number;
  association_type?: Enums.EMarketingMessageAssociationType;
  associated_id?: number;
  associated_name?: string;
  start_date?: number;
  end_date?: number;
  country_allow?: string;
  country_deny?: string;
  ownership_restrictions_overridden?: boolean;
  must_own_appid?: number;
  must_not_own_appid?: number;
  must_own_packageid?: number;
  must_not_own_packageid?: number;
  must_have_launched_appid?: number;
  additional_restrictions?: string;
  template_type?: string;
  template_vars?: string;
  flags?: number;
  creator_name?: string;
  template_vars_json?: string;
  additional_restrictions_json?: string;
}

export interface CMarketingMessages_CreateMarketingMessage_Request {
  message?: CMarketingMessageProto;
  from_json?: boolean;
}

export interface CMarketingMessages_CreateMarketingMessage_Response {
  gid?: bigint;
}

export interface CMarketingMessages_DeleteMarketingMessage_Request {
  gid?: bigint;
}

export type CMarketingMessages_DeleteMarketingMessage_Response = Record<string, never>;

export interface CMarketingMessages_DoesUserHavePendingMarketingMessages_Request {
  country_code?: string;
  elanguage?: number;
  operating_system?: number;
  client_package_version?: number;
}

export interface CMarketingMessages_DoesUserHavePendingMarketingMessages_Response {
  has_pending_messages?: boolean;
  pending_message_count?: number;
}

export interface CMarketingMessages_FindMarketingMessages_Request {
  lookup_type?: Enums.EMarketingMessageLookupType;
  gid?: bigint;
  message_type?: Enums.EMarketingMessageType;
  gidlist?: bigint[];
  title?: string;
  associated_id?: number;
}

export interface CMarketingMessages_FindMarketingMessages_Response {
  messages?: CMarketingMessageProto[];
}

export interface CMarketingMessages_GetActiveMarketingMessages_Request {
  country?: string;
  anonymous_user?: boolean;
}

export interface CMarketingMessages_GetActiveMarketingMessages_Response {
  messages?: CMarketingMessageProto[];
  time_next_message_age?: number;
}

export interface CMarketingMessages_GetDisplayMarketingMessage_Request {
  gid?: bigint;
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
}

export interface CMarketingMessages_GetDisplayMarketingMessage_Response {
  message?: CDisplayMarketingMessage;
}

export interface CMarketingMessages_GetMarketingMessage_Request {
  gid?: bigint;
}

export interface CMarketingMessages_GetMarketingMessage_Response {
  message?: CMarketingMessageProto;
}

export interface CMarketingMessages_GetMarketingMessageClickedStats_Request {
  gid?: bigint;
}

export interface CMarketingMessages_GetMarketingMessageClickedStats_Response {
  stats?: CMarketingMessageClickedHourlyStats[];
}

export interface CMarketingMessages_GetMarketingMessagesForUser_Request {
  include_seen_messages?: boolean;
  country_code?: string;
  elanguage?: number;
  operating_system?: number;
  client_package_version?: number;
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
}

export interface CMarketingMessages_GetMarketingMessagesForUser_Response {
  messages?: CMarketingMessages_GetMarketingMessagesForUser_Response.MarketingMessageForUser[];
}

export namespace CMarketingMessages_GetMarketingMessagesForUser_Response {
  export interface MarketingMessageForUser {
    already_seen?: boolean;
    message?: CDisplayMarketingMessage;
  }
}

export interface CMarketingMessages_GetMarketingMessagesViewerRangeStats_Request {
  rt_start_time?: number;
  rt_end_time?: number;
}

export interface CMarketingMessages_GetMarketingMessagesViewerRangeStats_Response {
  stats?: CMarketingMessageHourlyStats[];
  clicked_stats?: CMarketingMessageClickedHourlyStats[];
}

export interface CMarketingMessages_GetMarketingMessageViewerStats_Request {
  gid?: bigint;
}

export interface CMarketingMessages_GetMarketingMessageViewerStats_Response {
  stats?: CMarketingMessageHourlyStats[];
}

export interface CMarketingMessages_GetPartnerMessagePreview_Request {
  gid?: bigint;
  partnerid?: number;
}

export interface CMarketingMessages_GetPartnerMessagePreview_Response {
  message?: CMarketingMessageProto;
}

export interface CMarketingMessages_GetPartnerReadyToPublishMessages_Request {
  partnerid?: number;
}

export interface CMarketingMessages_GetPartnerReadyToPublishMessages_Response {
  messages?: CDisplayMarketingMessage[];
}

export interface CMarketingMessages_GetPastMarketingMessages_Request {
  start_past_days?: number;
  upto_past_days?: number;
}

export interface CMarketingMessages_GetPastMarketingMessages_Response {
  messages?: CMarketingMessageProto[];
}

export interface CMarketingMessages_MarkMessageClicked_Notification {
  gid?: bigint;
  display_index?: number;
  template_type?: Enums.EMarketingMessageTemplateType;
  click_location?: Enums.EMarketingMessageClickLocation;
}

export interface CMarketingMessages_MarkMessageSeen_Notification {
  gid?: bigint;
  display_index?: number;
  template_type?: Enums.EMarketingMessageTemplateType;
}

export interface CMarketingMessages_PartnerPublishMessage_Request {
  gid?: bigint;
  partnerid?: number;
}

export type CMarketingMessages_PartnerPublishMessage_Response = Record<string, never>;

export interface CMarketingMessages_UpdateMarketingMessage_Request {
  gid?: bigint;
  message?: CMarketingMessageProto;
  from_json?: boolean;
}

export type CMarketingMessages_UpdateMarketingMessage_Response = Record<string, never>;

export interface CMsgAchievementChange {
  appid?: number;
}

export interface CMsgAckPIDShuttingDown {
  browser_handle?: number;
}

export interface CMsgAckScreenDPI {
  browser_handle?: number;
}

export interface CMsgAckSharedPaintBuffers {
  browser_handle?: number;
}

export interface CMsgAddHeader {
  browser_handle?: number;
  key?: string;
  value?: string;
  only_send_to_steam?: boolean;
  send_in_xhr?: boolean;
}

export interface CMsgAMUnlockH264 {
  appid?: number;
  platform?: number;
  reason?: number;
}

export interface CMsgAMUnlockH264Response {
  eresult?: number;
  encryption_key?: Buffer;
}

export interface CMsgAppRights {
  edit_info?: boolean;
  publish?: boolean;
  view_error_data?: boolean;
  download?: boolean;
  upload_cdkeys?: boolean;
  generate_cdkeys?: boolean;
  view_financials?: boolean;
  manage_ceg?: boolean;
  manage_signing?: boolean;
  manage_cdkeys?: boolean;
  edit_marketing?: boolean;
  economy_support?: boolean;
  economy_support_supervisor?: boolean;
  manage_pricing?: boolean;
  broadcast_live?: boolean;
  view_marketing_traffic?: boolean;
  edit_store_display_content?: boolean;
}

export interface CMsgAuthedSteamDomains {
  domains?: string[];
}

export interface CMsgAuthTicket {
  estate?: number;
  eresult?: number;
  steamid?: bigint;
  gameid?: bigint;
  h_steam_pipe?: number;
  ticket_crc?: number;
  ticket?: Buffer;
  server_secret?: Buffer;
  ticket_type?: number;
}

export interface CMsgAvailableHardwareUpdate {
  etype?: Enums.EHardwareUpdateDeviceType;
  serial_number?: string;
  current_ts?: bigint;
  update_ts?: bigint;
  priority?: Enums.EHardwareUpdatePriority;
  is_downgrade?: boolean;
}

export interface CMsgBadgeCraftedNotification {
  appid?: number;
  badge_level?: number;
}

export interface CMsgBlockedRequest {
  browser_handle?: number;
  url?: string;
}

export interface CMsgBluetoothDevicesData {
  adapters?: CMsgBluetoothDevicesData.Adapter[];
  devices?: CMsgBluetoothDevicesData.Device[];
  manager?: CMsgBluetoothDevicesData.Manager;
}

export namespace CMsgBluetoothDevicesData {
  export interface Adapter {
    id?: number;
    mac?: string;
    name?: string;
    is_enabled?: boolean;
    is_discovering?: boolean;
  }

  export interface Device {
    id?: number;
    adapter_id?: number;
    etype?: Enums.EBluetoothDeviceType;
    mac?: string;
    name?: string;
    is_connected?: boolean;
    is_paired?: boolean;
    strength_raw?: number;
    wake_allowed?: boolean;
    wake_allowed_supported?: boolean;
    battery_percent?: number;
  }

  export interface Manager {
    is_bluetooth_enabled?: boolean;
  }
}

export interface CMsgBluetoothManagerAdapterDetails {
  id?: number;
  mac?: string;
  name?: string;
  is_enabled?: boolean;
  is_discovering?: boolean;
}

export interface CMsgBluetoothManagerAdapterInfo {
  id?: number;
}

export interface CMsgBluetoothManagerDeviceDetails {
  id?: number;
  adapter_id?: number;
  etype?: Enums.EBluetoothDeviceType;
  mac?: string;
  name?: string;
  is_connected?: boolean;
  is_paired?: boolean;
  is_pairing?: boolean;
  wake_allowed?: boolean;
  wake_allowed_supported?: boolean;
  battery_percent?: number;
  operation_in_progress?: boolean;
  is_trusted?: boolean;
}

export interface CMsgBluetoothManagerDeviceInfo {
  id?: number;
  should_hide_hint?: boolean;
  etype?: Enums.EBluetoothDeviceType;
  is_connected?: boolean;
  is_paired?: boolean;
  strength_raw?: number;
}

export interface CMsgBringWindowToFront {
  browser_handle?: number;
}

export interface CMsgBrowserCreate {
  request_id?: number;
  useragent?: string;
  user_css?: string;
  native_dropdowns?: boolean;
  dpi_scaling?: number;
  initial_width?: number;
  initial_height?: number;
  window_icon?: string;
  vroverlay_key?: string;
  browser_type?: number;
  initial_top?: number;
  initial_left?: number;
  only_allow_trusted_popups?: boolean;
  initial_url?: string;
  hwnd_parent?: bigint;
  creation_flags?: number;
}

export interface CMsgBrowserCreateResponse {
  browser_handle?: number;
  request_id?: number;
}

export interface CMsgBrowserErrorStrings {
  browser_handle?: number;
  title?: string;
  header?: string;
  cache_miss?: string;
  bad_url?: string;
  connection_problem?: string;
  proxy_problem?: string;
  unknown?: string;
}

export interface CMsgBrowserFocusChanged {
  browser_handle?: number;
  focused?: boolean;
}

export interface CMsgBrowserPosition {
  browser_handle?: number;
  x?: number;
  y?: number;
  x_local?: number;
  y_local?: number;
}

export interface CMsgBrowserReady {
  browser_handle?: number;
  vr_overlay_key?: string;
  hwnd_browser?: bigint;
}

export interface CMsgBrowserRemove {
  browser_handle?: number;
}

export interface CMsgBrowserResized {
  browser_handle?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  fullscreen?: boolean;
  dpi_horizontal?: number;
  dpi_vertical?: number;
  display_name?: string;
  display_width?: number;
  display_height?: number;
}

export interface CMsgBrowserSetMinSize {
  browser_handle?: number;
  width?: number;
  height?: number;
}

export interface CMsgBrowserSetName {
  browser_handle?: number;
  name?: string;
}

export interface CMsgBrowserSize {
  browser_handle?: number;
  width?: number;
  height?: number;
}

export interface CMsgBrowserViewPostMessageToParentRequest {
  browser_handle?: number;
  message?: string;
  args?: string;
  requesting_url?: string;
}

export interface CMsgBuildID {
  build_id?: bigint;
}

export interface CMsgCanGoBackAndForward {
  browser_handle?: number;
  bgoback?: boolean;
  bgoforward?: boolean;
}

export interface CMsgCellList {
  cells?: CMsgCellList.Cell[];
}

export namespace CMsgCellList {
  export interface Cell {
    cell_id?: number;
    loc_name?: string;
  }
}

export interface CMsgChildProcessQueryEnumerateHostAppsLinux {
  apps?: CMsgHostAppInfo[];
}

export interface CMsgChildProcessQueryGetHostAppLinux {
  app?: CMsgHostAppInfo;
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
    driver_id?: Enums.EGpuDriverId;
    driver_version_major?: number;
    driver_version_minor?: number;
    driver_version_patch?: number;
    luid?: bigint;
  }
}

export interface CMsgChildProcessQueryResponse {
  /** oneof response */
  gpu_topology?: CMsgChildProcessQueryGpuTopology;
  /** oneof response */
  host_apps?: CMsgChildProcessQueryEnumerateHostAppsLinux;
  /** oneof response */
  host_app?: CMsgChildProcessQueryGetHostAppLinux;
}

export interface CMsgClearAllBrowsingData {
  browser_handle?: number;
}

export interface CMsgClearAllCookies {
  browser_handle?: number;
}

export interface CMsgClearHistory {
  browser_handle?: number;
}

export interface CMsgClientAccountInfo {
  persona_name?: string;
  ip_country?: string;
  count_authed_computers?: number;
  account_flags?: number;
  steamguard_machine_name_user_chosen?: string;
  is_phone_verified?: boolean;
  two_factor_state?: number;
  is_phone_identifying?: boolean;
  is_phone_needing_reverify?: boolean;
}

export interface CMsgClientActivateOEMLicense {
  bios_manufacturer?: string;
  bios_serialnumber?: string;
  license_file?: Buffer;
  mainboard_manufacturer?: string;
  mainboard_product?: string;
  mainboard_serialnumber?: string;
}

export interface CMsgClientAddFriend {
  steamid_to_add?: bigint;
  accountname_or_email_to_add?: string;
}

export interface CMsgClientAddFriendResponse {
  eresult?: number;
  steam_id_added?: bigint;
  persona_name_added?: string;
}

export interface CMsgClientAddFriendToGroup {
  groupid?: number;
  steamiduser?: bigint;
}

export interface CMsgClientAddFriendToGroupResponse {
  eresult?: number;
}

export interface CMsgClientAMGetClanOfficers {
  steamid_clan?: bigint;
}

export interface CMsgClientAMGetClanOfficersResponse {
  eresult?: number;
  steamid_clan?: bigint;
  officer_count?: number;
}

export interface CMsgClientAMGetPersonaNameHistory {
  id_count?: number;
  Ids?: CMsgClientAMGetPersonaNameHistory.IdInstance[];
}

export namespace CMsgClientAMGetPersonaNameHistory {
  export interface IdInstance {
    steamid?: bigint;
  }
}

export interface CMsgClientAMGetPersonaNameHistoryResponse {
  responses?: CMsgClientAMGetPersonaNameHistoryResponse.NameTableInstance[];
}

export namespace CMsgClientAMGetPersonaNameHistoryResponse {
  export interface NameTableInstance {
    eresult?: number;
    steamid?: bigint;
    names?: CMsgClientAMGetPersonaNameHistoryResponse.NameTableInstance.NameInstance[];
  }

  export namespace NameTableInstance {
    export interface NameInstance {
      name_since?: number;
      name?: string;
    }
  }
}

export interface CMsgClientAppInfoChanges {
  current_change_number?: number;
  force_full_update?: boolean;
  appIDs?: number[];
}

export interface CMsgClientAppInfoRequest {
  apps?: CMsgClientAppInfoRequest.App[];
  supports_batches?: boolean;
}

export namespace CMsgClientAppInfoRequest {
  export interface App {
    app_id?: number;
    section_flags?: number;
    section_CRC?: number[];
  }
}

export interface CMsgClientAppInfoUpdate {
  last_changenumber?: number;
  send_changelist?: boolean;
}

export interface CMsgClientAuthList {
  tokens_left?: number;
  last_request_seq?: number;
  last_request_seq_from_server?: number;
  tickets?: CMsgAuthTicket[];
  app_ids?: number[];
  message_sequence?: number;
  filtered?: boolean;
}

export interface CMsgClientAuthListAck {
  ticket_crc?: number[];
  app_ids?: number[];
  message_sequence?: number;
}

export interface CMsgClientAuthorizeLocalDevice {
  eresult?: number;
  owner_account_id?: number;
  authed_device_token?: bigint;
}

export interface CMsgClientAuthorizeLocalDeviceNotification {
  eresult?: number;
  owner_account_id?: number;
  local_device_token?: bigint;
}

export interface CMsgClientAuthorizeLocalDeviceRequest {
  device_description?: string;
  owner_account_id?: number;
  local_device_token?: bigint;
}

export interface CMsgClientChallengeRequest {
  steamid?: bigint;
}

export interface CMsgClientChallengeResponse {
  challenge?: bigint;
}

export interface CMsgClientChangeStatus {
  persona_state?: number;
  player_name?: string;
  is_auto_generated_name?: boolean;
  high_priority?: boolean;
  persona_set_by_user?: boolean;
  persona_state_flags?: number;
  need_persona_response?: boolean;
  is_client_idle?: boolean;
}

export interface CMsgClientChatGetFriendMessageHistory {
  steamid?: bigint;
}

export type CMsgClientChatGetFriendMessageHistoryForOfflineMessages = Record<string, never>;

export interface CMsgClientChatGetFriendMessageHistoryResponse {
  steamid?: bigint;
  success?: number;
  messages?: CMsgClientChatGetFriendMessageHistoryResponse.FriendMessage[];
}

export namespace CMsgClientChatGetFriendMessageHistoryResponse {
  export interface FriendMessage {
    accountid?: number;
    timestamp?: number;
    message?: string;
    unread?: boolean;
  }
}

export interface CMsgClientChatInvite {
  steam_id_invited?: bigint;
  steam_id_chat?: bigint;
  steam_id_patron?: bigint;
  chatroom_type?: number;
  steam_id_friend_chat?: bigint;
  chat_name?: string;
  game_id?: bigint;
}

export interface CMsgClientCheckAppBetaPassword {
  app_id?: number;
  betapassword?: string;
  language?: number;
}

export interface CMsgClientCheckAppBetaPasswordResponse {
  eresult?: number;
  betapasswords?: CMsgClientCheckAppBetaPasswordResponse.BetaPassword[];
}

export namespace CMsgClientCheckAppBetaPasswordResponse {
  export interface BetaPassword {
    betaname?: string;
    betapassword?: string;
    betadescription?: string;
  }
}

export interface CMsgClientCheckFileSignature {
  app_id?: number;
}

export interface CMsgClientCheckFileSignatureResponse {
  app_id?: number;
  pid?: number;
  eresult?: number;
  filename?: string;
  esignatureresult?: number;
  sha_file?: Buffer;
  signatureheader?: Buffer;
  filesize?: number;
  getlasterror?: number;
  evalvesignaturecheckdetail?: number;
}

export interface CMsgClientClanState {
  steamid_clan?: bigint;
  clan_account_flags?: number;
  name_info?: CMsgClientClanState.NameInfo;
  user_counts?: CMsgClientClanState.UserCounts;
  events?: CMsgClientClanState.Event[];
  announcements?: CMsgClientClanState.Event[];
  chat_room_private?: boolean;
}

export namespace CMsgClientClanState {
  export interface NameInfo {
    clan_name?: string;
    sha_avatar?: Buffer;
  }

  export interface UserCounts {
    members?: number;
    online?: number;
    chatting?: number;
    in_game?: number;
    chat_room_members?: number;
  }

  export interface Event {
    gid?: bigint;
    event_time?: number;
    headline?: string;
    game_id?: bigint;
    just_posted?: boolean;
  }
}

export interface CMsgClientCommentNotifications {
  count_new_comments?: number;
  count_new_comments_owner?: number;
  count_new_comments_subscriptions?: number;
}

export interface CMsgClientConnectionStats {
  stats_logon?: CMsgClientConnectionStats.Stats_Logon;
  stats_vconn?: CMsgClientConnectionStats.Stats_VConn;
}

export namespace CMsgClientConnectionStats {
  export interface Stats_Logon {
    connect_attempts?: number;
    connect_successes?: number;
    connect_failures?: number;
    connections_dropped?: number;
    seconds_running?: number;
    msec_tologonthistime?: number;
    count_bad_cms?: number;
    no_udp_connectivity?: boolean;
    no_tcp_connectivity?: boolean;
    no_websocket_443_connectivity?: boolean;
    no_websocket_non_443_connectivity?: boolean;
  }

  export interface Stats_UDP {
    pkts_sent?: bigint;
    bytes_sent?: bigint;
    pkts_recv?: bigint;
    pkts_processed?: bigint;
    bytes_recv?: bigint;
  }

  export interface Stats_VConn {
    connections_udp?: number;
    connections_tcp?: number;
    stats_udp?: CMsgClientConnectionStats.Stats_UDP;
    pkts_abandoned?: bigint;
    conn_req_received?: bigint;
    pkts_resent?: bigint;
    msgs_sent?: bigint;
    msgs_sent_failed?: bigint;
    msgs_recv?: bigint;
    datagrams_sent?: bigint;
    datagrams_recv?: bigint;
    bad_pkts_recv?: bigint;
    unknown_conn_pkts_recv?: bigint;
    missed_pkts_recv?: bigint;
    dup_pkts_recv?: bigint;
    failed_connect_challenges?: bigint;
    micro_sec_avg_latency?: number;
    micro_sec_min_latency?: number;
    micro_sec_max_latency?: number;
  }
}

export interface CMsgClientCreateFriendsGroup {
  steamid?: bigint;
  groupname?: string;
  steamid_friends?: bigint[];
}

export interface CMsgClientCreateFriendsGroupResponse {
  eresult?: number;
  groupid?: number;
}

export interface CMsgClientDeauthorizeDevice {
  eresult?: number;
  deauthorization_account_id?: number;
}

export interface CMsgClientDeauthorizeDeviceRequest {
  deauthorization_account_id?: number;
  deauthorization_device_token?: bigint;
}

export interface CMsgClientDeleteFriendsGroup {
  steamid?: bigint;
  groupid?: number;
}

export interface CMsgClientDeleteFriendsGroupResponse {
  eresult?: number;
}

export interface CMsgClientDeregisterWithServer {
  eservertype?: number;
  app_id?: number;
}

export interface CMsgClientDPCheckSpecialSurvey {
  survey_id?: number;
}

export interface CMsgClientDPCheckSpecialSurveyResponse {
  eResult?: number;
  state?: number;
  name?: string;
  custom_url?: string;
  include_software?: boolean;
  token?: Buffer;
}

export interface CMsgClientDPSendSpecialSurveyResponse {
  survey_id?: number;
  data?: Buffer;
}

export interface CMsgClientDPSendSpecialSurveyResponseReply {
  eResult?: number;
  token?: Buffer;
}

export interface CMsgClientEmailAddrInfo {
  email_address?: string;
  email_is_validated?: boolean;
  email_validation_changed?: boolean;
  credential_change_requires_code?: boolean;
  password_or_secretqa_change_requires_code?: boolean;
}

export interface CMsgClientEmoticonList {
  emoticons?: CMsgClientEmoticonList.Emoticon[];
  stickers?: CMsgClientEmoticonList.Sticker[];
  effects?: CMsgClientEmoticonList.Effect[];
}

export namespace CMsgClientEmoticonList {
  export interface Emoticon {
    name?: string;
    count?: number;
    time_last_used?: number;
    use_count?: number;
    time_received?: number;
    appid?: number;
  }

  export interface Sticker {
    name?: string;
    count?: number;
    time_received?: number;
    appid?: number;
    time_last_used?: number;
    use_count?: number;
  }

  export interface Effect {
    name?: string;
    count?: number;
    time_received?: number;
    infinite_use?: boolean;
    appid?: number;
  }
}

export interface CMsgClientEnableOrDisableDownloads {
  enable?: boolean;
}

export interface CMsgClientEnableOrDisableDownloadsResponse {
  result?: number;
}

export interface CMsgClientFriendMsg {
  steamid?: bigint;
  chat_entry_type?: number;
  message?: Buffer;
  rtime32_server_timestamp?: number;
  echo_to_sender?: boolean;
}

export interface CMsgClientFriendMsgIncoming {
  steamid_from?: bigint;
  chat_entry_type?: number;
  from_limited_account?: boolean;
  message?: Buffer;
  rtime32_server_timestamp?: number;
}

export interface CMsgClientFriendProfileInfo {
  steamid_friend?: bigint;
}

export interface CMsgClientFriendProfileInfoResponse {
  eresult?: number;
  steamid_friend?: bigint;
  time_created?: number;
  real_name?: string;
  city_name?: string;
  state_name?: string;
  country_name?: string;
  headline?: string;
  summary?: string;
}

export interface CMsgClientFriendsGroupsList {
  bremoval?: boolean;
  bincremental?: boolean;
  friendGroups?: CMsgClientFriendsGroupsList.FriendGroup[];
  memberships?: CMsgClientFriendsGroupsList.FriendGroupsMembership[];
}

export namespace CMsgClientFriendsGroupsList {
  export interface FriendGroup {
    nGroupID?: number;
    strGroupName?: string;
  }

  export interface FriendGroupsMembership {
    ulSteamID?: bigint;
    nGroupID?: number;
  }
}

export interface CMsgClientFriendsList {
  bincremental?: boolean;
  friends?: CMsgClientFriendsList.Friend[];
  max_friend_count?: number;
  active_friend_count?: number;
  friends_limit_hit?: boolean;
}

export namespace CMsgClientFriendsList {
  export interface Friend {
    ulfriendid?: bigint;
    efriendrelationship?: number;
  }
}

export interface CMsgClientFriendUserStatusPublished {
  friend_steamid?: bigint;
  appid?: number;
  status_text?: string;
}

export interface CMsgClientFSGetFriendsSteamLevels {
  accountids?: number[];
}

export interface CMsgClientFSGetFriendsSteamLevelsResponse {
  friends?: CMsgClientFSGetFriendsSteamLevelsResponse.Friend[];
}

export namespace CMsgClientFSGetFriendsSteamLevelsResponse {
  export interface Friend {
    accountid?: number;
    level?: number;
  }
}

export interface CMsgClientGameConnectTokens {
  max_tokens_to_keep?: number;
  tokens?: Buffer[];
}

export interface CMsgClientGamesPlayed {
  games_played?: CMsgClientGamesPlayed.GamePlayed[];
  client_os_type?: number;
  cloud_gaming_platform?: number;
  recent_reauthentication?: boolean;
}

export namespace CMsgClientGamesPlayed {
  export interface ProcessInfo {
    process_id?: number;
    process_id_parent?: number;
    parent_is_steam?: boolean;
  }

  export interface GamePlayed {
    steam_id_gs?: bigint;
    game_id?: bigint;
    deprecated_game_ip_address?: number;
    game_port?: number;
    is_secure?: boolean;
    token?: Buffer;
    game_extra_info?: string;
    game_data_blob?: Buffer;
    process_id?: number;
    streaming_provider_id?: number;
    game_flags?: number;
    owner_id?: number;
    vr_hmd_vendor?: string;
    vr_hmd_model?: string;
    launch_option_type?: number;
    primary_controller_type?: number;
    primary_steam_controller_serial?: string;
    total_steam_controller_count?: number;
    total_non_steam_controller_count?: number;
    controller_workshop_file_id?: bigint;
    launch_source?: number;
    vr_hmd_runtime?: number;
    game_ip_address?: CMsgIPAddress;
    controller_connection_type?: number;
    game_os_platform?: number;
    game_build_id?: number;
    compat_tool_id?: number;
    compat_tool_cmd?: string;
    compat_tool_build_id?: number;
    beta_name?: string;
    dlc_context?: number;
    process_id_list?: CMsgClientGamesPlayed.ProcessInfo[];
  }
}

export interface CMsgClientGetAppOwnershipTicket {
  app_id?: number;
}

export interface CMsgClientGetAppOwnershipTicketResponse {
  eresult?: number;
  app_id?: number;
  ticket?: Buffer;
}

export type CMsgClientGetAuthorizedDevices = Record<string, never>;

export interface CMsgClientGetAuthorizedDevicesResponse {
  eresult?: number;
  authorized_device?: CMsgClientGetAuthorizedDevicesResponse.AuthorizedDevice[];
}

export namespace CMsgClientGetAuthorizedDevicesResponse {
  export interface AuthorizedDevice {
    auth_device_token?: bigint;
    device_name?: string;
    last_access_time?: number;
    borrower_id?: number;
    is_pending?: boolean;
    app_played?: number;
  }
}

export interface CMsgClientGetClanActivityCounts {
  steamid_clans?: bigint[];
}

export interface CMsgClientGetClanActivityCountsResponse {
  eresult?: number;
}

export interface CMsgClientGetClientAppList {
  media?: boolean;
  tools?: boolean;
  games?: boolean;
  only_installed?: boolean;
  only_changing?: boolean;
  comics?: boolean;
  include_client_info?: boolean;
  filter_appids?: number[];
}

export interface CMsgClientGetClientAppListResponse {
  apps?: CMsgClientGetClientAppListResponse.App[];
  bytes_available?: bigint;
  client_info?: CMsgClientGetClientDetailsResponse;
}

export namespace CMsgClientGetClientAppListResponse {
  export interface App {
    appid?: number;
    category?: string;
    app_type?: string;
    favorite?: boolean;
    installed?: boolean;
    auto_update?: boolean;
    bytes_downloaded?: bigint;
    bytes_to_download?: bigint;
    bytes_download_rate?: number;
    dlcs?: CMsgClientGetClientAppListResponse.App.DLC[];
    download_paused?: boolean;
    num_downloading?: number;
    changing?: boolean;
    available_on_platform?: boolean;
    bytes_staged?: bigint;
    bytes_to_stage?: bigint;
    bytes_required?: bigint;
    source_buildid?: number;
    target_buildid?: number;
    estimated_seconds_remaining?: number;
    queue_position?: number;
    uninstalling?: boolean;
    rt_time_scheduled?: number;
    running?: boolean;
    update_percentage?: number;
  }

  export namespace App {
    export interface DLC {
      appid?: number;
      installed?: boolean;
    }
  }
}

export type CMsgClientGetClientDetails = Record<string, never>;

export interface CMsgClientGetClientDetailsResponse {
  package_version?: number;
  os?: string;
  machine_name?: string;
  ip_public?: string;
  ip_private?: string;
  games_running?: CMsgClientGetClientDetailsResponse.Game[];
  bytes_available?: bigint;
  protocol_version?: number;
  clientcomm_version?: number;
  local_users?: number[];
}

export namespace CMsgClientGetClientDetailsResponse {
  export interface Game {
    appid?: number;
    extra_info?: string;
    time_running_sec?: number;
  }
}

export interface CMsgClientGetDepotDecryptionKey {
  depot_id?: number;
  app_id?: number;
}

export interface CMsgClientGetDepotDecryptionKeyResponse {
  eresult?: number;
  depot_id?: number;
  depot_encryption_key?: Buffer;
}

export type CMsgClientGetEmoticonList = Record<string, never>;

export interface CMsgClientGetPeerContentInfo {
  steamid?: bigint;
  client_remote_id?: bigint;
  owned_games_visible?: boolean;
}

export interface CMsgClientGetPeerContentInfoResponse {
  result?: number;
  apps?: number[];
}

export interface CMsgClientGetUserStats {
  game_id?: bigint;
  crc_stats?: number;
  schema_local_version?: number;
  steam_id_for_user?: bigint;
}

export interface CMsgClientGetUserStatsResponse {
  game_id?: bigint;
  eresult?: number;
  crc_stats?: number;
  schema?: Buffer;
  stats?: CMsgClientGetUserStatsResponse.Stats[];
  achievement_blocks?: CMsgClientGetUserStatsResponse.Achievement_Blocks[];
}

export namespace CMsgClientGetUserStatsResponse {
  export interface Stats {
    stat_id?: number;
    stat_value?: number;
  }

  export interface Achievement_Blocks {
    achievement_id?: number;
    unlock_time?: number[];
  }
}

export interface CMsgClientGMSServerQuery {
  app_id?: number;
  geo_location_ip?: number;
  region_code?: number;
  filter_text?: string;
  max_servers?: number;
  sdr_ping_location?: string;
  accepts_zero_ip?: boolean;
}

export interface CMsgClientHeartBeat {
  send_reply?: boolean;
}

export interface CMsgClientHello {
  protocol_version?: number;
}

export interface CMsgClientHideFriend {
  friendid?: bigint;
  hide?: boolean;
}

export interface CMsgClientInstallClientApp {
  appid?: number;
}

export interface CMsgClientInstallClientAppResponse {
  result?: number;
}

export interface CMsgClientInviteToGame {
  steam_id_dest?: bigint;
  steam_id_src?: bigint;
  connect_string?: string;
  remote_play?: string;
}

export interface CMsgClientIsLimitedAccount {
  bis_limited_account?: boolean;
  bis_community_banned?: boolean;
  bis_locked_account?: boolean;
  bis_limited_account_allowed_to_invite_friends?: boolean;
}

export interface CMsgClientItemAnnouncements {
  count_new_items?: number;
  unseen_items?: CMsgClientItemAnnouncements.UnseenItem[];
}

export namespace CMsgClientItemAnnouncements {
  export interface UnseenItem {
    appid?: number;
    context_id?: bigint;
    asset_id?: bigint;
    amount?: bigint;
    rtime32_gained?: number;
    source_appid?: number;
  }
}

export interface CMsgClientKickPlayingSession {
  only_stop_game?: boolean;
}

export interface CMsgClientLANP2PRequestChunks {
  chunk_keys?: CMsgClientLANP2PRequestChunks.ChunkKey[];
}

export namespace CMsgClientLANP2PRequestChunks {
  export interface ChunkKey {
    depot_id?: number;
    sha?: Buffer;
  }
}

export interface CMsgClientLANP2PRequestChunksResponse {
  chunk_responses?: CMsgClientLANP2PRequestChunksResponse.ChunkData[];
}

export namespace CMsgClientLANP2PRequestChunksResponse {
  export interface ChunkData {
    result?: number;
    depot_id?: number;
    sha?: Buffer;
    chunk_data?: Buffer;
    encrypted?: boolean;
    compressed?: boolean;
  }
}

export interface CMsgClientLaunchClientApp {
  appid?: number;
  language?: number;
  launch_option_type?: number;
  launch_option?: number;
  launch_source?: number;
  args?: string;
  query_params?: string;
}

export interface CMsgClientLaunchClientAppResponse {
  result?: number;
}

export interface CMsgClientLBSFindOrCreateLB {
  app_id?: number;
  leaderboard_sort_method?: number;
  leaderboard_display_type?: number;
  create_if_not_found?: boolean;
  leaderboard_name?: string;
}

export interface CMsgClientLBSFindOrCreateLBResponse {
  eresult?: number;
  leaderboard_id?: number;
  leaderboard_entry_count?: number;
  leaderboard_sort_method?: number;
  leaderboard_display_type?: number;
  leaderboard_name?: string;
}

export interface CMsgClientLBSGetLBEntries {
  app_id?: number;
  leaderboard_id?: number;
  range_start?: number;
  range_end?: number;
  leaderboard_data_request?: number;
  steamids?: bigint[];
}

export interface CMsgClientLBSGetLBEntriesResponse {
  eresult?: number;
  leaderboard_entry_count?: number;
  entries?: CMsgClientLBSGetLBEntriesResponse.Entry[];
}

export namespace CMsgClientLBSGetLBEntriesResponse {
  export interface Entry {
    steam_id_user?: bigint;
    global_rank?: number;
    score?: number;
    details?: Buffer;
    ugc_id?: bigint;
  }
}

export interface CMsgClientLBSSetScore {
  app_id?: number;
  leaderboard_id?: number;
  score?: number;
  details?: Buffer;
  upload_score_method?: number;
}

export interface CMsgClientLBSSetScoreResponse {
  eresult?: number;
  leaderboard_entry_count?: number;
  score_changed?: boolean;
  global_rank_previous?: number;
  global_rank_new?: number;
}

export interface CMsgClientLBSSetUGC {
  app_id?: number;
  leaderboard_id?: number;
  ugc_id?: bigint;
}

export interface CMsgClientLBSSetUGCResponse {
  eresult?: number;
}

export interface CMsgClientLicenseList {
  eresult?: number;
  licenses?: CMsgClientLicenseList.License[];
}

export namespace CMsgClientLicenseList {
  export interface License {
    package_id?: number;
    time_created?: number;
    time_next_process?: number;
    minute_limit?: number;
    minutes_used?: number;
    payment_method?: number;
    flags?: number;
    purchase_country_code?: string;
    license_type?: number;
    territory_code?: number;
    change_number?: number;
    owner_id?: number;
    initial_period?: number;
    initial_time_unit?: number;
    renewal_period?: number;
    renewal_time_unit?: number;
    access_token?: bigint;
    master_package_id?: number;
  }
}

export interface CMsgClientLoggedOff {
  eresult?: number;
}

export type CMsgClientLogOff = Record<string, never>;

export interface CMsgClientLogon {
  protocol_version?: number;
  deprecated_obfustucated_private_ip?: number;
  cell_id?: number;
  last_session_id?: number;
  client_package_version?: number;
  client_language?: string;
  client_os_type?: number;
  should_remember_password?: boolean;
  wine_version?: string;
  deprecated_10?: number;
  obfuscated_private_ip?: CMsgIPAddress;
  deprecated_public_ip?: number;
  qos_level?: number;
  client_supplied_steam_id?: bigint;
  public_ip?: CMsgIPAddress;
  machine_id?: Buffer;
  launcher_type?: number;
  ui_mode?: number;
  chat_mode?: number;
  steam2_auth_ticket?: Buffer;
  email_address?: string;
  rtime32_account_creation?: number;
  account_name?: string;
  password?: string;
  game_server_token?: string;
  login_key?: string;
  was_converted_deprecated_msg?: boolean;
  anon_user_target_account_name?: string;
  resolved_user_steam_id?: bigint;
  eresult_sentryfile?: number;
  sha_sentryfile?: Buffer;
  auth_code?: string;
  otp_type?: number;
  otp_value?: number;
  otp_identifier?: string;
  steam2_ticket_request?: boolean;
  sony_psn_ticket?: Buffer;
  sony_psn_service_id?: string;
  create_new_psn_linked_account_if_needed?: boolean;
  sony_psn_name?: string;
  game_server_app_id?: number;
  steamguard_dont_remember_computer?: boolean;
  machine_name?: string;
  machine_name_userchosen?: string;
  country_override?: string;
  client_instance_id?: bigint;
  two_factor_code?: string;
  supports_rate_limit_response?: boolean;
  web_logon_nonce?: string;
  priority_reason?: number;
  embedded_client_secret?: CMsgClientSecret;
  disable_partner_autogrants?: boolean;
  access_token?: string;
  is_chrome_os?: boolean;
  gaming_device_type?: number;
}

export interface CMsgClientLogOnResponse {
  eresult?: number;
  legacy_out_of_game_heartbeat_seconds?: number;
  heartbeat_seconds?: number;
  deprecated_public_ip?: number;
  rtime32_server_time?: number;
  account_flags?: number;
  cell_id?: number;
  email_domain?: string;
  steam2_ticket?: Buffer;
  eresult_extended?: number;
  cell_id_ping_threshold?: number;
  deprecated_use_pics?: boolean;
  vanity_url?: string;
  public_ip?: CMsgIPAddress;
  user_country?: string;
  client_supplied_steamid?: bigint;
  ip_country_code?: string;
  parental_settings?: Buffer;
  parental_setting_signature?: Buffer;
  count_loginfailures_to_migrate?: number;
  count_disconnects_to_migrate?: number;
  ogs_data_report_time_window?: number;
  client_instance_id?: bigint;
  force_client_update_check?: boolean;
  agreement_session_url?: string;
  token_id?: bigint;
  family_group_id?: bigint;
  login_credential_type?: number;
}

export interface CMsgClientManageFriendsGroup {
  groupid?: number;
  groupname?: string;
  steamid_friends_added?: bigint[];
  steamid_friends_removed?: bigint[];
}

export interface CMsgClientManageFriendsGroupResponse {
  eresult?: number;
}

export interface CMsgClientMMSCreateLobby {
  app_id?: number;
  max_members?: number;
  lobby_type?: number;
  lobby_flags?: number;
  cell_id?: number;
  deprecated_public_ip?: number;
  metadata_kv?: Buffer;
  persona_name_owner?: string;
  public_ip?: CMsgIPAddress;
  network_ping_location?: string;
  metadata?: MMSKeyValuePair[];
}

export interface CMsgClientMMSCreateLobbyResponse {
  app_id?: number;
  steam_id_lobby?: bigint;
  eresult?: number;
}

export interface CMsgClientMMSGetLobbyData {
  app_id?: number;
  steam_id_lobby?: bigint;
}

export interface CMsgClientMMSGetLobbyList {
  app_id?: number;
  num_lobbies_requested?: number;
  cell_id?: number;
  deprecated_public_ip?: number;
  filters?: CMsgClientMMSGetLobbyList.Filter[];
  public_ip?: CMsgIPAddress;
  network_ping_location?: string;
}

export namespace CMsgClientMMSGetLobbyList {
  export interface Filter {
    key?: string;
    value?: string;
    comparision?: number;
    filter_type?: number;
  }
}

export interface CMsgClientMMSGetLobbyListResponse {
  app_id?: number;
  eresult?: number;
  lobbies?: CMsgClientMMSGetLobbyListResponse.Lobby[];
}

export namespace CMsgClientMMSGetLobbyListResponse {
  export interface Lobby {
    steam_id?: bigint;
    max_members?: number;
    lobby_type?: number;
    lobby_flags?: number;
    metadata_kv?: Buffer;
    num_members?: number;
    distance?: number;
    weight?: bigint;
    ping?: number;
    missing_ping?: number;
    metadata?: MMSKeyValuePair[];
  }
}

export interface CMsgClientMMSGetLobbyStatus {
  app_id?: number;
  steam_id_lobby?: bigint;
  claim_membership?: boolean;
  claim_ownership?: boolean;
}

export interface CMsgClientMMSGetLobbyStatusResponse {
  app_id?: number;
  steam_id_lobby?: bigint;
  lobby_status?: Enums.EMMSLobbyStatus;
}

export interface CMsgClientMMSInviteToLobby {
  app_id?: number;
  steam_id_lobby?: bigint;
  steam_id_user_invited?: bigint;
}

export interface CMsgClientMMSJoinLobby {
  app_id?: number;
  steam_id_lobby?: bigint;
  persona_name?: string;
  network_ping_location?: string;
  cell_id?: number;
}

export interface CMsgClientMMSJoinLobbyResponse {
  app_id?: number;
  steam_id_lobby?: bigint;
  chat_room_enter_response?: number;
  max_members?: number;
  lobby_type?: number;
  lobby_flags?: number;
  steam_id_owner?: bigint;
  metadata_kv?: Buffer;
  members?: CMsgClientMMSJoinLobbyResponse.Member[];
  metadata?: MMSKeyValuePair[];
}

export namespace CMsgClientMMSJoinLobbyResponse {
  export interface Member {
    steam_id?: bigint;
    persona_name?: string;
    metadata_kv?: Buffer;
    metadata?: MMSKeyValuePair[];
  }
}

export interface CMsgClientMMSLeaveLobby {
  app_id?: number;
  steam_id_lobby?: bigint;
}

export interface CMsgClientMMSLeaveLobbyResponse {
  app_id?: number;
  steam_id_lobby?: bigint;
  eresult?: number;
}

export interface CMsgClientMMSLobbyChatMsg {
  app_id?: number;
  steam_id_lobby?: bigint;
  steam_id_sender?: bigint;
  lobby_message?: Buffer;
}

export interface CMsgClientMMSLobbyData {
  app_id?: number;
  steam_id_lobby?: bigint;
  num_members?: number;
  max_members?: number;
  lobby_type?: number;
  lobby_flags?: number;
  steam_id_owner?: bigint;
  metadata_kv?: Buffer;
  members?: CMsgClientMMSLobbyData.Member[];
  lobby_cellid?: number;
  owner_should_accept_changes?: boolean;
  metadata?: MMSKeyValuePair[];
}

export namespace CMsgClientMMSLobbyData {
  export interface Member {
    steam_id?: bigint;
    persona_name?: string;
    metadata_kv?: Buffer;
    ping_data?: string;
    metadata?: MMSKeyValuePair[];
  }
}

export interface CMsgClientMMSLobbyGameServerSet {
  app_id?: number;
  steam_id_lobby?: bigint;
  deprecated_game_server_ip?: number;
  game_server_port?: number;
  game_server_steam_id?: bigint;
  game_server_ip?: CMsgIPAddress;
}

export interface CMsgClientMMSSendLobbyChatMsg {
  app_id?: number;
  steam_id_lobby?: bigint;
  steam_id_target?: bigint;
  lobby_message?: Buffer;
}

export interface CMsgClientMMSSetLobbyData {
  app_id?: number;
  steam_id_lobby?: bigint;
  steam_id_member?: bigint;
  max_members?: number;
  lobby_type?: number;
  lobby_flags?: number;
  metadata_kv?: Buffer;
  network_ping_location?: string;
  metadata?: MMSKeyValuePair[];
}

export interface CMsgClientMMSSetLobbyDataResponse {
  app_id?: number;
  steam_id_lobby?: bigint;
  eresult?: number;
}

export interface CMsgClientMMSSetLobbyGameServer {
  app_id?: number;
  steam_id_lobby?: bigint;
  deprecated_game_server_ip?: number;
  game_server_port?: number;
  game_server_steam_id?: bigint;
  game_server_ip?: CMsgIPAddress;
  network_ping_location?: string;
}

export interface CMsgClientMMSSetLobbyLinked {
  app_id?: number;
  steam_id_lobby?: bigint;
  steam_id_lobby2?: bigint;
}

export interface CMsgClientMMSSetLobbyOwner {
  app_id?: number;
  steam_id_lobby?: bigint;
  steam_id_new_owner?: bigint;
}

export interface CMsgClientMMSSetLobbyOwnerResponse {
  app_id?: number;
  steam_id_lobby?: bigint;
  eresult?: number;
}

export interface CMsgClientMMSSetRatelimitPolicyOnClient {
  app_id?: number;
  enable_rate_limits?: boolean;
  seconds_per_message?: number;
  milliseconds_per_data_update?: number;
}

export interface CMsgClientMMSUserJoinedLobby {
  app_id?: number;
  steam_id_lobby?: bigint;
  steam_id_user?: bigint;
  persona_name?: string;
}

export interface CMsgClientMMSUserLeftLobby {
  app_id?: number;
  steam_id_lobby?: bigint;
  steam_id_user?: bigint;
  persona_name?: string;
}

export interface CMsgClientNetworkingCertReply {
  cert?: Buffer;
  ca_key_id?: bigint;
  ca_signature?: Buffer;
}

export interface CMsgClientNetworkingCertRequest {
  key_data?: Buffer;
  app_id?: number;
}

export interface CMsgClientNetworkingMobileCertReply {
  encoded_cert?: string;
}

export interface CMsgClientNetworkingMobileCertRequest {
  app_id?: number;
}

export interface CMsgClientNewLoginKey {
  unique_id?: number;
  login_key?: string;
}

export interface CMsgClientNewLoginKeyAccepted {
  unique_id?: number;
}

export interface CMsgClientOfflineMessageNotification {
  offline_messages?: number;
  friends_with_offline_messages?: number[];
}

export interface CMsgClientOGSReportBug {
  sessionid?: bigint;
  bugtext?: string;
  screenshot?: Buffer;
}

export interface CMsgClientOGSReportString {
  accumulated?: boolean;
  sessionid?: bigint;
  severity?: number;
  formatter?: string;
  varargs?: Buffer;
}

export interface CMsgClientP2PConnectionFailInfo {
  steam_id_dest?: bigint;
  steam_id_src?: bigint;
  app_id?: number;
  ep2p_session_error?: number;
  connection_id_dest?: bigint;
  close_reason?: number;
  close_message?: string;
}

export interface CMsgClientP2PConnectionInfo {
  steam_id_dest?: bigint;
  steam_id_src?: bigint;
  app_id?: number;
  candidate?: Buffer;
  legacy_connection_id_src?: bigint;
  rendezvous?: Buffer;
  app_id_secondary?: number;
}

export interface CMsgClientPeerChunkRequest {
  app_id?: number;
  depot_id?: number;
  sha?: Buffer;
  access_token?: bigint;
}

export interface CMsgClientPeerChunkResponse {
  result?: number;
  app_id?: number;
  depot_id?: number;
  sha?: Buffer;
  encrypted?: boolean;
  compressed?: boolean;
  chunk_data?: Buffer;
}

export interface CMsgClientPendingGameLaunch {
  app_id?: number;
}

export interface CMsgClientPendingGameLaunchResponse {
  eresult?: number;
  app_id?: number;
  envkey?: string;
}

export interface CMsgClientPersonaState {
  status_flags?: number;
  friends?: CMsgClientPersonaState.Friend[];
}

export namespace CMsgClientPersonaState {
  export interface Friend {
    friendid?: bigint;
    persona_state?: number;
    game_played_app_id?: number;
    game_server_ip?: number;
    game_server_port?: number;
    persona_state_flags?: number;
    online_session_instances?: number;
    persona_set_by_user?: boolean;
    player_name?: string;
    query_port?: number;
    steamid_source?: bigint;
    avatar_hash?: Buffer;
    last_logoff?: number;
    last_logon?: number;
    last_seen_online?: number;
    clan_rank?: number;
    game_name?: string;
    gameid?: bigint;
    game_data_blob?: Buffer;
    clan_data?: CMsgClientPersonaState.Friend.ClanData;
    clan_tag?: string;
    rich_presence?: CMsgClientPersonaState.Friend.KV[];
    broadcast_id?: bigint;
    game_lobby_id?: bigint;
    watching_broadcast_accountid?: number;
    watching_broadcast_appid?: number;
    watching_broadcast_viewers?: number;
    watching_broadcast_title?: string;
    is_community_banned?: boolean;
    player_name_pending_review?: boolean;
    avatar_pending_review?: boolean;
    on_steam_deck?: boolean;
    other_game_data?: CMsgClientPersonaState.Friend.OtherGameData[];
    gaming_device_type?: number;
  }

  export namespace Friend {
    export interface ClanData {
      ogg_app_id?: number;
      chat_group_id?: bigint;
    }

    export interface KV {
      key?: string;
      value?: string;
    }

    export interface OtherGameData {
      gameid?: bigint;
      rich_presence?: CMsgClientPersonaState.Friend.KV[];
    }
  }
}

export interface CMsgClientPICSAccessTokenRequest {
  packageids?: number[];
  appids?: number[];
}

export interface CMsgClientPICSAccessTokenResponse {
  package_access_tokens?: CMsgClientPICSAccessTokenResponse.PackageToken[];
  package_denied_tokens?: number[];
  app_access_tokens?: CMsgClientPICSAccessTokenResponse.AppToken[];
  app_denied_tokens?: number[];
}

export namespace CMsgClientPICSAccessTokenResponse {
  export interface PackageToken {
    packageid?: number;
    access_token?: bigint;
  }

  export interface AppToken {
    appid?: number;
    access_token?: bigint;
  }
}

export interface CMsgClientPICSChangesSinceRequest {
  since_change_number?: number;
  send_app_info_changes?: boolean;
  send_package_info_changes?: boolean;
  num_app_info_cached?: number;
  num_package_info_cached?: number;
}

export interface CMsgClientPICSChangesSinceResponse {
  current_change_number?: number;
  since_change_number?: number;
  force_full_update?: boolean;
  package_changes?: CMsgClientPICSChangesSinceResponse.PackageChange[];
  app_changes?: CMsgClientPICSChangesSinceResponse.AppChange[];
  force_full_app_update?: boolean;
  force_full_package_update?: boolean;
}

export namespace CMsgClientPICSChangesSinceResponse {
  export interface PackageChange {
    packageid?: number;
    change_number?: number;
    needs_token?: boolean;
  }

  export interface AppChange {
    appid?: number;
    change_number?: number;
    needs_token?: boolean;
  }
}

export interface CMsgClientPICSPrivateBetaRequest {
  appid?: number;
  access_token?: bigint;
  beta_name?: string;
  password_hash?: Buffer;
}

export interface CMsgClientPICSPrivateBetaResponse {
  eresult?: number;
  depot_section?: Buffer;
}

export interface CMsgClientPICSProductInfoRequest {
  packages?: CMsgClientPICSProductInfoRequest.PackageInfo[];
  apps?: CMsgClientPICSProductInfoRequest.AppInfo[];
  meta_data_only?: boolean;
  num_prev_failed?: number;
  OBSOLETE_supports_package_tokens?: number;
  sequence_number?: number;
  single_response?: boolean;
}

export namespace CMsgClientPICSProductInfoRequest {
  export interface AppInfo {
    appid?: number;
    access_token?: bigint;
    only_public_obsolete?: boolean;
  }

  export interface PackageInfo {
    packageid?: number;
    access_token?: bigint;
  }
}

export interface CMsgClientPICSProductInfoResponse {
  apps?: CMsgClientPICSProductInfoResponse.AppInfo[];
  unknown_appids?: number[];
  packages?: CMsgClientPICSProductInfoResponse.PackageInfo[];
  unknown_packageids?: number[];
  meta_data_only?: boolean;
  response_pending?: boolean;
  http_min_size?: number;
  http_host?: string;
}

export namespace CMsgClientPICSProductInfoResponse {
  export interface AppInfo {
    appid?: number;
    change_number?: number;
    missing_token?: boolean;
    sha?: Buffer;
    buffer?: Buffer;
    only_public?: boolean;
    size?: number;
  }

  export interface PackageInfo {
    packageid?: number;
    change_number?: number;
    missing_token?: boolean;
    sha?: Buffer;
    buffer?: Buffer;
    size?: number;
  }
}

export interface CMsgClientPlayerNicknameList {
  removal?: boolean;
  incremental?: boolean;
  nicknames?: CMsgClientPlayerNicknameList.PlayerNickname[];
}

export namespace CMsgClientPlayerNicknameList {
  export interface PlayerNickname {
    steamid?: bigint;
    nickname?: string;
  }
}

export interface CMsgClientPlayingSessionState {
  playing_blocked?: boolean;
  playing_app?: number;
}

export interface CMsgClientPurchaseResponse {
  eresult?: number;
  purchase_result_details?: number;
  purchase_receipt_info?: Buffer;
}

export interface CMsgClientPurchaseWithMachineID {
  package_id?: number;
  machine_info?: Buffer;
}

export interface CMsgClientRedeemGuestPass {
  guest_pass_id?: bigint;
}

export interface CMsgClientRedeemGuestPassResponse {
  eresult?: number;
  package_id?: number;
  must_own_appid?: number;
}

export interface CMsgClientRegisterAuthTicketWithCM {
  protocol_version?: number;
  ticket?: Buffer;
  client_instance_id?: bigint;
}

export interface CMsgClientRegisterKey {
  key?: string;
}

export interface CMsgClientRegisterOEMMachine {
  oem_register_file?: Buffer;
}

export interface CMsgClientRegisterOEMMachineResponse {
  eresult?: number;
}

export interface CMsgClientRemoveFriend {
  friendid?: bigint;
}

export interface CMsgClientRemoveFriendFromGroup {
  groupid?: number;
  steamiduser?: bigint;
}

export interface CMsgClientRemoveFriendFromGroupResponse {
  eresult?: number;
}

export interface CMsgClientReportOverlayDetourFailure {
  failure_strings?: string[];
}

export type CMsgClientRequestCommentNotifications = Record<string, never>;

export interface CMsgClientRequestedClientStats {
  stats_to_send?: CMsgClientRequestedClientStats.StatsToSend[];
}

export namespace CMsgClientRequestedClientStats {
  export interface StatsToSend {
    client_stat?: number;
    stat_aggregate_method?: number;
  }
}

export interface CMsgClientRequestEncryptedAppTicket {
  app_id?: number;
  userdata?: Buffer;
}

export interface CMsgClientRequestEncryptedAppTicketResponse {
  app_id?: number;
  eresult?: number;
  encrypted_app_ticket?: EncryptedAppTicket;
}

export interface CMsgClientRequestForgottenPasswordEmail {
  account_name?: string;
  password_tried?: string;
}

export interface CMsgClientRequestForgottenPasswordEmailResponse {
  eResult?: number;
  use_secret_question?: boolean;
}

export interface CMsgClientRequestFreeLicense {
  appids?: number[];
}

export interface CMsgClientRequestFreeLicenseResponse {
  eresult?: number;
  granted_packageids?: number[];
  granted_appids?: number[];
}

export interface CMsgClientRequestFriendData {
  persona_state_requested?: number;
  friends?: bigint[];
}

export type CMsgClientRequestItemAnnouncements = Record<string, never>;

export type CMsgClientRequestOfflineMessageCount = Record<string, never>;

export interface CMsgClientRequestWebAPIAuthenticateUserNonce {
  token_type?: number;
}

export interface CMsgClientRequestWebAPIAuthenticateUserNonceResponse {
  eresult?: number;
  webapi_authenticate_user_nonce?: string;
  token_type?: number;
}

export interface CMsgClientRichPresenceInfo {
  rich_presence?: CMsgClientRichPresenceInfo.RichPresence[];
}

export namespace CMsgClientRichPresenceInfo {
  export interface KV {
    key?: string;
    value?: string;
  }

  export interface RichPresence {
    steamid_user?: bigint;
    rich_presense?: CMsgClientRichPresenceInfo.KV[];
  }
}

export interface CMsgClientRichPresenceRequest {
  steamid_request?: bigint[];
}

export interface CMsgClientRichPresenceUpload {
  rich_presence_kv?: Buffer;
  steamid_broadcast?: bigint[];
}

export type CMsgClientScreenshotsChanged = Record<string, never>;

export interface CMsgClientSecret {
  version?: number;
  appid?: number;
  deviceid?: number;
  nonce?: bigint;
  hmac?: Buffer;
}

export type CMsgClientSentLogs = Record<string, never>;

export interface CMsgClientServersAvailable {
  server_types_available?: CMsgClientServersAvailable.Server_Types_Available[];
  server_type_for_auth_services?: number;
}

export namespace CMsgClientServersAvailable {
  export interface Server_Types_Available {
    server?: number;
    changed?: boolean;
  }
}

export interface CMsgClientServerTimestampRequest {
  client_request_timestamp?: bigint;
}

export interface CMsgClientServerTimestampResponse {
  client_request_timestamp?: bigint;
  server_timestamp_ms?: bigint;
}

export interface CMsgClientServiceCall {
  sysid_routing?: Buffer;
  call_handle?: number;
  module_crc?: number;
  module_hash?: Buffer;
  function_id?: number;
  cub_output_max?: number;
  flags?: number;
  callparameter?: Buffer;
  ping_only?: boolean;
  max_outstanding_calls?: number;
  app_id?: number;
}

export interface CMsgClientServiceCallResponse {
  sysid_routing?: Buffer;
  call_handle?: number;
  module_crc?: number;
  module_hash?: Buffer;
  ecallresult?: number;
  result_content?: Buffer;
  os_version_info?: Buffer;
  system_info?: Buffer;
  load_address?: bigint;
  exception_record?: Buffer;
  portable_os_version_info?: Buffer;
  portable_system_info?: Buffer;
  was_converted?: boolean;
  internal_result?: number;
  current_count?: number;
  last_call_handle?: number;
  last_call_module_crc?: number;
  last_call_sysid_routing?: Buffer;
  last_ecallresult?: number;
  last_callissue_delta?: number;
  last_callcomplete_delta?: number;
}

export interface CMsgClientServiceMethodLegacy {
  method_name?: string;
  serialized_method?: Buffer;
  is_notification?: boolean;
}

export interface CMsgClientServiceMethodLegacyResponse {
  method_name?: string;
  serialized_method_response?: Buffer;
}

export interface CMsgClientServiceModule {
  module_crc?: number;
  module_hash?: Buffer;
  module_content?: Buffer;
}

export interface CMsgClientSessionToken {
  token?: bigint;
}

export interface CMsgClientSetClientAppUpdateState {
  appid?: number;
  update?: boolean;
}

export interface CMsgClientSetClientAppUpdateStateResponse {
  result?: number;
}

export interface CMsgClientSetPlayerNickname {
  steamid?: bigint;
  nickname?: string;
}

export interface CMsgClientSetPlayerNicknameResponse {
  eresult?: number;
}

export interface CMsgClientSettings {
  no_save_personal_info?: boolean;
  preferred_monitor?: string;
  steam_cef_gpu_blocklist_disabled?: boolean;
  bigpicture_windowed?: boolean;
  display_name?: string;
  is_external_display?: boolean;
  steam_os_underscan_level?: number;
  steam_os_underscan_enabled?: boolean;
  min_scale_factor?: number;
  max_scale_factor?: number;
  auto_scale_factor?: number;
  small_mode?: boolean;
  skip_steamvr_install_dialog?: boolean;
  always_show_user_chooser?: boolean;
  os_version_unsupported?: boolean;
  show_family_sharing_notifications?: boolean;
  show_copy_count_in_library?: boolean;
  overlay_fps_counter_corner?: number;
  overlay_fps_counter_high_contrast?: boolean;
  overlay_key?: CMsgHotkey;
  screenshot_key?: CMsgHotkey;
  enable_overlay?: boolean;
  enable_screenshot_notification?: boolean;
  enable_screenshot_sound?: boolean;
  save_uncompressed_screenshots?: boolean;
  screenshots_path?: string;
  default_ping_rate?: number;
  server_ping_rate?: number;
  steam_networking_share_ip?: number;
  web_browser_home?: string;
  voice_mic_device_name?: string;
  voice_mic_input_gain?: number;
  voice_speaker_output_gain?: number;
  voice_push_to_talk_setting?: number;
  voice_push_to_talk_key?: CMsgHotkey;
  overlay_toolbar_list_view?: boolean;
  always_use_gamepadui_overlay?: boolean;
  overlay_tabs?: string;
  overlay_scale_interface?: boolean;
  overlay_restore_browser_tabs?: boolean;
  enable_avif_screenshots?: boolean;
  overlay_fps_counter_detail_level?: number;
  overlay_fps_counter_saturation_factor?: number;
  overlay_fps_counter_bgopacity?: number;
  overlay_fps_counter_scale_factor?: number;
  overlay_fps_counter_key?: CMsgHotkey;
  overlay_fps_counter_fps_graph?: boolean;
  overlay_fps_counter_cpu_graph?: boolean;
  overlay_fps_counter_allow_km_driver?: boolean;
  achievement_notification_toast?: boolean;
  achievement_notification_sound?: boolean;
  controllerconnect_notification_toast?: boolean;
  controllerconnect_notification_sound?: boolean;
  controller_low_battery_notification_toast?: boolean;
  controller_low_battery_notification_sound?: boolean;
  logged_in_as_user_notification_toast?: boolean;
  logged_in_as_user_notification_sound?: boolean;
  smooth_scroll_webviews?: boolean;
  enable_gpu_accelerated_webviews?: boolean;
  enable_hardware_video_decoding?: boolean;
  run_at_startup?: boolean;
  enable_dpi_scaling?: boolean;
  enable_marketing_messages?: boolean;
  start_in_big_picture_mode?: boolean;
  jumplist_flags?: number;
  enable_ui_sounds?: boolean;
  enable_gamescope_composer?: boolean;
  enable_gamescope_composer_vr?: boolean;
  show_switch_to_desktop_at_login?: boolean;
  enable_steamrtarm64_client?: boolean;
  account_has_logged_in?: boolean;
  disable_all_toasts?: boolean;
  disable_toasts_in_game?: boolean;
  play_sound_on_toast?: boolean;
  library_display_size?: number;
  library_whats_new_show_only_product_updates?: boolean;
  show_store_content_on_home?: boolean;
  start_page?: string;
  library_low_bandwidth_mode?: boolean;
  library_low_perf_mode?: boolean;
  library_disable_community_content?: boolean;
  library_display_icon_in_game_list?: boolean;
  ready_to_play_includes_streaming?: boolean;
  show_steam_deck_info?: boolean;
  library_home_big_art?: boolean;
  enable_shader_precache?: boolean;
  enable_shader_background_processing?: boolean;
  shader_precached_size?: bigint;
  needs_steam_service_repair?: boolean;
  download_peer_content?: number;
  download_rate_bits_per_s?: boolean;
  restrict_auto_updates?: boolean;
  restrict_auto_updates_start?: number;
  restrict_auto_updates_end?: number;
  download_region?: number;
  download_while_app_running?: boolean;
  download_throttle_while_streaming?: boolean;
  download_throttle_rate?: number;
  default_app_update_behavior?: number;
  cloud_enabled?: boolean;
  show_screenshot_manager?: boolean;
  music_volume?: number;
  music_pause_on_app_start?: boolean;
  music_pause_on_voice_chat?: boolean;
  music_download_high_quality?: boolean;
  broadcast_permissions?: Enums.EBroadcastPermission;
  broadcast_output_width?: number;
  broadcast_output_height?: number;
  broadcast_bitrate?: number;
  broadcast_encoding_option?: Enums.EBroadcastEncoderSetting;
  broadcast_record_all_video?: boolean;
  broadcast_record_all_audio?: boolean;
  broadcast_record_microphone?: boolean;
  broadcast_show_upload_stats?: boolean;
  broadcast_show_live_reminder?: boolean;
  broadcast_chat_corner?: number;
  gamestream_hardware_video_encode?: boolean;
  gamestream_enable_video_h265?: boolean;
  steam_input_configurator_error_msg_enable?: boolean;
  controller_guide_button_focus_steam?: boolean;
  controller_ps_support?: number;
  controller_xbox_support?: boolean;
  controller_xbox_driver?: boolean;
  controller_switch_support?: boolean;
  controller_generic_support?: boolean;
  controller_power_off_timeout?: number;
  turn_off_controller_on_exit?: boolean;
  controller_combine_nintendo_joycons?: boolean;
  controller_enable_chord?: boolean;
  controller_poll_rate?: boolean;
  controller_siapi_config_author_mode?: boolean;
  controller_show_ibex_tour?: boolean;
  controller_chat_radial_menu_option_0?: string;
  controller_chat_radial_menu_option_1?: string;
  controller_chat_radial_menu_option_2?: string;
  controller_chat_radial_menu_option_3?: string;
  controller_chat_radial_menu_option_4?: string;
  controller_chat_radial_menu_option_5?: string;
  controller_chat_radial_menu_option_6?: string;
  controller_chat_radial_menu_option_7?: string;
  startup_movie_id?: bigint;
  startup_movie_local_path?: string;
  startup_movie_shuffle?: boolean;
  startup_movie_used_for_resume?: boolean;
  screensaver_current_id?: string;
  screensaver_settings?: string;
  screensaver_while_ingame?: boolean;
  game_notes_enable_spellcheck?: boolean;
  screenshot_items_per_row?: number;
  gamerecording_background_path?: string;
  gamerecording_background_max_keep?: string;
  gamerecording_background_time_resolution?: number;
  gamerecording_background_mk?: CMsgHotkey;
  gamerecording_background_tg?: CMsgHotkey;
  gamerecording_background_a_m?: boolean;
  gamerecording_video_bitrate?: string;
  gamerecording_background_mode?: Enums.EGRMode;
  gamerecording_background_audio?: Enums.EGRAudio;
  gamerecording_max_fps?: number;
  gamerecording_hotkey_ic?: CMsgHotkey;
  gamerecording_ic_seconds?: number;
  gamerecording_export_limit_type?: Enums.EGRExportLimitType;
  gamerecording_export_limit_size_mb?: number;
  gamerecording_export_limit_bitrate?: number;
  gamerecording_export_limit_width?: number;
  gamerecording_export_limit_height?: number;
  gamerecording_export_limit_frame_rate?: number;
  gamerecording_export_directory?: string;
  gamerecording_export_codec?: Enums.EExportCodec;
  gamerecording_video_maxheight?: number;
  gamerecording_force_mic_mono?: boolean;
  gamerecording_automatic_gain_control?: boolean;
  show_timestamps_in_console?: boolean;
  override_browser_composer_mode?: number;
  cef_remote_debugging_enabled?: boolean;
  force_deck_perf_tab?: boolean;
  force_fake_mandatory_update?: boolean;
  hdr_compat_testing?: boolean;
  developer_mode_enabled?: boolean;
  show_advanced_update_channels?: boolean;
  browserview_underlays_allowed?: boolean;
  gamescope_hdr_visualization?: Enums.EHDRVisualization;
  gamescope_app_target_framerate?: number;
  gamescope_enable_app_target_framerate?: boolean;
  gamescope_disable_framelimit?: boolean;
  gamescope_display_refresh_rate?: number;
  gamescope_use_game_refresh_rate_in_steam?: boolean;
  gamescope_disable_mura_correction?: boolean;
  gamescope_include_steamui_in_screenshots?: boolean;
  gamescope_allow_tearing?: boolean;
  gamescope_composite_debug?: boolean;
  gamescope_force_composite?: boolean;
  gamescope_game_resolution_global?: string;
  gamescope_guide_hotkey?: CMsgHotkey;
  gamescope_qam_hotkey?: CMsgHotkey;
  gamescope_hdr_enabled?: boolean;
  gamescope_native_external_res_in_steam?: boolean;
  steamos_status_led_brightness?: number;
  steamos_tdp_limit_enabled?: boolean;
  steamos_tdp_limit?: number;
  steamos_cec_enabled?: boolean;
  steamos_cec_wake_on_resume?: boolean;
  steamos_wifi_debug?: boolean;
  steamos_wifi_force_wpa_supplicant?: boolean;
  steamos_magnifier_scale?: number;
  steamos_manual_gpu_clock_enabled?: boolean;
  steamos_manual_gpu_clock_hz?: number;
  steamos_platform_performance_profile?: string;
  steamos_charge_limit_enabled?: boolean;
  steamos_charge_limit?: number;
  steamos_charge_limit_devmode?: boolean;
  steamos_system_tracing_enabled?: boolean;
  steamos_vrs_enabled?: boolean;
  steamos_separate_led_colors?: boolean;
  steamos_wifi_reload_wifi_driver_on_sleep?: boolean;
  steamos_wifi_power_management_enabled?: boolean;
  steamos_cec_control?: boolean;
  steamos_cec_suspend_tv?: boolean;
  steamos_cec_suspend_device?: boolean;
  steamos_cec_wake_tv?: boolean;
  steamos_cec_wake_device?: boolean;
  steamos_ec_logging_enabled?: boolean;
  setting_validation_bool?: boolean;
  setting_validation_enum?: Enums.EHDRVisualization;
  setting_validation_int32?: number;
  setting_validation_uint32?: number;
  setting_validation_uint64?: bigint;
  setting_validation_float?: number;
  setting_validation_string?: string;
  setting_validation_hotkey?: CMsgHotkey;
  system_bluetooth_enabled?: boolean;
  hardware_updater_enabled?: boolean;
  system_idle_suspend_battery_sec?: number;
  system_idle_suspend_ac_sec?: number;
  system_enable_low_power_downloads?: boolean;
  system_allow_battery_low_power_downloads?: boolean;
  system_idle_screensaver_battery_sec?: number;
  system_idle_screensaver_ac_sec?: number;
  vr_show_perf_graph_in_hmd?: boolean;
  vr_launch_programs_hidden?: string;
  accessibility_debug_visualizer?: boolean;
  accessibility_screen_reader_enabled?: boolean;
  accessibility_screen_reader_rate?: number;
  accessibility_screen_reader_pitch?: number;
  accessibility_screen_reader_volume?: number;
  accessibility_high_contrast_mode?: boolean;
  accessibility_reduce_motion?: boolean;
  accessibility_minimum_font_size?: number;
  accessibility_color_filter_name?: string;
  accessibility_desktop_ui_scale?: number;
  accessibility_screen_reader_locale?: string;
  accessibility_mono_audio?: boolean;
  remote_play_wifi_ap_enabled?: boolean;
  remote_play_wifi_ap_channel_5ghz?: number;
  remote_play_wifi_ap_channel_6ghz?: number;
  remote_play_wifi_ap_channel_width?: number;
  remote_play_wifi_ap_hotspot_mode?: boolean;
  remote_play_wifi_ap_hotspot_ssid?: string;
  remote_play_wifi_ap_hotspot_password?: string;
  remote_play_wifi_ap_hotspot_routing?: string;
  remote_play_wifi_ap_show_advanced?: boolean;
  remote_play_wifi_ap_paired_ssid?: string;
  skip_steamframe_pairing_dialog?: boolean;
  skip_steamframe_troubleshooting_dialog?: boolean;
  skip_steamframe_airplane_dialog?: boolean;
  remote_play_wifi_ap_plan_channel_override?: string;
  oobe_completed?: boolean;
  oobe_test_mode_enabled?: boolean;
  force_oobe?: boolean;
  oobe_stage_2_completed?: boolean;
  oobe_stage_2_test_mode_enabled?: boolean;
  force_stage_2_oobe?: boolean;
  compat_show_all_tools?: boolean;
}

export interface CMsgClientShaderHitCache {
  entries?: CMsgClientShaderHitCacheEntry[];
}

export interface CMsgClientShaderHitCacheEntry {
  key_sha?: Buffer;
  code_sha?: Buffer;
  time_last_reported?: bigint;
}

export interface CMsgClientSharedLibraryLockStatus {
  locked_library?: CMsgClientSharedLibraryLockStatus.LockedLibrary[];
  own_library_locked_by?: number;
}

export namespace CMsgClientSharedLibraryLockStatus {
  export interface LockedLibrary {
    owner_id?: number;
    locked_by?: number;
  }
}

export interface CMsgClientSharedLibraryStopPlaying {
  seconds_left?: number;
  stop_apps?: CMsgClientSharedLibraryStopPlaying.StopApp[];
}

export namespace CMsgClientSharedLibraryStopPlaying {
  export interface StopApp {
    app_id?: number;
    owner_id?: number;
  }
}

export interface CMsgClientSiteInfo {
  site_id?: bigint;
  site_name?: string;
  allow_cached_credentials?: boolean;
}

export interface CMsgClientSiteLicenseCheckout {
  appid?: number;
}

export interface CMsgClientSiteLicenseCheckoutResponse {
  eresult?: number;
}

export interface CMsgClientSiteLicenseGetAvailableSeats {
  appid?: number;
}

export interface CMsgClientSiteLicenseGetAvailableSeatsResponse {
  eresult?: number;
  seats?: number;
}

export type CMsgClientSiteLicenseGetContentCacheInfo = Record<string, never>;

export interface CMsgClientSiteLicenseGetContentCacheInfoResponse {
  use_cache?: boolean;
  ipv4_address?: number;
  port_number?: number;
  p2p_group?: number;
  ip_address?: string;
}

export interface CMsgClientStartPeerContentServer {
  steamid?: bigint;
  client_remote_id?: bigint;
  app_id?: number;
  current_build_id?: number;
}

export interface CMsgClientStartPeerContentServerResponse {
  result?: number;
  server_port?: number;
  installed_depots?: number[];
  access_token?: bigint;
}

export interface CMsgClientStat2 {
  stat_detail?: CMsgClientStat2.StatDetail[];
}

export namespace CMsgClientStat2 {
  export interface StatDetail {
    client_stat?: number;
    ll_value?: bigint;
    time_of_day?: number;
    cell_id?: number;
    depot_id?: number;
    app_id?: number;
  }
}

export interface CMsgClientStatsUpdated {
  steam_id?: bigint;
  game_id?: bigint;
  crc_stats?: number;
  updated_stats?: CMsgClientStatsUpdated.Updated_Stats[];
}

export namespace CMsgClientStatsUpdated {
  export interface Updated_Stats {
    stat_id?: number;
    stat_value?: number;
  }
}

export interface CMsgClientStoreUserStats2 {
  game_id?: bigint;
  settor_steam_id?: bigint;
  settee_steam_id?: bigint;
  crc_stats?: number;
  explicit_reset?: boolean;
  stats?: CMsgClientStoreUserStats2.Stats[];
}

export namespace CMsgClientStoreUserStats2 {
  export interface Stats {
    stat_id?: number;
    stat_value?: number;
  }
}

export interface CMsgClientStoreUserStatsResponse {
  game_id?: bigint;
  eresult?: number;
  crc_stats?: number;
  stats_failed_validation?: CMsgClientStoreUserStatsResponse.Stats_Failed_Validation[];
  stats_out_of_date?: boolean;
}

export namespace CMsgClientStoreUserStatsResponse {
  export interface Stats_Failed_Validation {
    stat_id?: number;
    reverted_stat_value?: number;
  }
}

export interface CMsgClientTicketAuthComplete {
  steam_id?: bigint;
  game_id?: bigint;
  estate?: number;
  eauth_session_response?: number;
  DEPRECATED_ticket?: Buffer;
  ticket_crc?: number;
  ticket_sequence?: number;
  owner_steam_id?: bigint;
}

export interface CMsgClientUCMAddScreenshot {
  appid?: number;
  filename?: string;
  thumbname?: string;
  vr_filename?: string;
  rtime32_created?: number;
  width?: number;
  height?: number;
  permissions?: number;
  caption?: string;
  shortcut_name?: string;
  tag?: CMsgClientUCMAddScreenshot.Tag[];
  tagged_steamid?: bigint[];
  spoiler_tag?: boolean;
  tagged_publishedfileid?: bigint[];
}

export namespace CMsgClientUCMAddScreenshot {
  export interface Tag {
    tag_name?: string;
    tag_value?: string;
  }
}

export interface CMsgClientUCMAddScreenshotResponse {
  eresult?: number;
  screenshotid?: bigint;
  publishedfileid?: bigint;
}

export interface CMsgClientUCMDeletePublishedFile {
  published_file_id?: bigint;
  app_id?: number;
}

export interface CMsgClientUCMDeletePublishedFileResponse {
  eresult?: number;
}

export interface CMsgClientUCMDeleteScreenshot {
  screenshotid?: bigint;
}

export interface CMsgClientUCMDeleteScreenshotResponse {
  eresult?: number;
}

export interface CMsgClientUCMEnumeratePublishedFilesByUserAction {
  app_id?: number;
  start_index?: number;
  action?: number;
}

export interface CMsgClientUCMEnumeratePublishedFilesByUserActionResponse {
  eresult?: number;
  published_files?: CMsgClientUCMEnumeratePublishedFilesByUserActionResponse.PublishedFileId[];
  total_results?: number;
}

export namespace CMsgClientUCMEnumeratePublishedFilesByUserActionResponse {
  export interface PublishedFileId {
    published_file_id?: bigint;
    rtime_time_stamp?: number;
  }
}

export interface CMsgClientUCMEnumerateUserSubscribedFilesWithUpdates {
  app_id?: number;
  start_index?: number;
  start_time?: number;
  desired_revision?: number;
}

export interface CMsgClientUCMEnumerateUserSubscribedFilesWithUpdatesResponse {
  eresult?: number;
  subscribed_files?: CMsgClientUCMEnumerateUserSubscribedFilesWithUpdatesResponse.PublishedFileId[];
  total_results?: number;
}

export namespace CMsgClientUCMEnumerateUserSubscribedFilesWithUpdatesResponse {
  export interface AuthorSnapshot {
    timestamp?: number;
    game_branch_min?: string;
    game_branch_max?: string;
    manifestid?: bigint;
  }

  export interface PublishedFileId {
    published_file_id?: bigint;
    rtime32_subscribed?: number;
    appid?: number;
    file_hcontent?: bigint;
    file_size?: number;
    rtime32_last_updated?: number;
    is_depot_content?: boolean;
    author_snapshots?: CMsgClientUCMEnumerateUserSubscribedFilesWithUpdatesResponse.AuthorSnapshot[];
  }
}

export interface CMsgClientUCMPublishedFileUpdated {
  published_file_id?: bigint;
  app_id?: number;
  time_updated?: number;
  hcontent?: bigint;
  file_size?: number;
  is_depot_content?: boolean;
  revision?: number;
}

export interface CMsgClientUCMPublishFile {
  app_id?: number;
  file_name?: string;
  preview_file_name?: string;
  consumer_app_id?: number;
  title?: string;
  description?: string;
  tags?: string[];
  workshop_file?: boolean;
  visibility?: number;
  file_type?: number;
  url?: string;
  video_provider?: number;
  video_account_name?: string;
  video_identifier?: string;
  in_progress?: boolean;
}

export interface CMsgClientUCMPublishFileResponse {
  eresult?: number;
  published_file_id?: bigint;
  needs_workshop_legal_agreement_acceptance?: boolean;
}

export interface CMsgClientUCMSetUserPublishedFileAction {
  published_file_id?: bigint;
  app_id?: number;
  action?: number;
}

export interface CMsgClientUCMSetUserPublishedFileActionResponse {
  eresult?: number;
}

export interface CMsgClientUCMUpdatePublishedFile {
  app_id?: number;
  published_file_id?: bigint;
  file_name?: string;
  preview_file_name?: string;
  title?: string;
  description?: string;
  tags?: string[];
  visibility?: number;
  update_file?: boolean;
  update_preview_file?: boolean;
  update_title?: boolean;
  update_description?: boolean;
  update_tags?: boolean;
  update_visibility?: boolean;
  change_description?: string;
  update_url?: boolean;
  url?: string;
  update_content_manifest?: boolean;
  content_manifest?: bigint;
  metadata?: string;
  update_metadata?: boolean;
  language?: number;
  removed_kvtags?: string[];
  kvtags?: CMsgClientUCMUpdatePublishedFile.KeyValueTag[];
  previews?: CMsgClientUCMUpdatePublishedFile.AdditionalPreview[];
  previews_to_remove?: number[];
  clear_in_progress?: boolean;
  remove_all_kvtags?: boolean;
  content_descriptors_to_add?: number[];
  content_descriptors_to_remove?: number[];
  allow_admin_tags?: boolean;
  external_asset_id?: bigint;
  game_branch_min?: string;
  game_branch_max?: string;
}

export namespace CMsgClientUCMUpdatePublishedFile {
  export interface KeyValueTag {
    key?: string;
    value?: string;
  }

  export interface AdditionalPreview {
    original_file_name?: string;
    internal_file_name?: string;
    videoid?: string;
    preview_type?: number;
    update_index?: number;
  }
}

export interface CMsgClientUCMUpdatePublishedFileResponse {
  eresult?: number;
  needs_workshop_legal_agreement_acceptance?: boolean;
}

export interface CMsgClientUDSP2PSessionEnded {
  steamid_remote?: bigint;
  appid?: number;
  session_length_sec?: number;
  session_error?: number;
  nattype?: number;
  bytes_recv?: number;
  bytes_sent?: number;
  bytes_sent_relay?: number;
  bytes_recv_relay?: number;
  time_to_connect_ms?: number;
}

export interface CMsgClientUDSP2PSessionStarted {
  steamid_remote?: bigint;
  appid?: number;
}

export interface CMsgClientUGSGetGlobalStats {
  gameid?: bigint;
  history_days_requested?: number;
  time_last_requested?: number;
  first_day_cached?: number;
  days_cached?: number;
}

export interface CMsgClientUGSGetGlobalStatsResponse {
  eresult?: number;
  timestamp?: number;
  day_current?: number;
  days?: CMsgClientUGSGetGlobalStatsResponse.Day[];
}

export namespace CMsgClientUGSGetGlobalStatsResponse {
  export interface Day {
    day_id?: number;
    stats?: CMsgClientUGSGetGlobalStatsResponse.Day.Stat[];
  }

  export namespace Day {
    export interface Stat {
      stat_id?: number;
      data?: bigint;
    }
  }
}

export interface CMsgClientUIMode {
  uimode?: number;
  chat_mode?: number;
}

export interface CMsgClientUninstallClientApp {
  appid?: number;
}

export interface CMsgClientUninstallClientAppResponse {
  result?: number;
}

export interface CMsgClientUpdateUserGameInfo {
  steamid_idgs?: bigint;
  gameid?: bigint;
  game_ip?: number;
  game_port?: number;
  token?: Buffer;
}

export interface CMsgClientUseLocalDeviceAuthorizations {
  authorization_account_id?: number[];
  device_tokens?: CMsgClientUseLocalDeviceAuthorizations.DeviceToken[];
}

export namespace CMsgClientUseLocalDeviceAuthorizations {
  export interface DeviceToken {
    owner_account_id?: number;
    token_id?: bigint;
  }
}

export interface CMsgClientUserNotifications {
  notifications?: CMsgClientUserNotifications.Notification[];
}

export namespace CMsgClientUserNotifications {
  export interface Notification {
    user_notification_type?: number;
    count?: number;
  }
}

export interface CMsgClientVanityURLChangedNotification {
  vanity_url?: string;
}

export interface CMsgClientVoiceCallPreAuthorize {
  caller_steamid?: bigint;
  receiver_steamid?: bigint;
  caller_id?: number;
  hangup?: boolean;
}

export interface CMsgClientVoiceCallPreAuthorizeResponse {
  caller_steamid?: bigint;
  receiver_steamid?: bigint;
  eresult?: number;
  caller_id?: number;
}

export interface CMsgClientWalletInfoUpdate {
  has_wallet?: boolean;
  balance?: number;
  currency?: number;
  balance_delayed?: number;
  balance64?: bigint;
  balance64_delayed?: bigint;
  realm?: number;
}

export interface CMsgClientWorkshopItemChangesRequest {
  app_id?: number;
  last_time_updated?: number;
  num_items_needed?: number;
}

export interface CMsgClientWorkshopItemChangesResponse {
  eresult?: number;
  update_time?: number;
  workshop_items?: CMsgClientWorkshopItemChangesResponse.WorkshopItemInfo[];
}

export namespace CMsgClientWorkshopItemChangesResponse {
  export interface WorkshopItemInfo {
    published_file_id?: bigint;
    time_updated?: number;
    manifest_id?: bigint;
  }
}

export interface CMsgClose {
  browser_handle?: number;
}

export interface CMsgCloseDevTools {
  browser_handle?: number;
}

export interface CMsgCloudPendingRemoteOperations {
  operations?: CCloud_PendingRemoteOperation[];
}

export interface CMsgComboNeedsPaint {
  browser_handle?: number;
  rgba?: bigint;
  combobox_wide?: number;
  combobox_tall?: number;
  shared_memory_handle?: bigint;
  shared_memory_size?: bigint;
}

export interface CMsgCompatManagerAlias {
  alias?: string;
  display_name?: string;
  current_tool_name?: string;
}

export interface CMsgCompatManagerTool {
  name?: string;
  display_name?: string;
  is_default?: boolean;
  is_active?: boolean;
  is_legacy?: boolean;
  is_incompatible?: boolean;
}

export interface CMsgCopy {
  browser_handle?: number;
}

export interface CMsgCREGetUserPublishedItemVoteDetails {
  published_file_ids?: CMsgCREGetUserPublishedItemVoteDetails.PublishedFileId[];
}

export namespace CMsgCREGetUserPublishedItemVoteDetails {
  export interface PublishedFileId {
    published_file_id?: bigint;
  }
}

export interface CMsgCREGetUserPublishedItemVoteDetailsResponse {
  eresult?: number;
  user_item_vote_details?: CMsgCREGetUserPublishedItemVoteDetailsResponse.UserItemVoteDetail[];
}

export namespace CMsgCREGetUserPublishedItemVoteDetailsResponse {
  export interface UserItemVoteDetail {
    published_file_id?: bigint;
    vote?: number;
  }
}

export interface CMsgCREItemVoteSummary {
  published_file_ids?: CMsgCREItemVoteSummary.PublishedFileId[];
}

export namespace CMsgCREItemVoteSummary {
  export interface PublishedFileId {
    published_file_id?: bigint;
  }
}

export interface CMsgCREItemVoteSummaryResponse {
  eresult?: number;
  item_vote_summaries?: CMsgCREItemVoteSummaryResponse.ItemVoteSummary[];
}

export namespace CMsgCREItemVoteSummaryResponse {
  export interface ItemVoteSummary {
    published_file_id?: bigint;
    votes_for?: number;
    votes_against?: number;
    reports?: number;
    score?: number;
  }
}

export interface CMsgCREUpdateUserPublishedItemVote {
  published_file_id?: bigint;
  vote_up?: boolean;
}

export interface CMsgCREUpdateUserPublishedItemVoteResponse {
  eresult?: number;
}

export interface CMsgCtrlTabPressed {
  browser_handle?: number;
}

export interface CMsgDisableBackgroundThrottling {
  browser_handle?: number;
}

export interface CMsgDisableF5 {
  browser_handle?: number;
  disable?: boolean;
}

export interface CMsgDisplayInfo {
  make?: string;
  model?: string;
  connector_name?: string;
  supported_refresh_rates?: number[];
  supported_frame_rates?: number[];
  is_external?: boolean;
  is_hdr_capable?: boolean;
  is_vrr_capable?: boolean;
  display_state?: Enums.EDisplayPowerState;
}

export interface CMsgDPGetNumberOfCurrentPlayers {
  appid?: number;
}

export interface CMsgDPGetNumberOfCurrentPlayersResponse {
  eresult?: number;
  player_count?: number;
}

export interface CMsgDraggableRegionsChanged {
  browser_handle?: number;
  rects?: CMsgDraggableRegionsChanged.DraggableRects[];
}

export namespace CMsgDraggableRegionsChanged {
  export interface DraggableRects {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    draggable?: boolean;
    transparent?: boolean;
  }
}

export interface CMsgDRMDownloadRequestWithCrashData {
  download_flags?: number;
  download_types_known?: number;
  guid_drm?: Buffer;
  guid_split?: Buffer;
  guid_merge?: Buffer;
  module_name?: string;
  module_path?: string;
  crash_data?: Buffer;
}

export interface CMsgDRMDownloadResponse {
  eresult?: number;
  app_id?: number;
  blob_download_type?: number;
  merge_guid?: Buffer;
  download_file_dfs_ip?: number;
  download_file_dfs_port?: number;
  download_file_url?: string;
  module_path?: string;
}

export interface CMsgDRMFinalResult {
  eResult?: number;
  app_id?: number;
  blob_download_type?: number;
  error_detail?: number;
  merge_guid?: Buffer;
  download_file_dfs_ip?: number;
  download_file_dfs_port?: number;
  download_file_url?: string;
}

export interface CMsgExecuteJavaScript {
  browser_handle?: number;
  script?: string;
}

export interface CMsgExitFullScreen {
  browser_handle?: number;
}

export interface CMsgFactoryResetState {
  is_running?: boolean;
  progress?: number;
  is_restart_pending?: boolean;
  rtime_estimated_completion?: number;
}

export interface CMsgFavIconURLChanged {
  browser_handle?: number;
  urls?: string[];
}

export interface CMsgFileLoadDialog {
  browser_handle?: number;
  owning_browser_handle?: number;
  title?: string;
  initialFile?: string;
  accept_types?: string[];
  is_save?: boolean;
  choose_directory?: boolean;
  filters?: CMsgFileLoadDialog.Filter[];
}

export namespace CMsgFileLoadDialog {
  export interface Filter {
    name?: string;
    patterns?: string[];
    is_default?: boolean;
  }
}

export interface CMsgFileLoadDialogResponse {
  browser_handle?: number;
  owning_browser_handle?: number;
  bsuccess?: boolean;
  files?: string[];
}

export interface CMsgFind {
  browser_handle?: number;
  find?: string;
  infind?: boolean;
  reverse?: boolean;
}

export interface CMsgFinishedRequest {
  browser_handle?: number;
  url?: string;
  pageTitle?: string;
}

export interface CMsgFSEnumerateFollowingList {
  start_index?: number;
}

export interface CMsgFSEnumerateFollowingListResponse {
  eresult?: number;
  total_results?: number;
  steam_ids?: bigint[];
}

export interface CMsgFSGetFollowerCount {
  steam_id?: bigint;
}

export interface CMsgFSGetFollowerCountResponse {
  eresult?: number;
  count?: number;
}

export interface CMsgFSGetIsFollowing {
  steam_id?: bigint;
}

export interface CMsgFSGetIsFollowingResponse {
  eresult?: number;
  is_following?: boolean;
}

export interface CMsgFullRepaint {
  browser_handle?: number;
}

export interface CMsgGamescopeState {
  is_service_available?: boolean;
  is_reshade_supported?: boolean;
  is_app_hdr_enabled?: boolean;
  is_app_refresh_rate_supported?: boolean;
  active_display_info?: CMsgDisplayInfo;
  is_app_refresh_rate_capable?: boolean;
  is_refresh_rate_switching_supported?: boolean;
  is_refresh_rate_switching_restricted?: boolean;
  is_hdr_visualization_supported?: boolean;
  is_mura_correction_supported?: boolean;
  is_global_action_binding_supported?: boolean;
  is_look_supported?: boolean;
  look_names?: string[];
  is_display_state_management_supported?: boolean;
}

export interface CMsgGameServerData {
  revision?: number;
  query_port?: number;
  game_port?: number;
  spectator_port?: number;
  server_name?: string;
  game_description?: string;
  spectator_server_name?: string;
  fake_ip?: number;
  sdr_ping_location?: string;
  app_id?: number;
  gamedir?: string;
  version?: string;
  product?: string;
  region?: string;
  players?: CMsgGameServerData.Player[];
  max_players?: number;
  bot_count?: number;
  password?: boolean;
  secure?: boolean;
  dedicated?: boolean;
  os?: string;
  game_data?: string;
  game_type?: string;
  map?: string;
}

export namespace CMsgGameServerData {
  export interface Player {
    steam_id?: bigint;
  }
}

export interface CMsgGameServerOutOfDate {
  steam_id_gs?: bigint;
  reject?: boolean;
  message?: string;
}

export interface CMsgGameServerPingQueryData {
  server_ip?: CMsgIPAddress;
  query_port?: number;
  game_port?: number;
  spectator_port?: number;
  spectator_server_name?: string;
  server_name?: string;
  steamid?: bigint;
  app_id?: number;
  gamedir?: string;
  map?: string;
  game_description?: string;
  gametype?: string;
  num_players?: number;
  max_players?: number;
  num_bots?: number;
  password?: boolean;
  secure?: boolean;
  dedicated?: boolean;
  version?: string;
  sdr_popid?: number;
  sdr_location_string?: string;
}

export interface CMsgGameServerPlayersQueryData {
  players?: CMsgGameServerPlayersQueryData.Player[];
}

export namespace CMsgGameServerPlayersQueryData {
  export interface Player {
    name?: string;
    score?: number;
    time_played?: number;
  }
}

export interface CMsgGameServerPolicyUpdate {
  app_id?: number;
  app_id_aux?: number;
}

export interface CMsgGameServerRemove {
  legacy_steam_id_gs?: bigint;
  legacy_query_port?: number;
}

export interface CMsgGameServerRulesQueryData {
  rules?: CMsgGameServerRulesQueryData.Rule[];
}

export namespace CMsgGameServerRulesQueryData {
  export interface Rule {
    rule?: string;
    value?: string;
  }
}

export interface CMsgGCClient {
  appid?: number;
  msgtype?: number;
  payload?: Buffer;
  steamid?: bigint;
  gcname?: string;
  ip?: number;
  flags?: number;
}

export namespace CMsgGCClient {
  export const EFlag = {
    VALVE_DS: 1,
  } as const;

  export type EFlag = (typeof EFlag)[keyof typeof EFlag];
}

export interface CMsgGCRoutingProtoBufHeader {
  dst_gcid_queue?: bigint;
  dst_gc_dir_index?: number;
}

export interface CMsgGenerateSystemReportReply {
  report_id?: string;
}

export interface CMsgGetCookiesForURL {
  browser_handle?: number;
  url?: string;
}

export interface CMsgGetCookiesForURLResponse {
  browser_handle?: number;
  url?: string;
  cookies?: CCookie[];
}

export interface CMsgGetZoom {
  browser_handle?: number;
}

export interface CMsgGetZoomResponse {
  browser_handle?: number;
  zoom?: number;
}

export interface CMsgGMSClientServerQueryResponse {
  servers?: CMsgGMSClientServerQueryResponse.Server[];
  error?: string;
  default_server_data?: CMsgGMSClientServerQueryResponse.Server;
  server_strings?: string[];
}

export namespace CMsgGMSClientServerQueryResponse {
  export const EFlags = {
    k_EFlag_HasPassword: 1,
    k_EFlag_Secure: 2,
  } as const;

  export type EFlags = (typeof EFlags)[keyof typeof EFlags];

  export interface Server {
    deprecated_server_ip?: number;
    query_port?: number;
    auth_players?: number;
    server_ip?: CMsgIPAddress;
    steam_id?: bigint;
    revision?: number;
    players?: number;
    game_port?: number;
    sdr_popid?: number;
    sdr_ping_location?: string;
    flags?: number;
    app_id?: number;
    max_players?: number;
    bots?: number;
    spectator_port?: number;
    gamedir_str?: string;
    gamedir_strindex?: number;
    map_str?: string;
    map_strindex?: number;
    name_str?: string;
    name_strindex?: number;
    game_description_str?: string;
    game_description_strindex?: number;
    version_str?: string;
    version_strindex?: number;
    gametype_str?: string;
    gametype_strindex?: number;
    spectator_name_str?: string;
    spectator_name_strindex?: number;
    friends?: bigint[];
    friends_count?: number;
    friends_count_connected?: number;
    ping_estimate?: number;
    steam_clan_id?: bigint;
  }
}

export interface CMsgGoBack {
  browser_handle?: number;
}

export interface CMsgGoForward {
  browser_handle?: number;
}

export interface CMsgGSApprove {
  steam_id?: bigint;
  owner_steam_id?: bigint;
}

export interface CMsgGSAssociateWithClan {
  steam_id_clan?: bigint;
}

export interface CMsgGSAssociateWithClanResponse {
  steam_id_clan?: bigint;
  eresult?: number;
}

export interface CMsgGSComputeNewPlayerCompatibility {
  steam_id_candidate?: bigint;
}

export interface CMsgGSComputeNewPlayerCompatibilityResponse {
  steam_id_candidate?: bigint;
  eresult?: number;
  is_clan_member?: boolean;
  ct_dont_like_you?: number;
  ct_you_dont_like?: number;
  ct_clanmembers_dont_like_you?: number;
}

export interface CMsgGSDeny {
  steam_id?: bigint;
  edeny_reason?: number;
  deny_string?: string;
}

export interface CMsgGSDisconnectNotice {
  steam_id?: bigint;
}

export interface CMsgGSKick {
  steam_id?: bigint;
  edeny_reason?: number;
}

export interface CMsgGSPlayerList {
  players?: CMsgGSPlayerList.Player[];
}

export namespace CMsgGSPlayerList {
  export interface Player {
    steam_id?: bigint;
    deprecated_public_ip?: number;
    token?: Buffer;
    public_ip?: CMsgIPAddress;
  }
}

export interface CMsgGSServerType {
  app_id_served?: number;
  flags?: number;
  deprecated_game_ip_address?: number;
  game_port?: number;
  game_dir?: string;
  game_version?: string;
  game_query_port?: number;
  game_port_local?: number;
  sdr_logon?: Buffer;
  fake_ip?: number;
}

export interface CMsgGSStatusReply {
  is_secure?: boolean;
  is_valveds?: boolean;
}

export interface CMsgGSUserPlaying {
  steam_id?: bigint;
  deprecated_public_ip?: number;
  token?: Buffer;
  public_ip?: CMsgIPAddress;
}

export interface CMsgHandleContextMenuCommand {
  browser_handle?: number;
  command_id?: number;
}

export interface CMsgHidePopup {
  browser_handle?: number;
}

export interface CMsgHideToolTip {
  browser_handle?: number;
}

export interface CMsgHideWindow {
  browser_handle?: number;
}

export interface CMsgHistoryChanged {
  browser_handle?: number;
  index?: number;
  entries?: CHistoryEntry[];
}

export interface CMsgHorizontalScrollBarSize {
  browser_handle?: number;
}

export interface CMsgHorizontalScrollBarSizeResponse {
  browser_handle?: number;
  scroll_max?: number;
  scroll?: number;
  zoom?: number;
  visible?: boolean;
  page_size?: number;
}

export interface CMsgHostAppInfo {
  name?: string;
  path_exe?: string;
  args?: string[];
  path_shortcut?: string;
  icon_name?: string;
  is_terminal?: boolean;
}

export interface CMsgHotkey {
  key_code?: number;
  alt_key?: boolean;
  shift_key?: boolean;
  ctrl_key?: boolean;
  meta_key?: boolean;
  display_name?: string;
}

export interface CMsgICECandidate {
  candidate?: string;
}

export interface CMsgICERendezvous {
  auth?: CMsgICERendezvous.Auth;
  add_candidate?: CMsgICECandidate;
}

export namespace CMsgICERendezvous {
  export interface Auth {
    pwd_frag?: string;
  }
}

export interface CMsgImeCancelComposition {
  browser_handle?: number;
}

export interface CMsgImeCommitText {
  browser_handle?: number;
  text?: string;
}

export interface CMsgImeCompositionRangeChanged {
  browser_handle?: number;
  x?: number;
  y?: number;
}

export interface CMsgImeSetComposition {
  browser_handle?: number;
  text?: string;
}

export interface CMsgInputBlocked {
  browser_handle?: number;
}

export interface CMsgInspectElement {
  browser_handle?: number;
  x?: number;
  y?: number;
}

export interface CMsgIPAddress {
  /** oneof ip */
  v4?: number;
  /** oneof ip */
  v6?: Buffer;
}

export interface CMsgIPAddressBucket {
  original_ip_address?: CMsgIPAddress;
  bucket?: bigint;
}

export interface CMsgJSAlert {
  browser_handle?: number;
  message?: string;
}

export interface CMsgJSConfirm {
  browser_handle?: number;
  message?: string;
}

export interface CMsgJSDialogResponse {
  browser_handle?: number;
  result?: boolean;
}

export interface CMsgJSExecuteCallback {
  browser_handle?: number;
  owning_browser_handle?: number;
  function_handle?: bigint;
  arguments?: CMsgJSValue[];
}

export interface CMsgJSExecutePromise {
  browser_handle?: number;
  owning_browser_handle?: number;
  promise_handle?: bigint;
  reject_reason?: string;
  argument?: CMsgJSValue;
}

export interface CMsgJSMethodCall {
  browser_handle?: number;
  owning_browser_handle?: number;
  name?: string;
  arguments?: CMsgJSValue[];
}

export interface CMsgJSRaiseException {
  browser_handle?: number;
  owning_browser_handle?: number;
  exception?: string;
}

export interface CMsgJSRegisterMethod {
  browser_handle?: number;
  name?: string;
  method_type?: Enums.EJSRegisterMethodType;
}

export interface CMsgJSReleaseCallback {
  browser_handle?: number;
  owning_browser_handle?: number;
  function_handle?: bigint;
}

export interface CMsgJSValue {
  bool_value?: boolean;
  int_value?: number;
  uint_value?: number;
  double_value?: number;
  string_value?: string;
  function_handle?: bigint;
  bytes_value?: Buffer;
  is_array?: boolean;
  array_values?: CMsgJSValue[];
  is_object?: boolean;
  object_properties?: CMsgJSValue.JSObjectProperty[];
}

export namespace CMsgJSValue {
  export interface JSObjectProperty {
    name?: string;
    value?: CMsgJSValue;
  }
}

export interface CMsgKeyChar {
  browser_handle?: number;
  unichar?: number;
  modifiers?: number;
  keyCode?: number;
  nativeKeyCode?: number;
}

export interface CMsgKeyDown {
  browser_handle?: number;
  keyCode?: number;
  modifiers?: number;
  is_system_key?: boolean;
  nativeKeyCode?: number;
}

export interface CMsgKeyUp {
  browser_handle?: number;
  keyCode?: number;
  modifiers?: number;
  nativeKeyCode?: number;
}

export interface CMsgKeyValuePair {
  name?: string;
  value?: string;
}

export interface CMsgKeyValueSet {
  pairs?: CMsgKeyValuePair[];
}

export interface CMsgKubeRPCPacket {
  hdr?: CMsgKubeRPCPacket.Hdr;
  payload?: Buffer;
}

export namespace CMsgKubeRPCPacket {
  export interface Hdr {
    jobid_source?: bigint;
    jobid_target?: bigint;
    eresult?: number;
    target_job_name?: string;
    error_message?: string;
    reply_address?: string;
  }
}

export interface CMsgLEDColor {
  r?: number;
  g?: number;
  b?: number;
}

export interface CMsgLEDManagerDevice {
  id?: number;
  enabled?: boolean;
  name?: string;
  effects_available?: string[];
  effect?: string;
  supports_color?: boolean;
  color?: CMsgLEDColor[];
  supports_speed?: boolean;
  speed?: number;
  supports_brightness?: boolean;
  brightness?: number;
  supports_startup_brightness?: boolean;
  startup_brightness?: number;
}

export interface CMsgLEDManagerState {
  is_service_available?: boolean;
  devices?: CMsgLEDManagerDevice[];
}

export interface CMsgLinkAtPosition {
  browser_handle?: number;
  x?: number;
  y?: number;
}

export interface CMsgLinkAtPositionResponse {
  browser_handle?: number;
  x?: number;
  y?: number;
  url?: string;
  blivelink?: boolean;
  binput?: boolean;
}

export interface CMsgLoadedRequest {
  browser_handle?: number;
  url?: string;
  pageTitle?: string;
  headers?: CHTMLHeader[];
}

export interface CMsgLoadError {
  browser_handle?: number;
  error_code?: number;
  url?: string;
  error_description?: string;
}

export interface CMsgLoadingResource {
  browser_handle?: number;
  url?: string;
}

export interface CMsgMaximizeRestoreWindow {
  browser_handle?: number;
}

export interface CMsgMinimizeWindow {
  browser_handle?: number;
}

export interface CMsgMonitorInfo {
  selected_device_name: string;
  monitors?: CMsgMonitorInfo.MonitorInfo[];
}

export namespace CMsgMonitorInfo {
  export interface MonitorInfo {
    monitor_device_name: string;
    monitor_display_name: string;
  }
}

export interface CMsgMouseDblClick {
  browser_handle?: number;
  mouse_button?: number;
  modifiers?: number;
}

export interface CMsgMouseDown {
  browser_handle?: number;
  mouse_button?: number;
  modifiers?: number;
}

export interface CMsgMouseLeave {
  browser_handle?: number;
}

export interface CMsgMouseMove {
  browser_handle?: number;
  x?: number;
  y?: number;
  modifiers?: number;
}

export interface CMsgMouseUp {
  browser_handle?: number;
  mouse_button?: number;
  modifiers?: number;
  is_off_panel?: boolean;
  x?: number;
  y?: number;
}

export interface CMsgMouseWheel {
  browser_handle?: number;
  deltax?: number;
  deltay?: number;
  modifiers?: number;
}

export interface CMsgMulti {
  size_unzipped?: number;
  message_body?: Buffer;
}

export interface CMsgNeedsPaint {
  browser_handle?: number;
  scrollx?: number;
  scrolly?: number;
  pagescale?: number;
  pageserial?: number;
  avg_frame_ms?: number;
  stddev_sum_frame_ms?: number;
  long_frame_ms?: number;
}

export interface CMsgNetworkDeviceConnect {
  device_id?: number;
  credentials?: CMsgNetworkDeviceConnect.Credentials;
  ip4?: CMsgNetworkDeviceIP4Config;
  ip6?: CMsgNetworkDeviceIP6Config;
  wireless?: CMsgNetworkDeviceConnect.Wireless;
  /** oneof ap_info */
  ap_known?: CMsgNetworkDeviceConnect.KnownAP;
  /** oneof ap_info */
  ap_custom?: CMsgNetworkDeviceConnect.CustomAP;
}

export namespace CMsgNetworkDeviceConnect {
  export interface KnownAP {
    ap_id?: number;
  }

  export interface CustomAP {
    ssid?: string;
    esecurity?: number;
  }

  export interface Credentials {
    username?: string;
    password?: string;
  }

  export interface Wireless {
    band_filter?: string;
  }
}

export interface CMsgNetworkDeviceIP4Address {
  ip?: number;
  netmask?: number;
}

export interface CMsgNetworkDeviceIP4Config {
  addresses?: CMsgNetworkDeviceIP4Address[];
  dns_ip?: number[];
  gateway_ip?: number;
  is_dhcp_enabled?: boolean;
  is_default_route?: boolean;
  is_enabled?: boolean;
}

export interface CMsgNetworkDeviceIP6Address {
  ip?: string;
}

export interface CMsgNetworkDeviceIP6Config {
  addresses?: CMsgNetworkDeviceIP6Address[];
  dns_ip?: string[];
  gateway_ip?: string;
  is_dhcp_enabled?: boolean;
  is_default_route?: boolean;
  is_enabled?: boolean;
}

export interface CMsgNetworkDevicesData {
  devices?: CMsgNetworkDevicesData.Device[];
  is_wifi_enabled?: boolean;
  is_wifi_scanning_enabled?: boolean;
}

export namespace CMsgNetworkDevicesData {
  export interface Device {
    id?: number;
    etype?: number;
    estate?: number;
    mac?: string;
    vendor?: string;
    product?: string;
    ip4?: CMsgNetworkDeviceIP4Config;
    ip6?: CMsgNetworkDeviceIP6Config;
    wired?: CMsgNetworkDevicesData.Device.Wired;
    wireless?: CMsgNetworkDevicesData.Device.Wireless;
  }

  export namespace Device {
    export interface Wired {
      is_cable_present?: boolean;
      speed_mbit?: number;
      friendly_name?: string;
    }

    export interface Wireless {
      aps?: CMsgNetworkDevicesData.Device.Wireless.AP[];
      esecurity_supported?: number;
    }

    export namespace Wireless {
      export interface AP {
        id?: number;
        estrength?: number;
        ssid?: string;
        is_active?: boolean;
        is_autoconnect?: boolean;
        esecurity?: number;
        user_name?: string;
        password?: string;
        strength_raw?: number;
        band_filter?: string;
        has_non_6ghz_channel?: boolean;
        is_saved?: boolean;
      }
    }
  }
}

export interface CMsgNetworkDeviceSetOptions {
  wireless?: CMsgNetworkDeviceSetOptions.Wireless;
}

export namespace CMsgNetworkDeviceSetOptions {
  export interface Wireless {
    ap_id: number;
    is_autoconnect?: boolean;
    band_filter?: string;
  }
}

export interface CMsgNodeHasFocus {
  browser_handle?: number;
  bInput?: boolean;
  name?: string;
  elementtagname?: string;
  searchbuttontext?: string;
  bHasMultipleInputs?: boolean;
  input_type?: string;
  bIsMainFrame?: boolean;
}

export interface CMsgNotifyUserActivation {
  browser_handle?: number;
}

export interface CMsgOpenDevTools {
  browser_handle?: number;
}

export interface CMsgOpenNewTab {
  browser_handle?: number;
  url?: string;
  bForeground?: boolean;
}

export interface CMsgOpenSteamURL {
  browser_handle?: number;
  url?: string;
  referrer?: string;
}

export interface CMsgPageSecurity {
  browser_handle?: number;
  url?: string;
  security_info?: CHTMLPageSecurityInfo;
}

export interface CMsgPaste {
  browser_handle?: number;
}

export interface CMsgPauseRepaint {
  browser_handle?: number;
}

export interface CMsgPersonaChangeResponse {
  result?: number;
  player_name?: string;
}

export interface CMsgPopupCreated {
  browser_handle?: number;
}

export interface CMsgPopupHTMLWindow {
  browser_handle?: number;
  url?: string;
  x?: number;
  y?: number;
  wide?: number;
  tall?: number;
  popup_index?: number;
  trusted_creator?: boolean;
  name?: string;
  hwnd?: bigint;
  parent_popup_index?: number;
  creation_flags?: number;
}

export interface CMsgPostURL {
  browser_handle?: number;
  url?: string;
  post?: string;
  pageserial?: number;
  replace_entry?: boolean;
}

export interface CMsgProcessInfoNotification {
  requestid?: bigint;
  gpu_status?: Enums.EBrowserGPUStatus;
  canvas_2d?: Enums.EBrowserFeatureStatus;
  canvas_oop_rasterization?: Enums.EBrowserFeatureStatus;
  direct_rendering_display_compositor?: Enums.EBrowserFeatureStatus;
  gpu_compositing?: Enums.EBrowserFeatureStatus;
  multiple_raster_threads?: Enums.EBrowserFeatureStatus;
  opengl?: Enums.EBrowserFeatureStatus;
  rasterization?: Enums.EBrowserFeatureStatus;
  raw_draw?: Enums.EBrowserFeatureStatus;
  skia_graphite?: Enums.EBrowserFeatureStatus;
  video_decode?: Enums.EBrowserFeatureStatus;
  video_encode?: Enums.EBrowserFeatureStatus;
  vulkan?: Enums.EBrowserFeatureStatus;
  webgl?: Enums.EBrowserFeatureStatus;
  webgl2?: Enums.EBrowserFeatureStatus;
  webgpu?: Enums.EBrowserFeatureStatus;
  webnn?: Enums.EBrowserFeatureStatus;
}

export interface CMsgProtoBufHeader {
  steamid?: bigint;
  client_sessionid?: number;
  routing_appid?: number;
  jobid_source?: bigint;
  jobid_target?: bigint;
  target_job_name?: string;
  seq_num?: number;
  eresult?: number;
  error_message?: string;
  auth_account_flags?: number;
  token_source?: number;
  admin_spoofing_user?: boolean;
  transport_error?: number;
  messageid?: bigint;
  publisher_group_id?: number;
  sysid?: number;
  webapi_key_id?: number;
  is_from_external_source?: boolean;
  forward_to_sysid?: number[];
  cm_sysid?: number;
  launcher_type?: number;
  realm?: number;
  timeout_ms?: number;
  debug_source?: string;
  debug_source_string_index?: number;
  token_id?: bigint;
  routing_gc?: CMsgGCRoutingProtoBufHeader;
  session_disposition?: CMsgProtoBufHeader.ESessionDisposition;
  wg_token?: string;
  webui_auth_key?: string;
  exclude_client_sessionids?: number[];
  admin_request_spoofing_steamid?: bigint;
  is_valveds?: boolean;
  trace_tag?: bigint;
  wg_msg_trace_flags?: number;
  wg_msg_trace_instance?: number;
  wg_msg_trace_gid?: number;
  wg_msg_trace_token?: string;
  wg_msg_trace_steamid?: bigint;
  wg_msg_trace_status?: string;
  trace_flags?: number;
  browserapi_site?: string;
  /** oneof ip_addr */
  ip?: number;
  /** oneof ip_addr */
  ip_v6?: Buffer;
}

export namespace CMsgProtoBufHeader {
  export const ESessionDisposition = {
    k_ESessionDispositionNormal: 0,
    k_ESessionDispositionDisconnect: 1,
  } as const;

  export type ESessionDisposition = (typeof ESessionDisposition)[keyof typeof ESessionDisposition];
}

export interface CMsgProtobufWrapped {
  message_body?: Buffer;
}

export interface CMsgReload {
  browser_handle?: number;
}

export interface CMsgRemoteClientAcceptAllEULAs {
  app_id?: number;
}

export interface CMsgRemoteClientAcceptEULA {
  app_id?: number[];
  eula_id?: string[];
  eula_version?: number[];
}

export interface CMsgRemoteClientAppStatus {
  status_updates?: CMsgRemoteClientAppStatus.AppStatus[];
}

export namespace CMsgRemoteClientAppStatus {
  export interface AppStatus {
    app_id?: number;
    app_install_state?: number;
    update_info?: AppUpdateInfo;
    shortcut_info?: CMsgRemoteClientAppStatus.ShortcutInfo;
    vr_not_required?: boolean;
    shader_update_available?: boolean;
    workshop_update_avilable?: boolean;
    download_complete?: boolean;
    cloud_status?: AppCloudStatus;
  }

  export interface ShortcutInfo {
    name?: string;
    icon?: string;
    categories?: string[];
    exepath?: string;
  }
}

export interface CMsgRemoteClientAppUpdateInfoComplete {
  result?: number;
}

export interface CMsgRemoteClientAppUpdateStopped {
  app_id?: number;
  update_info?: AppUpdateInfo;
  error_detail?: string;
  install_folder_index?: number;
  app_install_state?: number;
}

export interface CMsgRemoteClientBroadcastClientIDDeconflict {
  client_ids?: bigint[];
}

export interface CMsgRemoteClientBroadcastClientPairingExclusivity {
  if_paired_network_hash_is?: bigint;
  unpair_unless_you_are_client_id?: bigint;
  last_known_pairing_time?: number;
}

export interface CMsgRemoteClientBroadcastClientPairingState {
  my_paired_network_hash?: bigint;
  my_pairing_time?: number;
}

export interface CMsgRemoteClientBroadcastDiscovery {
  seq_num?: number;
  client_ids?: bigint[];
}

export interface CMsgRemoteClientBroadcastHeader {
  client_id?: bigint;
  msg_type?: Enums.ERemoteClientBroadcastMsg;
  instance_id?: bigint;
  device_id_OBSOLETE?: bigint;
  device_token?: Buffer;
}

export interface CMsgRemoteClientBroadcastStatus {
  version?: number;
  min_version?: number;
  connect_port?: number;
  hostname?: string;
  enabled_services?: number;
  ostype?: number;
  is64bit?: boolean;
  users?: CMsgRemoteClientBroadcastStatus.User[];
  euniverse?: number;
  timestamp?: number;
  screen_locked?: boolean;
  games_running?: boolean;
  mac_addresses?: string[];
  download_lan_peer_group?: number;
  broadcasting_active?: boolean;
  vr_active?: boolean;
  content_cache_port?: number;
  ip_addresses?: string[];
  public_ip_address?: string;
  remoteplay_active?: boolean;
  supported_services?: number;
  steam_deck?: boolean;
  steam_version?: bigint;
  vr_link_caps?: Enums.EVRLinkCaps;
  vr_link_invite_client_id?: bigint;
  connected_paired_network_hash?: bigint;
  connecting_paired_network_hash?: bigint;
  wifi_dongle_present?: boolean;
  is_low_spec_hardware?: boolean;
  gaming_device_type?: number;
}

export namespace CMsgRemoteClientBroadcastStatus {
  export interface User {
    steamid?: bigint;
    auth_key_id?: number;
  }
}

export interface CMsgRemoteClientDownloadingAppChanged {
  downloading_app_id?: number;
}

export interface CMsgRemoteClientDownloadingAppID {
  downloading_app_id?: number;
  update_info?: AppUpdateInfo;
}

export interface CMsgRemoteClientDownloadScheduleChanged {
  download_enabled?: boolean;
  start_index?: number;
  final_message?: boolean;
  num_apps_scheduled?: number;
  apps_scheduled?: number[];
}

export interface CMsgRemoteClientDownloadScheduleItemChanged {
  app_id?: number;
}

export interface CMsgRemoteClientDownloadsManagement {
  change_queue_placement?: CMsgRemoteClientDownloadsManagement.ChangeAppQueuePlacement;
  change_download_index?: CMsgRemoteClientDownloadsManagement.ChangeDownloadIndex;
  enable_all_downloads?: boolean;
  remove_from_download_list_app_id?: number;
  suspend_download_throttling?: boolean;
  uninstalling_app_id?: number;
  installing_app_id?: number;
}

export namespace CMsgRemoteClientDownloadsManagement {
  export interface ChangeAppQueuePlacement {
    app_id?: number;
    queue_placement?: number;
  }

  export interface ChangeDownloadIndex {
    app_id?: number;
    download_index?: number;
  }
}

export interface CMsgRemoteClientDownloadStatus {
  current_connections?: number;
  current_bps?: number;
  total_bytes_downloaded?: bigint;
  recent_bps?: number;
  remote_client_id?: bigint;
  download_throttle_rate?: number;
  remote_client_name?: string;
}

export interface CMsgRemoteClientGetControllerConfig {
  app_id?: number;
  controller_index?: number;
}

export interface CMsgRemoteClientGetControllerConfigResponse {
  eresult?: number;
  config_vdf?: Buffer;
}

export interface CMsgRemoteClientInstallApp {
  app_id?: number;
}

export interface CMsgRemoteClientInstallAppResponse {
  e_launch_result?: number;
}

export interface CMsgRemoteClientPairWifiAP {
  ssid?: string;
  password?: string;
  supports_progress?: boolean;
}

export interface CMsgRemoteClientPairWifiAPResponse {
  e_pair_result?: number;
  ssid?: string;
  password?: string;
  steps_done?: number;
  steps_total?: number;
  step_name?: string;
  estimated_seconds?: number;
}

export interface CMsgRemoteClientPeerContentServerChanged {
  app_id?: number;
  num_connections?: number;
  remote_client_id?: bigint;
}

export type CMsgRemoteClientPing = Record<string, never>;

export type CMsgRemoteClientPingResponse = Record<string, never>;

export interface CMsgRemoteClientRestrictAutoUpdates {
  restrict_auto_updates?: boolean;
  restrict_auto_updates_start?: number;
  restrict_auto_updates_end?: number;
}

export interface CMsgRemoteClientStartStream {
  app_id?: number;
  environment?: number;
  gamepad_count?: number;
  launch_option?: number;
  lock_parental_lock?: boolean;
  unlock_parental_lock?: string;
  maximum_resolution_x?: number;
  maximum_resolution_y?: number;
  gamepads?: CMsgRemoteClientStartStream.ReservedGamepad[];
  audio_channel_count?: number;
  supported_transport?: Enums.EStreamTransport[];
  maximum_framerate_numerator?: number;
  maximum_framerate_denominator?: number;
  display_hdr?: boolean;
  launch_only?: boolean;
  gaming_device_type?: number;
  cloud_conflict_resolution?: number;
  controller_config_conflict_resolution?: number;
}

export namespace CMsgRemoteClientStartStream {
  export interface ReservedGamepad {
    controller_type?: number;
    controller_subtype?: number;
  }
}

export interface CMsgRemoteClientStartStreamResponse {
  e_launch_result?: number;
  stream_port?: number;
  launch_options?: number[];
  auth_token?: Buffer;
  transport?: Enums.EStreamTransport;
  relay_server?: string;
  launch_task?: string;
  launch_task_detail?: string;
  launch_tasks_done?: number;
  launch_tasks_total?: number;
  vr_connection_params?: string;
  launch_only?: boolean;
  cloud_conflict?: CMsgRemoteClientStartStreamResponse.CloudConflict;
}

export namespace CMsgRemoteClientStartStreamResponse {
  export interface CloudConflict {
    appid?: number;
    local_time?: number;
    remote_time?: number;
  }
}

export interface CMsgRemoteClientStatus {
  client_id?: bigint;
  instance_id?: bigint;
  status?: CMsgRemoteClientBroadcastStatus;
}

export interface CMsgRemoteClientStreamingEnabled {
  enabled: boolean;
}

export interface CMsgRemoteClientSuspendLanPeerContent {
  suspend?: boolean;
}

export interface CMsgRemoteClientUpdateDownloadsController {
  update_download_items?: boolean;
  update_download_overview?: boolean;
}

export interface CMsgRemoteClientUploadStatus {
  served_app_id?: number;
  num_clients?: number;
  send_bytes_per_sec?: number;
  read_bytes_per_sec?: number;
  send_bytes_total?: bigint;
  read_bytes_total?: bigint;
  remote_client_id?: bigint;
  remote_client_name?: string;
}

export interface CMsgRemoteClientWifiAPStatus {
  ssid?: string;
  password?: string;
  wpa2_deprecated?: boolean;
  is_pairing_capable?: boolean;
  paired_network_hash?: bigint;
}

export type CMsgRemoteDeviceAuthorizationCancelRequest = Record<string, never>;

export interface CMsgRemoteDeviceAuthorizationConfirmed {
  result: Enums.ERemoteDeviceAuthorizationResult;
}

export interface CMsgRemoteDeviceAuthorizationRequest {
  device_token: Buffer;
  device_name?: string;
  encrypted_request: Buffer;
  auth_key?: Buffer;
  request_id?: number;
}

export namespace CMsgRemoteDeviceAuthorizationRequest {
  export const EKeyEscrowUsage = {
    k_EKeyEscrowUsageStreamingDevice: 0,
  } as const;

  export type EKeyEscrowUsage = (typeof EKeyEscrowUsage)[keyof typeof EKeyEscrowUsage];

  export interface CKeyEscrow_Ticket {
    password?: Buffer;
    identifier?: bigint;
    payload?: Buffer;
    timestamp?: number;
    usage?: CMsgRemoteDeviceAuthorizationRequest.EKeyEscrowUsage;
    device_name?: string;
    device_model?: string;
    device_serial?: string;
    device_provisioning_id?: number;
  }
}

export interface CMsgRemoteDeviceAuthorizationResponse {
  result: Enums.ERemoteDeviceAuthorizationResult;
  steamid?: bigint;
  auth_key?: Buffer;
  device_token?: Buffer;
}

export interface CMsgRemoteDeviceProofRequest {
  challenge: Buffer;
  request_id?: number;
  update_secret?: boolean;
}

export interface CMsgRemoteDeviceProofResponse {
  response: Buffer;
  request_id?: number;
  updated_secret?: boolean;
}

export interface CMsgRemoteDeviceStreamingCancelRequest {
  request_id: number;
}

export interface CMsgRemoteDeviceStreamingProgress {
  request_id: number;
  progress?: number;
}

export interface CMsgRemoteDeviceStreamingRequest {
  request_id: number;
  maximum_resolution_x?: number;
  maximum_resolution_y?: number;
  audio_channel_count?: number;
  device_version?: string;
  stream_desktop?: boolean;
  device_token?: Buffer;
  pin?: Buffer;
  enable_video_streaming?: boolean;
  enable_audio_streaming?: boolean;
  enable_input_streaming?: boolean;
  network_test?: boolean;
  client_id?: bigint;
  supported_transport?: Enums.EStreamTransport[];
  restricted?: boolean;
  form_factor?: Enums.EStreamDeviceFormFactor;
  gamepad_count?: number;
  gamepads?: CMsgRemoteDeviceStreamingRequest.ReservedGamepad[];
  gameid?: bigint;
  stream_interface?: Enums.EStreamInterface;
  maximum_framerate_numerator?: number;
  maximum_framerate_denominator?: number;
  display_hdr?: boolean;
}

export namespace CMsgRemoteDeviceStreamingRequest {
  export interface ReservedGamepad {
    controller_type?: number;
    controller_subtype?: number;
  }
}

export interface CMsgRemoteDeviceStreamingResponse {
  request_id: number;
  result: Enums.ERemoteDeviceStreamingResult;
  port?: number;
  encrypted_session_key?: Buffer;
  transport?: Enums.EStreamTransport;
  relay_server?: string;
  cert?: string;
}

export interface CMsgRemoteDeviceStreamTransportSignal {
  token?: Buffer;
  payload?: Buffer;
}

export interface CMsgRenderProcessTerminated {
  browser_handle?: number;
}

export interface CMsgRequestFullScreen {
  browser_handle?: number;
}

export interface CMsgRequestProcessInfo {
  requestid?: bigint;
}

export interface CMsgResizeGripChanged {
  browser_handle?: number;
  width?: number;
  height?: number;
}

export interface CMsgSavePageToJPEG {
  browser_handle?: number;
  url?: string;
  filename?: string;
  width?: number;
  height?: number;
}

export interface CMsgSavePageToJPEGResponse {
  browser_handle?: number;
  url?: string;
  filename?: string;
}

export interface CMsgScalePageToValue {
  browser_handle?: number;
  scale?: number;
  x?: number;
  y?: number;
}

export interface CMsgScreenDPI {
  browser_handle?: number;
  dpi_scaling?: number;
}

export interface CMsgScreenInformationChanged {
  browser_handle?: number;
  override_width?: number;
  override_height?: number;
}

export interface CMsgSearchResults {
  browser_handle?: number;
  activeMatch?: number;
  results?: number;
}

export interface CMsgSelectOSBranchParams {
  branch?: Enums.EOSBranch;
  custom_branch?: string;
}

export interface CMsgSetAccessibilitySettings {
  reduced_motion_enabled?: boolean;
  preferred_contrast?: Enums.EAccessibilityContrastMode;
  minimum_font_size?: number;
}

export interface CMsgSetBlockInput {
  browser_handle?: number;
  enabled?: boolean;
}

export interface CMsgSetBrowserViewDomainRequestMapping {
  request_domain?: string;
  default_local_path?: string;
}

export interface CMsgSetCookie {
  key?: string;
  value?: string;
  path?: string;
  host?: string;
  expires?: number;
  secure?: boolean;
  httponly?: boolean;
  samesite?: number;
}

export interface CMsgSetCursor {
  browser_handle?: number;
  cursor?: number;
  custom_data?: Buffer;
  wide?: number;
  tall?: number;
  xhotspot?: number;
  yhotspot?: number;
}

export interface CMsgSetFocus {
  browser_handle?: number;
  focus?: boolean;
}

export interface CMsgSetForceDeviceScaleFactors {
  dpi_scale?: number;
  browser_scale?: number;
}

export interface CMsgSetForegroundWindow {
  browser_handle?: number;
}

export interface CMsgSetHorizontalScroll {
  browser_handle?: number;
  scroll?: number;
}

export interface CMsgSetHTMLTitle {
  browser_handle?: number;
  title?: string;
}

export interface CMsgSetLocalFileRequestMapping {
  browser_handle?: number;
  request_url?: string;
  default_local_path?: string;
  routes?: CMsgSetLocalFileRequestMapping.AdditionalRoute[];
}

export namespace CMsgSetLocalFileRequestMapping {
  export interface ClientAssetRoute {
    type?: number;
    remote_base_url?: string;
    fallback_local_path?: string;
    mark_used_when_read?: boolean;
  }

  export interface AdditionalRoute {
    relative_url?: string;
    local_path?: string;
    allowed_extensions?: string;
    url_rewrite?: boolean;
    client_asset?: CMsgSetLocalFileRequestMapping.ClientAssetRoute;
  }
}

export interface CMsgSetNetFakeLocalSystemState {
  state?: number;
}

export interface CMsgSetPIDShuttingDown {
  browser_handle?: number;
}

export interface CMsgSetProtocolBlockList {
  browser_handle?: number;
  list?: string;
}

export interface CMsgSetSharedPaintBuffers {
  browser_handle?: number;
  wide?: number;
  tall?: number;
  source_pid?: bigint;
  source_handle?: bigint;
  handle?: bigint;
  texture_handles?: bigint[];
  adapter_luid?: bigint;
}

export interface CMsgSetSimulatedLatency {
  latency_ms?: number;
}

export interface CMsgSetSteamBetaName {
  steam_beta_name?: string;
}

export interface CMsgSetSteamID {
  steam_id?: bigint;
}

export interface CMsgSetTargetFrameRate {
  browser_handle?: number;
  nTargetFrameRate?: number;
}

export interface CMsgSettingVariant {
  /** oneof value */
  value_bool?: boolean;
  /** oneof value */
  value_int32?: number;
  /** oneof value */
  value_uint32?: number;
  /** oneof value */
  value_uint64?: bigint;
  /** oneof value */
  value_float?: number;
  /** oneof value */
  value_string?: string;
  /** oneof value */
  value_hotkey?: CMsgHotkey;
}

export interface CMsgSetTouchGesturesToCancel {
  browser_handle?: number;
  gestures?: number[];
}

export interface CMsgSetUIMode {
  ui_mode?: number;
}

export interface CMsgSetVerticalScroll {
  browser_handle?: number;
  scroll?: number;
}

export interface CMsgSetVRKeyboardVisibility {
  browser_handle?: number;
  visible?: boolean;
}

export interface CMsgSetWindowPosition {
  browser_handle?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  min_width?: number;
  min_height?: number;
  max_width?: number;
  max_height?: number;
}

export interface CMsgSetWindowStackingOrder {
  browser_handle?: number;
  estackingorder?: number;
}

export interface CMsgSetWindowVisibility {
  browser_handle?: number;
  visible?: boolean;
}

export interface CMsgSetZoomLevel {
  browser_handle?: number;
  zoom?: number;
}

export interface CMsgShortcutAppIds {
  appids?: number[];
}

export interface CMsgShortcutInfo {
  appid?: number;
  exe?: string;
  start_dir?: string;
  icon?: string;
  path?: string;
  args?: string;
  app_name?: string;
  override_appid?: number;
  flatpak_appid?: string;
  tags?: string[];
  remote_client_id?: bigint;
  is_hidden?: boolean;
  is_temporary?: boolean;
  is_openvr?: boolean;
  allow_desktop_config?: boolean;
  allow_overlay?: boolean;
  rt_last_played_time?: number;
  is_devkit_shortcut?: boolean;
  devkit_gameid?: string;
  remote_launch_available?: boolean;
  sortas?: string;
}

export interface CMsgShortcutInfos {
  shorcuts?: CMsgShortcutInfo[];
}

export interface CMsgShowBrowserContextMenu {
  browser_handle?: number;
  custom_commands?: CMsgShowBrowserContextMenu.ContextCommand[];
  type_flags?: number;
  page_url?: string;
  coord_x?: number;
  coord_y?: number;
  link_url?: string;
  unfiltered_link_url?: string;
  selection_text?: string;
  misspelled_word?: string;
  edit_state_flags?: number;
}

export namespace CMsgShowBrowserContextMenu {
  export interface ContextCommand {
    id?: number;
    label?: string;
  }
}

export interface CMsgShowPopup {
  browser_handle?: number;
}

export interface CMsgShowToolTip {
  browser_handle?: number;
  text?: string;
}

export interface CMsgShowWindow {
  browser_handle?: number;
}

export interface CMsgSizePopup {
  browser_handle?: number;
  x?: number;
  y?: number;
  wide?: number;
  tall?: number;
}

export interface CMsgSleepManagerState {
  is_low_power_download_supported?: boolean;
  current_state?: Enums.ESystemPowerState;
}

export interface CMsgSplashWindow {
  window?: bigint;
}

export interface CMsgStartDownload {
  browser_handle?: number;
  url?: string;
}

export interface CMsgStartRequest {
  browser_handle?: number;
  url?: string;
  target?: string;
  postData?: string;
  bIsRedirect?: boolean;
}

export interface CMsgStartRequestResponse {
  browser_handle?: number;
  bAllow?: boolean;
}

export interface CMsgStartTracing {
  categories?: string;
  file?: string;
  duration_ms?: number;
}

export interface CMsgStatusText {
  browser_handle?: number;
  text?: string;
}

export interface CMsgSteamAuthCookiesSet {
  success?: boolean;
}

export interface CMsgSteamAuthNeeded {
  filler?: boolean;
}

export interface CMsgSteamDatagramCachedCredentialsForApp {
  private_key?: Buffer;
  cert?: Buffer;
  relay_tickets?: Buffer[];
}

export interface CMsgSteamDatagramCertificate {
  key_type?: CMsgSteamDatagramCertificate.EKeyType;
  key_data?: Buffer;
  legacy_steam_id?: bigint;
  legacy_identity_binary?: CMsgSteamNetworkingIdentityLegacyBinary;
  identity_string?: string;
  gameserver_datacenter_ids?: number[];
  time_created?: number;
  time_expiry?: number;
  app_ids?: number[];
  ip_addresses?: string[];
}

export namespace CMsgSteamDatagramCertificate {
  export const EKeyType = {
    INVALID: 0,
    ED25519: 1,
  } as const;

  export type EKeyType = (typeof EKeyType)[keyof typeof EKeyType];
}

export interface CMsgSteamDatagramCertificateRequest {
  cert?: CMsgSteamDatagramCertificate;
}

export interface CMsgSteamDatagramCertificateSigned {
  cert?: Buffer;
  ca_key_id?: bigint;
  ca_signature?: Buffer;
  private_key_data?: Buffer;
}

export interface CMsgSteamDatagramClientPingSampleReply {
  connection_id?: number;
  relay_override_active?: boolean;
  tos?: CMsgTOSTreatment;
  pops?: CMsgSteamDatagramClientPingSampleReply.POP[];
}

export namespace CMsgSteamDatagramClientPingSampleReply {
  export interface POP {
    pop_id?: number;
    front_ping_ms?: number;
    cluster_penalty?: number;
    e2e_ping_ms?: number;
    e2e_score?: number;
    e2e_p2p_peer_relay_pop_id?: number;
    dc_ping_ms?: number;
    dc_score?: number;
    dc_via_relay_pop_id?: number;
  }
}

export interface CMsgSteamDatagramClientPingSampleRequest {
  connection_id?: number;
}

export interface CMsgSteamDatagramClientSwitchedPrimary {
  connection_id?: number;
  from_ip?: number;
  from_port?: number;
  from_router_cluster?: number;
  from_active_time?: number;
  from_active_packets_recv?: number;
  from_dropped_reason?: string;
  gap_ms?: number;
  from_quality_now?: CMsgSteamDatagramClientSwitchedPrimary.RouterQuality;
  to_quality_now?: CMsgSteamDatagramClientSwitchedPrimary.RouterQuality;
  from_quality_then?: CMsgSteamDatagramClientSwitchedPrimary.RouterQuality;
  to_quality_then?: CMsgSteamDatagramClientSwitchedPrimary.RouterQuality;
  from_migrate_request?: CMsgSteamDatagramClientSwitchedPrimary.EMigrateRequest;
}

export namespace CMsgSteamDatagramClientSwitchedPrimary {
  export const EMigrateRequest = {
    k_EMigrateRequest_Unknown: 0,
    k_EMigrateRequest_None: 1,
    k_EMigrateRequest_ObeyedTarget: 2,
    k_EMigrateRequest_ChoseDifferent: 3,
  } as const;

  export type EMigrateRequest = (typeof EMigrateRequest)[keyof typeof EMigrateRequest];

  export interface RouterQuality {
    score?: number;
    front_ping?: number;
    back_ping?: number;
    seconds_until_down?: number;
  }
}

export interface CMsgSteamDatagramConnectionClosed {
  to_connection_id?: number;
  from_connection_id?: number;
  from_identity_string?: string;
  legacy_from_identity_binary?: CMsgSteamNetworkingIdentityLegacyBinary;
  legacy_from_steam_id?: bigint;
  legacy_gameserver_relay_session_id?: number;
  to_relay_session_id?: number;
  from_relay_session_id?: number;
  forward_target_relay_routing_token?: Buffer;
  forward_target_revision?: number;
  relay_mode?: CMsgSteamDatagramConnectionClosed.ERelayMode;
  debug?: string;
  reason_code?: number;
  routing_secret?: bigint;
  not_primary_session?: boolean;
  not_primary_transport?: boolean;
  relay_override_active?: boolean;
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  p2p_routing_summary?: CMsgSteamDatagramP2PRoutingSummary;
}

export namespace CMsgSteamDatagramConnectionClosed {
  export const ERelayMode = {
    None: 0,
    EndToEnd: 1,
    ClosedByPeer: 2,
  } as const;

  export type ERelayMode = (typeof ERelayMode)[keyof typeof ERelayMode];
}

export interface CMsgSteamDatagramConnectionQuality {
  instantaneous?: CMsgSteamDatagramLinkInstantaneousStats;
  lifetime?: CMsgSteamDatagramLinkLifetimeStats;
}

export interface CMsgSteamDatagramConnectionStatsClientToRouter {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  client_connection_id?: number;
  seq_num_c2r?: number;
  seq_num_e2e?: number;
}

export namespace CMsgSteamDatagramConnectionStatsClientToRouter {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
    NOT_PRIMARY_SESSION: 8,
    CLIENT_RELAY_OVERRIDE: 32,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectionStatsP2PClientToRouter {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  p2p_routing_summary?: CMsgSteamDatagramP2PRoutingSummary;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  forward_target_relay_routing_token?: Buffer;
  forward_target_revision?: number;
  routes?: Buffer;
  ack_peer_routes_revision?: number;
  connection_id?: number;
  seq_num_c2r?: number;
  seq_num_e2e?: number;
}

export namespace CMsgSteamDatagramConnectionStatsP2PClientToRouter {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
    NOT_PRIMARY_SESSION: 8,
    NOT_PRIMARY_TRANSPORT_E2E: 16,
    CLIENT_RELAY_OVERRIDE: 32,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectionStatsP2PRouterToClient {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  seconds_until_shutdown?: number;
  migrate_request_ip?: number;
  migrate_request_port?: number;
  scoring_penalty_relay_cluster?: number;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  ack_forward_target_revision?: number;
  routes?: Buffer;
  ack_peer_routes_revision?: number;
  connection_id?: number;
  seq_num_r2c?: number;
  seq_num_e2e?: number;
}

export namespace CMsgSteamDatagramConnectionStatsP2PRouterToClient {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
    NOT_PRIMARY_TRANSPORT_E2E: 16,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectionStatsRouterToClient {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  seconds_until_shutdown?: number;
  migrate_request_ip?: number;
  migrate_request_port?: number;
  scoring_penalty_relay_cluster?: number;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  client_connection_id?: number;
  seq_num_r2c?: number;
  seq_num_e2e?: number;
}

export namespace CMsgSteamDatagramConnectionStatsRouterToClient {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectionStatsRouterToServer {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  seq_num_r2s?: number;
  seq_num_e2e?: number;
  client_identity_string?: string;
  legacy_client_steam_id?: bigint;
  relay_session_id?: number;
  client_connection_id?: number;
  server_connection_id?: number;
  routing_secret?: bigint;
}

export namespace CMsgSteamDatagramConnectionStatsRouterToServer {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectionStatsServerToRouter {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  seq_num_s2r?: number;
  seq_num_e2e?: number;
  relay_session_id?: number;
  client_connection_id?: number;
  server_connection_id?: number;
}

export namespace CMsgSteamDatagramConnectionStatsServerToRouter {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectOK {
  client_connection_id?: number;
  server_connection_id?: number;
  your_timestamp?: bigint;
  delay_time_usec?: number;
  gameserver_relay_session_id?: number;
  crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
  cert?: CMsgSteamDatagramCertificateSigned;
}

export interface CMsgSteamDatagramConnectRequest {
  connection_id?: number;
  my_timestamp?: bigint;
  ping_est_ms?: number;
  virtual_port?: number;
  gameserver_relay_session_id?: number;
  crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
  cert?: CMsgSteamDatagramCertificateSigned;
  routing_secret?: bigint;
  legacy_client_steam_id?: bigint;
}

export interface CMsgSteamDatagramDiagnostic {
  severity?: number;
  text?: string;
}

export interface CMsgSteamDatagramGameCoordinatorServerLogin {
  time_generated?: number;
  appid?: number;
  routing?: Buffer;
  appdata?: Buffer;
  legacy_identity_binary?: Buffer;
  identity_string?: string;
  dummy_steam_id?: bigint;
}

export interface CMsgSteamDatagramGameserverPingReplyData {
  echo_relay_unix_time?: number;
  echo?: Buffer;
  legacy_challenge?: bigint;
  legacy_router_timestamp?: number;
  data_center_id?: number;
  appid?: number;
  protocol_version?: number;
  build?: string;
  network_config_version?: bigint;
  my_unix_time?: number;
  routing_blob?: Buffer;
}

export interface CMsgSteamDatagramGameserverPingRequestBody {
  relay_popid?: number;
  your_public_ip?: CMsgSteamNetworkingIPAddress;
  your_public_port?: number;
  relay_unix_time?: bigint;
  routing_secret?: bigint;
  my_ips?: CMsgSteamNetworkingIPAddress[];
  echo?: Buffer;
}

export interface CMsgSteamDatagramGameserverPingRequestEnvelope {
  cert?: CMsgSteamDatagramCertificateSigned;
  signed_data?: Buffer;
  signature?: Buffer;
  legacy_your_public_ip?: number;
  legacy_your_public_port?: number;
  legacy_relay_unix_time?: number;
  legacy_challenge?: bigint;
  legacy_router_timestamp?: number;
  dummy_pad?: Buffer;
}

export interface CMsgSteamDatagramGameserverSessionEstablished {
  connection_id?: number;
  gameserver_identity_string?: string;
  seconds_until_shutdown?: number;
  seq_num_r2c?: number;
  dummy_legacy_identity_binary?: Buffer;
  legacy_gameserver_steamid?: bigint;
}

export interface CMsgSteamDatagramGameserverSessionRequest {
  ticket?: Buffer;
  challenge_time?: number;
  challenge?: bigint;
  client_connection_id?: number;
  server_connection_id?: number;
  network_config_version?: bigint;
  protocol_version?: number;
  platform?: string;
  build?: string;
  dev_gameserver_identity?: string;
  dev_client_cert?: CMsgSteamDatagramCertificateSigned;
}

export interface CMsgSteamDatagramHostedServerAddressPlaintext {
  ipv4?: number;
  ipv6?: Buffer;
  port?: number;
  routing_secret?: bigint;
  protocol_version?: number;
}

export interface CMsgSteamDatagramLinkInstantaneousStats {
  out_packets_per_sec_x10?: number;
  out_bytes_per_sec?: number;
  in_packets_per_sec_x10?: number;
  in_bytes_per_sec?: number;
  ping_ms?: number;
  packets_dropped_pct?: number;
  packets_weird_sequence_pct?: number;
  peak_jitter_usec?: number;
}

export interface CMsgSteamDatagramLinkLifetimeStats {
  connected_seconds?: number;
  packets_sent?: bigint;
  kb_sent?: bigint;
  packets_recv?: bigint;
  kb_recv?: bigint;
  packets_recv_sequenced?: bigint;
  packets_recv_dropped?: bigint;
  packets_recv_out_of_order?: bigint;
  packets_recv_out_of_order_corrected?: bigint;
  packets_recv_duplicate?: bigint;
  packets_recv_lurch?: bigint;
  multipath_packets_recv_sequenced?: bigint[];
  multipath_packets_recv_later?: bigint[];
  multipath_send_enabled?: number;
  quality_histogram_100?: number;
  quality_histogram_99?: number;
  quality_histogram_97?: number;
  quality_histogram_95?: number;
  quality_histogram_90?: number;
  quality_histogram_75?: number;
  quality_histogram_50?: number;
  quality_histogram_1?: number;
  quality_histogram_dead?: number;
  quality_ntile_2nd?: number;
  quality_ntile_5th?: number;
  quality_ntile_25th?: number;
  quality_ntile_50th?: number;
  ping_histogram_25?: number;
  ping_histogram_50?: number;
  ping_histogram_75?: number;
  ping_histogram_100?: number;
  ping_histogram_125?: number;
  ping_histogram_150?: number;
  ping_histogram_200?: number;
  ping_histogram_300?: number;
  ping_histogram_max?: number;
  ping_ntile_5th?: number;
  ping_ntile_50th?: number;
  ping_ntile_75th?: number;
  ping_ntile_95th?: number;
  ping_ntile_98th?: number;
  jitter_histogram_negligible?: number;
  jitter_histogram_1?: number;
  jitter_histogram_2?: number;
  jitter_histogram_5?: number;
  jitter_histogram_10?: number;
  jitter_histogram_20?: number;
}

export interface CMsgSteamDatagramNoConnection {
  to_connection_id?: number;
  from_connection_id?: number;
  legacy_gameserver_relay_session_id?: number;
  to_relay_session_id?: number;
  from_relay_session_id?: number;
  from_identity_string?: string;
  legacy_from_steam_id?: bigint;
  end_to_end?: boolean;
  not_primary_session?: boolean;
  not_primary_transport?: boolean;
  relay_override_active?: boolean;
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  p2p_routing_summary?: CMsgSteamDatagramP2PRoutingSummary;
  routing_secret?: bigint;
  dummy_pad?: number;
}

export interface CMsgSteamDatagramNoSessionRelayToClient {
  connection_id?: number;
  your_public_ip?: number;
  your_public_port?: number;
  server_time?: number;
  challenge?: bigint;
  seconds_until_shutdown?: number;
}

export interface CMsgSteamDatagramNoSessionRelayToPeer {
  legacy_relay_session_id?: number;
  from_relay_session_id?: number;
  from_connection_id?: number;
  kludge_pad?: bigint;
}

export interface CMsgSteamDatagramP2PBadRouteRouterToClient {
  connection_id?: number;
  failed_relay_routing_token?: Buffer;
  ack_forward_target_revision?: number;
  kludge_pad?: bigint;
}

export interface CMsgSteamDatagramP2PRoutes {
  relay_clusters?: CMsgSteamDatagramP2PRoutes.RelayCluster[];
  routes?: CMsgSteamDatagramP2PRoutes.Route[];
  revision?: number;
}

export namespace CMsgSteamDatagramP2PRoutes {
  export interface RelayCluster {
    pop_id?: number;
    ping_ms?: number;
    score_penalty?: number;
    session_relay_routing_token?: Buffer;
  }

  export interface Route {
    my_pop_id?: number;
    your_pop_id?: number;
    legacy_score?: number;
    interior_score?: number;
  }
}

export interface CMsgSteamDatagramP2PRoutingSummary {
  ice?: CMsgSteamNetworkingICESessionSummary;
  sdr?: CMsgSteamNetworkingP2PSDRRoutingSummary;
}

export interface CMsgSteamDatagramP2PSessionEstablished {
  connection_id?: number;
  seconds_until_shutdown?: number;
  relay_routing_token?: Buffer;
  seq_num_r2c?: number;
}

export interface CMsgSteamDatagramP2PSessionRequest {
  cert?: CMsgSteamDatagramCertificateSigned;
  body?: Buffer;
  signature?: Buffer;
}

export interface CMsgSteamDatagramP2PSessionRequestBody {
  challenge_time?: number;
  challenge?: bigint;
  client_connection_id?: number;
  legacy_peer_steam_id?: bigint;
  peer_identity_string?: string;
  peer_connection_id?: number;
  encrypted_data?: Buffer;
  encryption_your_public_key_lead_byte?: number;
  encryption_my_ephemeral_public_key?: Buffer;
  protocol_version?: number;
  network_config_version?: bigint;
  platform?: string;
  build?: string;
}

export namespace CMsgSteamDatagramP2PSessionRequestBody {
  export interface EncryptedData {
    peer_identity_string?: string;
  }
}

export interface CMsgSteamDatagramRelayAuthTicket {
  time_expiry?: number;
  authorized_client_identity_string?: string;
  gameserver_identity_string?: string;
  authorized_public_ip?: number;
  gameserver_address?: Buffer;
  app_id?: number;
  virtual_port?: number;
  extra_fields?: CMsgSteamDatagramRelayAuthTicket.ExtraField[];
  legacy_authorized_steam_id?: bigint;
  legacy_gameserver_steam_id?: bigint;
  legacy_gameserver_pop_id?: number;
  legacy_authorized_client_identity_binary?: Buffer;
  legacy_gameserver_identity_binary?: Buffer;
}

export namespace CMsgSteamDatagramRelayAuthTicket {
  export interface ExtraField {
    name?: string;
    string_value?: string;
    int64_value?: bigint;
    fixed64_value?: bigint;
  }
}

export interface CMsgSteamDatagramRouterPingReply {
  client_timestamp?: number;
  latency_datacenter_ids?: number[];
  latency_ping_ms?: number[];
  latency_datacenter_ids_p2p?: number[];
  latency_ping_ms_p2p?: number[];
  your_public_ip?: number;
  your_public_port?: number;
  server_time?: number;
  challenge?: bigint;
  seconds_until_shutdown?: number;
  client_cookie?: number;
  recv_tos?: number;
  echo_sent_tos?: number;
  sent_tos?: number;
  echo_request_reply_tos?: number;
  scoring_penalty_relay_cluster?: number;
  flags?: number;
  route_exceptions?: CMsgSteamDatagramRouterPingReply.RouteException[];
  alt_addresses?: CMsgSteamDatagramRouterPingReply.AltAddress[];
  dummy_pad?: Buffer;
  dummy_varint?: bigint;
}

export namespace CMsgSteamDatagramRouterPingReply {
  export const Flags = {
    FLAG_MAYBE_MORE_DATA_CENTERS: 1,
    FLAG_MAYBE_MORE_ALT_ADDRESSES: 2,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];

  export interface RouteException {
    data_center_id?: number;
    flags?: number;
    penalty?: number;
  }

  export interface AltAddress {
    ipv4?: number;
    port?: number;
    penalty?: number;
    protocol?: CMsgSteamDatagramRouterPingReply.AltAddress.Protocol;
    id?: string;
  }

  export namespace AltAddress {
    export const Protocol = {
      DefaultProtocol: 0,
    } as const;

    export type Protocol = (typeof Protocol)[keyof typeof Protocol];
  }
}

export interface CMsgSteamDatagramSessionCryptInfo {
  key_type?: CMsgSteamDatagramSessionCryptInfo.EKeyType;
  key_data?: Buffer;
  nonce?: bigint;
  protocol_version?: number;
  ciphers?: Enums.ESteamNetworkingSocketsCipher[];
}

export namespace CMsgSteamDatagramSessionCryptInfo {
  export const EKeyType = {
    INVALID: 0,
    CURVE25519: 1,
  } as const;

  export type EKeyType = (typeof EKeyType)[keyof typeof EKeyType];
}

export interface CMsgSteamDatagramSessionCryptInfoSigned {
  info?: Buffer;
  signature?: Buffer;
}

export interface CMsgSteamDatagramSetSecondaryAddressRequest {
  client_main_ip?: number;
  client_main_port?: number;
  client_connection_id?: number;
  client_identity?: string;
  request_send_duplication?: boolean;
  kludge_pad?: Buffer;
}

export interface CMsgSteamDatagramSetSecondaryAddressResult {
  success?: boolean;
  message?: string;
}

export interface CMsgSteamDatagramSignedGameCoordinatorServerLogin {
  cert?: CMsgSteamDatagramCertificateSigned;
  login?: Buffer;
  signature?: Buffer;
}

export interface CMsgSteamDatagramSignedMessageGeneric {
  cert?: CMsgSteamDatagramCertificateSigned;
  signed_data?: Buffer;
  signature?: Buffer;
  dummy_pad?: Buffer;
}

export interface CMsgSteamDatagramSignedRelayAuthTicket {
  reserved_do_not_use?: bigint;
  ticket?: Buffer;
  signature?: Buffer;
  key_id?: bigint;
  certs?: CMsgSteamDatagramCertificateSigned[];
}

export interface CMsgSteamNetworkingICESessionSummary {
  failure_reason_code?: number;
  local_candidate_types?: number;
  remote_candidate_types?: number;
  initial_route_kind?: number;
  initial_ping?: number;
  initial_score?: number;
  negotiation_ms?: number;
  best_route_kind?: number;
  best_ping?: number;
  best_score?: number;
  best_time?: number;
  selected_seconds?: number;
  user_settings?: number;
  ice_enable_var?: number;
  local_candidate_types_allowed?: number;
}

export interface CMsgSteamNetworkingIdentityLegacyBinary {
  steam_id?: bigint;
  generic_bytes?: Buffer;
  generic_string?: string;
  ipv6_and_port?: Buffer;
}

export interface CMsgSteamNetworkingIPAddress {
  v4?: number;
  v6?: Buffer;
}

export interface CMsgSteamNetworkingP2PRendezvous {
  from_identity?: string;
  from_connection_id?: number;
  to_identity?: string;
  to_connection_id?: number;
  sdr_routes?: Buffer;
  ack_peer_routes_revision?: number;
  ice_enabled?: boolean;
  hosted_server_ticket?: Buffer;
  connect_request?: CMsgSteamNetworkingP2PRendezvous.ConnectRequest;
  connect_ok?: CMsgSteamNetworkingP2PRendezvous.ConnectOK;
  connection_closed?: CMsgSteamNetworkingP2PRendezvous.ConnectionClosed;
  ack_reliable_msg?: number;
  first_reliable_msg?: number;
  reliable_messages?: CMsgSteamNetworkingP2PRendezvous.ReliableMessage[];
  application_messages?: CMsgSteamNetworkingP2PRendezvous.ApplicationMessage[];
}

export namespace CMsgSteamNetworkingP2PRendezvous {
  export interface ConnectRequest {
    crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
    cert?: CMsgSteamDatagramCertificateSigned;
    to_virtual_port?: number;
    from_virtual_port?: number;
    from_fakeip?: string;
  }

  export interface ConnectOK {
    crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
    cert?: CMsgSteamDatagramCertificateSigned;
  }

  export interface ConnectionClosed {
    debug?: string;
    reason_code?: number;
  }

  export interface ReliableMessage {
    ice?: CMsgICERendezvous;
  }

  export interface ApplicationMessage {
    data?: Buffer;
    msg_num?: bigint;
    flags?: number;
    lane_idx?: number;
  }
}

export interface CMsgSteamNetworkingP2PSDRRoutingSummary {
  initial_ping?: number;
  initial_ping_front_local?: number;
  initial_ping_front_remote?: number;
  initial_score?: number;
  initial_pop_local?: number;
  initial_pop_remote?: number;
  best_ping?: number;
  best_ping_front_local?: number;
  best_ping_front_remote?: number;
  best_score?: number;
  best_pop_local?: number;
  best_pop_remote?: number;
  best_time?: number;
  negotiation_ms?: number;
  selected_seconds?: number;
}

export interface CMsgSteamSockets_UDP_ChallengeReply {
  connection_id?: number;
  challenge?: bigint;
  your_timestamp?: bigint;
  protocol_version?: number;
}

export interface CMsgSteamSockets_UDP_ChallengeRequest {
  connection_id?: number;
  my_timestamp?: bigint;
  protocol_version?: number;
}

export interface CMsgSteamSockets_UDP_ConnectionClosed {
  to_connection_id?: number;
  from_connection_id?: number;
  debug?: string;
  reason_code?: number;
}

export interface CMsgSteamSockets_UDP_ConnectOK {
  client_connection_id?: number;
  server_connection_id?: number;
  your_timestamp?: bigint;
  delay_time_usec?: number;
  crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
  cert?: CMsgSteamDatagramCertificateSigned;
  identity_string?: string;
  legacy_server_steam_id?: bigint;
  legacy_identity_binary?: CMsgSteamNetworkingIdentityLegacyBinary;
}

export interface CMsgSteamSockets_UDP_ConnectRequest {
  client_connection_id?: number;
  challenge?: bigint;
  my_timestamp?: bigint;
  ping_est_ms?: number;
  crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
  cert?: CMsgSteamDatagramCertificateSigned;
  legacy_protocol_version?: number;
  identity_string?: string;
  legacy_client_steam_id?: bigint;
  legacy_identity_binary?: CMsgSteamNetworkingIdentityLegacyBinary;
}

export interface CMsgSteamSockets_UDP_NoConnection {
  from_connection_id?: number;
  to_connection_id?: number;
}

export interface CMsgSteamSockets_UDP_Stats {
  stats?: CMsgSteamDatagramConnectionQuality;
  flags?: number;
}

export namespace CMsgSteamSockets_UDP_Stats {
  export const Flags = {
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
    NOT_PRIMARY_TRANSPORT_E2E: 16,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamUIBrowserWindow {
  id?: number;
  pid?: number;
  browser_id?: number;
  window_type?: number;
  x?: number;
  y?: number;
  appid?: bigint;
  parent_window_handle?: bigint;
  app_name?: string;
  gamepadui_via_gamescope?: boolean;
}

export interface CMsgStopFind {
  browser_handle?: number;
}

export interface CMsgStopLoad {
  browser_handle?: number;
}

export interface CMsgStorageDevicesData {
  drives?: CMsgStorageDevicesData.Drive[];
  block_devices?: CMsgStorageDevicesData.BlockDevice[];
  is_unmount_supported?: boolean;
  is_trim_supported?: boolean;
  is_trim_running?: boolean;
}

export namespace CMsgStorageDevicesData {
  export interface Drive {
    id?: number;
    model?: string;
    vendor?: string;
    serial?: string;
    is_ejectable?: boolean;
    size_bytes?: bigint;
    media_type?: Enums.EStorageDriveMediaType;
  }

  export interface BlockDevice {
    id?: number;
    drive_id?: number;
    path?: string;
    friendly_path?: string;
    label?: string;
    size_bytes?: bigint;
    is_formattable?: boolean;
    is_read_only?: boolean;
    is_root_device?: boolean;
    content_type?: Enums.EStorageBlockContentType;
    filesystem_type?: Enums.EStorageBlockFileSystemType;
    mount_path?: string;
  }
}

export interface CMsgSystemAudioManagerDevice {
  base?: CMsgSystemAudioManagerObject;
  name?: string;
  nick?: string;
  description?: string;
  api?: string;
}

export interface CMsgSystemAudioManagerLink {
  base?: CMsgSystemAudioManagerObject;
  output_node_id?: number;
  output_port_id?: number;
  input_node_id?: number;
  input_port_id?: number;
}

export interface CMsgSystemAudioManagerNode {
  base?: CMsgSystemAudioManagerObject;
  device_id?: number;
  name?: string;
  nick?: string;
  description?: string;
  edirection?: Enums.ESystemAudioDirection;
  volume?: CMsgSystemAudioVolume;
}

export interface CMsgSystemAudioManagerObject {
  id?: number;
  rtime_last_update?: number;
}

export interface CMsgSystemAudioManagerPort {
  base?: CMsgSystemAudioManagerObject;
  node_id?: number;
  name?: string;
  alias?: string;
  etype?: Enums.ESystemAudioPortType;
  edirection?: Enums.ESystemAudioPortDirection;
  is_physical?: boolean;
  is_terminal?: boolean;
  is_control?: boolean;
  is_monitor?: boolean;
}

export interface CMsgSystemAudioManagerState {
  rtime_filter?: number;
  counter?: number;
  hw?: CMsgSystemAudioManagerStateHW;
}

export interface CMsgSystemAudioManagerStateHW {
  devices?: CMsgSystemAudioManagerDevice[];
  nodes?: CMsgSystemAudioManagerNode[];
  ports?: CMsgSystemAudioManagerPort[];
  links?: CMsgSystemAudioManagerLink[];
}

export interface CMsgSystemAudioManagerUpdateSomething {
  counter?: number;
}

export interface CMsgSystemAudioVolume {
  entries?: CMsgSystemAudioVolume.ChannelEntry[];
  is_muted?: boolean;
}

export namespace CMsgSystemAudioVolume {
  export interface ChannelEntry {
    echannel?: Enums.ESystemAudioChannel;
    volume?: number;
  }
}

export interface CMsgSystemDisplay {
  id?: number;
  name?: string;
  description?: string;
  is_primary?: boolean;
  is_enabled?: boolean;
  is_internal?: boolean;
  has_mode_override?: boolean;
  width_mm?: number;
  height_mm?: number;
  current_mode_id?: number;
  modes?: CMsgSystemDisplayMode[];
  refresh_rate_min?: number;
  refresh_rate_max?: number;
  is_vrr_capable?: boolean;
  is_vrr_output_active?: boolean;
  is_hdr_capable?: boolean;
  is_hdr_output_active?: boolean;
  supported_refresh_rates?: number[];
  rgb_range?: Enums.EDisplayManagerRGBRange;
}

export interface CMsgSystemDisplayManagerGameResolution {
  width?: number;
  height?: number;
}

export interface CMsgSystemDisplayManagerSetMode {
  display_id?: number;
  mode_id?: number;
  rgb_range?: Enums.EDisplayManagerRGBRange;
}

export interface CMsgSystemDisplayManagerState {
  displays?: CMsgSystemDisplay[];
  is_mode_switching_supported?: boolean;
  compatibility_mode?: Enums.ESystemDisplayCompatibilityMode;
  game_resolution_override_native?: CMsgSystemDisplayManagerGameResolution;
  game_resolution_override_default?: CMsgSystemDisplayManagerGameResolution;
}

export interface CMsgSystemDisplayMode {
  id?: number;
  width?: number;
  height?: number;
  refresh_hz?: number;
}

export interface CMsgSystemDockState {
  update_state?: CMsgSystemDockUpdateState;
}

export interface CMsgSystemDockUpdateFirmware {
  check_only?: boolean;
}

export interface CMsgSystemDockUpdateState {
  state?: Enums.EUpdaterState;
  rtime_last_checked?: number;
  version_current?: string;
  version_available?: string;
  stage_progress?: number;
  rtime_estimated_completion?: number;
  old_fw_workaround?: number;
}

export interface CMsgSystemManagerSettings {
  idle_backlight_dim_battery_seconds?: number;
  idle_backlight_dim_ac_seconds?: number;
  is_adaptive_brightness_available?: boolean;
  display_adaptive_brightness_enabled?: boolean;
  display_nightmode_enabled?: boolean;
  display_nightmode_tintstrength?: number;
  display_nightmode_maxhue?: number;
  display_nightmode_maxsat?: number;
  display_nightmode_uiexp?: number;
  display_nightmode_blend?: number;
  display_nightmode_reset?: boolean;
  display_nightmode_schedule_enabled?: boolean;
  display_nightmode_schedule_starttime?: number;
  display_nightmode_schedule_endtime?: number;
  display_diagnostics_enabled?: boolean;
  als_lux_primary?: number;
  als_lux_median?: number;
  display_backlight_raw?: number;
  display_brightness_adaptivemin?: number;
  display_brightness_adaptivemax?: number;
  is_fan_control_available?: boolean;
  fan_control_mode?: Enums.ESystemFanControlMode;
  is_display_brightness_available?: boolean;
  is_display_colormanagement_available?: boolean;
  display_colorgamut?: number;
  als_lux_alternate?: number;
  is_display_colortemp_available?: boolean;
  display_colortemp?: number;
  display_colortemp_default?: number;
  display_colortemp_enabled?: boolean;
  display_colorgamut_labelset?: Enums.EColorGamutLabelSet;
  display_brightness_overdrive_hdr_split?: number;
}

export interface CMsgSystemPerfDiagnosticEntry {
  name?: string;
  value?: string;
}

export interface CMsgSystemPerfDiagnosticInfo {
  entries?: CMsgSystemPerfDiagnosticEntry[];
  interfaces?: CMsgSystemPerfNetworkInterface[];
  battery_temp_c?: number;
}

export interface CMsgSystemPerfLegacySettingEntry {
  profile_game_id?: bigint;
  settings?: CMsgSystemPerfSettingsPerApp;
}

export interface CMsgSystemPerfLegacySettings {
  global?: CMsgSystemPerfSettingsGlobal;
  per_app_settings?: CMsgSystemPerfLegacySettingEntry[];
}

export interface CMsgSystemPerfLimits {
  cpu_governor_manual_min_mhz?: number;
  cpu_governor_manual_max_mhz?: number;
  fsr_sharpness_min?: number;
  fsr_sharpness_max?: number;
  perf_overlay_is_standalone?: boolean;
  is_manual_display_refresh_rate_available?: boolean;
  display_refresh_manual_hz_min?: number;
  display_refresh_manual_hz_max?: number;
  fps_limit_options?: number[];
  tdp_limit_min?: number;
  tdp_limit_max?: number;
  display_external_refresh_manual_hz_min?: number;
  display_external_refresh_manual_hz_max?: number;
  fps_limit_options_external?: number[];
  is_vrr_supported?: boolean;
  is_dynamic_refresh_rate_in_steam_supported?: boolean;
  split_scaling_filters_available?: Enums.ESplitScalingFilter[];
  split_scaling_scalers_available?: Enums.ESplitScalingScaler[];
  disable_refresh_rate_management?: boolean;
}

export interface CMsgSystemPerfNetworkInterface {
  name?: string;
  timestamp?: number;
  tx_bytes_total?: bigint;
  rx_bytes_total?: bigint;
  tx_bytes_per_sec?: number;
  rx_bytes_per_sec?: number;
}

export interface CMsgSystemPerfSettings {
  global?: CMsgSystemPerfSettingsGlobal;
  per_app?: CMsgSystemPerfSettingsPerApp;
}

export interface CMsgSystemPerfSettingsGlobal {
  diagnostic_update_rate?: number;
  graphics_profiling_service_state?: Enums.ESystemServiceState;
  perf_overlay_service_state?: Enums.ESystemServiceState;
  perf_overlay_level?: Enums.EGraphicsPerfOverlayLevel;
  is_show_perf_overlay_over_steam_enabled?: boolean;
  is_advanced_settings_enabled?: boolean;
  allow_external_display_refresh_control?: boolean;
  hdr_on_sdr_tonemap_operator?: Enums.EHDRToneMapOperator;
  is_hdr_debug_heatmap_enabled?: boolean;
  force_hdr_wide_gammut_for_sdr?: boolean;
  sdr_to_hdr_brightness?: number;
  is_color_management_enabled?: boolean;
}

export interface CMsgSystemPerfSettingsPerApp {
  fps_limit?: number;
  is_variable_resolution_enabled?: boolean;
  is_dynamic_refresh_rate_enabled?: boolean;
  tdp_limit?: number;
  cpu_governor?: Enums.ECPUGovernor;
  cpu_governor_manual_mhz?: number;
  scaling_filter?: number;
  fsr_sharpness?: number;
  is_fps_limit_enabled?: boolean;
  is_tdp_limit_enabled?: boolean;
  is_low_latency_mode_enabled?: boolean;
  display_refresh_manual_hz?: number;
  is_game_perf_profile_enabled?: boolean;
  display_external_refresh_manual_hz?: number;
  fps_limit_external?: number;
  is_tearing_enabled?: boolean;
  is_vrr_enabled?: boolean;
  use_dynamic_refresh_rate_in_steam?: boolean;
  split_scaling_filter?: Enums.ESplitScalingFilter;
  split_scaling_scaler?: Enums.ESplitScalingScaler;
}

export interface CMsgSystemPerfSettingsV1 {
  diagnostic_update_rate?: number;
  system_trace_service_state?: Enums.ESystemServiceState;
  graphics_profiling_service_state?: Enums.ESystemServiceState;
  perf_overlay_service_state?: Enums.ESystemServiceState;
  perf_overlay_level?: Enums.EGraphicsPerfOverlayLevel;
  gpu_performance_level?: Enums.EGPUPerformanceLevel;
  gpu_performance_manual_mhz?: number;
  fps_limit?: number;
  is_variable_resolution_enabled?: boolean;
  is_dynamic_refresh_rate_enabled?: boolean;
  tdp_limit?: number;
  cpu_governor?: Enums.ECPUGovernor;
  cpu_governor_manual_mhz?: number;
  scaling_filter?: number;
  fsr_sharpness?: number;
  is_fps_limit_enabled?: boolean;
  is_tdp_limit_enabled?: boolean;
  is_show_perf_overlay_over_steam_enabled?: boolean;
  is_low_latency_mode_enabled?: boolean;
  display_refresh_manual_hz?: number;
  is_game_perf_profile_enabled?: boolean;
}

export interface CMsgSystemPerfState {
  limits?: CMsgSystemPerfLimits;
  settings?: CMsgSystemPerfSettings;
  current_game_id?: bigint;
  active_profile_game_id?: bigint;
}

export interface CMsgSystemPerfUpdateSettings {
  gameid?: bigint;
  skip_storage_update?: boolean;
  /** oneof update */
  reset_to_default?: boolean;
  /** oneof update */
  settings_delta?: CMsgSystemPerfSettings;
}

export interface CMsgSystemUpdateApplyParams {
  apply_types?: Enums.EUpdaterType[];
  recheck_types?: Enums.EUpdaterType[];
}

export interface CMsgSystemUpdateApplyResult {
  type?: Enums.EUpdaterType;
  eresult?: number;
  requires_client_restart?: boolean;
  requires_system_restart?: boolean;
}

export interface CMsgSystemUpdateCheckResult {
  type?: Enums.EUpdaterType;
  eresult?: number;
  rtime_checked?: number;
  available?: boolean;
  version?: string;
  auto_message?: string;
  system_restart_pending?: boolean;
}

export interface CMsgSystemUpdateProgress {
  total_progress?: number;
  stage_size_bytes?: bigint;
  rtime_estimated_completion?: number;
  stage_bytes_downloaded?: bigint;
}

export interface CMsgSystemUpdateState {
  state?: Enums.EUpdaterState;
  progress?: CMsgSystemUpdateProgress;
  update_check_results?: CMsgSystemUpdateCheckResult[];
  update_apply_results?: CMsgSystemUpdateApplyResult[];
  supports_os_updates?: boolean;
}

export interface CMsgTest_CallClient_Response {
  testvalue?: number;
}

export interface CMsgTest_MessageToClient_Request {
  some_text?: string;
}

export interface CMsgTest_MessageToClient_Response {
  some_text?: string;
}

export interface CMsgTest_MessageToServer_Request {
  some_text?: string;
}

export interface CMsgTest_MessageToServer_Response {
  some_text?: string;
}

export type CMsgTest_NoBody_Request = Record<string, never>;

export interface CMsgTest_NotifyClient_Notification {
  some_text?: string;
}

export interface CMsgTest_NotifyServer_Notification {
  some_text?: string;
}

export interface CMsgTest_TestClientCall_Request {
  param?: number;
}

export interface CMsgTest_TestClientCall_Response {
  result?: number;
}

export interface CMsgToggleFindInPageDialog {
  browser_handle?: number;
}

export interface CMsgTOSTreatment {
  l4s_detect?: string;
  up_ecn1?: string;
  down_dscp45?: string;
}

export interface CMsgTouchGesture {
  browser_handle?: number;
  id?: number;
  gesture?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  tap_count?: number;
  pinch_scale?: number;
}

export interface CMsgTrading_CancelTradeRequest {
  other_steamid?: bigint;
}

export interface CMsgTrading_InitiateTradeRequest {
  trade_request_id?: number;
  other_steamid?: bigint;
  other_name?: string;
}

export interface CMsgTrading_InitiateTradeResponse {
  response?: number;
  trade_request_id?: number;
  other_steamid?: bigint;
  steamguard_required_days?: number;
  new_device_cooldown_days?: number;
  default_password_reset_probation_days?: number;
  password_reset_probation_days?: number;
  default_email_change_probation_days?: number;
  email_change_probation_days?: number;
}

export interface CMsgTrading_StartSession {
  other_steamid?: bigint;
}

export interface CMsgUnlockH264 {
  browser_handle?: number;
  unlock_code?: string;
}

export interface CMsgUpdateToolTip {
  browser_handle?: number;
  text?: string;
}

export interface CMsgURLChanged {
  browser_handle?: number;
  url?: string;
  postData?: string;
  bIsRedirect?: boolean;
  pagetitle?: string;
  bNewNavigation?: boolean;
}

export interface CMsgVerticalScrollBarSize {
  browser_handle?: number;
}

export interface CMsgVerticalScrollBarSizeResponse {
  browser_handle?: number;
  scroll_max?: number;
  scroll?: number;
  zoom?: number;
  visible?: boolean;
  page_size?: number;
}

export interface CMsgVideoGameRecordingComponent {
  component_name?: string;
  contents?: number;
  segment_size?: number;
  file_type?: string;
  representations?: CMsgVideoGameRecordingRepresentation[];
}

export interface CMsgVideoGameRecordingDef {
  steamid?: bigint;
  app_id?: number;
  num_segments?: number;
  length_milliseconds?: number;
  segment_duration_timescale?: number;
  segment_duration?: number;
  components?: CMsgVideoGameRecordingComponent[];
  start_time_ms?: number;
  start_offset_in_timeline_ms?: number;
}

export interface CMsgVideoGameRecordingRepresentation {
  representation_name?: string;
  horizontal_resolution?: number;
  vertical_resolution?: number;
  frame_rate?: number;
  bandwidth?: number;
  audio_sample_rate?: number;
  frame_rate_string?: string;
  codec?: string;
  audio_channel_config?: number;
  segment_info?: CVideo_GameRecordingSegmentInfo[];
}

export interface CMsgViewSource {
  browser_handle?: number;
}

export interface CMsgWasHidden {
  browser_handle?: number;
  hidden?: boolean;
}

export interface CMsgWebUITransportFailure {
  connect_count?: number;
}

export interface CMsgWebUITransportInfo {
  port?: number;
  auth_key?: string;
}

export interface CNegotiatedConfig {
  reliable_data?: boolean;
  selected_audio_codec?: Enums.EStreamAudioCodec;
  selected_video_codec?: Enums.EStreamVideoCodec;
  available_video_modes_OBSOLETE?: CStreamVideoMode[];
  enable_remote_hid?: boolean;
  enable_touch_input?: boolean;
  disable_client_cursor?: boolean;
}

export type CNegotiationCompleteMsg = Record<string, never>;

export interface CNegotiationInitMsg {
  reliable_data?: boolean;
  supported_audio_codecs?: Enums.EStreamAudioCodec[];
  supported_video_codecs?: Enums.EStreamVideoCodec[];
  supports_remote_hid?: boolean;
  supports_touch_input?: boolean;
  os_type?: number;
  gaming_device_type?: number;
  steamvr_controller_report_version?: number;
}

export interface CNegotiationSetConfigMsg {
  config: CNegotiatedConfig;
  streaming_client_config?: CStreamingClientConfig;
  streaming_client_caps?: CStreamingClientCaps;
}

export interface COffline_GetOfflineLogonTicket_Request {
  priority?: number;
  perform_encryption?: boolean;
}

export interface COffline_GetOfflineLogonTicket_Response {
  serialized_ticket?: Buffer;
  signature?: Buffer;
  encrypted_ticket?: Offline_Ticket;
}

export type COffline_GetUnsignedOfflineLogonTicket_Request = Record<string, never>;

export interface COffline_GetUnsignedOfflineLogonTicket_Response {
  ticket?: COffline_OfflineLogonTicket;
}

export interface COffline_OfflineLogonTicket {
  accountid?: number;
  rtime32_creation_time?: number;
}

export interface CommentClassification {
  explicit?: boolean;
  adult?: boolean;
  toxic?: boolean;
  spam?: boolean;
  malicious?: boolean;
  commercial?: boolean;
}

export interface ContentDeltaChunks {
  depot_id?: number;
  manifest_id_source?: bigint;
  manifest_id_target?: bigint;
  deltaChunks?: ContentDeltaChunks.DeltaChunk[];
  chunk_data_location?: Enums.EContentDeltaChunkDataLocation;
}

export namespace ContentDeltaChunks {
  export interface DeltaChunk {
    sha_source?: Buffer;
    sha_target?: Buffer;
    size_original?: number;
    patch_method?: number;
    chunk?: Buffer;
    size_delta?: number;
  }
}

export interface ContentManifestMetadata {
  depot_id?: number;
  gid_manifest?: bigint;
  creation_time?: number;
  filenames_encrypted?: boolean;
  cb_disk_original?: bigint;
  cb_disk_compressed?: bigint;
  unique_chunks?: number;
  crc_encrypted?: number;
  crc_clear?: number;
}

export interface ContentManifestPayload {
  mappings?: ContentManifestPayload.FileMapping[];
}

export namespace ContentManifestPayload {
  export interface FileMapping {
    filename?: string;
    size?: bigint;
    flags?: number;
    sha_filename?: Buffer;
    sha_content?: Buffer;
    chunks?: ContentManifestPayload.FileMapping.ChunkData[];
    linktarget?: string;
  }

  export namespace FileMapping {
    export interface ChunkData {
      sha?: Buffer;
      crc?: number;
      offset?: bigint;
      cb_original?: number;
      cb_compressed?: number;
    }
  }
}

export interface ContentManifestSignature {
  signature?: Buffer;
}

export interface ControllerGyroEulerAngles {
  pitch?: number;
  yaw?: number;
  roll?: number;
}

export interface ControllerQuaternion {
  w?: number;
  x?: number;
  y?: number;
  z?: number;
}

export interface ControllerVector2 {
  x?: number;
  y?: number;
}

export interface ControllerVector3 {
  x?: number;
  y?: number;
  z?: number;
}

export interface COverlayEnabledMsg {
  enabled: boolean;
}

export interface CPackageReservationStatus {
  packageid?: number;
  reservation_state?: number;
  queue_position?: number;
  total_queue_size?: number;
  reservation_country_code?: string;
  expired?: boolean;
  time_expires?: number;
  time_reserved?: number;
  rtime_estimated_notification?: number;
  notificaton_token?: string;
  queue_head_position_at_reservation?: number;
  queue_head_position_now?: number;
  position_is_waitlist?: boolean;
  user_waitlist_token?: string;
  queue_in_waitlist?: boolean;
  queue_waitlist_token?: string;
  collection_time_active?: number;
}

export interface CParental_ApproveFeatureAccess_Request {
  approve?: boolean;
  requestid?: bigint;
  features?: number;
  duration?: number;
  steamid?: bigint;
}

export type CParental_ApproveFeatureAccess_Response = Record<string, never>;

export interface CParental_ApprovePlaytime_Request {
  approve?: boolean;
  requestid?: bigint;
  restrictions_approved?: ParentalTemporaryPlaytimeRestrictions;
  steamid?: bigint;
}

export type CParental_ApprovePlaytime_Response = Record<string, never>;

export interface CParental_DisableParentalSettings_Request {
  password?: string;
  steamid?: bigint;
}

export type CParental_DisableParentalSettings_Response = Record<string, never>;

export interface CParental_EnableParentalSettings_Request {
  password?: string;
  settings?: ParentalSettings;
  sessionid?: string;
  enablecode?: number;
  steamid?: bigint;
}

export type CParental_EnableParentalSettings_Response = Record<string, never>;

export interface CParental_GetParentalSettings_Request {
  steamid?: bigint;
}

export interface CParental_GetParentalSettings_Response {
  settings?: ParentalSettings;
}

export interface CParental_GetRequests_Request {
  rt_include_completed_since?: number;
  family_groupid?: bigint;
}

export interface CParental_GetRequests_Response {
  feature_requests?: ParentalFeatureRequest[];
  playtime_requests?: ParentalPlaytimeRequest[];
}

export interface CParental_GetSignedParentalSettings_Request {
  priority?: number;
}

export interface CParental_GetSignedParentalSettings_Response {
  serialized_settings?: Buffer;
  signature?: Buffer;
}

export interface CParental_LockClient_Request {
  session?: string;
}

export type CParental_LockClient_Response = Record<string, never>;

export interface CParental_ParentalLock_Notification {
  sessionid?: string;
}

export interface CParental_ParentalSettingsChange_Notification {
  serialized_settings?: Buffer;
  signature?: Buffer;
  password?: string;
  sessionid?: string;
}

export interface CParental_ParentalUnlock_Notification {
  password?: string;
  sessionid?: string;
}

export interface CParental_PlaytimeUsed_Notification {
  day_of_week?: number;
  minutes_used?: number;
}

export interface CParental_ReportPlaytimeAndNotify_Request {
  day_of_week?: number;
  minutes_used?: number;
  steamid?: bigint;
}

export type CParental_ReportPlaytimeAndNotify_Response = Record<string, never>;

export interface CParental_RequestFeatureAccess_Request {
  features?: number;
  steamid?: bigint;
}

export interface CParental_RequestFeatureAccess_Response {
  requestid?: bigint;
}

export interface CParental_RequestPlaytime_Request {
  time_expires?: number;
  current_playtime_restrictions?: ParentalPlaytimeDay;
  steamid?: bigint;
}

export interface CParental_RequestPlaytime_Response {
  requestid?: bigint;
}

export type CParental_RequestRecoveryCode_Request = Record<string, never>;

export type CParental_RequestRecoveryCode_Response = Record<string, never>;

export interface CParental_SetParentalSettings_Request {
  password?: string;
  settings?: ParentalSettings;
  new_password?: string;
  sessionid?: string;
  steamid?: bigint;
}

export type CParental_SetParentalSettings_Response = Record<string, never>;

export interface CParental_ValidatePassword_Request {
  password?: string;
  session?: string;
  send_unlock_on_success?: boolean;
}

export interface CParental_ValidatePassword_Response {
  token?: string;
}

export interface CParental_ValidateToken_Request {
  unlock_token?: string;
}

export type CParental_ValidateToken_Response = Record<string, never>;

export interface CParties_BeaconLocation {
  location_type?: number;
  location_id?: bigint;
}

export interface CParties_CancelReservation_Request {
  beacon_id?: bigint;
  user_steamid?: bigint;
}

export interface CParties_CancelReservation_Response {
  beacon_id?: bigint;
}

export interface CParties_ChangeNumOpenSlots_Request {
  beacon_id?: bigint;
  num_open_slots?: number;
}

export interface CParties_ChangeNumOpenSlots_Response {
  beacon_id?: bigint;
}

export interface CParties_CreateBeacon_Request {
  appid?: number;
  num_open_slots?: number;
  locations?: CParties_BeaconLocation[];
  connect_string?: string;
  metadata?: string;
}

export interface CParties_CreateBeacon_Response {
  beacon_id?: bigint;
}

export interface CParties_DestroyBeacon_Request {
  beacon_id?: bigint;
}

export interface CParties_DestroyBeacon_Response {
  beacon_id?: bigint;
}

export interface CParties_JoinParty_Request {
  steamid?: bigint;
  beacon_id?: bigint;
}

export interface CParties_JoinParty_Response {
  beacon_id?: bigint;
  connect_string?: string;
}

export interface CParties_OnReservationCompleted_Request {
  beacon_id?: bigint;
  user_steamid?: bigint;
}

export interface CParties_OnReservationCompleted_Response {
  beacon_id?: bigint;
}

export interface CPartnerApps_Download_Request {
  file_id?: string;
  app_id?: number;
}

export interface CPartnerApps_Download_Response {
  download_url?: string;
  app_id?: number;
}

export interface CPartnerApps_ExistingDRMUpload {
  file_id?: string;
  app_id?: number;
  actor_id?: number;
  supplied_name?: string;
  flags?: number;
  mod_type?: string;
  timestamp?: number;
  orig_file_id?: string;
}

export interface CPartnerApps_FindDRMUploads_Request {
  app_id?: number;
}

export interface CPartnerApps_FindDRMUploads_Response {
  uploads?: CPartnerApps_ExistingDRMUpload[];
}

export interface CPartnerApps_FinishUpload_Request {
  upload_token?: bigint;
  routing_id?: bigint;
  app_id?: number;
}

export type CPartnerApps_FinishUpload_Response = Record<string, never>;

export interface CPartnerApps_FinishUploadDepot_Request {
  upload_token?: bigint;
  routing_id?: bigint;
  app_id?: number;
  depot_id?: number;
  build_flags?: number;
}

export interface CPartnerApps_FinishUploadDepot_Response {
  build_routing_id?: bigint;
}

export interface CPartnerApps_FinishUploadKVSign_Response {
  signed_installscript?: string;
}

export interface CPartnerApps_FinishUploadLegacyDRM_Request {
  upload_token?: bigint;
  routing_id?: bigint;
  app_id?: number;
  flags?: number;
  tool_name?: string;
  use_cloud?: boolean;
}

export interface CPartnerApps_FinishUploadLegacyDRM_Response {
  file_id?: string;
}

export interface CPartnerApps_GetDepotBuildResult_Request {
  upload_token?: bigint;
  routing_id?: bigint;
}

export interface CPartnerApps_GetDepotBuildResult_Response {
  manifest_id?: bigint;
  error_msg?: string;
}

export interface CPartnerApps_RequestUploadToken_Request {
  filename?: string;
  appid?: number;
}

export interface CPartnerApps_RequestUploadToken_Response {
  upload_token?: bigint;
  location?: string;
  routing_id?: bigint;
}

export type CPauseControllerInputMsg = Record<string, never>;

export type CPauseMsg = Record<string, never>;

export interface CPerAppEmailOptions {
  appid?: number;
  opt_out_in_library_events?: boolean;
}

export interface CPerClanEmailOptions {
  clanid?: number;
  opt_out_in_library_events?: boolean;
}

export interface CPhaseAttribute {
  group?: string;
  value?: string;
  priority?: number;
}

export interface CPlayer_AcceptSSA_Request {
  agreement_type?: Enums.EAgreementType;
  time_signed_utc?: number;
}

export type CPlayer_AcceptSSA_Response = Record<string, never>;

export interface CPlayer_AddFriend_Request {
  steamid?: bigint;
}

export interface CPlayer_AddFriend_Response {
  invite_sent?: boolean;
  friend_relationship?: number;
  result?: number;
}

export interface CPlayer_CommunityPreferences {
  parenthesize_nicknames?: boolean;
  text_filter_setting?: Enums.ETextFilterSetting;
  text_filter_ignore_friends?: boolean;
  text_filter_words_revision?: number;
  timestamp_updated?: number;
}

export interface CPlayer_CommunityPreferencesChanged_Notification {
  preferences?: CPlayer_CommunityPreferences;
  content_descriptor_preferences?: UserContentDescriptorPreferences;
}

export interface CPlayer_DeletePostedStatus_Request {
  postid?: bigint;
}

export type CPlayer_DeletePostedStatus_Response = Record<string, never>;

export interface CPlayer_FriendEquippedProfileItemsChanged_Notification {
  accountid?: number;
}

export interface CPlayer_FriendNicknameChanged_Notification {
  accountid?: number;
  nickname?: string;
  is_echo_to_self?: boolean;
}

export interface CPlayer_GetAchievementsProgress_Request {
  steamid?: bigint;
  language?: string;
  appids?: number[];
  include_unvetted_apps?: boolean;
}

export interface CPlayer_GetAchievementsProgress_Response {
  achievement_progress?: CPlayer_GetAchievementsProgress_Response.AchievementProgress[];
}

export namespace CPlayer_GetAchievementsProgress_Response {
  export interface AchievementProgress {
    appid?: number;
    unlocked?: number;
    total?: number;
    percentage?: number;
    all_unlocked?: boolean;
    cache_time?: number;
    vetted?: boolean;
    groups_completed_base?: number;
    groups_total_base?: number;
    groups_completed_dlc?: number;
    groups_total_dlc?: number;
    base_game_total?: number;
  }
}

export interface CPlayer_GetAnimatedAvatar_Request {
  steamid?: bigint;
  language?: string;
}

export interface CPlayer_GetAnimatedAvatar_Response {
  avatar?: ProfileItem;
}

export interface CPlayer_GetAvatarFrame_Request {
  steamid?: bigint;
  language?: string;
}

export interface CPlayer_GetAvatarFrame_Response {
  avatar_frame?: ProfileItem;
}

export interface CPlayer_GetCommunityBadgeProgress_Request {
  steamid?: bigint;
  badgeid?: number;
}

export interface CPlayer_GetCommunityBadgeProgress_Response {
  quests?: CPlayer_GetCommunityBadgeProgress_Response.Quest[];
}

export namespace CPlayer_GetCommunityBadgeProgress_Response {
  export interface Quest {
    questid?: number;
    completed?: boolean;
  }
}

export type CPlayer_GetCommunityPreferences_Request = Record<string, never>;

export interface CPlayer_GetCommunityPreferences_Response {
  preferences?: CPlayer_CommunityPreferences;
  content_descriptor_preferences?: UserContentDescriptorPreferences;
}

export interface CPlayer_GetDurationControl_Request {
  appid?: number;
}

export interface CPlayer_GetDurationControl_Response {
  is_enabled?: boolean;
  seconds?: number;
  seconds_today?: number;
  is_steamchina_account?: boolean;
  is_age_verified?: boolean;
  seconds_allowed_today?: number;
  age_verification_pending?: boolean;
  block_minors?: boolean;
}

export type CPlayer_GetEmoticonList_Request = Record<string, never>;

export interface CPlayer_GetEmoticonList_Response {
  emoticons?: CPlayer_GetEmoticonList_Response.Emoticon[];
}

export namespace CPlayer_GetEmoticonList_Response {
  export interface Emoticon {
    name?: string;
    count?: number;
    time_last_used?: number;
    use_count?: number;
    time_received?: number;
    appid?: number;
  }
}

export interface CPlayer_GetFavoriteBadge_Request {
  steamid?: bigint;
}

export interface CPlayer_GetFavoriteBadge_Response {
  has_favorite_badge?: boolean;
  badgeid?: number;
  communityitemid?: bigint;
  item_type?: number;
  border_color?: number;
  appid?: number;
  level?: number;
}

export interface CPlayer_GetFriendsGameplayInfo_Request {
  appid?: number;
  include_family_licenses?: boolean;
}

export interface CPlayer_GetFriendsGameplayInfo_Response {
  your_info?: CPlayer_GetFriendsGameplayInfo_Response.OwnGameplayInfo;
  in_game?: CPlayer_GetFriendsGameplayInfo_Response.FriendsGameplayInfo[];
  played_recently?: CPlayer_GetFriendsGameplayInfo_Response.FriendsGameplayInfo[];
  played_ever?: CPlayer_GetFriendsGameplayInfo_Response.FriendsGameplayInfo[];
  owns?: CPlayer_GetFriendsGameplayInfo_Response.FriendsGameplayInfo[];
  in_wishlist?: CPlayer_GetFriendsGameplayInfo_Response.FriendsGameplayInfo[];
}

export namespace CPlayer_GetFriendsGameplayInfo_Response {
  export interface FriendsGameplayInfo {
    steamid?: bigint;
    minutes_played?: number;
    minutes_played_forever?: number;
  }

  export interface OwnGameplayInfo {
    steamid?: bigint;
    minutes_played?: number;
    minutes_played_forever?: number;
    in_wishlist?: boolean;
    owned?: boolean;
  }
}

export interface CPlayer_GetGameAchievements_Request {
  appid?: number;
  language?: string;
  hash_only?: boolean;
}

export interface CPlayer_GetGameAchievements_Response {
  achievements?: CPlayer_GetGameAchievements_Response.Achievement[];
  schema_version?: number;
  groups?: CPlayer_GetGameAchievements_Response.Group[];
  schema_hash?: number;
}

export namespace CPlayer_GetGameAchievements_Response {
  export interface Achievement {
    internal_name?: string;
    localized_name?: string;
    localized_desc?: string;
    icon?: string;
    icon_gray?: string;
    hidden?: boolean;
    player_percent_unlocked?: string;
    internal_key?: number;
    min_progress_int?: number;
    max_progress_int?: number;
    groupid?: number;
    archived?: boolean;
    progress_type?: Enums.EAchievementProgressType;
    min_progress_float?: number;
    max_progress_float?: number;
  }

  export interface Group {
    groupid?: number;
    localized_name?: string;
    dlcappid?: number;
    archived?: boolean;
    developeronly?: boolean;
    order?: number;
    ispublic?: boolean;
    total_achievements?: number;
    completion_achievements?: number;
  }
}

export interface CPlayer_GetGameBadgeLevels_Request {
  appid?: number;
}

export interface CPlayer_GetGameBadgeLevels_Response {
  player_level?: number;
  badges?: CPlayer_GetGameBadgeLevels_Response.Badge[];
}

export namespace CPlayer_GetGameBadgeLevels_Response {
  export interface Badge {
    level?: number;
    series?: number;
    border_color?: number;
  }
}

export interface CPlayer_GetGlobalAchievementPercentages_Request {
  appid?: number;
}

export interface CPlayer_GetGlobalAchievementPercentages_Response {
  achievements?: CPlayer_GetGlobalAchievementPercentages_Response.Achievement[];
  groups?: CPlayer_GetGlobalAchievementPercentages_Response.Group[];
}

export namespace CPlayer_GetGlobalAchievementPercentages_Response {
  export interface Achievement {
    internal_key?: number;
    player_percent_unlocked?: number;
  }

  export interface Group {
    groupid?: number;
    player_percent_completed?: number;
  }
}

export interface CPlayer_GetLastPlayedTimes_Request {
  min_last_played?: number;
}

export interface CPlayer_GetLastPlayedTimes_Response {
  games?: CPlayer_GetLastPlayedTimes_Response.Game[];
}

export namespace CPlayer_GetLastPlayedTimes_Response {
  export interface Game {
    appid?: number;
    last_playtime?: number;
    playtime_2weeks?: number;
    playtime_forever?: number;
    first_playtime?: number;
    playtime_windows_forever?: number;
    playtime_mac_forever?: number;
    playtime_linux_forever?: number;
    playtime_deck_forever?: number;
    first_windows_playtime?: number;
    first_mac_playtime?: number;
    first_linux_playtime?: number;
    first_deck_playtime?: number;
    last_windows_playtime?: number;
    last_mac_playtime?: number;
    last_linux_playtime?: number;
    last_deck_playtime?: number;
    playtime_disconnected?: number;
  }
}

export interface CPlayer_GetMiniProfileBackground_Request {
  steamid?: bigint;
  language?: string;
}

export interface CPlayer_GetMiniProfileBackground_Response {
  profile_background?: ProfileItem;
}

export interface CPlayer_GetMiniprofileData_Request {
  steamid?: bigint;
  appid?: number;
  language?: string;
}

export interface CPlayer_GetMiniprofileData_Response {
  level?: number;
  persona_name?: string;
  avatar_hash?: string;
  nickname?: string;
  favorite_badge?: CPlayer_GetMiniprofileData_Response.FavoriteBadge;
  playtime?: CPlayer_GetMiniprofileData_Response.Playtime;
  in_game?: CPlayer_GetMiniprofileData_Response.InGame;
  mini_profile_background?: ProfileItem;
  avatar_frame?: ProfileItem;
  animated_avatar?: ProfileItem;
  golden_profile_appid?: number;
}

export namespace CPlayer_GetMiniprofileData_Response {
  export interface FavoriteBadge {
    badgeid?: number;
    appid?: number;
    border_color?: number;
    level?: number;
    xp?: number;
    name?: string;
    icon?: string;
    game_name?: string;
    completion_time?: number;
  }

  export interface Playtime {
    playtime_2weeks?: number;
    playtime_forever?: number;
  }

  export interface RichPresenceKey {
    key?: string;
    value?: string;
  }

  export interface InGame {
    is_non_steam?: boolean;
    name?: string;
    appid?: number;
    rich_presence?: CPlayer_GetMiniprofileData_Response.RichPresenceKey[];
    os_type?: number;
    gaming_device_type?: number;
    device_name?: string;
  }
}

export type CPlayer_GetMutualFriendsForIncomingInvites_Request = Record<string, never>;

export interface CPlayer_GetMutualFriendsForIncomingInvites_Response {
  incoming_invite_mutual_friends_lists?: CPlayer_IncomingInviteMutualFriendList[];
}

export interface CPlayer_GetNewSteamAnnouncementState_Request {
  language?: number;
}

export interface CPlayer_GetNewSteamAnnouncementState_Response {
  state?: Enums.ENewSteamAnnouncementState;
  announcement_headline?: string;
  announcement_url?: string;
  time_posted?: number;
  announcement_gid?: bigint;
}

export type CPlayer_GetNicknameList_Request = Record<string, never>;

export interface CPlayer_GetNicknameList_Response {
  nicknames?: CPlayer_GetNicknameList_Response.PlayerNickname[];
}

export namespace CPlayer_GetNicknameList_Response {
  export interface PlayerNickname {
    accountid?: number;
    nickname?: string;
  }
}

export interface CPlayer_GetOwnedGames_Request {
  steamid?: bigint;
  include_appinfo?: boolean;
  include_played_free_games?: boolean;
  appids_filter?: number[];
  include_free_sub?: boolean;
  skip_unvetted_apps?: boolean;
  language?: string;
  include_extended_appinfo?: boolean;
  include_family_licenses?: boolean;
  include_all_free_games?: boolean;
}

export interface CPlayer_GetOwnedGames_Response {
  game_count?: number;
  games?: CPlayer_GetOwnedGames_Response.Game[];
}

export namespace CPlayer_GetOwnedGames_Response {
  export interface Game {
    appid?: number;
    name?: string;
    playtime_2weeks?: number;
    playtime_forever?: number;
    img_icon_url?: string;
    has_community_visible_stats?: boolean;
    playtime_windows_forever?: number;
    playtime_mac_forever?: number;
    playtime_linux_forever?: number;
    playtime_deck_forever?: number;
    rtime_last_played?: number;
    capsule_filename?: string;
    sort_as?: string;
    has_workshop?: boolean;
    has_market?: boolean;
    has_dlc?: boolean;
    has_leaderboards?: boolean;
    content_descriptorids?: number[];
    playtime_disconnected?: number;
    family_shared?: boolean;
  }
}

export type CPlayer_GetPerFriendPreferences_Request = Record<string, never>;

export interface CPlayer_GetPerFriendPreferences_Response {
  preferences?: PerFriendPreferences[];
}

export interface CPlayer_GetPlayerLinkDetails_Request {
  steamids?: bigint[];
}

export interface CPlayer_GetPlayerLinkDetails_Response {
  accounts?: CPlayer_GetPlayerLinkDetails_Response.PlayerLinkDetails[];
}

export namespace CPlayer_GetPlayerLinkDetails_Response {
  export interface PlayerLinkDetails {
    public_data?: CPlayer_GetPlayerLinkDetails_Response.PlayerLinkDetails.AccountPublicData;
    private_data?: CPlayer_GetPlayerLinkDetails_Response.PlayerLinkDetails.AccountPrivateData;
  }

  export namespace PlayerLinkDetails {
    export interface AccountPublicData {
      steamid: bigint;
      visibility_state?: number;
      privacy_state?: number;
      profile_state?: number;
      ban_expires_time?: number;
      account_flags?: number;
      sha_digest_avatar?: Buffer;
      persona_name?: string;
      profile_url?: string;
      content_country_restricted?: boolean;
    }

    export interface AccountPrivateData {
      persona_state?: number;
      persona_state_flags?: number;
      time_created?: number;
      game_id?: bigint;
      game_server_steam_id?: bigint;
      game_server_ip_address?: number;
      game_server_port?: number;
      game_extra_info?: string;
      account_name?: string;
      lobby_steam_id?: bigint;
      rich_presence_kv?: string;
      broadcast_session_id?: bigint;
      watching_broadcast_accountid?: number;
      watching_broadcast_appid?: number;
      watching_broadcast_viewers?: number;
      watching_broadcast_title?: string;
      last_logoff_time?: number;
      last_seen_online?: number;
      game_os_type?: number;
      game_device_type?: number;
      game_device_name?: string;
      game_is_private?: boolean;
    }
  }
}

export interface CPlayer_GetPlayNext_Request {
  max_age_seconds?: number;
  ignore_appids?: number[];
}

export interface CPlayer_GetPlayNext_Response {
  last_update_time?: number;
  appids?: number[];
}

export interface CPlayer_GetPostedStatus_Request {
  steamid?: bigint;
  postid?: bigint;
}

export interface CPlayer_GetPostedStatus_Response {
  accountid?: number;
  postid?: bigint;
  status_text?: string;
  deleted?: boolean;
  appid?: number;
}

export type CPlayer_GetPrivacySettings_Request = Record<string, never>;

export interface CPlayer_GetPrivacySettings_Response {
  privacy_settings?: CPrivacySettings;
}

export interface CPlayer_GetProfileBackground_Request {
  steamid?: bigint;
  language?: string;
}

export interface CPlayer_GetProfileBackground_Response {
  profile_background?: ProfileItem;
}

export interface CPlayer_GetProfileCustomization_Request {
  steamid?: bigint;
  include_inactive_customizations?: boolean;
  include_purchased_customizations?: boolean;
}

export interface CPlayer_GetProfileCustomization_Response {
  customizations?: ProfileCustomization[];
  slots_available?: number;
  profile_theme?: ProfileTheme;
  purchased_customizations?: CPlayer_GetProfileCustomization_Response.PurchasedCustomization[];
  profile_preferences?: ProfilePreferences;
}

export namespace CPlayer_GetProfileCustomization_Response {
  export interface PurchasedCustomization {
    purchaseid?: bigint;
    customization_type?: Enums.EProfileCustomizationType;
    level?: number;
  }
}

export interface CPlayer_GetProfileItemsEquipped_Request {
  steamid?: bigint;
  language?: string;
}

export interface CPlayer_GetProfileItemsEquipped_Response {
  profile_background?: ProfileItem;
  mini_profile_background?: ProfileItem;
  avatar_frame?: ProfileItem;
  animated_avatar?: ProfileItem;
  profile_modifier?: ProfileItem;
  steam_deck_keyboard_skin?: ProfileItem;
}

export interface CPlayer_GetProfileItemsOwned_Request {
  language?: string;
  filters?: Enums.ECommunityItemClass[];
}

export interface CPlayer_GetProfileItemsOwned_Response {
  profile_backgrounds?: ProfileItem[];
  mini_profile_backgrounds?: ProfileItem[];
  avatar_frames?: ProfileItem[];
  animated_avatars?: ProfileItem[];
  profile_modifiers?: ProfileItem[];
  steam_deck_keyboard_skins?: ProfileItem[];
  steam_deck_startup_movies?: ProfileItem[];
}

export type CPlayer_GetProfileThemesAvailable_Request = Record<string, never>;

export interface CPlayer_GetProfileThemesAvailable_Response {
  profile_themes?: ProfileTheme[];
}

export interface CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Request {
  steamid?: bigint;
}

export interface CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response {
  purchased_customizations?: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response.PurchasedCustomization[];
  upgraded_customizations?: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response.UpgradedCustomization[];
}

export namespace CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response {
  export interface PurchasedCustomization {
    customization_type?: Enums.EProfileCustomizationType;
    count?: number;
  }

  export interface UpgradedCustomization {
    customization_type?: Enums.EProfileCustomizationType;
    level?: number;
  }
}

export interface CPlayer_GetPurchasedProfileCustomizations_Request {
  steamid?: bigint;
}

export interface CPlayer_GetPurchasedProfileCustomizations_Response {
  purchased_customizations?: CPlayer_GetPurchasedProfileCustomizations_Response.PurchasedCustomization[];
}

export namespace CPlayer_GetPurchasedProfileCustomizations_Response {
  export interface PurchasedCustomization {
    purchaseid?: bigint;
    customization_type?: Enums.EProfileCustomizationType;
  }
}

export interface CPlayer_GetRecentPlaytimeSessionsForChild_Request {
  steamid?: bigint;
}

export interface CPlayer_GetRecentPlaytimeSessionsForChild_Response {
  sessions?: CPlayer_GetRecentPlaytimeSessionsForChild_Response.PlaytimeSession[];
}

export namespace CPlayer_GetRecentPlaytimeSessionsForChild_Response {
  export interface PlaytimeSession {
    time_start?: number;
    time_end?: number;
    appid?: number;
    device_type?: number;
    disconnected?: boolean;
  }
}

export interface CPlayer_GetSteamDeckKeyboardSkin_Request {
  steamid?: bigint;
  language?: string;
}

export interface CPlayer_GetSteamDeckKeyboardSkin_Response {
  steam_deck_keyboard_skin?: ProfileItem;
}

export type CPlayer_GetTextFilterWords_Request = Record<string, never>;

export interface CPlayer_GetTextFilterWords_Response {
  words?: CPlayer_TextFilterWords;
}

export type CPlayer_GetTimeSSAAccepted_Request = Record<string, never>;

export interface CPlayer_GetTimeSSAAccepted_Response {
  time_ssa_accepted?: number;
  time_ssa_updated?: number;
  time_chinassa_accepted?: number;
}

export interface CPlayer_GetTopAchievementsForGames_Request {
  steamid?: bigint;
  language?: string;
  max_achievements?: number;
  appids?: number[];
}

export interface CPlayer_GetTopAchievementsForGames_Response {
  games?: CPlayer_GetTopAchievementsForGames_Response.Game[];
}

export namespace CPlayer_GetTopAchievementsForGames_Response {
  export interface Achievement {
    statid?: number;
    bit?: number;
    name?: string;
    desc?: string;
    icon?: string;
    icon_gray?: string;
    hidden?: boolean;
    player_percent_unlocked?: string;
  }

  export interface Game {
    appid?: number;
    total_achievements?: number;
    achievements?: CPlayer_GetTopAchievementsForGames_Response.Achievement[];
  }
}

export interface CPlayer_GetUserAchievements_Request {
  steamid?: bigint;
  appid?: number;
}

export interface CPlayer_GetUserAchievements_Response {
  achievements?: CPlayer_GetUserAchievements_Response.Achievement[];
  schema_version?: number;
  schema_hash?: number;
  groups?: CPlayer_GetUserAchievements_Response.Group[];
}

export namespace CPlayer_GetUserAchievements_Response {
  export interface Achievement {
    internal_key?: number;
    unlocked?: boolean;
    unlock_time?: number;
    progress_int?: number;
    progress_float?: number;
  }

  export interface Group {
    groupid?: number;
    is_achievable?: boolean;
    completed_achievements?: number;
    is_completed?: boolean;
    time_completed?: number;
  }
}

export interface CPlayer_GetUserStats_Request {
  steamid?: bigint;
  appid?: number;
  sha_schema?: Buffer;
  crc_stats?: number;
  crc_schema?: number;
  app_running?: boolean;
}

export interface CPlayer_GetUserStats_Response {
  sha_schema?: Buffer;
  crc_stats?: number;
  schema?: Buffer;
  stats?: CPlayer_GetUserStats_Response.Stats[];
  crc_schema?: number;
}

export namespace CPlayer_GetUserStats_Response {
  export interface Unlock_Time {
    achievement_bit?: number;
    unlock_time?: number;
  }

  export interface Stats {
    stat_id?: number;
    stat_value?: number;
    unlock_times?: CPlayer_GetUserStats_Response.Unlock_Time[];
  }
}

export interface CPlayer_IgnoreFriend_Request {
  steamid?: bigint;
  unignore?: boolean;
}

export interface CPlayer_IgnoreFriend_Response {
  friend_relationship?: number;
}

export interface CPlayer_IncomingInviteMutualFriendList {
  steamid?: bigint;
  mutual_friend_account_ids?: number[];
}

export interface CPlayer_LastPlayedTimes_Notification {
  games?: CPlayer_GetLastPlayedTimes_Response.Game[];
}

export interface CPlayer_NewSteamAnnouncementState_Notification {
  state?: Enums.ENewSteamAnnouncementState;
  announcement_headline?: string;
  announcement_url?: string;
  time_posted?: number;
  announcement_gid?: bigint;
}

export interface CPlayer_PerFriendPreferencesChanged_Notification {
  accountid?: number;
  preferences?: PerFriendPreferences;
}

export interface CPlayer_PostStatusToFriends_Request {
  appid?: number;
  status_text?: string;
}

export type CPlayer_PostStatusToFriends_Response = Record<string, never>;

export interface CPlayer_PrivacySettingsChanged_Notification {
  privacy_settings?: CPrivacySettings;
}

export interface CPlayer_RecordDisconnectedPlaytime_Request {
  play_sessions?: CPlayer_RecordDisconnectedPlaytime_Request.PlayHistory[];
}

export namespace CPlayer_RecordDisconnectedPlaytime_Request {
  export interface PlayHistory {
    appid?: number;
    session_time_start?: number;
    seconds?: number;
    offline?: boolean;
    owner?: number;
  }
}

export type CPlayer_RecordDisconnectedPlaytime_Response = Record<string, never>;

export interface CPlayer_RemoveFriend_Request {
  steamid?: bigint;
}

export interface CPlayer_RemoveFriend_Response {
  friend_relationship?: number;
}

export interface CPlayer_SetAnimatedAvatar_Request {
  communityitemid?: bigint;
}

export type CPlayer_SetAnimatedAvatar_Response = Record<string, never>;

export interface CPlayer_SetAvatarFrame_Request {
  communityitemid?: bigint;
}

export type CPlayer_SetAvatarFrame_Response = Record<string, never>;

export interface CPlayer_SetCommunityPreferences_Request {
  preferences?: CPlayer_CommunityPreferences;
}

export type CPlayer_SetCommunityPreferences_Response = Record<string, never>;

export interface CPlayer_SetEquippedProfileItemFlags_Request {
  communityitemid?: bigint;
  flags?: number;
}

export type CPlayer_SetEquippedProfileItemFlags_Response = Record<string, never>;

export interface CPlayer_SetFavoriteBadge_Request {
  communityitemid?: bigint;
  badgeid?: number;
}

export type CPlayer_SetFavoriteBadge_Response = Record<string, never>;

export interface CPlayer_SetMiniProfileBackground_Request {
  communityitemid?: bigint;
}

export type CPlayer_SetMiniProfileBackground_Response = Record<string, never>;

export interface CPlayer_SetPerFriendPreferences_Request {
  preferences?: PerFriendPreferences;
}

export type CPlayer_SetPerFriendPreferences_Response = Record<string, never>;

export interface CPlayer_SetProfileBackground_Request {
  communityitemid?: bigint;
}

export type CPlayer_SetProfileBackground_Response = Record<string, never>;

export interface CPlayer_SetProfilePreferences_Request {
  profile_preferences?: ProfilePreferences;
}

export type CPlayer_SetProfilePreferences_Response = Record<string, never>;

export interface CPlayer_SetProfileTheme_Request {
  theme_id?: string;
}

export type CPlayer_SetProfileTheme_Response = Record<string, never>;

export interface CPlayer_SetSteamDeckKeyboardSkin_Request {
  communityitemid?: bigint;
}

export type CPlayer_SetSteamDeckKeyboardSkin_Response = Record<string, never>;

export interface CPlayer_TextFilterWords {
  text_filter_custom_banned_words?: string[];
  text_filter_custom_clean_words?: string[];
  text_filter_words_revision?: number;
}

export interface CPlayer_TextFilterWordsChanged_Notification {
  words?: CPlayer_TextFilterWords;
}

export interface CPlayer_UpdateSteamAnnouncementLastRead_Request {
  announcement_gid?: bigint;
  time_posted?: number;
}

export type CPlayer_UpdateSteamAnnouncementLastRead_Response = Record<string, never>;

export interface CPrivacySettings {
  privacy_state?: number;
  privacy_state_inventory?: number;
  privacy_state_gifts?: number;
  privacy_state_ownedgames?: number;
  privacy_state_playtime?: number;
  privacy_state_friendslist?: number;
}

export interface CPublishedFile_AcquitPublishedFile_Request {
  publishedfileid?: bigint;
  resolved_by_automation?: Enums.EResolutionAutomation;
}

export type CPublishedFile_AcquitPublishedFile_Response = Record<string, never>;

export interface CPublishedFile_AddAppRelationship_Request {
  publishedfileid?: bigint;
  appid?: number;
  relationship?: number;
}

export type CPublishedFile_AddAppRelationship_Response = Record<string, never>;

export interface CPublishedFile_AddChild_Request {
  publishedfileid?: bigint;
  child_publishedfileid?: bigint;
}

export type CPublishedFile_AddChild_Response = Record<string, never>;

export interface CPublishedFile_AreFilesInSubscriptionList_Request {
  appid?: number;
  publishedfileids?: bigint[];
  listtype?: number;
  filetype?: number;
  workshopfiletype?: number;
}

export interface CPublishedFile_AreFilesInSubscriptionList_Response {
  files?: CPublishedFile_AreFilesInSubscriptionList_Response.InList[];
}

export namespace CPublishedFile_AreFilesInSubscriptionList_Response {
  export interface InList {
    publishedfileid?: bigint;
    inlist?: boolean;
  }
}

export interface CPublishedFile_CanSubscribe_Request {
  publishedfileid?: bigint;
}

export interface CPublishedFile_CanSubscribe_Response {
  can_subscribe?: boolean;
}

export interface CPublishedFile_Delete_Request {
  publishedfileid?: bigint;
  appid?: number;
}

export type CPublishedFile_Delete_Response = Record<string, never>;

export interface CPublishedFile_FileDeleted_Client_Notification {
  published_file_id?: bigint;
  app_id?: number;
}

export interface CPublishedFile_FileSubscribed_Notification {
  published_file_id?: bigint;
  app_id?: number;
  file_hcontent?: bigint;
  file_size?: number;
  rtime_subscribed?: number;
  is_depot_content?: boolean;
  rtime_updated?: number;
  revision?: Enums.EPublishedFileRevision;
  revisions?: CPublishedFile_FileSubscribed_Notification.RevisionData[];
}

export namespace CPublishedFile_FileSubscribed_Notification {
  export interface RevisionData {
    revision?: Enums.EPublishedFileRevision;
    file_hcontent?: bigint;
    rtime_updated?: number;
    game_branch_min?: string;
    game_branch_max?: string;
  }
}

export interface CPublishedFile_FileUnsubscribed_Notification {
  published_file_id?: bigint;
  app_id?: number;
}

export interface CPublishedFile_GetAppRelationships_Request {
  publishedfileid?: bigint;
}

export interface CPublishedFile_GetAppRelationships_Response {
  app_relationships?: CPublishedFile_GetAppRelationships_Response.AppRelationship[];
}

export namespace CPublishedFile_GetAppRelationships_Response {
  export interface AppRelationship {
    appid?: number;
    relationship?: number;
  }
}

export interface CPublishedFile_GetAppRelationshipsBatched_Request {
  publishedfileids?: bigint[];
  filter_relationship?: number;
}

export interface CPublishedFile_GetAppRelationshipsBatched_Response {
  relationships?: CPublishedFile_GetAppRelationshipsBatched_Response.PublishedFileAppRelationship[];
}

export namespace CPublishedFile_GetAppRelationshipsBatched_Response {
  export interface AppRelationship {
    appid?: number;
    relationship?: number;
  }

  export interface PublishedFileAppRelationship {
    publishedfileid?: bigint;
    result?: number;
    app_relationships?: CPublishedFile_GetAppRelationshipsBatched_Response.AppRelationship[];
  }
}

export interface CPublishedFile_GetChangeHistory_Request {
  publishedfileid?: bigint;
  total_only?: boolean;
  startindex?: number;
  count?: number;
  language?: number;
}

export interface CPublishedFile_GetChangeHistory_Response {
  changes?: CPublishedFile_GetChangeHistory_Response.ChangeLog[];
  total?: number;
}

export namespace CPublishedFile_GetChangeHistory_Response {
  export interface ChangeLog {
    timestamp?: number;
    change_description?: string;
    language?: number;
    saved_snapshot?: boolean;
    snapshot_game_branch_min?: string;
    snapshot_game_branch_max?: string;
    manifest_id?: bigint;
    accountid?: number;
  }
}

export interface CPublishedFile_GetChangeHistoryEntry_Request {
  publishedfileid?: bigint;
  timestamp?: number;
  language?: number;
}

export interface CPublishedFile_GetChangeHistoryEntry_Response {
  change_description?: string;
  language?: number;
  saved_snapshot?: boolean;
  snapshot_game_branch_min?: string;
  snapshot_game_branch_max?: string;
  manifest_id?: bigint;
  accountid?: number;
}

export interface CPublishedFile_GetContentDescriptors_Request {
  publishedfileid?: bigint;
}

export interface CPublishedFile_GetContentDescriptors_Response {
  content_descriptors?: CPublishedFile_GetContentDescriptors_Response.ContentDescriptor[];
}

export namespace CPublishedFile_GetContentDescriptors_Response {
  export interface ContentDescriptor {
    descriptorid?: Enums.EContentDescriptorID;
    accountid?: number;
    timestamp?: number;
    moderator_set?: boolean;
  }
}

export interface CPublishedFile_GetDetails_Request {
  publishedfileids?: bigint[];
  includetags?: boolean;
  includeadditionalpreviews?: boolean;
  includechildren?: boolean;
  includekvtags?: boolean;
  includevotes?: boolean;
  short_description?: boolean;
  includeforsaledata?: boolean;
  includemetadata?: boolean;
  language?: number;
  return_playtime_stats?: number;
  appid?: number;
  strip_description_bbcode?: boolean;
  desired_revision?: Enums.EPublishedFileRevision;
  includereactions?: boolean;
  admin_query?: boolean;
}

export interface CPublishedFile_GetDetails_Response {
  publishedfiledetails?: PublishedFileDetails[];
}

export interface CPublishedFile_GetItemChanges_Request {
  appid?: number;
  last_time_updated?: number;
  num_items_max?: number;
  desired_revision?: Enums.EPublishedFileRevision;
  include_legacy_items?: boolean;
}

export interface CPublishedFile_GetItemChanges_Response {
  update_time?: number;
  workshop_items?: CPublishedFile_GetItemChanges_Response.WorkshopItemInfo[];
  banned_items?: bigint[];
}

export namespace CPublishedFile_GetItemChanges_Response {
  export interface WorkshopItemInfo {
    published_file_id?: bigint;
    time_updated?: number;
    manifest_id?: bigint;
    author_snapshots?: PublishedFileAuthorSnapshot[];
    flags?: number;
  }
}

export interface CPublishedFile_GetItemInfo_Request {
  appid?: number;
  last_time_updated?: number;
  workshop_items?: CPublishedFile_GetItemInfo_Request.WorkshopItem[];
  desired_revision?: Enums.EPublishedFileRevision;
  full_reconcile?: boolean;
}

export namespace CPublishedFile_GetItemInfo_Request {
  export interface WorkshopItem {
    published_file_id?: bigint;
    time_updated?: number;
    desired_revision?: Enums.EPublishedFileRevision;
  }
}

export interface CPublishedFile_GetItemInfo_Response {
  update_time?: number;
  workshop_items?: CPublishedFile_GetItemInfo_Response.WorkshopItemInfo[];
  private_items?: bigint[];
  banned_items?: bigint[];
}

export namespace CPublishedFile_GetItemInfo_Response {
  export interface WorkshopItemInfo {
    published_file_id?: bigint;
    time_updated?: number;
    manifest_id?: bigint;
    flags?: number;
    revision?: Enums.EPublishedFileRevision;
    author_snapshots?: PublishedFileAuthorSnapshot[];
  }
}

export interface CPublishedFile_GetSubSectionData_Request {
  publishedfileid?: bigint;
  for_table_of_contents?: boolean;
  specific_sectionid?: bigint;
  desired_revision?: Enums.EPublishedFileRevision;
}

export interface CPublishedFile_GetSubSectionData_Response {
  sub_sections?: PublishedFileSubSection[];
}

export interface CPublishedFile_GetUserFiles_Request {
  steamid?: bigint;
  appid?: number;
  shortcutid?: number;
  page?: number;
  numperpage?: number;
  type?: string;
  sortmethod?: string;
  privacy?: number;
  requiredtags?: string[];
  excludedtags?: string[];
  required_kv_tags?: CPublishedFile_GetUserFiles_Request.KVTag[];
  filetype?: number;
  creator_appid?: number;
  match_cloud_filename?: string;
  cache_max_age_seconds?: number;
  language?: number;
  taggroups?: CPublishedFile_GetUserFiles_Request.TagGroup[];
  date_range_created?: CPublishedFile_GetUserFiles_Request.DateRange;
  date_range_updated?: CPublishedFile_GetUserFiles_Request.DateRange;
  excluded_content_descriptors?: Enums.EContentDescriptorID[];
  admin_query?: boolean;
  excluded_apps_with_content_descriptors?: Enums.EContentDescriptorID[];
  totalonly?: boolean;
  ids_only?: boolean;
  return_vote_data?: boolean;
  return_tags?: boolean;
  return_kv_tags?: boolean;
  return_previews?: boolean;
  return_children?: boolean;
  return_short_description?: boolean;
  return_for_sale_data?: boolean;
  return_metadata?: boolean;
  return_playtime_stats?: number;
  strip_description_bbcode?: boolean;
  return_reactions?: boolean;
  startindex_override?: number;
  desired_revision?: Enums.EPublishedFileRevision;
  return_apps?: boolean;
}

export namespace CPublishedFile_GetUserFiles_Request {
  export interface KVTag {
    key?: string;
    value?: string;
  }

  export interface TagGroup {
    tags?: string[];
  }

  export interface DateRange {
    timestamp_start?: number;
    timestamp_end?: number;
  }
}

export interface CPublishedFile_GetUserFiles_Response {
  total?: number;
  startindex?: number;
  publishedfiledetails?: PublishedFileDetails[];
  apps?: CPublishedFile_GetUserFiles_Response.App[];
}

export namespace CPublishedFile_GetUserFiles_Response {
  export interface App {
    appid?: number;
    name?: string;
    shortcutid?: number;
    private?: boolean;
  }
}

export interface CPublishedFile_GetUserVoteSummary_Request {
  publishedfileids?: bigint[];
}

export interface CPublishedFile_GetUserVoteSummary_Response {
  summaries?: CPublishedFile_GetUserVoteSummary_Response.VoteSummary[];
}

export namespace CPublishedFile_GetUserVoteSummary_Response {
  export interface VoteSummary {
    publishedfileid?: bigint;
    vote_for?: boolean;
    vote_against?: boolean;
    reported?: boolean;
    vote_later?: boolean;
  }
}

export interface CPublishedFile_Publish_Request {
  appid?: number;
  consumer_appid?: number;
  cloudfilename?: string;
  preview_cloudfilename?: string;
  title?: string;
  file_description?: string;
  file_type?: number;
  consumer_shortcut_name?: string;
  youtube_username?: string;
  youtube_videoid?: string;
  visibility?: number;
  redirect_uri?: string;
  tags?: string[];
  collection_type?: string;
  game_type?: string;
  url?: string;
  language?: number;
}

export interface CPublishedFile_Publish_Response {
  publishedfileid?: bigint;
  redirect_uri?: string;
}

export interface CPublishedFile_QueryFiles_Request {
  query_type?: number;
  page?: number;
  cursor?: string;
  numperpage?: number;
  creator_appid?: number;
  appid?: number;
  requiredtags?: string[];
  excludedtags?: string[];
  match_all_tags?: boolean;
  required_flags?: string[];
  omitted_flags?: string[];
  search_text?: string;
  filetype?: number;
  child_publishedfileid?: bigint;
  days?: number;
  include_recent_votes_only?: boolean;
  cache_max_age_seconds?: number;
  language?: number;
  required_kv_tags?: CPublishedFile_QueryFiles_Request.KVTag[];
  taggroups?: CPublishedFile_QueryFiles_Request.TagGroup[];
  date_range_created?: CPublishedFile_QueryFiles_Request.DateRange;
  date_range_updated?: CPublishedFile_QueryFiles_Request.DateRange;
  excluded_content_descriptors?: Enums.EContentDescriptorID[];
  admin_query?: boolean;
  special_filter?: Enums.EQueryFilesSpecialFilter;
  appids_required_for_use?: number[];
  excluded_appids_required_for_use?: number[];
  search_text_target?: Enums.EQueryFilesSearchTextTarget;
  totalonly?: boolean;
  ids_only?: boolean;
  return_vote_data?: boolean;
  return_tags?: boolean;
  return_kv_tags?: boolean;
  return_previews?: boolean;
  return_children?: boolean;
  return_short_description?: boolean;
  return_for_sale_data?: boolean;
  return_metadata?: boolean;
  return_playtime_stats?: number;
  return_details?: boolean;
  strip_description_bbcode?: boolean;
  desired_revision?: Enums.EPublishedFileRevision;
  return_reactions?: boolean;
}

export namespace CPublishedFile_QueryFiles_Request {
  export interface KVTag {
    key?: string;
    value?: string;
  }

  export interface TagGroup {
    tags?: string[];
  }

  export interface DateRange {
    timestamp_start?: number;
    timestamp_end?: number;
  }
}

export interface CPublishedFile_QueryFiles_Response {
  total?: number;
  publishedfiledetails?: PublishedFileDetails[];
  next_cursor?: string;
}

export interface CPublishedFile_RefreshVotingQueue_Request {
  appid?: number;
  matching_file_type?: number;
  tags?: string[];
  match_all_tags?: boolean;
  excluded_tags?: string[];
  desired_queue_size?: number;
  desired_revision?: Enums.EPublishedFileRevision;
}

export type CPublishedFile_RefreshVotingQueue_Response = Record<string, never>;

export interface CPublishedFile_RemoveAppRelationship_Request {
  publishedfileid?: bigint;
  appid?: number;
  relationship?: number;
}

export type CPublishedFile_RemoveAppRelationship_Response = Record<string, never>;

export interface CPublishedFile_RemoveChild_Request {
  publishedfileid?: bigint;
  child_publishedfileid?: bigint;
}

export type CPublishedFile_RemoveChild_Response = Record<string, never>;

export interface CPublishedFile_SanctionPublishedFile_Request {
  publishedfileid?: bigint;
  reason?: Enums.EContentReportReason;
  note?: string;
  resolved_by_automation?: Enums.EResolutionAutomation;
  sanctions?: CPublishedFile_SanctionPublishedFile_Request.Sanction[];
}

export namespace CPublishedFile_SanctionPublishedFile_Request {
  export interface Sanction {
    sanction?: Enums.EContentModerationSanction;
    days?: number;
    escalate_to?: Enums.EContentModeratorLevel;
  }
}

export interface CPublishedFile_SanctionPublishedFile_Response {
  force_unbanned?: boolean;
}

export interface CPublishedFile_SetCollectionChildren_Request {
  appid?: number;
  publishedfileid?: bigint;
  children?: bigint[];
}

export type CPublishedFile_SetCollectionChildren_Response = Record<string, never>;

export interface CPublishedFile_SetPlaytimeForControllerConfigs_Request {
  appid?: number;
  controller_config_usage?: CPublishedFile_SetPlaytimeForControllerConfigs_Request.ControllerConfigUsage[];
}

export namespace CPublishedFile_SetPlaytimeForControllerConfigs_Request {
  export interface ControllerConfigUsage {
    publishedfileid?: bigint;
    seconds_active?: number;
  }
}

export type CPublishedFile_SetPlaytimeForControllerConfigs_Response = Record<string, never>;

export interface CPublishedFile_SetSubscriptionListFromCollection_Request {
  appid?: number;
  list_type?: number;
  publishedfileid?: bigint;
  add_only?: boolean;
}

export type CPublishedFile_SetSubscriptionListFromCollection_Response = Record<string, never>;

export interface CPublishedFile_StartPlaytimeTracking_Request {
  appid?: number;
  publishedfileids?: bigint[];
}

export type CPublishedFile_StartPlaytimeTracking_Response = Record<string, never>;

export interface CPublishedFile_StopPlaytimeTracking_Request {
  appid?: number;
  publishedfileids?: bigint[];
}

export type CPublishedFile_StopPlaytimeTracking_Response = Record<string, never>;

export interface CPublishedFile_StopPlaytimeTrackingForAllAppItems_Request {
  appid?: number;
}

export type CPublishedFile_StopPlaytimeTrackingForAllAppItems_Response = Record<string, never>;

export interface CPublishedFile_Subscribe_Request {
  publishedfileid?: bigint;
  list_type?: number;
  appid?: number;
  notify_client?: boolean;
  include_dependencies?: boolean;
}

export type CPublishedFile_Subscribe_Response = Record<string, never>;

export interface CPublishedFile_Unsubscribe_Request {
  publishedfileid?: bigint;
  list_type?: number;
  appid?: number;
  notify_client?: boolean;
}

export type CPublishedFile_Unsubscribe_Response = Record<string, never>;

export interface CPublishedFile_Update_Request {
  appid?: number;
  publishedfileid?: bigint;
  title?: string;
  file_description?: string;
  visibility?: number;
  tags?: string[];
  filename?: string;
  preview_filename?: string;
  spoiler_tag?: boolean;
  collectiontype?: string;
  image_width?: number;
  image_height?: number;
  language?: number;
  update_tags?: boolean;
}

export type CPublishedFile_Update_Response = Record<string, never>;

export interface CPublishedFile_UpdateContentDescriptors_Request {
  publishedfileid?: bigint;
  descriptors_to_add?: Enums.EContentDescriptorID[];
  descriptors_to_remove?: Enums.EContentDescriptorID[];
}

export interface CPublishedFile_UpdateContentDescriptors_Response {
  timestamp_updated?: number;
}

export interface CPublishedFile_Vote_Request {
  publishedfileid?: bigint;
  vote_up?: boolean;
}

export type CPublishedFile_Vote_Response = Record<string, never>;

export interface CQueryCache_GetDocument_Request {
  cache?: Enums.EQueryCache;
  key_parts?: string[];
  max_age_seconds?: number;
}

export interface CQueryCache_GetDocument_Response {
  data?: Buffer;
}

export interface CQueryCache_SetDocument_Notification {
  cache?: Enums.EQueryCache;
  key_parts?: string[];
  data?: Buffer;
}

export interface CQueuedMatchmaking_SearchForGame_Request {
  appid?: number;
  action?: Enums.EGameSearchAction;
  params?: GameSearchParam[];
  player_min?: number;
  player_max?: number;
  steamidlobby?: bigint;
  searchid?: bigint;
}

export interface CQueuedMatchmaking_SearchForGame_Response {
  gamesearchresult?: Enums.EGameSearchResult;
  searchid?: bigint;
  seconds_time_estimate?: number;
  poll_frequency?: number;
  count_searching?: number;
  players_in_match?: number;
  players_accepted?: number;
  connect_string?: string;
  steamidhost?: bigint;
  rtime_match_made?: number;
  rtime_now?: number;
  steamid_canceled_search?: bigint;
}

export interface CQueuedMatchmakingGameHost_EndGame_Request {
  appid?: number;
  matchid?: bigint;
}

export type CQueuedMatchmakingGameHost_EndGame_Response = Record<string, never>;

export interface CQueuedMatchmakingGameHost_SearchForPlayers_Request {
  appid?: number;
  action?: Enums.EGameSearchAction;
  params?: GameSearchParam[];
  player_min?: number;
  player_max?: number;
  player_max_team_size?: number;
  connection_string?: string;
  searchid?: bigint;
}

export interface CQueuedMatchmakingGameHost_SearchForPlayers_Response {
  gamesearchresult?: Enums.EGameSearchResult;
  searchid?: bigint;
  poll_frequency?: number;
  matchid?: bigint;
  players?: PlayerFound[];
  rtime_match_made?: number;
  rtime_now?: number;
}

export interface CQueuedMatchmakingGameHost_SubmitPlayerResult_Request {
  appid?: number;
  matchid?: bigint;
  player_results?: PlayerResult[];
}

export type CQueuedMatchmakingGameHost_SubmitPlayerResult_Response = Record<string, never>;

export type CQuitRequest = Record<string, never>;

export interface CRecordedInput {
  type?: Enums.EStreamControlMessage;
  timestamp?: number;
  /** oneof data */
  finger_down?: CInputTouchFingerDownMsg;
  /** oneof data */
  finger_motion?: CInputTouchFingerMotionMsg;
  /** oneof data */
  finger_up?: CInputTouchFingerUpMsg;
  /** oneof data */
  mouse_motion?: CInputMouseMotionMsg;
  /** oneof data */
  mouse_wheel?: CInputMouseWheelMsg;
  /** oneof data */
  mouse_down?: CInputMouseDownMsg;
  /** oneof data */
  mouse_up?: CInputMouseUpMsg;
  /** oneof data */
  key_down?: CInputKeyDownMsg;
  /** oneof data */
  key_up?: CInputKeyUpMsg;
  /** oneof data */
  text?: CInputTextMsg;
  /** oneof data */
  hid?: CRemoteHIDMsg;
}

export interface CRecordedInputStream {
  entries?: CRecordedInput[];
}

export interface CRemoteClient_AddClientTask_Request {
  remote_client_id?: bigint;
  task?: CRemoteClient_Task;
}

export type CRemoteClient_AddClientTask_Response = Record<string, never>;

export interface CRemoteClient_AllocateRelayServer_Request {
  cellid?: number;
  credentials?: string;
}

export interface CRemoteClient_AllocateRelayServer_Response {
  relay_server?: string;
}

export interface CRemoteClient_AllocateSDR_Request {
  appid?: number;
}

export type CRemoteClient_AllocateSDR_Response = Record<string, never>;

export interface CRemoteClient_CancelPairing_Notification {
  session_id?: bigint;
}

export interface CRemoteClient_CancelPairing_Request {
  session_id?: bigint;
}

export type CRemoteClient_CancelPairing_Response = Record<string, never>;

export interface CRemoteClient_ClientDetails {
  remote_client_id?: bigint;
  device_details?: CRemoteClient_DeviceDetails;
  last_seen?: bigint;
  city?: string;
  state?: string;
  country?: string;
  is_online?: boolean;
}

export interface CRemoteClient_ClientLogin {
  remote_client_id?: bigint;
  token_id?: bigint;
  device_details?: CRemoteClient_DeviceDetails;
}

export interface CRemoteClient_CreateRemotePlayTogetherInvitation_Request {
  appid?: number;
  launch_parameters?: string;
}

export interface CRemoteClient_CreateRemotePlayTogetherInvitation_Response {
  invitation_code?: string;
}

export type CRemoteClient_CreateSession_Request = Record<string, never>;

export interface CRemoteClient_CreateSession_Response {
  session_id?: bigint;
  euniverse?: number;
}

export interface CRemoteClient_DeleteRemotePlayTogetherInvitation_Request {
  invitation_code?: string;
}

export type CRemoteClient_DeleteRemotePlayTogetherInvitation_Response = Record<string, never>;

export interface CRemoteClient_DeleteSession_Notification {
  session_id?: bigint;
}

export interface CRemoteClient_DeviceDetails {
  device_friendly_name?: string;
  os_type?: number;
  gaming_device_type?: number;
}

export type CRemoteClient_DisableSteamBroadcast_Notification = Record<string, never>;

export type CRemoteClient_EnableSteamBroadcast_Notification = Record<string, never>;

export interface CRemoteClient_GetPairingInfo_Request {
  pin?: number;
}

export interface CRemoteClient_GetPairingInfo_Response {
  session_id?: bigint;
  device_id?: bigint;
  request?: Buffer;
}

export type CRemoteClient_GetRecentClients_Request = Record<string, never>;

export interface CRemoteClient_GetRecentClients_Response {
  clients?: CRemoteClient_ClientDetails[];
}

export interface CRemoteClient_GetReplies_Request {
  session_id?: bigint;
}

export interface CRemoteClient_GetReplies_Response {
  payload?: Buffer[];
}

export interface CRemoteClient_LookupRemotePlayTogetherInvitation_Request {
  invitation_code?: string;
}

export interface CRemoteClient_LookupRemotePlayTogetherInvitation_Response {
  invitation_url?: string;
}

export interface CRemoteClient_MarkTaskComplete_Request {
  remote_client_id?: bigint;
  task_id?: bigint;
  content_id?: string;
}

export type CRemoteClient_MarkTaskComplete_Response = Record<string, never>;

export interface CRemoteClient_Offline_Notification {
  session_id?: bigint;
  steamid?: bigint;
  remote_client_id?: bigint;
}

export interface CRemoteClient_Online_Notification {
  steamid?: bigint;
  remote_client_id?: bigint;
  device_details?: CRemoteClient_DeviceDetails;
}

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

export interface CRemoteClient_ReplyPacket_Notification {
  session_id?: bigint;
  payload?: Buffer;
}

export interface CRemoteClient_SetPairingInfo_Request {
  session_id?: bigint;
  device_id?: bigint;
  request?: Buffer;
}

export type CRemoteClient_SetPairingInfo_Response = Record<string, never>;

export interface CRemoteClient_StartPairing_Request {
  session_id?: bigint;
}

export interface CRemoteClient_StartPairing_Response {
  pin?: number;
}

export interface CRemoteClient_SteamBroadcast_Notification {
  steamid?: bigint;
  clientid?: bigint;
  payload?: Buffer;
}

export interface CRemoteClient_SteamToSteam_Notification {
  steamid?: bigint;
  src_clientid?: bigint;
  dst_clientid?: bigint;
  secretid?: number;
  encrypted_payload?: Buffer;
}

export interface CRemoteClient_Task {
  type?: Enums.ECLientTaskListType;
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

export interface CRemoteHIDMsg {
  data?: Buffer;
  active_input?: boolean;
}

export interface CRemotePlay_SessionStarted_Request {
  host_account_id?: number;
  client_account_id?: number;
  appid?: number;
  device_form_factor?: number;
  remote_play_together?: boolean;
  guest_session?: boolean;
}

export interface CRemotePlay_SessionStarted_Response {
  record_id?: bigint;
}

export interface CRemotePlay_SessionStopped_Notification {
  record_id?: bigint;
  used_x264?: boolean;
  used_h264?: boolean;
  used_hevc?: boolean;
}

export interface CRemotePlayTogether_Notification {
  steamid?: bigint;
  /** oneof Message */
  group_updated?: CRemotePlayTogether_Notification.GroupUpdated;
}

export namespace CRemotePlayTogether_Notification {
  export interface Player {
    steamid?: bigint;
    guestid?: number;
    avatar_hash?: Buffer;
    keyboard_enabled?: boolean;
    mouse_enabled?: boolean;
    controller_enabled?: boolean;
  }

  export interface ControllerSlot_obsolete {
    slotid?: number;
    steamid?: bigint;
  }

  export interface ControllerSlot {
    slotid?: number;
    player?: CRemotePlayTogether_Notification.Player;
    controller_type?: number;
  }

  export interface GroupUpdated {
    host_steamid?: bigint;
    host_clientid?: bigint;
    players_obsolete?: bigint[];
    host_gameid?: bigint;
    controller_slots_obsolete?: CRemotePlayTogether_Notification.ControllerSlot_obsolete[];
    has_new_players?: boolean;
    player_slots?: CRemotePlayTogether_Notification.Player[];
    controller_slots?: CRemotePlayTogether_Notification.ControllerSlot[];
  }
}

export interface CRemotePlayTogetherGroupUpdateMsg {
  players?: CRemotePlayTogetherGroupUpdateMsg.Player[];
  player_index?: number;
  miniprofile_location?: string;
  game_name?: string;
  avatar_location?: string;
  direct_input?: boolean;
}

export namespace CRemotePlayTogetherGroupUpdateMsg {
  export interface Player {
    accountid?: number;
    guestid?: number;
    keyboard_enabled?: boolean;
    mouse_enabled?: boolean;
    controller_enabled?: boolean;
    controller_slots?: number[];
    avatar_hash?: Buffer;
  }
}

export interface CRemoveAuthenticatorViaChallengeContinue_Replacement_Token {
  shared_secret?: Buffer;
  serial_number?: bigint;
  revocation_code?: string;
  uri?: string;
  server_time?: bigint;
  account_name?: string;
  token_gid?: string;
  identity_secret?: Buffer;
  secret_1?: Buffer;
  status?: number;
  steamguard_scheme?: number;
  steamid?: bigint;
}

export interface CReservationPositionMessage {
  edistributor?: number;
  product_identifier?: string;
  start_queue_position?: number;
  rtime_estimated_notification?: number;
  localization_token?: string;
  accountid?: number;
  rtime_created?: number;
}

export type CResumeControllerInputMsg = Record<string, never>;

export type CResumeMsg = Record<string, never>;

export interface CSaveTouchConfigLayoutMsg {
  appid?: number;
  layout?: Buffer;
}

export interface CScreensaver_ActiveStateChanged_Notification {
  active?: boolean;
}

export interface CScreensaver_ForceScreensaver_Request {
  enabled?: boolean;
}

export type CScreensaver_ForceScreensaver_Response = Record<string, never>;

export type CScreensaver_GetActiveState_Request = Record<string, never>;

export interface CScreensaver_GetActiveState_Response {
  active?: boolean;
}

export type CScreensaver_GetLocalScreensavers_Request = Record<string, never>;

export interface CScreensaver_GetLocalScreensavers_Response {
  screensavers?: CScreensaver_GetLocalScreensavers_Response.Screensaver[];
}

export namespace CScreensaver_GetLocalScreensavers_Response {
  export interface Screensaver {
    id?: string;
    path?: string;
  }
}

export interface CSeasonPass {
  appid?: number;
  milestones?: CSeasonPassMilestone[];
}

export interface CSeasonPassDateAndDisplay {
  rtime?: number;
  coming_soon_display_type?: string;
}

export interface CSeasonPassMilestone {
  milestone_id?: number;
  title?: CLocalizationToken[];
  appid?: number;
  event_gid?: bigint;
  dates?: CSeasonPassDateAndDisplay[];
  shipped?: boolean;
  rtime_complete?: number;
  milestone_desc?: CLocalizationToken[];
  image?: CLocalizationToken[];
  backfilled_release?: boolean;
  coming_soon_appid?: number;
}

export interface CServerHandshakeMsg {
  info: CStreamingServerHandshakeInfo;
}

export interface CSetActivityMsg {
  activity?: Enums.EStreamActivity;
  appid?: number;
  gameid?: bigint;
  game_name?: string;
}

export interface CSetBitrateOverrideMsg {
  value?: number;
}

export interface CSetCapslockMsg {
  pressed?: boolean;
}

export interface CSetCaptureSizeMsg {
  width?: number;
  height?: number;
}

export interface CSetCursorImageMsg {
  cursor_id: bigint;
  width?: number;
  height?: number;
  hot_x?: number;
  hot_y?: number;
  image?: Buffer;
}

export interface CSetCursorMsg {
  cursor_id: bigint;
}

export interface CSetCursorScaleMsg {
  scale?: number;
}

export interface CSetFlashStateMsg {
  flags?: number;
  count?: number;
  timeout_ms?: number;
}

export interface CSetGammaRampMsg {
  gamma_ramp?: Buffer;
}

export interface CSetIconMsg {
  width?: number;
  height?: number;
  image?: Buffer;
}

export interface CSetInputTemporarilyDisabledMsg {
  disabled?: boolean;
}

export interface CSetKeymapMsg {
  keymap?: CStreamingKeymap;
}

export interface CSetQoSMsg {
  use_qos: boolean;
}

export interface CSetQualityOverrideMsg {
  value?: number;
}

export interface CSetSpectatorModeMsg {
  enabled?: boolean;
}

export interface CSetStreamingClientConfig {
  config: CStreamingClientConfig;
}

export interface CSetSupportedColorspacesMsg {
  supported_colorspaces?: Enums.EStreamColorspace[];
}

export interface CSetTargetBitrateMsg {
  bitrate: number;
}

export interface CSetTargetFramerateMsg {
  framerate: number;
  reasons?: number;
  framerate_numerator?: number;
  framerate_denominator?: number;
}

export interface CSetTitleMsg {
  text?: string;
}

export interface CSetTouchConfigDataMsg {
  appid?: number;
  revision?: number;
  data?: Buffer;
  layout?: Buffer;
  creator?: bigint;
}

export interface CSetTouchIconDataMsg {
  appid?: number;
  icon?: string;
  data?: Buffer;
}

export interface CShader_GetBucketManifest_Request {
  appid?: number;
  gpu_desc?: string;
  driver_desc?: string;
}

export interface CShader_GetBucketManifest_Response {
  manifestid?: bigint;
  depotsize?: bigint;
  bucketid?: bigint;
}

export type CShader_GetShaderReportingCadence_Request = Record<string, never>;

export interface CShader_GetShaderReportingCadence_Response {
  rereport_time_threshold?: bigint;
  percent_to_rereport?: number;
}

export interface CShader_GetStaleBucket_Request {
  gpu_desc?: string;
  driver_desc?: string;
}

export interface CShader_GetStaleBucket_Response {
  bucketid?: bigint;
  appid?: number;
  manifestid?: bigint;
  gpu_desc?: string;
  driver_desc?: string;
  depot_encryption_key?: Buffer;
}

export interface CShader_RegisterShader_Request {
  appid?: number;
  gpu_desc?: string;
  driver_desc?: string;
  shaders?: CShader_RegisterShader_Request.Shader[];
}

export namespace CShader_RegisterShader_Request {
  export interface Shader {
    cache_key_sha?: Buffer;
    shader_code_sha?: Buffer;
  }
}

export interface CShader_RegisterShader_Response {
  requested_codeids?: number[];
}

export interface CShader_ReportBucketProcessingComplete_Request {
  appid?: number;
  gpu_desc?: string;
  driver_desc?: string;
}

export type CShader_ReportBucketProcessingComplete_Response = Record<string, never>;

export interface CShader_ReportExternalBuild_Request {
  appid?: number;
  gpu_desc?: string;
  driver_desc?: string;
  manifestid?: bigint;
  source_gpu_desc?: string;
  source_driver_desc?: string;
  depotsize?: bigint;
}

export type CShader_ReportExternalBuild_Response = Record<string, never>;

export interface CShader_SendShader_Request {
  appid?: number;
  shaders?: CShader_SendShader_Request.ShaderCode[];
}

export namespace CShader_SendShader_Request {
  export interface ShaderCode {
    shader_code_sha?: Buffer;
    shader_code?: Buffer;
  }
}

export type CShader_SendShader_Response = Record<string, never>;

export type CSharedJSContext_GetDesiredSteamUIWindows_Request = Record<string, never>;

export interface CSharedJSContext_GetDesiredSteamUIWindows_Response {
  windows?: CMsgSteamUIBrowserWindow[];
}

export interface CShowCursorMsg {
  x_normalized?: number;
  y_normalized?: number;
  locked?: boolean;
}

export type CShowOnScreenKeyboardMsg = Record<string, never>;

export interface CSiteLicense_ClientGetAvailableSeats_Request {
  steamid?: bigint;
  instanceid?: bigint;
  appid?: number;
}

export interface CSiteLicense_ClientGetAvailableSeats_Response {
  available_seats?: number;
}

export interface CSiteLicense_ClientSeatCheckout_Notification {
  appid?: number;
  eresult?: number;
}

export interface CSiteLicense_ClientSeatCheckout_Request {
  steamid?: bigint;
  instanceid?: bigint;
  appid?: number;
}

export type CSiteLicense_ClientSeatCheckout_Response = Record<string, never>;

export interface CSiteLicense_InitiateAssociation_Request {
  site_steamid?: bigint;
  site_instanceid?: bigint;
  client_local_ip?: number;
}

export interface CSiteLicense_InitiateAssociation_Response {
  connection_key?: Buffer;
  site_name?: string;
  has_parental_restrictions?: boolean;
}

export interface CSiteLicense_LCSAssociateUser_Request {
  steamid?: bigint;
  local_ip?: number;
  instanceid?: bigint;
  machine_name?: string;
}

export type CSiteLicense_LCSAssociateUser_Response = Record<string, never>;

export interface CSiteLicense_LCSAuthenticate_Request {
  instanceid?: bigint;
}

export interface CSiteLicense_LCSAuthenticate_Response {
  site_id?: bigint;
  site_name?: string;
  new_session?: boolean;
  no_site_licenses?: boolean;
}

export interface CSiteManagerClient_IncomingClient_Request {
  site_instanceid?: bigint;
  client_steamid?: bigint;
  client_local_ip?: number;
  connection_key?: Buffer;
}

export type CSiteManagerClient_IncomingClient_Response = Record<string, never>;

export type CSleepManager_GetState_Request = Record<string, never>;

export interface CSleepManager_GetState_Response {
  state?: CMsgSleepManagerState;
}

export type CSleepManager_RequestSleep_Request = Record<string, never>;

export type CSleepManager_RequestSleep_Response = Record<string, never>;

export interface CSleepManager_RequestSuspend_Notification {
  optionally_transition_to_low_power_downloads?: boolean;
  suppress_actual_suspend?: boolean;
}

export type CSleepManager_ResumeFromSuspend_Notification = Record<string, never>;

export type CSleepManager_ShowPowerMenu_Notification = Record<string, never>;

export type CSleepManager_StateChanged_Notification = Record<string, never>;

export interface CSleepManager_SwitchToPowerState_Request {
  state?: Enums.ESystemPowerState;
  reason?: string;
}

export type CSleepManager_SwitchToPowerState_Response = Record<string, never>;

export interface CStartAudioDataMsg {
  channel: number;
  codec?: Enums.EStreamAudioCodec;
  codec_data?: Buffer;
  frequency?: number;
  channels?: number;
}

export interface CStartNetworkTestMsg {
  frames?: number;
  framerate?: number;
  bitrate_kbps?: number;
  burst_bitrate_kbps?: number;
  bandwidth_test?: boolean;
}

export interface CStartVideoDataMsg {
  channel: number;
  codec?: Enums.EStreamVideoCodec;
  codec_data?: Buffer;
  width?: number;
  height?: number;
  colorspace?: Enums.EStreamColorspace;
  video_frame_headers?: boolean;
}

export interface CSteamDeckCompatibility_SetFeedback_Request {
  appid?: number;
  feedback?: Enums.ESteamDeckCompatibilityFeedback;
  feedback_details?: number;
}

export type CSteamDeckCompatibility_SetFeedback_Response = Record<string, never>;

export interface CSteamDeckCompatibility_ShouldPrompt_Request {
  appid?: number;
}

export interface CSteamDeckCompatibility_ShouldPrompt_Response {
  prompt?: boolean;
  feedback_eligible?: boolean;
  existing_feedback?: Enums.ESteamDeckCompatibilityFeedback;
}

export interface CSteamEngine_GetGameIDForPID_Request {
  pid?: number;
}

export interface CSteamEngine_GetGameIDForPID_Response {
  gameid?: bigint;
}

export interface CSteamEngine_GetTextFilterDictionary_Request {
  language?: string;
  type?: string;
}

export interface CSteamEngine_GetTextFilterDictionary_Response {
  dictionary?: string;
}

export interface CSteamEngine_SearchAppDataCacheByStoreKeywords_Request {
  search_term?: string;
  max_results?: number;
}

export interface CSteamEngine_SearchAppDataCacheByStoreKeywords_Response {
  appids?: number[];
}

export interface CSteamEngine_SetOverlayEscapeKeyHandling_Notification {
  gameid?: bigint;
  should_handle?: boolean;
}

export interface CSteamEngine_TextFilterDictionaryChanged_Notification {
  language?: string;
  type?: string;
}

export interface CSteamEngine_UpdateTextFilterDictionary_Notification {
  language?: string;
  type?: string;
}

export type CSteamInputService_ControllerAccessibilityStrings_Request = Record<string, never>;

export interface CSteamInputService_ControllerAccessibilityStrings_Response {
  strings?: CControllerAccessibilityString[];
}

export interface CSteamInputService_ControllerAxesStateChange_Notification {
  controller_index?: number;
  joystick_left?: ControllerVector2;
  joystick_right?: ControllerVector2;
  trackpad_left?: ControllerVector2;
  trackpad_right?: ControllerVector2;
  trackpad_center?: ControllerVector2;
  trackpad_pressure_left?: number;
  trackpad_pressure_right?: number;
  trigger_left?: number;
  trigger_right?: number;
}

export interface CSteamInputService_ControllerBatteryState_Notification {
  controller_index?: number;
  battery_level?: number;
  charging?: boolean;
}

export interface CSteamInputService_ControllerButtonStateChanged_Notification {
  controller_index?: number;
  dpad_up?: boolean;
  dpad_down?: boolean;
  dpad_left?: boolean;
  dpad_right?: boolean;
  button_south?: boolean;
  button_east?: boolean;
  button_west?: boolean;
  button_north?: boolean;
  button_back_view?: boolean;
  button_start_options?: boolean;
  button_steam?: boolean;
  button_quick_access?: boolean;
  button_mute_capture?: boolean;
  left_stick_click?: boolean;
  left_stick_touch?: boolean;
  left_stick_deflect?: boolean;
  right_stick_click?: boolean;
  right_stick_touch?: boolean;
  right_stick_deflect?: boolean;
  center_trackpad_touch?: boolean;
  center_trackpad_click?: boolean;
  left_trackpad_touch?: boolean;
  left_trackpad_click?: boolean;
  right_trackpad_touch?: boolean;
  right_trackpad_click?: boolean;
  left_bumper?: boolean;
  left_trigger?: boolean;
  l4?: boolean;
  l5?: boolean;
  left_aux?: boolean;
  right_bumper?: boolean;
  right_trigger?: boolean;
  r4?: boolean;
  r5?: boolean;
  right_aux?: boolean;
  button_state_bits?: bigint;
}

export interface CSteamInputService_ControllerDisconnected_Notification {
  controller_index?: number;
}

export type CSteamInputService_ControllerListChanged_Notification = Record<string, never>;

export interface CSteamInputService_ControllerPairingChanged_Notification {
  controller_index?: number;
}

export interface CSteamInputService_ControllerPowerMenu_Notification {
  idx?: number;
}

export interface CSteamInputService_ControllerStateFlow_Request {
  controller_index?: number;
  flow_mode?: number;
}

export type CSteamInputService_ControllerStateFlow_Response = Record<string, never>;

export interface CSteamInputService_EnableDockedInput_Request {
  controller_index?: number;
  enable?: boolean;
}

export type CSteamInputService_EnableDockedInput_Response = Record<string, never>;

export interface CSteamInputService_EnableQosStatus_Request {
  controller_index?: number;
  enable?: boolean;
}

export type CSteamInputService_EnableQosStatus_Response = Record<string, never>;

export type CSteamInputService_FirstSteamControllerConnection_Notification = Record<string, never>;

export interface CSteamInputService_ForgetDonglePairingBond_Request {
  dongle_index?: number;
}

export type CSteamInputService_ForgetDonglePairingBond_Response = Record<string, never>;

export interface CSteamInputService_ForgetTritonPairingBond_Request {
  controller_index?: number;
  slot_index?: number;
}

export type CSteamInputService_ForgetTritonPairingBond_Response = Record<string, never>;

export type CSteamInputService_GetControllerList_Request = Record<string, never>;

export interface CSteamInputService_GetControllerList_Response {
  controllers?: CSteamInputService_RawControllerDetailItem[];
}

export interface CSteamInputService_GetControllerName_Request {
  serial_number?: string;
}

export interface CSteamInputService_GetControllerName_Response {
  controller_name?: string;
}

export interface CSteamInputService_GetDongles_Request {
  include_bonds?: boolean;
}

export interface CSteamInputService_GetDongles_Response {
  steam_controller_v1?: boolean;
  ibex_internal?: CSteamInputService_GetDongles_Response.Dongle[];
  ibex_external?: CSteamInputService_GetDongles_Response.Dongle[];
}

export namespace CSteamInputService_GetDongles_Response {
  export interface Dongle {
    index?: number;
    dongle_serial_number?: string;
    paired_serial_number?: string;
    paired?: boolean;
    docked?: boolean;
  }
}

export interface CSteamInputService_GetTritonPairingInfo_Request {
  controller_index?: number;
}

export interface CSteamInputService_GetTritonPairingInfo_Response {
  slot?: CSteamInputService_GetTritonPairingInfo_Response.Slot[];
  connection_type?: Enums.ETritonConnectionType;
}

export namespace CSteamInputService_GetTritonPairingInfo_Response {
  export interface Slot {
    serial_number?: string;
    active?: boolean;
    type?: Enums.ETritonConnectionType;
  }
}

export interface CSteamInputService_GyroAccelerometerChanged_Notification {
  controller_index?: number;
  imu_index?: number;
  acceleromter_1g?: ControllerVector3;
  trusted_gravity_1g?: ControllerVector3;
}

export interface CSteamInputService_GyroCalibration_Notification {
  controller_index?: number;
  imu_index?: number;
  acceleromter_noise?: number;
  gyroscope_noise?: number;
  calibration_progress?: number;
  calibration_state?: number;
  gyroscope_noise_tolerance?: number;
  accelerometer_noise_tolerance?: number;
}

export interface CSteamInputService_GyroQuaternionChanged_Notification {
  controller_index?: number;
  imu_index?: number;
  gyro_raw_quaternion?: ControllerQuaternion;
  gyro_filtered_quaternion?: ControllerQuaternion;
  imu_sensor_delta_time?: number;
  estimated_packet_rate?: number;
}

export interface CSteamInputService_GyroSoftwareCalibration_Request {
  controller_index?: number;
  side?: number;
}

export type CSteamInputService_GyroSoftwareCalibration_Response = Record<string, never>;

export interface CSteamInputService_GyroSpeedChanged_Notification {
  controller_index?: number;
  imu_index?: number;
  gyro_raw_speed?: ControllerGyroEulerAngles;
  gyro_filtered_speed?: ControllerGyroEulerAngles;
}

export type CSteamInputService_InitControllerList_Request = Record<string, never>;

export type CSteamInputService_InitControllerList_Response = Record<string, never>;

export interface CSteamInputService_PairDongleTritonConnected_Request {
  controller_index?: number;
  dongle_index?: number;
  slot?: number;
}

export type CSteamInputService_PairDongleTritonConnected_Response = Record<string, never>;

export interface CSteamInputService_RawControllerDetailItem {
  controller_index?: number;
  initialized?: boolean;
  controller_type?: number;
  controller_style?: number;
  xinput_index?: number;
  is_wireless_steam_dongle?: boolean;
  vendor_id?: number;
  product_id?: number;
  capabilities?: bigint;
  firmware_version?: number;
  firmware_build_time?: string;
  serial_number?: string;
  cpu_id?: string;
  name?: string;
  is_remote_device?: boolean;
  is_bluetooth?: boolean;
  has_touchscreen?: boolean;
  mac_addr?: string[];
  battery_level?: number;
  is_charging?: boolean;
  led_brightness?: number;
  led_saturation?: number;
  turn_on_sound?: number;
  turn_off_sound?: number;
  led_red?: number;
  led_green?: number;
  led_blue?: number;
  deadzone_left_stick?: number;
  deadzone_right_stick?: number;
  haptics_enabled?: boolean;
  gyro_sw_antidrift_enabled?: boolean;
  gyro_one_euro_filter_enabled?: boolean;
  haptic_strength_left?: number;
  haptic_strength_right?: number;
  pad_pressure_curve_left?: number;
  pad_pressure_curve_right?: number;
  left_stick_touch_disable_lpad?: boolean;
  right_stick_touch_disable_rpad?: boolean;
  player_slot_led_setting?: number;
  has_nintendo_layout?: boolean;
  has_reversed_layout?: boolean;
  has_universal_face_button_glyphs?: boolean;
  gyro_stationary_tolerance?: number;
  accel_stationary_tolerance?: number;
  aux_capsense_threshold?: number;
  aux_capsense_hysterisis?: number;
  rumble_setting?: number;
  triton_gyro_hw_cal?: number;
  use_gyro_sw_biases?: boolean;
  rumble_intensity?: number;
  led_charged_level?: number;
}

export type CSteamInputService_ShouldTritonPairInOobe_Request = Record<string, never>;

export interface CSteamInputService_ShouldTritonPairInOobe_Response {
  pair_type?: Enums.ETritonPairType;
  controller_index?: number;
  dongle_index?: number;
}

export type CSteamInputService_SteamDonglesChanged_Notification = Record<string, never>;

export interface CSteamInputService_TritonQos_Notification {
  controller_index?: number;
  status?: CTritonQosStatus;
}

export interface CSteamInputService_TritonUndocked_Notification {
  docked_puck_index?: number;
}

export interface CSteamInputService_UnpairedTritonDocked_Notification {
  docked_puck_index?: number;
}

export interface CSteamInputService_UnpairedTritonPluggedIn_Notification {
  controller_index?: number;
}

export type CSteamInputService_WaitInitialControllerStateEnumerated_Request = Record<string, never>;

export type CSteamInputService_WaitInitialControllerStateEnumerated_Response = Record<
  string,
  never
>;

export interface CSteamNotification_NotificationsReceived_Notification {
  notifications?: SteamNotificationData[];
  pending_gift_count?: number;
  pending_friend_count?: number;
  pending_family_invite_count?: number;
}

export interface CSteamNotification_PreferencesUpdated_Notification {
  preferences?: SteamNotificationPreference[];
}

export type CSteamOS_GetUserHasPassword_Request = Record<string, never>;

export interface CSteamOS_GetUserHasPassword_Response {
  has_password?: boolean;
}

export interface CSteamOS_SetUserPassword_Request {
  current_password?: string;
  new_password?: string;
}

export type CSteamOS_SetUserPassword_Response = Record<string, never>;

export type CSteamOSManager_ApplyMandatoryUpdate_Request = Record<string, never>;

export type CSteamOSManager_ApplyMandatoryUpdate_Response = Record<string, never>;

export type CSteamOSManager_CECWakeAndSetActive_Request = Record<string, never>;

export type CSteamOSManager_CECWakeAndSetActive_Response = Record<string, never>;

export interface CSteamOSManager_FactoryReset_Request {
  reset_os?: boolean;
  reset_user_data?: boolean;
}

export type CSteamOSManager_FactoryReset_Response = Record<string, never>;

export type CSteamOSManager_GetState_Request = Record<string, never>;

export interface CSteamOSManager_GetState_Response {
  state?: CSteamOSManagerState;
}

export type CSteamOSManager_GetSteamVRPaths_Request = Record<string, never>;

export interface CSteamOSManager_GetSteamVRPaths_Response {
  active_path?: string;
  default_path?: CSteamVRPathRecord;
  steam_steamvr_main_path?: CSteamVRPathRecord;
  steam_steamvr_rel_path?: CSteamVRPathRecord;
  sideloaded_paths?: CSteamVRPathRecord[];
}

export interface CSteamOSManager_IsTelemetryHelperAvailable_Request {
  etype?: Enums.ESLSHelper;
}

export interface CSteamOSManager_IsTelemetryHelperAvailable_Response {
  available?: boolean;
}

export type CSteamOSManager_OptOutOfSideloadedClient_Request = Record<string, never>;

export type CSteamOSManager_OptOutOfSideloadedClient_Response = Record<string, never>;

export interface CSteamOSManager_PrepareFactoryImageTest_Request {
  factory_reset?: boolean;
}

export type CSteamOSManager_PrepareFactoryImageTest_Response = Record<string, never>;

export type CSteamOSManager_RefreshScreenReaderAutoLocale_Request = Record<string, never>;

export type CSteamOSManager_RefreshScreenReaderAutoLocale_Response = Record<string, never>;

export interface CSteamOSManager_SetDefaultDesktopSession_Request {
  session_name?: string;
}

export type CSteamOSManager_SetDefaultDesktopSession_Response = Record<string, never>;

export interface CSteamOSManager_SetDesktopAsDefaultLoginMode_Request {
  is_desktop_default?: boolean;
}

export type CSteamOSManager_SetDesktopAsDefaultLoginMode_Response = Record<string, never>;

export interface CSteamOSManager_SetSteamVRPath_Request {
  path?: string;
}

export type CSteamOSManager_SetSteamVRPath_Response = Record<string, never>;

export type CSteamOSManager_StateChanged_Notification = Record<string, never>;

export type CSteamOSManager_SwitchToDesktop_Request = Record<string, never>;

export type CSteamOSManager_SwitchToDesktop_Response = Record<string, never>;

export interface CSteamOSManagerState {
  is_service_available?: boolean;
  os_version?: string;
  is_mandatory_update_available?: boolean;
  is_status_led_control_available?: boolean;
  factory_reset_state?: CMsgFactoryResetState;
  is_tdp_limit_available?: boolean;
  tdp_limit_min?: number;
  tdp_limit_max?: number;
  is_wifi_debug_supported?: boolean;
  is_wifi_debug_force_disabled?: boolean;
  is_wifi_force_wpa_supplicant_supported?: boolean;
  is_manual_gpu_clock_available?: boolean;
  manual_gpu_clock_min?: number;
  manual_gpu_clock_max?: number;
  platform_performance_profiles_available?: string[];
  platform_performance_profile_default?: string;
  is_charge_limit_available?: boolean;
  charge_limit_min?: number;
  charge_limit_max?: number;
  charge_limit_default?: number;
  is_screen_reader_supported?: boolean;
  screen_reader_locales_available?: string[];
  screen_reader_locale_default?: string;
  is_system_tracing_available?: boolean;
  is_vrs_available?: boolean;
  is_wifi_driver_reload_available?: boolean;
  is_password_change_supported?: boolean;
  is_session_management_supported?: boolean;
  desktop_sessions_available?: string[];
  desktop_session_default?: string;
  is_desktop_default_login_mode?: boolean;
  is_extended_cec_available?: boolean;
  is_extended_cec_wake_device_supported?: boolean;
  is_ec_logging_available?: boolean;
  is_wifi_power_management_available?: boolean;
}

export type CSteamOSSLS_GetState_Request = Record<string, never>;

export interface CSteamOSSLS_GetState_Response {
  state?: CSteamOSSLSState;
}

export interface CSteamOSSLS_SetEnabled_Request {
  enabled?: boolean;
}

export type CSteamOSSLS_SetEnabled_Response = Record<string, never>;

export interface CSteamOSSLS_SetPluginEnabled_Request {
  etype?: Enums.ESLSHelper;
  enabled?: boolean;
}

export type CSteamOSSLS_SetPluginEnabled_Response = Record<string, never>;

export type CSteamOSSLS_StateChanged_Notification = Record<string, never>;

export interface CSteamOSSLSPlugin {
  etype?: Enums.ESLSHelper;
  is_available?: boolean;
  is_enabled?: boolean;
}

export interface CSteamOSSLSState {
  is_available?: boolean;
  is_enabled?: boolean;
  plugins?: CSteamOSSLSPlugin[];
}

export interface CSteamTV_AddChatBan_Request {
  broadcast_channel_id?: bigint;
  chatter_steamid?: bigint;
  duration?: number;
  permanent?: boolean;
  undo?: boolean;
}

export type CSteamTV_AddChatBan_Response = Record<string, never>;

export interface CSteamTV_AddChatModerator_Request {
  broadcast_channel_id?: bigint;
  moderator_steamid?: bigint;
  undo?: boolean;
}

export type CSteamTV_AddChatModerator_Response = Record<string, never>;

export interface CSteamTV_AddWordBan_Request {
  broadcast_channel_id?: bigint;
  word?: string;
  undo?: boolean;
}

export type CSteamTV_AddWordBan_Response = Record<string, never>;

export interface CSteamTV_AppCheer_Request {
  app_id?: number;
  cheer_target_id?: bigint;
  cheers?: CSteamTV_AppCheer_SingleCheerType[];
}

export interface CSteamTV_AppCheer_Response {
  aggregation_delay_ms?: number;
}

export interface CSteamTV_AppCheer_SingleCheerType {
  cheer_type?: number;
  cheer_amount?: number;
}

export interface CSteamTV_BroadcastClipInfo {
  broadcast_clip_id?: bigint;
  channel_id?: bigint;
  app_id?: number;
  broadcaster_steamid?: bigint;
  creator_steamid?: bigint;
  video_description?: string;
  live_time?: number;
  length_ms?: number;
  thumbnail_path?: string;
}

export interface CSteamTV_ChatBan {
  issuer_steamid?: bigint;
  chatter_steamid?: bigint;
  time_expires?: string;
  permanent?: boolean;
  name?: string;
}

export interface CSteamTV_ChatModerator {
  steamid?: bigint;
  name?: string;
}

export interface CSteamTV_CreateBroadcastChannel_Request {
  unique_name?: string;
}

export interface CSteamTV_CreateBroadcastChannel_Response {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_FollowBroadcastChannel_Request {
  broadcast_channel_id?: bigint;
  undo?: boolean;
}

export interface CSteamTV_FollowBroadcastChannel_Response {
  is_followed?: boolean;
}

export interface CSteamTV_Game {
  appid?: number;
  name?: string;
  image?: string;
  viewers?: bigint;
  channels?: GetBroadcastChannelEntry[];
  release_date?: string;
  developer?: string;
  publisher?: string;
}

export interface CSteamTV_GetBroadcastChannelBroadcasters_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_GetBroadcastChannelBroadcasters_Response {
  broadcasters?: CSteamTV_GetBroadcastChannelBroadcasters_Response.Broadcaster[];
}

export namespace CSteamTV_GetBroadcastChannelBroadcasters_Response {
  export interface Broadcaster {
    steamid?: bigint;
    name?: string;
    rtmp_token?: string;
  }
}

export interface CSteamTV_GetBroadcastChannelClips_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_GetBroadcastChannelClips_Response {
  clips?: CSteamTV_BroadcastClipInfo[];
  thumbnail_host?: string;
}

export interface CSteamTV_GetBroadcastChannelID_Request {
  unique_name?: string;
}

export interface CSteamTV_GetBroadcastChannelID_Response {
  broadcast_channel_id?: bigint;
  unique_name?: string;
  steamid?: bigint;
}

export interface CSteamTV_GetBroadcastChannelImages_Request {
  broadcast_channel_id?: bigint;
  image_types?: Enums.EBroadcastImageType[];
}

export interface CSteamTV_GetBroadcastChannelImages_Response {
  images?: CSteamTV_GetBroadcastChannelImages_Response.Images[];
}

export namespace CSteamTV_GetBroadcastChannelImages_Response {
  export interface Images {
    image_type?: Enums.EBroadcastImageType;
    image_path?: string;
    image_index?: number;
  }
}

export interface CSteamTV_GetBroadcastChannelInteraction_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_GetBroadcastChannelInteraction_Response {
  is_followed?: boolean;
  is_subscribed?: boolean;
}

export interface CSteamTV_GetBroadcastChannelLinks_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_GetBroadcastChannelLinks_Response {
  links?: CSteamTV_GetBroadcastChannelLinks_Response.Links[];
}

export namespace CSteamTV_GetBroadcastChannelLinks_Response {
  export interface Links {
    link_index?: number;
    url?: string;
    link_description?: string;
    left?: number;
    top?: number;
    width?: number;
    height?: number;
  }
}

export interface CSteamTV_GetBroadcastChannelProfile_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_GetBroadcastChannelProfile_Response {
  unique_name?: string;
  owner_steamid?: bigint;
  name?: string;
  language?: string;
  headline?: string;
  summary?: string;
  schedule?: string;
  rules?: string;
  panels?: string;
  is_partnered?: boolean;
}

export interface CSteamTV_GetBroadcastChannelStatus_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_GetBroadcastChannelStatus_Response {
  is_live?: boolean;
  is_disabled?: boolean;
  appid?: number;
  viewers?: bigint;
  views?: bigint;
  broadcaster_steamid?: bigint;
  thumbnail_url?: string;
  followers?: bigint;
  subscribers?: bigint;
  unique_name?: string;
  broadcast_session_id?: bigint;
}

export interface CSteamTV_GetChannels_Request {
  algorithm?: Enums.EGetChannelsAlgorithm;
  count?: number;
  appid?: number;
}

export interface CSteamTV_GetChannels_Response {
  results?: GetBroadcastChannelEntry[];
}

export interface CSteamTV_GetChatBans_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_GetChatBans_Response {
  results?: CSteamTV_ChatBan[];
}

export interface CSteamTV_GetChatModerators_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_GetChatModerators_Response {
  results?: CSteamTV_ChatModerator[];
}

export type CSteamTV_GetFollowedChannels_Request = Record<string, never>;

export interface CSteamTV_GetFollowedChannels_Response {
  results?: GetBroadcastChannelEntry[];
}

export interface CSteamTV_GetGames_Request {
  appid?: number;
  algorithm?: Enums.EGetGamesAlgorithm;
  count?: number;
}

export interface CSteamTV_GetGames_Response {
  results?: CSteamTV_Game[];
}

export type CSteamTV_GetHomePageContents_Request = Record<string, never>;

export interface CSteamTV_GetHomePageContents_Response {
  rows?: CSteamTV_HomePageContentRow[];
}

export type CSteamTV_GetMyBroadcastChannels_Request = Record<string, never>;

export interface CSteamTV_GetMyBroadcastChannels_Response {
  results?: GetBroadcastChannelEntry[];
}

export type CSteamTV_GetSteamTVUserSettings_Request = Record<string, never>;

export interface CSteamTV_GetSteamTVUserSettings_Response {
  stream_live_email?: boolean;
  stream_live_notification?: boolean;
}

export type CSteamTV_GetSubscribedChannels_Request = Record<string, never>;

export interface CSteamTV_GetSubscribedChannels_Response {
  results?: GetBroadcastChannelEntry[];
}

export interface CSteamTV_GetWordBans_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_GetWordBans_Response {
  results?: string[];
}

export interface CSteamTV_HomePageContentRow {
  template_type?: Enums.ESteamTVContentTemplate;
  takeover?: CSteamTV_HomePageTemplate_Takeover;
  single_game?: CSteamTV_HomePageTemplate_SingleGame;
  game_list?: CSteamTV_HomePageTemplate_GameList;
  quick_explore?: CSteamTV_HomePageTemplate_QuickExplore;
  conveyor_belt?: CSteamTV_HomePageTemplate_ConveyorBelt;
  watch_party?: CSteamTV_HomePageTemplate_WatchParty;
  developer?: CSteamTV_HomePageTemplate_Developer;
  event?: CSteamTV_HomePageTemplate_Event;
}

export interface CSteamTV_HomePageTemplate_ConveyorBelt {
  broadcasts?: GetBroadcastChannelEntry[];
  title?: string;
}

export interface CSteamTV_HomePageTemplate_Developer {
  broadcast?: GetBroadcastChannelEntry;
  title?: string;
}

export interface CSteamTV_HomePageTemplate_Event {
  title?: string;
}

export interface CSteamTV_HomePageTemplate_GameList {
  entries?: GameListEntry[];
  title?: string;
}

export interface CSteamTV_HomePageTemplate_QuickExplore {
  broadcasts?: GetBroadcastChannelEntry[];
  title?: string;
}

export interface CSteamTV_HomePageTemplate_SingleGame {
  broadcasts?: GetBroadcastChannelEntry[];
  appid?: number;
  title?: string;
}

export interface CSteamTV_HomePageTemplate_Takeover {
  broadcasts?: GetBroadcastChannelEntry[];
}

export interface CSteamTV_HomePageTemplate_WatchParty {
  broadcast?: GetBroadcastChannelEntry;
  title?: string;
  chat_group_id?: bigint;
}

export interface CSteamTV_JoinChat_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_JoinChat_Response {
  chat_id?: bigint;
  view_url_template?: string;
  flair_group_ids?: bigint[];
}

export interface CSteamTV_ReportBroadcastChannel_Request {
  broadcast_channel_id?: bigint;
  reason?: string;
}

export type CSteamTV_ReportBroadcastChannel_Response = Record<string, never>;

export interface CSteamTV_Search_Request {
  term?: string;
}

export interface CSteamTV_Search_Response {
  results?: GetBroadcastChannelEntry[];
}

export interface CSteamTV_SetBroadcastChannelImage_Request {
  broadcast_channel_id?: bigint;
  image_type?: Enums.EBroadcastImageType;
  image_index?: number;
  image_width?: number;
  image_height?: number;
  file_size?: number;
  file_extension?: string;
  file_hash?: string;
  undo?: boolean;
}

export interface CSteamTV_SetBroadcastChannelImage_Response {
  replace_image_hash?: string;
}

export interface CSteamTV_SetBroadcastChannelLinkRegions_Request {
  broadcast_channel_id?: bigint;
  links?: CSteamTV_SetBroadcastChannelLinkRegions_Request.Links[];
}

export namespace CSteamTV_SetBroadcastChannelLinkRegions_Request {
  export interface Links {
    link_index?: number;
    url?: string;
    link_description?: string;
    left?: number;
    top?: number;
    width?: number;
    height?: number;
  }
}

export type CSteamTV_SetBroadcastChannelLinkRegions_Response = Record<string, never>;

export interface CSteamTV_SetBroadcastChannelProfile_Request {
  broadcast_channel_id?: bigint;
  name?: string;
  language?: string;
  headline?: string;
  summary?: string;
  avatar_hash?: string;
  schedule?: string;
  rules?: string;
  panels?: string;
}

export type CSteamTV_SetBroadcastChannelProfile_Response = Record<string, never>;

export interface CSteamTV_SetSteamTVUserSettings_Request {
  stream_live_email?: boolean;
  stream_live_notification?: boolean;
}

export type CSteamTV_SetSteamTVUserSettings_Response = Record<string, never>;

export interface CSteamTV_SubscribeBroadcastChannel_Request {
  broadcast_channel_id?: bigint;
}

export interface CSteamTV_SubscribeBroadcastChannel_Response {
  is_subscribed?: boolean;
}

export interface CSteamVRPathRecord {
  path?: string;
  version?: string;
}

export type CStopAudioDataMsg = Record<string, never>;

export type CStopRequest = Record<string, never>;

export type CStopVideoDataMsg = Record<string, never>;

export interface CStorageDeviceManager_Adopt_Request {
  drive_id?: number;
  label?: string;
  validate?: boolean;
}

export type CStorageDeviceManager_Adopt_Response = Record<string, never>;

export interface CStorageDeviceManager_Eject_Request {
  drive_id?: number;
}

export type CStorageDeviceManager_Eject_Response = Record<string, never>;

export interface CStorageDeviceManager_Format_Request {
  block_device_id?: number;
}

export type CStorageDeviceManager_Format_Response = Record<string, never>;

export type CStorageDeviceManager_GetState_Request = Record<string, never>;

export interface CStorageDeviceManager_GetState_Response {
  state?: CStorageDeviceManagerState;
}

export type CStorageDeviceManager_IsServiceAvailable_Request = Record<string, never>;

export interface CStorageDeviceManager_IsServiceAvailable_Response {
  is_available?: boolean;
}

export type CStorageDeviceManager_StateChanged_Notification = Record<string, never>;

export type CStorageDeviceManager_TrimAll_Request = Record<string, never>;

export type CStorageDeviceManager_TrimAll_Response = Record<string, never>;

export interface CStorageDeviceManager_Unmount_Request {
  block_device_id?: number;
}

export type CStorageDeviceManager_Unmount_Response = Record<string, never>;

export interface CStorageDeviceManagerBlockDevice {
  id?: number;
  drive_id?: number;
  path?: string;
  friendly_path?: string;
  label?: string;
  size_bytes?: bigint;
  is_formattable?: boolean;
  is_read_only?: boolean;
  is_root_device?: boolean;
  content_type?: Enums.EStorageBlockContentType;
  filesystem_type?: Enums.EStorageBlockFileSystemType;
  mount_paths?: string[];
  is_unmounting?: boolean;
  has_steam_library?: boolean;
  posix_device_number?: bigint;
}

export interface CStorageDeviceManagerDrive {
  id?: number;
  model?: string;
  vendor?: string;
  serial?: string;
  is_ejectable?: boolean;
  size_bytes?: bigint;
  media_type?: Enums.EStorageDriveMediaType;
  is_unformatted?: boolean;
  adopt_stage?: Enums.EStorageFormatStage;
  is_formattable?: boolean;
  is_media_available?: boolean;
}

export interface CStorageDeviceManagerState {
  drives?: CStorageDeviceManagerDrive[];
  block_devices?: CStorageDeviceManagerBlockDevice[];
  is_unmount_supported?: boolean;
  is_trim_supported?: boolean;
  is_trim_running?: boolean;
  is_adopt_supported?: boolean;
}

export interface CStore_DeleteReservationPositionMessage_Request {
  edistributor?: number;
  product_identifier?: string;
  start_queue_position?: number;
}

export type CStore_DeleteReservationPositionMessage_Response = Record<string, never>;

export type CStore_GetAllReservationPositionMessages_Request = Record<string, never>;

export interface CStore_GetAllReservationPositionMessages_Response {
  settings?: CReservationPositionMessage[];
}

export interface CStore_GetDiscoveryQueue_Request {
  queue_type?: Enums.EStoreDiscoveryQueueType;
  country_code?: string;
  rebuild_queue?: boolean;
  settings_changed?: boolean;
  settings?: CStoreDiscoveryQueueSettings;
  rebuild_queue_if_stale?: boolean;
  ignore_user_preferences?: boolean;
  no_experimental_results?: boolean;
  experimental_cohort?: number;
  debug_get_solr_query?: boolean;
  store_page_filter?: CStorePageFilter;
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
}

export interface CStore_GetDiscoveryQueue_Response {
  appids?: number[];
  country_code?: string;
  settings?: CStoreDiscoveryQueueSettings;
  skipped?: number;
  exhausted?: boolean;
  experimental_cohort?: number;
  debug_solr_query?: string;
  store_items?: StoreItem[];
}

export interface CStore_GetDiscoveryQueueSettings_Request {
  queue_type?: Enums.EStoreDiscoveryQueueType;
  store_page_filter?: CStorePageFilter;
}

export interface CStore_GetDiscoveryQueueSettings_Response {
  country_code?: string;
  settings?: CStoreDiscoveryQueueSettings;
}

export interface CStore_GetDiscoveryQueueSkippedApps_Request {
  steamid?: bigint;
  queue_type?: Enums.EStoreDiscoveryQueueType;
  store_page_filter?: CStorePageFilter;
}

export interface CStore_GetDiscoveryQueueSkippedApps_Response {
  appids?: number[];
}

export interface CStore_GetGamesFollowed_Request {
  steamid?: bigint;
}

export interface CStore_GetGamesFollowed_Response {
  appids?: number[];
}

export interface CStore_GetGamesFollowedCount_Request {
  steamid?: bigint;
}

export interface CStore_GetGamesFollowedCount_Response {
  followed_game_count?: number;
}

export interface CStore_GetLocalizedNameForTags_Request {
  language?: string;
  tagids?: number[];
}

export interface CStore_GetLocalizedNameForTags_Response {
  tags?: CStore_GetLocalizedNameForTags_Response.Tag[];
}

export namespace CStore_GetLocalizedNameForTags_Response {
  export interface Tag {
    tagid?: number;
    english_name?: string;
    name?: string;
    normalized_name?: string;
  }
}

export interface CStore_GetMostPopularTags_Request {
  language?: string;
}

export interface CStore_GetMostPopularTags_Response {
  tags?: CStore_GetMostPopularTags_Response.Tag[];
}

export namespace CStore_GetMostPopularTags_Response {
  export interface Tag {
    tagid?: number;
    name?: string;
  }
}

export interface CStore_GetRecommendedTagsForUser_Request {
  language?: string;
  country_code?: string;
  favor_rarer_tags?: boolean;
}

export interface CStore_GetRecommendedTagsForUser_Response {
  tags?: CStore_GetRecommendedTagsForUser_Response.Tag[];
}

export namespace CStore_GetRecommendedTagsForUser_Response {
  export interface Tag {
    tagid?: number;
    name?: string;
    weight?: number;
  }
}

export interface CStore_GetStorePreferences_Request {
  country_code?: string;
}

export interface CStore_GetStorePreferences_Response {
  preferences?: CStore_UserPreferences;
  tag_preferences?: CStore_UserTagPreferences;
  content_descriptor_preferences?: UserContentDescriptorPreferences;
}

export interface CStore_GetTagList_Request {
  language?: string;
  have_version_hash?: string;
}

export interface CStore_GetTagList_Response {
  version_hash?: string;
  tags?: CStore_GetTagList_Response.Tag[];
}

export namespace CStore_GetTagList_Response {
  export interface Tag {
    tagid?: number;
    name?: string;
  }
}

export interface CStore_GetTrendingAppsAmongFriends_Request {
  num_apps?: number;
  num_top_friends?: number;
}

export interface CStore_GetTrendingAppsAmongFriends_Response {
  trending_apps?: CStore_GetTrendingAppsAmongFriends_Response.TrendingAppData[];
}

export namespace CStore_GetTrendingAppsAmongFriends_Response {
  export interface TrendingAppData {
    appid?: number;
    steamids_top_friends?: bigint[];
    total_friends?: number;
  }
}

export interface CStore_GetUserGameInterestState_Request {
  appid?: number;
  store_appid?: number;
  beta_appid?: number;
}

export interface CStore_GetUserGameInterestState_Response {
  owned?: boolean;
  wishlist?: boolean;
  ignored?: boolean;
  following?: boolean;
  in_queues?: Enums.EStoreDiscoveryQueueType[];
  queues_with_skip?: Enums.EStoreDiscoveryQueueType[];
  queue_items_remaining?: number[];
  queue_items_next_appid?: number[];
  temporarily_owned?: boolean;
  queues?: CStore_GetUserGameInterestState_Response.InQueue[];
  ignored_reason?: number;
  beta_status?: Enums.EPlaytestStatus;
}

export namespace CStore_GetUserGameInterestState_Response {
  export interface InQueue {
    type?: Enums.EStoreDiscoveryQueueType;
    skipped?: boolean;
    items_remaining?: number;
    next_appid?: number;
    experimental_cohort?: number;
  }
}

export interface CStore_GetWishlistDemoEmailStatus_Request {
  appid?: number;
  demo_appid?: number;
  allow_late_firing?: boolean;
}

export interface CStore_GetWishlistDemoEmailStatus_Response {
  can_fire?: boolean;
  time_staged?: number;
  demo_release_date?: number;
}

export interface CStore_MigratePartnerLinkTracking_Notification {
  accountid?: number;
  browserid?: bigint;
  backfill_source?: Enums.EPartnerLinkTrackingBackfillSource;
}

export interface CStore_PurchaseReceiptInfo {
  transactionid?: bigint;
  packageid?: number;
  purchase_status?: number;
  result_detail?: number;
  transaction_time?: number;
  payment_method?: number;
  base_price?: bigint;
  total_discount?: bigint;
  tax?: bigint;
  shipping?: bigint;
  currency_code?: number;
  country_code?: string;
  error_headline?: string;
  error_string?: string;
  error_link_text?: string;
  error_link_url?: string;
  error_appid?: number;
  line_items?: CStore_PurchaseReceiptInfo.LineItem[];
}

export namespace CStore_PurchaseReceiptInfo {
  export interface LineItem {
    packageid?: number;
    appid?: number;
    line_item_description?: string;
  }
}

export interface CStore_QueueWishlistDemoEmailToFire_Request {
  appid?: number;
  demo_appid?: number;
  allow_late_firing?: boolean;
}

export type CStore_QueueWishlistDemoEmailToFire_Response = Record<string, never>;

export interface CStore_RegisterCDKey_Request {
  activation_code?: string;
  purchase_platform?: number;
  is_request_from_client?: boolean;
}

export interface CStore_RegisterCDKey_Response {
  purchase_result_details?: number;
  purchase_receipt_info?: CStore_PurchaseReceiptInfo;
}

export type CStore_ReloadAllReservationPositionMessages_Notification = Record<string, never>;

export interface CStore_ReportApp_Request {
  appid?: number;
  report_type?: Enums.EAppReportType;
  report?: string;
}

export type CStore_ReportApp_Response = Record<string, never>;

export interface CStore_SetReservationPositionMessage_Request {
  settings?: CReservationPositionMessage[];
}

export type CStore_SetReservationPositionMessage_Response = Record<string, never>;

export interface CStore_SkipDiscoveryQueueItem_Request {
  queue_type?: Enums.EStoreDiscoveryQueueType;
  appid?: number;
  store_page_filter?: CStorePageFilter;
}

export type CStore_SkipDiscoveryQueueItem_Response = Record<string, never>;

export interface CStore_StorePreferencesChanged_Notification {
  preferences?: CStore_UserPreferences;
  tag_preferences?: CStore_UserTagPreferences;
  content_descriptor_preferences?: UserContentDescriptorPreferences;
}

export interface CStore_UpdatePackageReservations_Request {
  packages_to_reserve?: number[];
  packages_to_unreserve?: number[];
  country_code?: string;
}

export interface CStore_UpdatePackageReservations_Response {
  reservation_status?: CPackageReservationStatus[];
}

export interface CStore_UserPreferences {
  primary_language?: number;
  secondary_languages?: bigint;
  platform_windows?: boolean;
  platform_mac?: boolean;
  platform_linux?: boolean;
  timestamp_updated?: number;
  hide_store_broadcast?: boolean;
  review_score_preference?: Enums.EUserReviewScorePreference;
  timestamp_content_descriptor_preferences_updated?: number;
  provide_deck_feedback?: Enums.EProvideDeckFeedbackPreference;
  additional_languages?: string;
  game_frame_rate_reporting?: Enums.EGameFrameRateReportingPreference;
  disable_microtrailers?: boolean;
  disable_animated_marketing?: boolean;
}

export interface CStore_UserTagPreferences {
  tags_to_exclude?: CStore_UserTagPreferences.Tag[];
}

export namespace CStore_UserTagPreferences {
  export interface Tag {
    tagid?: number;
    name?: string;
    timestamp_added?: number;
  }
}

export interface CStoreBrowse_GetContentHubConfig_Request {
  context?: StoreBrowseContext;
  excluded_content_descriptorids?: Enums.EContentDescriptorID[];
}

export interface CStoreBrowse_GetContentHubConfig_Response {
  hubconfigs?: CStoreBrowse_GetContentHubConfig_Response.ContentHubConfig[];
}

export namespace CStoreBrowse_GetContentHubConfig_Response {
  export interface ContentHubConfig {
    hubcategoryid?: number;
    type?: string;
    handle?: string;
    display_name?: string;
    url_path?: string;
    replaces_tags?: number[];
    must_have_tags?: number[];
    any_one_of_tags?: number[];
    must_not_have_tags?: number[];
    hub_description?: string;
  }
}

export interface CStoreBrowse_GetDLCForApps_Request {
  context?: StoreBrowseContext;
  store_page_filter?: CStorePageFilter;
  appids?: StoreItemID[];
  steamid?: bigint;
}

export interface CStoreBrowse_GetDLCForApps_Response {
  dlc_data?: CStoreBrowse_GetDLCForApps_Response.DLCData[];
  playtime?: CStoreBrowse_GetDLCForApps_Response.PlaytimeForApp[];
}

export namespace CStoreBrowse_GetDLCForApps_Response {
  export interface DLCData {
    appid?: number;
    parentappid?: number;
    release_date?: number;
    coming_soon?: boolean;
    price?: bigint;
    discount?: number;
    free?: boolean;
  }

  export interface PlaytimeForApp {
    appid?: number;
    playtime?: number;
    last_played?: number;
  }
}

export interface CStoreBrowse_GetDLCForAppsSolr_Request {
  context?: StoreBrowseContext;
  appids?: number[];
  flavor?: string;
  count?: number;
  store_page_filter?: CStorePageFilter;
}

export interface CStoreBrowse_GetDLCForAppsSolr_Response {
  dlc_lists?: CStoreBrowse_GetDLCForAppsSolr_Response.DLCList[];
}

export namespace CStoreBrowse_GetDLCForAppsSolr_Response {
  export interface DLCList {
    parent_appid?: number;
    dlc_appids?: number[];
  }
}

export interface CStoreBrowse_GetHardwareItems_Request {
  packageid?: number[];
  context?: StoreBrowseContext;
}

export interface CStoreBrowse_GetHardwareItems_Response {
  details?: CHardwarePackageDetails[];
}

export interface CStoreBrowse_GetItems_Request {
  ids?: StoreItemID[];
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
}

export interface CStoreBrowse_GetItems_Response {
  store_items?: StoreItem[];
}

export interface CStoreBrowse_GetPriceStops_Request {
  country_code?: string;
  currency_code?: string;
}

export interface CStoreBrowse_GetPriceStops_Response {
  price_stops?: CStoreBrowse_GetPriceStops_Response.PriceStop[];
  currency_code?: string;
}

export namespace CStoreBrowse_GetPriceStops_Response {
  export interface PriceStop {
    formatted_amount?: string;
    amount_in_cents?: bigint;
  }
}

export interface CStoreBrowse_GetStoreCategories_Request {
  language?: string;
  elanguage?: number;
}

export interface CStoreBrowse_GetStoreCategories_Response {
  categories?: CStoreBrowse_GetStoreCategories_Response.Category[];
}

export namespace CStoreBrowse_GetStoreCategories_Response {
  export interface Category {
    categoryid?: number;
    type?: Enums.EStoreCategoryType;
    internal_name?: string;
    display_name?: string;
    image_url?: string;
    show_in_search?: boolean;
    computed?: boolean;
    edit_url?: string;
    edit_sort_order?: number;
  }
}

export interface CStoreDiscoveryQueueSettings {
  os_win?: boolean;
  os_mac?: boolean;
  os_linux?: boolean;
  full_controller_support?: boolean;
  native_steam_controller?: boolean;
  include_coming_soon?: boolean;
  excluded_tagids?: number[];
  exclude_early_access?: boolean;
  exclude_videos?: boolean;
  exclude_software?: boolean;
  exclude_dlc?: boolean;
  exclude_soundtracks?: boolean;
  featured_tagids?: number[];
}

export interface CStorePageFilter {
  sale_filter?: CStorePageFilter.SalePageFilter;
  content_hub_filter?: CStorePageFilter.ContentHubFilter;
  store_filters?: CStorePageFilter.StoreFilter[];
}

export namespace CStorePageFilter {
  export interface SalePageFilter {
    sale_tagid?: number;
    creator_clan_account_id?: number;
  }

  export interface ContentHubFilter {
    hub_type?: string;
    hub_category?: string;
    hub_tagid?: number;
    discount_filter?: Enums.EContentHubDiscountFilterType;
    optin?: CStorePageFilter.ContentHubFilter.OptInInfo;
  }

  export namespace ContentHubFilter {
    export interface OptInInfo {
      name?: string;
      optin_tagid?: number;
      prune_tagid?: number;
      optin_only?: boolean;
    }
  }

  export interface StoreFilter {
    filter_json?: string;
    cache_key?: string;
  }
}

export interface CStreamDataLostMsg {
  packets?: number[];
}

export interface CStreamingClientCaps {
  system_info?: string;
  system_can_suspend?: boolean;
  maximum_decode_bitrate_kbps?: number;
  maximum_burst_bitrate_kbps?: number;
  supports_video_hevc_OBSOLETE?: boolean;
  disable_steam_store?: boolean;
  disable_client_cursor?: boolean;
  disable_intel_hardware_encoding?: boolean;
  disable_amd_hardware_encoding?: boolean;
  disable_nvidia_hardware_encoding?: boolean;
  form_factor?: number;
  has_on_screen_keyboard?: boolean;
  supported_colorspaces?: Enums.EStreamColorspace[];
  supported_audio_codecs?: Enums.EStreamAudioCodec[];
  supported_video_codecs?: Enums.EStreamVideoCodec[];
  can_toggle_fullscreen?: boolean;
  supports_video_frame_header?: boolean;
}

export interface CStreamingClientConfig {
  quality?: Enums.EStreamQualityPreference;
  desired_resolution_x?: number;
  desired_resolution_y?: number;
  desired_framerate_numerator?: number;
  desired_framerate_denominator?: number;
  desired_bitrate_kbps?: number;
  enable_hardware_decoding?: boolean;
  enable_performance_overlay?: boolean;
  enable_video_streaming?: boolean;
  enable_audio_streaming?: boolean;
  enable_input_streaming?: boolean;
  audio_channels?: number;
  enable_video_hevc?: boolean;
  enable_performance_icons?: boolean;
  enable_microphone_streaming?: boolean;
  controller_overlay_hotkey?: string;
  enable_touch_controller_OBSOLETE?: boolean;
  p2p_scope?: Enums.EStreamP2PScope;
  enable_audio_uncompressed?: boolean;
  display_limit?: CStreamVideoLimit;
  quality_limit?: CStreamVideoLimit;
  runtime_limit?: CStreamVideoLimit;
  decoder_limit?: CStreamVideoLimit[];
  enable_unreliable_fec?: boolean;
  enable_video_av1?: boolean;
  windowed?: boolean;
  window_pixel_density?: number;
  window_width?: number;
  window_height?: number;
  window_position_x?: number;
  window_position_y?: number;
  window_frame_offset_x?: number;
  window_frame_offset_y?: number;
  enable_video_pyrowave?: boolean;
  pyrowave_custom_bitrate_OBSOLETE?: boolean;
  pyrowave_custom_bitrate_kbps_OBSOLETE?: number;
  pyrowave_quality_modifier?: number;
  pyrowave_yuv444?: boolean;
  pyrowave_bitrate_kbps?: number;
  display_style?: Enums.EDisplayStyle;
  hdr_mode?: Enums.EStreamHDRMode;
}

export interface CStreamingClientHandshakeInfo {
  network_test?: number;
}

export interface CStreamingKeymap {
  entries?: CStreamingKeymapEntry[];
}

export interface CStreamingKeymapEntry {
  scancode?: number;
  normal_keycode?: number;
  shift_keycode?: number;
  capslock_keycode?: number;
  shift_capslock_keycode?: number;
  altgr_keycode?: number;
  altgr_shift_keycode?: number;
  altgr_capslock_keycode?: number;
  altgr_shift_capslock_keycode?: number;
}

export interface CStreamingServerConfig {
  host_play_audio?: Enums.EStreamHostPlayAudioPreference;
  custom_display_device?: string;
  display_resolution_setting?: Enums.EStreamHostDisplaySetting;
  custom_display_resolution_x?: number;
  custom_display_resolution_y?: number;
  display_refresh_rate_setting?: Enums.EStreamHostDisplaySetting;
  custom_display_refresh_rate?: string;
  display_hdr_setting?: Enums.EStreamHostDisplaySetting;
  custom_display_hdr?: boolean;
  enable_capture_nvfbc?: boolean;
  enable_hardware_encoding?: boolean;
  software_encoding_threads?: number;
  enable_traffic_priority?: boolean;
}

export interface CStreamingServerHandshakeInfo {
  mtu?: number;
}

export interface CStreamingSessionStats {
  frame_loss_percentage?: number;
  average_network_time_ms?: number;
  stddev_network_time_ms?: number;
  test_data?: string;
}

export interface CStreamPlayerConfig {
  audio_config?: CStreamPlayerConfig.CAudioConfig;
  microphone_config?: CStreamPlayerConfig.CAudioConfig;
  controller_overlay_opened?: boolean;
  menubar_overlay_opened?: boolean;
  menubar_overlay_hotkey?: number;
  has_touch_input?: boolean;
  wants_touch_input?: boolean;
  window_curvature_OBSOLETE?: number;
  window_settings?: string;
  sdr_video_brightness?: number;
  hdr_video_brightness?: number;
}

export namespace CStreamPlayerConfig {
  export interface CAudioConfig {
    volume?: number;
    mute?: boolean;
    boost?: boolean;
  }
}

export interface CStreamVideoLimit {
  codec?: Enums.EStreamVideoCodec;
  mode?: CStreamVideoMode;
  bitrate_kbps?: number;
  burst_bitrate_kbps?: number;
}

export interface CStreamVideoMode {
  width: number;
  height: number;
  refresh_rate?: number;
  refresh_rate_numerator?: number;
  refresh_rate_denominator?: number;
}

export interface CStreamVideoOverflowMsg {
  first_frame_id?: number;
  last_frame_id?: number;
}

export interface CSupportRefreshTokenAudit {
  action?: number;
  time?: number;
  ip?: CMsgIPAddress;
  actor?: bigint;
}

export interface CSupportRefreshTokenDescription {
  token_id?: bigint;
  token_description?: string;
  time_updated?: number;
  platform_type?: Enums.EAuthTokenPlatformType;
  token_state?: Enums.EAuthTokenState;
  owner_steamid?: bigint;
  os_platform?: number;
  os_type?: number;
  auth_type?: number;
  gaming_device_type?: number;
  first_seen?: CSupportRefreshTokenDescription.TokenUsageEvent;
  last_seen?: CSupportRefreshTokenDescription.TokenUsageEvent;
}

export namespace CSupportRefreshTokenDescription {
  export interface TokenUsageEvent {
    time?: number;
    ip?: CMsgIPAddress;
    country?: string;
    state?: string;
    city?: string;
  }
}

export type CSystemManager_Hibernate_Request = Record<string, never>;

export type CSystemManager_Hibernate_Response = Record<string, never>;

export interface CSystemManager_WriteFile_Request {
  path?: string;
  data?: Buffer;
}

export type CSystemManager_WriteFile_Response = Record<string, never>;

export type CSystemReport_Generate_Request = Record<string, never>;

export interface CSystemReport_Generate_Response {
  report_id?: string;
}

export interface CSystemReport_SaveToDesktop_Request {
  report_id?: string;
}

export type CSystemReport_SaveToDesktop_Response = Record<string, never>;

export interface CSystemReport_Submit_Request {
  report_id?: string;
}

export type CSystemReport_Submit_Response = Record<string, never>;

export type CSystemSuspendMsg = Record<string, never>;

export interface CTimedTrial_GetTimeRemaining_Request {
  appid?: number;
}

export interface CTimedTrial_GetTimeRemaining_Response {
  seconds_played?: number;
  seconds_allowed?: number;
  packageid?: number;
  mastersub_appid?: number;
}

export interface CTimedTrial_RecordPlaytime_Request {
  appid?: number;
  seconds_played?: number;
}

export interface CTimedTrial_RecordPlaytime_Response {
  seconds_played?: number;
  seconds_allowed?: number;
}

export interface CTimedTrial_ResetPlaytime_Request {
  appid?: number;
}

export interface CTimedTrial_ResetPlaytime_Response {
  seconds_played?: number;
  seconds_allowed?: number;
}

export interface CTimelineEntry {
  timeline_id?: string;
  entry_id?: bigint;
  time?: bigint;
  type?: Enums.ETimelineEntryType;
  game_mode?: number;
  range_title?: string;
  range_duration?: bigint;
  range_possible_clip?: number;
  timestamp_title?: string;
  marker_icon?: string;
  marker_description?: string;
  marker_priority?: number;
  screenshot_handle?: number;
  achievement_name?: string;
  tag?: CTimelineTag[];
  phase_id?: string;
  attributes?: CPhaseAttribute[];
}

export interface CTimelineTag {
  name?: string;
  group?: string;
  icon?: string;
  priority?: number;
}

export type CToggleMagnificationMsg = Record<string, never>;

export interface CTouchActionSetActiveMsg {
  appid?: number;
  actionset_id?: number;
}

export interface CTouchActionSetLayerAddedMsg {
  appid?: number;
  actionset_id?: number;
}

export interface CTouchActionSetLayerRemovedMsg {
  appid?: number;
  actionset_id?: number;
}

export interface CTouchConfigActiveMsg {
  appid?: number;
  revision?: number;
  creator?: bigint;
}

export interface CTransportAuth_Authenticate_Request {
  auth_key?: string;
}

export type CTransportAuth_Authenticate_Response = Record<string, never>;

export type CTransportAuth_StartShutdown_Notification = Record<string, never>;

export interface CTransportSignalMsg {
  webrtc?: CTransportSignalMsg.WebRTCMessage;
  sdr?: Buffer[];
}

export namespace CTransportSignalMsg {
  export interface WebRTCMessage {
    /** oneof msg */
    greeting?: boolean;
    /** oneof msg */
    offer?: string;
    /** oneof msg */
    answer?: string;
    /** oneof msg */
    candidate?: CTransportSignalMsg.WebRTCMessage.Candidate;
  }

  export namespace WebRTCMessage {
    export interface Candidate {
      sdp_mid?: string;
      sdp_mline_index?: number;
      candidate?: string;
    }
  }
}

export interface CTransportValidation_AddNumbers_Request {
  numbers?: number[];
}

export interface CTransportValidation_AddNumbers_Response {
  accumulated?: number;
}

export interface CTransportValidation_AppendToString_Request {
  append_strings?: string[];
}

export interface CTransportValidation_AppendToString_Response {
  combined_text?: string;
}

export interface CTransportValidation_CountOrderedBytes_Request {
  ordered_bytes?: Buffer;
}

export interface CTransportValidation_CountOrderedBytes_Response {
  byte_count?: number;
}

export type CTransportValidation_DataRequest_Request = Record<string, never>;

export interface CTransportValidation_DataRequest_Response {
  data?: number;
}

export interface CTransportValidation_GetLargeResponse_Request {
  data_size?: number;
}

export interface CTransportValidation_GetLargeResponse_Response {
  data?: Buffer;
}

export type CTransportValidation_GetLastNotifyNumber_Request = Record<string, never>;

export interface CTransportValidation_GetLastNotifyNumber_Response {
  last_notify_number?: number;
}

export interface CTransportValidation_NotifyCount_Notification {
  num?: number;
}

export interface CTransportValidation_NotifyLarge_Notification {
  data?: Buffer;
}

export interface CTransportValidation_NotifyNumber_Notification {
  number?: number;
}

export interface CTransportValidation_NotifySyntheticEvent_Notification {
  sequence?: number;
}

export interface CTransportValidation_NotifyText_Notification {
  text?: string;
}

export type CTransportValidation_RequestInvalidBool_Request = Record<string, never>;

export interface CTransportValidation_RequestInvalidBool_Response {
  before?: number;
  output?: boolean;
  after?: number;
}

export interface CTransportValidation_RequestLargeNotification_Request {
  data_size?: number;
}

export type CTransportValidation_RequestLargeNotification_Response = Record<string, never>;

export interface CTransportValidation_ThreadedCount_Request {
  start_num?: number;
  end_num?: number;
}

export type CTransportValidation_ThreadedCount_Response = Record<string, never>;

export type CTransportValidation_TriggerDataRequest_Request = Record<string, never>;

export interface CTransportValidation_TriggerDataRequest_Response {
  data?: number;
}

export interface CTransportValidation_TriggerSyntheticEvents_Request {
  count?: number;
}

export type CTransportValidation_TriggerSyntheticEvents_Response = Record<string, never>;

export interface CTransportValidationClient_AddNumbers_Request {
  numbers?: number[];
}

export interface CTransportValidationClient_AddNumbers_Response {
  accumulated?: number;
}

export interface CTritonQosStatus {
  period_ms?: number;
  packets_sent?: number;
  packet_retransmissions?: number;
  interval_max_ms?: number;
  rssi_measure?: number;
  reason?: number;
  rf_channel?: number;
  backup_channel?: number;
}

export interface CTwoFactor_AddAuthenticator_Request {
  steamid?: bigint;
  authenticator_time?: bigint;
  serial_number?: bigint;
  authenticator_type?: number;
  device_identifier?: string;
  http_headers?: string[];
  version?: number;
}

export interface CTwoFactor_AddAuthenticator_Response {
  shared_secret?: Buffer;
  serial_number?: bigint;
  revocation_code?: string;
  uri?: string;
  server_time?: bigint;
  account_name?: string;
  token_gid?: string;
  identity_secret?: Buffer;
  secret_1?: Buffer;
  status?: number;
  phone_number_hint?: string;
  confirm_type?: number;
  next_step?: Enums.ETwoFactorNextStep;
}

export interface CTwoFactor_FinalizeAddAuthenticator_Request {
  steamid?: bigint;
  authenticator_code?: string;
  authenticator_time?: bigint;
  activation_code?: string;
  http_headers?: string[];
  validate_sms_code?: boolean;
}

export interface CTwoFactor_FinalizeAddAuthenticator_Response {
  success?: boolean;
  server_time?: bigint;
  status?: number;
  next_step?: Enums.ETwoFactorNextStep;
}

export interface CTwoFactor_RemoveAuthenticator_Request {
  revocation_code?: string;
  revocation_reason?: number;
  steamguard_scheme?: number;
  remove_all_steamguard_cookies?: boolean;
}

export interface CTwoFactor_RemoveAuthenticator_Response {
  success?: boolean;
  server_time?: bigint;
  revocation_attempts_remaining?: number;
}

export interface CTwoFactor_RemoveAuthenticatorViaChallengeContinue_Request {
  sms_code?: string;
  generate_new_token?: boolean;
  version?: number;
  caller_version?: number;
}

export interface CTwoFactor_RemoveAuthenticatorViaChallengeContinue_Response {
  success?: boolean;
  replacement_token?: CRemoveAuthenticatorViaChallengeContinue_Replacement_Token;
}

export type CTwoFactor_RemoveAuthenticatorViaChallengeStart_Request = Record<string, never>;

export interface CTwoFactor_RemoveAuthenticatorViaChallengeStart_Response {
  success?: boolean;
}

export interface CTwoFactor_Status_Request {
  steamid?: bigint;
  include?: Enums.ETwoFactorStatusFieldFlag;
}

export interface CTwoFactor_Status_Response {
  state?: number;
  inactivation_reason?: number;
  authenticator_type?: number;
  authenticator_allowed?: boolean;
  steamguard_scheme?: number;
  token_gid?: string;
  email_validated?: boolean;
  device_identifier?: string;
  time_created?: number;
  revocation_attempts_remaining?: number;
  classified_agent?: string;
  allow_external_authenticator?: boolean;
  time_transferred?: number;
  version?: number;
  last_seen_auth_token_id?: bigint;
  usages?: CTwoFactor_UsageEvent[];
}

export interface CTwoFactor_Time_Request {
  sender_time?: bigint;
}

export interface CTwoFactor_Time_Response {
  server_time?: bigint;
  skew_tolerance_seconds?: bigint;
  large_time_jink?: bigint;
  probe_frequency_seconds?: number;
  adjusted_time_probe_frequency_seconds?: number;
  hint_probe_frequency_seconds?: number;
  sync_timeout?: number;
  try_again_seconds?: number;
  max_attempts?: number;
}

export interface CTwoFactor_UpdateTokenVersion_Request {
  steamid?: bigint;
  version?: number;
  signature?: Buffer;
}

export type CTwoFactor_UpdateTokenVersion_Response = Record<string, never>;

export interface CTwoFactor_UsageEvent {
  time?: number;
  usage_type?: Enums.ETwoFactorUsageType;
  confirmation_type?: number;
  confirmation_action?: number;
}

export interface CUIFontFilePackagePB {
  package_version: number;
  encrypted_font_files?: CUIFontFilePackagePB.CUIEncryptedFontFilePB[];
}

export namespace CUIFontFilePackagePB {
  export interface CUIEncryptedFontFilePB {
    encrypted_contents?: Buffer;
  }
}

export interface CUIFontFilePB {
  font_file_name?: string;
  opentype_font_data?: Buffer;
}

export type CUser_GetCachedFriendData_Request = Record<string, never>;

export interface CUser_GetCachedFriendData_Response {
  players?: CUser_GetCachedFriendData_Response.Player[];
}

export namespace CUser_GetCachedFriendData_Response {
  export interface Player {
    accountid?: number;
    persona_name?: string;
    avatar_hash?: string;
    nickname?: string;
    is_friend?: boolean;
    is_family?: boolean;
  }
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

export interface CUserAccount_CancelLicenseForApp_Request {
  appid?: number;
}

export type CUserAccount_CancelLicenseForApp_Response = Record<string, never>;

export interface CUserAccount_CreateFriendInviteToken_Request {
  invite_limit?: number;
  invite_duration?: number;
  invite_note?: string;
}

export interface CUserAccount_CreateFriendInviteToken_Response {
  invite_token?: string;
  invite_limit?: bigint;
  invite_duration?: bigint;
  time_created?: number;
  valid?: boolean;
}

export type CUserAccount_GetAccountLinkStatus_Request = Record<string, never>;

export interface CUserAccount_GetAccountLinkStatus_Response {
  pwid?: number;
  identity_verification?: number;
  performed_age_verification?: boolean;
}

export interface CUserAccount_GetAvailableValveDiscountPromotions_Request {
  country_code?: string;
}

export interface CUserAccount_GetAvailableValveDiscountPromotions_Response {
  promotions?: CUserAccount_GetAvailableValveDiscountPromotions_Response.ValveDiscountPromotionDetails[];
}

export namespace CUserAccount_GetAvailableValveDiscountPromotions_Response {
  export interface ValveDiscountPromotionDetails {
    promotionid?: number;
    promotion_description?: string;
    minimum_cart_amount?: bigint;
    minimum_cart_amount_for_display?: bigint;
    discount_amount?: bigint;
    currency_code?: number;
    available_use_count?: number;
    promotional_discount_type?: number;
    loyalty_reward_id?: number;
    localized_name_token?: string;
    max_use_count?: number;
  }
}

export interface CUserAccount_GetClientWalletDetails_Request {
  include_balance_in_usd?: boolean;
  wallet_region?: number;
  include_formatted_balance?: boolean;
}

export type CUserAccount_GetFriendInviteTokens_Request = Record<string, never>;

export interface CUserAccount_GetFriendInviteTokens_Response {
  tokens?: CUserAccount_CreateFriendInviteToken_Response[];
}

export interface CUserAccount_GetOptOutEmailOptions_Request {
  opt_out_token?: string;
}

export interface CUserAccount_GetOptOutEmailOptions_Response {
  email?: string;
  opt_out_all?: boolean;
  opt_out_wishlist_sales?: boolean;
  opt_out_seasonal_promo?: boolean;
  opt_out_wishlist_releases?: boolean;
  opt_out_greenlight_releases?: boolean;
  opt_out_curator_connect?: boolean;
  opt_out_creator_home_releases?: boolean;
  opt_out_in_library_events?: boolean;
  per_app_opt_outs?: CPerAppEmailOptions[];
  per_clan_opt_outs?: CPerClanEmailOptions[];
  opt_out_loyalty_awards_received?: boolean;
  opt_out_partner_messages?: boolean;
  opt_out_year_in_review?: boolean;
  opt_out_wishlist_demo_releases?: boolean;
  opt_out_creator_home_demo_releases?: boolean;
  opt_out_next_fest_starts?: boolean;
  opt_out_theme_sale_starts?: boolean;
  opt_out_season_pass_ship?: boolean;
  opt_out_roadmap_ship?: boolean;
  is_self?: boolean;
}

export interface CUserAccount_GetUserCountry_Request {
  steamid?: bigint;
}

export interface CUserAccount_GetUserCountry_Response {
  country?: string;
}

export interface CUserAccount_GetWalletDetails_Response {
  has_wallet?: boolean;
  user_country_code?: string;
  wallet_country_code?: string;
  wallet_state?: string;
  balance?: bigint;
  delayed_balance?: bigint;
  currency_code?: number;
  time_most_recent_txn?: number;
  most_recent_txnid?: bigint;
  balance_in_usd?: bigint;
  delayed_balance_in_usd?: bigint;
  has_wallet_in_other_regions?: boolean;
  other_regions?: number[];
  formatted_balance?: string;
  formatted_delayed_balance?: string;
  delayed_balance_available_min_time?: number;
  delayed_balance_available_max_time?: number;
  delayed_balance_newest_source?: number;
}

export interface CUserAccount_RedeemFriendInviteToken_Request {
  steamid?: bigint;
  invite_token?: string;
}

export type CUserAccount_RedeemFriendInviteToken_Response = Record<string, never>;

export interface CUserAccount_RegisterCompatTool_Request {
  compat_tool?: number;
}

export type CUserAccount_RegisterCompatTool_Response = Record<string, never>;

export interface CUserAccount_RevokeFriendInviteToken_Request {
  invite_token?: string;
}

export type CUserAccount_RevokeFriendInviteToken_Response = Record<string, never>;

export interface CUserAccount_SetOptOutEmailOptions_Request {
  opt_out_token?: string;
  opt_out_all?: boolean;
  opt_out_wishlist_sales?: boolean;
  opt_out_seasonal_promo?: boolean;
  opt_out_wishlist_releases?: boolean;
  opt_out_greenlight_releases?: boolean;
  opt_out_curator_connect?: boolean;
  opt_out_creator_home_releases?: boolean;
  opt_out_in_library_events?: boolean;
  per_app_opt_outs?: CPerAppEmailOptions[];
  per_clan_opt_outs?: CPerClanEmailOptions[];
  opt_out_loyalty_awards_received?: boolean;
  opt_out_partner_messages?: boolean;
  opt_out_year_in_review?: boolean;
  opt_out_wishlist_demo_releases?: boolean;
  opt_out_creator_home_demo_releases?: boolean;
  opt_out_next_fest_starts?: boolean;
  opt_out_theme_sale_starts?: boolean;
  opt_out_season_pass_ship?: boolean;
  opt_out_roadmap_ship?: boolean;
}

export type CUserAccount_SetOptOutEmailOptions_Response = Record<string, never>;

export interface CUserAccount_ViewFriendInviteToken_Request {
  steamid?: bigint;
  invite_token?: string;
}

export interface CUserAccount_ViewFriendInviteToken_Response {
  valid?: boolean;
  steamid?: bigint;
  invite_duration?: bigint;
}

export interface CUserChatRoomGroupState {
  chat_group_id?: bigint;
  time_joined?: number;
  user_chat_room_state?: CUserChatRoomState[];
  desktop_notification_level?: Enums.EChatRoomNotificationLevel;
  mobile_notification_level?: Enums.EChatRoomNotificationLevel;
  time_last_group_ack?: number;
  unread_indicator_muted?: boolean;
  direct_messages_allowed?: boolean;
}

export interface CUserChatRoomState {
  chat_id?: bigint;
  time_joined?: number;
  time_last_ack?: number;
  desktop_notification_level?: Enums.EChatRoomNotificationLevel;
  mobile_notification_level?: Enums.EChatRoomNotificationLevel;
  time_last_mention?: number;
  unread_indicator_muted?: boolean;
  time_first_unread?: number;
}

export interface CValveHWSurvey_GetSurveySchedule_Request {
  surveydatetoken?: string;
  surveydatetokenversion?: bigint;
}

export interface CValveHWSurvey_GetSurveySchedule_Response {
  surveydatetoken?: number;
  surveydatetokenversion?: bigint;
}

export interface CVideo_BeginGameRecordingSegmentsUpload_Request {
  recording_id?: bigint;
  component_name?: string;
  representation_name?: string;
  segments_to_store?: CVideo_GameRecordingSegmentInfo[];
}

export interface CVideo_BeginGameRecordingSegmentsUpload_Response {
  segments_needed?: CVideo_GameRecordingSegmentUploadInfo[];
  call_again?: boolean;
}

export interface CVideo_ClientGetVideoURL_Request {
  video_id?: bigint;
  client_cellid?: number;
}

export interface CVideo_ClientGetVideoURL_Response {
  video_id?: bigint;
  video_url?: string;
}

export interface CVideo_CommitGameRecordingSegmentsUpload_Request {
  recording_id?: bigint;
  component_name?: string;
  representation_name?: string;
  first_segment_number?: number;
  num_segments?: number;
  upload_result?: number;
}

export type CVideo_CommitGameRecordingSegmentsUpload_Response = Record<string, never>;

export interface CVideo_GameRecordingCommitSegmentUploads_Request {
  recording_id?: bigint;
  segments_uploaded?: CVideo_GameRecordingSegmentInfo[];
}

export type CVideo_GameRecordingCommitSegmentUploads_Response = Record<string, never>;

export interface CVideo_GameRecordingGetNextBatchOfSegmentsToUpload_Request {
  recording_id?: bigint;
}

export interface CVideo_GameRecordingGetNextBatchOfSegmentsToUpload_Response {
  segments_needed?: CVideo_GameRecordingSegmentUploadInfo[];
}

export interface CVideo_GameRecordingSegmentInfo {
  segment_number?: number;
  segment_size_bytes?: bigint;
  component_name?: string;
  representation_name?: string;
}

export interface CVideo_GameRecordingSegmentUploadInfo {
  segment_info?: CVideo_GameRecordingSegmentInfo;
  url_host?: string;
  url_path?: string;
  use_https?: boolean;
  request_headers?: CVideo_GameRecordingSegmentUploadInfo.HTTPHeaders[];
}

export namespace CVideo_GameRecordingSegmentUploadInfo {
  export interface HTTPHeaders {
    name?: string;
    value?: string;
  }
}

export interface CVideo_GetVideoBookmarks_Request {
  appids?: number[];
  updated_since?: number;
}

export interface CVideo_GetVideoBookmarks_Response {
  bookmarks?: VideoBookmark[];
}

export interface CVideo_SetVideoBookmark_Notification {
  bookmarks?: VideoBookmark[];
}

export interface CVideo_UnlockedH264_Notification {
  encryption_key?: Buffer;
}

export interface CVideoDecoderInfoMsg {
  info?: string;
  threads?: number;
}

export interface CVideoEncoderInfoMsg {
  info?: string;
}

export interface CVideoFrameHeader {
  frame_id?: number;
  timestamp?: number;
  codec?: Enums.EStreamVideoCodec;
  pixel_bits?: number;
  yuv420?: boolean;
  yuv444?: boolean;
  colorspace?: Enums.EStreamColorspace;
  min_luminance?: number;
  max_luminance?: number;
  sdr_luminance?: number;
  width?: number;
  height?: number;
  cursor_captured?: boolean;
}

export interface CVideoManagerClipID {
  video_manager_clip_id?: bigint;
  video_manager_video_id?: bigint;
  server_timeline_id?: bigint;
  manifest_url?: string;
  duration_ms?: number;
  start_offset_ms?: number;
}

export interface CVirtualControllerColor {
  r?: number;
  g?: number;
  b?: number;
  a?: number;
}

export interface CVirtualControllerConfig {
  name?: string;
  actionsets?: CVirtualControllerConfig.ActionSet[];
  default_mouse_mode?: Enums.EMouseMode;
}

export namespace CVirtualControllerConfig {
  export interface Control {
    name?: string;
    icon?: string;
    input_source?: number;
    input_mode?: number;
    input_element?: number;
    output_gamepad?: number;
    output_keyboard?: number;
    output_mouse?: number;
    icon_foreground?: string;
    icon_background?: string;
    input_toggle?: boolean;
    input_activate_stick_or_trackpad?: number;
    activation_type?: number;
    long_press_ms?: number;
    double_press_ms?: number;
  }

  export interface ActionSet {
    id?: number;
    parent_id?: number;
    name?: string;
    controls?: CVirtualControllerConfig.Control[];
  }
}

export interface CVirtualControllerElement {
  type?: Enums.EControllerElementType;
  visible?: boolean;
  x_position?: number;
  y_position?: number;
  x_scale?: number;
  y_scale?: number;
}

export interface CVirtualControllerGlobalConfig {
  feedback_enabled?: boolean;
  gyroscope_enabled?: boolean;
  auto_fade_enabled?: boolean;
  rumble_enabled?: boolean;
  shake_fade_enabled?: boolean;
}

export interface CVirtualControllerLayout {
  layout_version?: number;
  actionset_id?: number;
  elements?: CVirtualControllerElement[];
  color?: CVirtualControllerColor;
}

export interface CVirtualControllerLayoutPackage {
  appid?: number;
  creator?: bigint;
  initial_revision?: number;
  saved_revision?: number;
  config?: CVirtualControllerConfig;
  layouts?: CVirtualControllerLayouts;
}

export interface CVirtualControllerLayouts {
  layouts?: CVirtualControllerLayout[];
  input_mode?: Enums.EInputMode;
  mouse_mode?: Enums.EMouseMode;
  trackpad_sensitivity?: number;
  pinch_zoom_enabled?: boolean;
  pinch_zoom_x?: number;
  pinch_zoom_y?: number;
  pinch_zoom_scale?: number;
  shaken?: boolean;
  mouse_offscreen?: boolean;
}

export interface CVirtualHereReadyMsg {
  licensed_device_count?: number;
}

export interface CVirtualHereRequestMsg {
  hostname?: string;
}

export interface CVirtualHereShareDeviceMsg {
  device_address?: string;
}

export interface CVRConnectionReady {
  connect_params?: string;
}

export interface CWorkshop_GetEULAStatus_Request {
  appid?: number;
}

export interface CWorkshop_GetEULAStatus_Response {
  version?: number;
  timestamp_action?: number;
  accepted?: boolean;
  needs_action?: boolean;
}

export interface DetectedAppContent {
  app_id?: number;
  depot_id?: number;
  detected_content?: number;
}

export interface EncryptedAppTicket {
  ticket_version_no?: number;
  crc_encryptedticket?: number;
  cb_encrypteduserdata?: number;
  cb_encrypted_appownershipticket?: number;
  encrypted_ticket?: Buffer;
}

export interface FamilyGroupFormerMember {
  steamid?: bigint;
}

export interface FamilyGroupMember {
  steamid?: bigint;
  role?: Enums.EFamilyGroupRole;
  time_joined?: number;
  cooldown_seconds_remaining?: number;
}

export interface FamilyGroupMembership {
  family_groupid?: bigint;
  rtime_joined?: number;
  rtime_left?: number;
  role?: number;
  participated?: boolean;
}

export interface FamilyGroupPendingInvite {
  steamid?: bigint;
  role?: Enums.EFamilyGroupRole;
}

export interface FamilyGroupPendingInviteForUser {
  family_groupid?: bigint;
  role?: Enums.EFamilyGroupRole;
  inviter_steamid?: bigint;
  awaiting_2fa?: boolean;
  invite_id?: bigint;
}

export interface GameListEntry {
  appid?: number;
  game_name?: string;
  broadcast?: GetBroadcastChannelEntry;
}

export interface GameNotificationSettings {
  appid?: number;
  allow_notifications?: boolean;
}

export interface GamePerformanceSettings {
  setting?: GamePerformanceSettings.EGamePerformanceSetting;
  game_resolution_width?: number;
  game_resolution_height?: number;
}

export namespace GamePerformanceSettings {
  export const EGamePerformanceSetting = {
    k_EGamePerformanceSetting_NotSet: 0,
    k_EGamePerformanceSetting_Low: 1,
    k_EGamePerformanceSetting_Medium: 2,
    k_EGamePerformanceSetting_High: 3,
    k_EGamePerformanceSetting_Ultra: 4,
    k_EGamePerformanceSetting_Custom: 5,
  } as const;

  export type EGamePerformanceSetting =
    (typeof EGamePerformanceSetting)[keyof typeof EGamePerformanceSetting];
}

export interface GameSearchParam {
  key_name?: string;
  value?: string[];
}

export type GameServerClient_QueryServerData_Request = Record<string, never>;

export interface GameServerClient_QueryServerData_Response {
  ping_data?: CMsgGameServerPingQueryData;
  players_data?: CMsgGameServerPlayersQueryData;
  rules_data?: CMsgGameServerRulesQueryData;
}

export interface GetBroadcastChannelEntry {
  broadcast_channel_id?: bigint;
  unique_name?: string;
  name?: string;
  appid?: number;
  viewers?: bigint;
  views?: bigint;
  thumbnail_url?: string;
  followers?: bigint;
  headline?: string;
  avatar_url?: string;
  broadcaster_steamid?: bigint;
  subscribers?: bigint;
  background_url?: string;
  is_featured?: boolean;
  is_disabled?: boolean;
  is_live?: boolean;
  language?: string;
  reports?: number;
  is_partnered?: boolean;
}

export interface LobbyMatchmakingLegacy_GetLobbyStatus_Request {
  app_id?: number;
  steamid_lobby?: bigint;
  claim_ownership?: boolean;
  claim_membership?: boolean;
  version_num?: number;
}

export interface LobbyMatchmakingLegacy_GetLobbyStatus_Response {
  app_id?: number;
  steamid_lobby?: bigint;
  lobby_status?: Enums.ELobbyStatus;
}

export interface MMSKeyValuePair {
  name?: string;
  value?: string;
}

export type NoResponse = Record<string, never>;

export interface Offline_Ticket {
  encrypted_ticket?: Buffer;
  signature?: Buffer;
  kdf1?: number;
  salt1?: Buffer;
  kdf2?: number;
  salt2?: Buffer;
}

export interface ParentalApp {
  appid?: number;
  is_allowed?: boolean;
}

export interface ParentalFeatureRequest {
  requestid?: bigint;
  family_groupid?: bigint;
  steamid?: bigint;
  features?: number;
  time_requested?: number;
  approved?: boolean;
  steamid_responder?: bigint;
  time_responded?: number;
}

export interface ParentalPlaytimeDay {
  allowed_time_windows?: bigint;
  allowed_daily_minutes?: number;
}

export interface ParentalPlaytimeRequest {
  requestid?: bigint;
  family_groupid?: bigint;
  steamid?: bigint;
  current_playtime_restrictions?: ParentalPlaytimeDay;
  time_expires?: number;
  time_requested?: number;
  approved?: boolean;
  steamid_responder?: bigint;
  time_responded?: number;
  restrictions_approved?: ParentalTemporaryPlaytimeRestrictions;
}

export interface ParentalPlaytimeRestrictions {
  apply_playtime_restrictions?: boolean;
  playtime_days?: ParentalPlaytimeDay[];
}

export interface ParentalSettings {
  steamid?: bigint;
  applist_base_id?: number;
  applist_base_description?: string;
  applist_base?: ParentalApp[];
  applist_custom?: ParentalApp[];
  passwordhashtype?: number;
  salt?: Buffer;
  passwordhash?: Buffer;
  is_enabled?: boolean;
  enabled_features?: number;
  recovery_email?: string;
  is_site_license_lock?: boolean;
  temporary_enabled_features?: number;
  rtime_temporary_feature_expiration?: number;
  playtime_restrictions?: ParentalPlaytimeRestrictions;
  temporary_playtime_restrictions?: ParentalTemporaryPlaytimeRestrictions;
  excluded_store_content_descriptors?: number[];
  excluded_community_content_descriptors?: number[];
  utility_appids?: number[];
}

export interface ParentalTemporaryPlaytimeRestrictions {
  restrictions?: ParentalPlaytimeDay;
  rtime_expires?: number;
}

export interface PerFriendPreferences {
  accountid?: number;
  nickname?: string;
  notifications_showingame?: Enums.ENotificationSetting;
  notifications_showonline?: Enums.ENotificationSetting;
  notifications_showmessages?: Enums.ENotificationSetting;
  sounds_showingame?: Enums.ENotificationSetting;
  sounds_showonline?: Enums.ENotificationSetting;
  sounds_showmessages?: Enums.ENotificationSetting;
  notifications_sendmobile?: Enums.ENotificationSetting;
}

export interface PlayerFound {
  steamid?: bigint;
  action?: Enums.EGameSearchAction;
  params?: GameSearchParam[];
  team_number?: number;
}

export interface PlayerResult {
  steamid?: bigint;
  value?: number;
}

export interface ProfileCustomization {
  customization_type?: Enums.EProfileCustomizationType;
  large?: boolean;
  slots?: ProfileCustomizationSlot[];
  active?: boolean;
  customization_style?: Enums.EProfileCustomizationStyle;
  purchaseid?: bigint;
  level?: number;
}

export interface ProfileCustomizationSlot {
  slot?: number;
  appid?: number;
  publishedfileid?: bigint;
  item_assetid?: bigint;
  item_contextid?: bigint;
  notes?: string;
  title?: string;
  accountid?: number;
  badgeid?: number;
  border_color?: number;
  item_classid?: bigint;
  item_instanceid?: bigint;
  ban_check_result?: Enums.EBanContentCheckResult;
  replay_year?: number;
}

export interface ProfileItem {
  communityitemid?: bigint;
  image_small?: string;
  image_large?: string;
  name?: string;
  item_title?: string;
  item_description?: string;
  appid?: number;
  item_type?: number;
  item_class?: number;
  movie_webm?: string;
  movie_mp4?: string;
  movie_webm_small?: string;
  movie_mp4_small?: string;
  equipped_flags?: number;
  profile_colors?: ProfileItem.ProfileColor[];
  tiled?: boolean;
}

export namespace ProfileItem {
  export interface ProfileColor {
    style_name?: string;
    color?: string;
  }
}

export interface ProfilePreferences {
  hide_profile_awards?: boolean;
}

export interface ProfileTheme {
  theme_id?: string;
  title?: string;
}

export interface PublishedFileAuthorSnapshot {
  timestamp?: number;
  game_branch_min?: string;
  game_branch_max?: string;
  manifestid?: bigint;
}

export interface PublishedFileDetails {
  result?: number;
  publishedfileid?: bigint;
  creator?: bigint;
  creator_appid?: number;
  consumer_appid?: number;
  consumer_shortcutid?: number;
  filename?: string;
  file_size?: bigint;
  preview_file_size?: bigint;
  file_url?: string;
  preview_url?: string;
  youtubevideoid?: string;
  url?: string;
  hcontent_file?: bigint;
  hcontent_preview?: bigint;
  title?: string;
  file_description?: string;
  short_description?: string;
  time_created?: number;
  time_updated?: number;
  visibility?: number;
  flags?: number;
  workshop_file?: boolean;
  workshop_accepted?: boolean;
  show_subscribe_all?: boolean;
  num_comments_developer?: number;
  num_comments_public?: number;
  banned?: boolean;
  ban_reason?: string;
  banner?: bigint;
  can_be_deleted?: boolean;
  incompatible?: boolean;
  app_name?: string;
  file_type?: number;
  can_subscribe?: boolean;
  subscriptions?: number;
  favorited?: number;
  followers?: number;
  lifetime_subscriptions?: number;
  lifetime_favorited?: number;
  lifetime_followers?: number;
  lifetime_playtime?: bigint;
  lifetime_playtime_sessions?: bigint;
  views?: number;
  image_width?: number;
  image_height?: number;
  image_url?: string;
  spoiler_tag?: boolean;
  shortcutid?: number;
  shortcutname?: string;
  num_children?: number;
  num_reports?: number;
  previews?: PublishedFileDetails.Preview[];
  tags?: PublishedFileDetails.Tag[];
  children?: PublishedFileDetails.Child[];
  kvtags?: PublishedFileDetails.KVTag[];
  vote_data?: PublishedFileDetails.VoteData;
  playtime_stats?: PublishedFileDetails.PlaytimeStats;
  time_subscribed?: number;
  for_sale_data?: PublishedFileDetails.ForSaleData;
  metadata?: string;
  language?: number;
  maybe_inappropriate_sex?: boolean;
  maybe_inappropriate_violence?: boolean;
  content_descriptorids?: Enums.EContentDescriptorID[];
  revision_change_number?: bigint;
  revision?: Enums.EPublishedFileRevision;
  available_revisions?: Enums.EPublishedFileRevision[];
  reactions?: PublishedFileDetails.Reaction[];
  ban_text_check_result?: Enums.EBanContentCheckResult;
  search_score?: number;
  external_asset_id?: bigint;
  author_snapshots?: PublishedFileAuthorSnapshot[];
}

export namespace PublishedFileDetails {
  export interface Tag {
    tag?: string;
    adminonly?: boolean;
    display_name?: string;
  }

  export interface Preview {
    previewid?: bigint;
    sortorder?: number;
    url?: string;
    size?: number;
    filename?: string;
    youtubevideoid?: string;
    preview_type?: number;
    external_reference?: string;
  }

  export interface Child {
    publishedfileid?: bigint;
    sortorder?: number;
    file_type?: number;
  }

  export interface KVTag {
    key?: string;
    value?: string;
  }

  export interface VoteData {
    score?: number;
    votes_up?: number;
    votes_down?: number;
    trusted_score?: number;
    trusted_votes_up?: number;
    trusted_votes_down?: number;
  }

  export interface ForSaleData {
    is_for_sale?: boolean;
    price_category?: number;
    estatus?: Enums.EPublishedFileForSaleStatus;
    price_category_floor?: number;
    price_is_pay_what_you_want?: boolean;
    discount_percentage?: number;
  }

  export interface PlaytimeStats {
    playtime_seconds?: bigint;
    num_sessions?: bigint;
  }

  export interface Reaction {
    reactionid?: number;
    count?: number;
  }
}

export interface PublishedFileSubSection {
  sectionid?: bigint;
  title?: string;
  description_text?: string;
  sort_order?: number;
}

export interface PurchaseRequest {
  requester_steamid?: bigint;
  gidshoppingcart?: bigint;
  time_requested?: number;
  time_responded?: number;
  responder_steamid?: bigint;
  response_action?: Enums.EPurchaseRequestAction;
  is_completed?: boolean;
  request_id?: bigint;
  requested_packageids?: number[];
  purchased_packageids?: number[];
  requested_bundleids?: number[];
  purchased_bundleids?: number[];
}

export interface ServerMessage {
  message?: Enums.EChatRoomServerMessage;
  string_param?: string;
  accountid_param?: number;
}

export type SiteServerUI_CancelLogin_Request = Record<string, never>;

export interface SiteServerUI_CancelLogin_Response {
  logon_state?: number;
  logon_eresult?: number;
}

export type SiteServerUI_ClientStatus_Request = Record<string, never>;

export interface SiteServerUI_ClientStatus_Response {
  clients?: SiteServerUI_ClientStatus_Response.ClientInfo[];
  payments?: SiteServerUI_ClientStatus_Response.Payment[];
}

export namespace SiteServerUI_ClientStatus_Response {
  export interface ClientInfo {
    ip?: number;
    hostname?: string;
    connected?: boolean;
    instance_id?: bigint;
  }

  export interface Payment {
    transid?: bigint;
    steamid?: bigint;
    amount?: string;
    time_created?: number;
    purchase_status?: number;
    hostname?: string;
    persona_name?: string;
    profile_url?: string;
    avatar_url?: string;
  }
}

export interface SiteServerUI_ContentCacheConfig_Request {
  enabled?: boolean;
  port?: number;
  cache_location?: string;
  max_size_gb?: number;
  p2p_enabled?: boolean;
  external_process?: boolean;
  explicit_ip_address?: string;
}

export type SiteServerUI_ContentCacheConfig_Response = Record<string, never>;

export type SiteServerUI_ContentCacheStatus_Request = Record<string, never>;

export interface SiteServerUI_ContentCacheStatus_Response {
  enabled?: boolean;
  port?: number;
  cache_location?: string;
  max_size_gb?: number;
  p2p_enabled?: boolean;
  explicit_ip_address?: string;
  external_process?: boolean;
  current_size_gb?: number;
  current_bw?: bigint;
  total_bytes_served?: bigint;
}

export type SiteServerUI_GetLanguage_Request = Record<string, never>;

export interface SiteServerUI_GetLanguage_Response {
  language?: string;
}

export interface SiteServerUI_Login_Request {
  username?: string;
  password?: string;
  steamguardcode?: string;
  remember_password?: boolean;
}

export interface SiteServerUI_Login_Response {
  logon_state?: number;
  logon_eresult?: number;
}

export type SiteServerUI_LoginStatus_Request = Record<string, never>;

export interface SiteServerUI_LoginStatus_Response {
  username?: string;
  cached_credentials?: boolean;
  logon_state?: number;
  logon_eresult?: number;
}

export type SiteServerUI_Logout_Request = Record<string, never>;

export interface SiteServerUI_Logout_Response {
  logon_state?: number;
  logout_eresult?: number;
}

export interface SiteServerUI_Quit_Request {
  restart?: boolean;
}

export type SiteServerUI_Quit_Response = Record<string, never>;

export interface SiteServerUI_SetLanguage_Request {
  language?: string;
}

export type SiteServerUI_SetLanguage_Response = Record<string, never>;

export type SiteServerUI_Status_Request = Record<string, never>;

export interface SiteServerUI_Status_Response {
  logon_state?: number;
  logon_eresult?: number;
  connected?: boolean;
  cache_enabled?: boolean;
  acct_status?: number;
}

export interface SteamAward {
  voteid?: number;
  localization?: SteamAward_Localization;
  award_year?: number;
}

export interface SteamAward_Localization {
  title?: string;
}

export interface SteamMessagesClientIClientForcedEnumDependencies {
  a?: Enums.EBluetoothDeviceType;
  b?: Enums.EStorageBlockContentType;
  c?: Enums.EStorageBlockFileSystemType;
  d?: Enums.ESDCardFormatStage;
}

export interface SteamNotificationData {
  notification_id?: bigint;
  notification_targets?: number;
  notification_type?: Enums.ESteamNotificationType;
  body_data?: string;
  read?: boolean;
  timestamp?: number;
  hidden?: boolean;
  expiry?: number;
  viewed?: number;
}

export interface SteamNotificationPreference {
  notification_type?: Enums.ESteamNotificationType;
  notification_targets?: number;
}

export interface StoreBrowseContext {
  language?: string;
  elanguage?: number;
  country_code?: string;
}

export interface StoreBrowseFilterFailure {
  filter_failure?: Enums.EStoreBrowseFilterFailure;
  already_owned?: boolean;
  on_wishlist?: boolean;
  ignored?: boolean;
  ignored_creator?: boolean;
  not_in_users_language?: boolean;
  not_on_users_platform?: boolean;
  demo_for_owned_game?: boolean;
  dlc_for_unowned_game?: boolean;
  nonpreferred_product_early_access?: boolean;
  nonpreferred_product_prepurchase?: boolean;
  nonpreferred_product_software?: boolean;
  nonpreferred_product_vr?: boolean;
  excluded_tagids?: number[];
  excluded_content_descriptorids?: Enums.EContentDescriptorID[];
}

export interface StoreBrowseItemDataRequest {
  include_assets?: boolean;
  include_release?: boolean;
  include_platforms?: boolean;
  include_all_purchase_options?: boolean;
  include_screenshots?: boolean;
  include_trailers?: boolean;
  include_ratings?: boolean;
  include_tag_count?: number;
  include_reviews?: boolean;
  include_basic_info?: boolean;
  include_supported_languages?: boolean;
  include_full_description?: boolean;
  include_included_items?: boolean;
  included_item_data_request?: StoreBrowseItemDataRequest;
  include_assets_without_overrides?: boolean;
  apply_user_filters?: boolean;
  include_links?: boolean;
  include_extra_details?: boolean;
  include_best_purchase_option?: boolean;
  include_optin_registration_tags?: boolean;
}

export interface StoreGameRating {
  type?: string;
  rating?: string;
  descriptors?: string[];
  interactive_elements?: string;
  agency?: Enums.ERatingAgency;
  banned?: boolean;
  esrb_online_music_not_rated?: boolean;
  esrb_online_interactions_not_rated?: boolean;
  survey_interactive_elements?: Enums.EInteractiveElement[];
  required_age?: number;
  use_age_gate?: boolean;
  descriptor_images?: Enums.ERatingDescriptorImage[];
  content_survey_notes?: string;
  agency_rating?: Enums.EAgencyRating;
  image_url?: string;
  image_target?: string;
}

export interface StoreItem {
  item_type?: Enums.EStoreItemType;
  id?: number;
  gid?: bigint;
  success?: number;
  visible?: boolean;
  unvailable_for_country_restriction?: boolean;
  name?: string;
  store_url_path?: string;
  store_url_slug?: string;
  appid?: number;
  type?: Enums.EStoreAppType;
  included_types?: Enums.EStoreAppType[];
  included_appids?: number[];
  is_free?: boolean;
  is_early_access?: boolean;
  related_items?: StoreItem.RelatedItems;
  included_items?: StoreItem.IncludedItems;
  content_descriptorids?: Enums.EContentDescriptorID[];
  tagids?: number[];
  categories?: StoreItem.Categories;
  reviews?: StoreItem.Reviews;
  basic_info?: StoreItem.BasicInfo;
  tags?: StoreItem.Tag[];
  assets?: StoreItem.Assets;
  release?: StoreItem.ReleaseInfo;
  platforms?: StoreItem.Platforms;
  game_rating?: StoreGameRating;
  is_coming_soon?: boolean;
  best_purchase_option?: StoreItem.PurchaseOption;
  purchase_options?: StoreItem.PurchaseOption[];
  self_purchase_option?: StoreItem.PurchaseOption;
  screenshots?: StoreItem.Screenshots;
  trailers?: StoreItem.Trailers;
  supported_languages?: StoreItem.SupportedLanguage[];
  store_url_path_override?: string;
  free_weekend?: StoreItem.FreeWeekend;
  unlisted?: boolean;
  game_count?: number;
  internal_name?: string;
  full_description_bbcode?: string;
  is_free_temporarily?: boolean;
  assets_without_overrides?: StoreItem.Assets;
  user_filter_failure?: StoreBrowseFilterFailure;
  links?: StoreItem.Link[];
  purchase_description_bbcode?: string;
  package_groups?: StoreItem.PackageGroup[];
  extra_details?: StoreItem.ExtraDetails;
  optin_registration_tags?: StoreItem.OptInRegistrationTags[];
  purchase_notes?: StoreItem.PurchaseNote[];
}

export namespace StoreItem {
  export interface Demo {
    appid?: number;
    label?: string;
    show_above_purchase?: boolean;
  }

  export interface Playtest {
    appid?: number;
    is_open?: boolean;
  }

  export interface RelatedF2P {
    appid?: number;
    header_text?: string;
    description_text?: string;
  }

  export interface RelatedItems {
    parent_appid?: number;
    demo_appid?: number[];
    standalone_demo_appid?: number[];
    demos?: StoreItem.Demo[];
    standalone_demos?: StoreItem.Demo[];
    playtests?: StoreItem.Playtest[];
    related_f2p?: StoreItem.RelatedF2P;
    dlc_parent_appids?: number[];
  }

  export interface IncludedItems {
    included_apps?: StoreItem[];
    included_packages?: StoreItem[];
    included_bundles?: StoreItem[];
    included_creators?: StoreItem[];
  }

  export interface Categories {
    supported_player_categoryids?: number[];
    feature_categoryids?: number[];
    controller_categoryids?: number[];
  }

  export interface Reviews {
    summary_filtered?: StoreItem.Reviews.StoreReviewSummary;
    summary_unfiltered?: StoreItem.Reviews.StoreReviewSummary;
    summary_language_specific?: StoreItem.Reviews.StoreReviewSummary;
    counts_all_purchases?: boolean;
  }

  export namespace Reviews {
    export interface StoreReviewSummary {
      review_count?: number;
      percent_positive?: number;
      review_score?: Enums.EUserReviewScore;
      review_score_label?: string;
    }
  }

  export interface BasicInfo {
    short_description?: string;
    publishers?: StoreItem.BasicInfo.CreatorHomeLink[];
    developers?: StoreItem.BasicInfo.CreatorHomeLink[];
    franchises?: StoreItem.BasicInfo.CreatorHomeLink[];
    capsule_headline?: string;
    featured_creator_home_clan_account_ids?: number[];
    first_franchise_clan_account_id?: number;
  }

  export namespace BasicInfo {
    export interface CreatorHomeLink {
      name?: string;
      creator_clan_account_id?: number;
    }
  }

  export interface Tag {
    tagid?: number;
    weight?: number;
  }

  export interface Assets {
    asset_url_format?: string;
    main_capsule?: string;
    main_capsule_2x?: string;
    small_capsule?: string;
    small_capsule_2x?: string;
    header?: string;
    header_2x?: string;
    package_header?: string;
    page_background?: string;
    hero_capsule?: string;
    hero_capsule_2x?: string;
    library_capsule?: string;
    library_capsule_2x?: string;
    library_hero?: string;
    library_hero_2x?: string;
    community_icon?: string;
    clan_avatar?: string;
    page_background_path?: string;
    raw_page_background?: string;
    edition_comparison?: string;
    last_modified?: number;
    creator_home_background?: string;
  }

  export interface ReleaseInfo {
    steam_release_date?: number;
    original_release_date?: number;
    original_steam_release_date?: number;
    release_from_early_access_date?: number;
    release_from_early_access_style?: number;
    is_coming_soon?: boolean;
    is_preload?: boolean;
    custom_release_date_message?: string;
    is_abridged_release_date?: boolean;
    coming_soon_display?: string;
    is_early_access?: boolean;
    mac_release_date?: number;
    linux_release_date?: number;
    limited_launch_active?: boolean;
    advance_access_date?: number;
  }

  export interface Platforms {
    windows?: boolean;
    mac?: boolean;
    steamos_linux?: boolean;
    vr_support?: StoreItem.Platforms.VRSupport;
    steam_deck_compat_category?: Enums.ESteamDeckCompatibilityCategory;
    steam_os_compat_category?: Enums.ESteamOSCompatibilityCategory;
    steam_frame_compat_category?: Enums.ESteamDeckCompatibilityCategory;
    steam_machine_compat_category?: Enums.ESteamDeckCompatibilityCategory;
  }

  export namespace Platforms {
    export interface VRSupport {
      vrhmd?: boolean;
      vrhmd_only?: boolean;
      show_optional_vr_mode_notice?: boolean;
      htc_vive?: boolean;
      oculus_rift?: boolean;
      windows_mr?: boolean;
      valve_index?: boolean;
    }
  }

  export interface PurchaseOption {
    packageid?: number;
    bundleid?: number;
    purchase_option_name?: string;
    final_price_in_cents?: bigint;
    original_price_in_cents?: bigint;
    formatted_final_price?: string;
    formatted_original_price?: string;
    discount_pct?: number;
    bundle_discount_pct?: number;
    is_free_to_keep?: boolean;
    price_before_bundle_discount?: bigint;
    formatted_price_before_bundle_discount?: string;
    active_discounts?: StoreItem.PurchaseOption.Discount[];
    user_can_purchase_as_gift?: boolean;
    is_commercial_license?: boolean;
    should_suppress_discount_pct?: boolean;
    hide_discount_pct_for_compliance?: boolean;
    included_game_count?: number;
    lowest_recent_price_in_cents?: bigint;
    requires_shipping?: boolean;
    recurrence_info?: StoreItem.PurchaseOption.RecurrenceInfo;
    free_to_keep_ends?: number;
    must_purchase_as_set?: boolean;
    package_group?: string;
    is_edition?: boolean;
    free_to_keep_base_package?: number;
    price_cannot_be_displayed_as_discount?: boolean;
    price_to_base_discount_on?: bigint;
    free_with_master_sub_appid?: number;
    formatted_lowest_recent_price?: string;
    is_free_license?: boolean;
    combined_discount_pct?: number;
  }

  export namespace PurchaseOption {
    export interface Discount {
      discount_amount?: bigint;
      discount_description?: string;
      discount_end_date?: number;
      master_sub_appid?: number;
    }

    export interface RecurrenceInfo {
      packageid?: number;
      billing_agreement_type?: number;
      renewal_time_unit?: number;
      renewal_time_period?: number;
      renewal_price_in_cents?: bigint;
      formatted_renewal_price?: string;
    }
  }

  export interface Screenshots {
    all_ages_screenshots?: StoreItem.Screenshots.Screenshot[];
    mature_content_screenshots?: StoreItem.Screenshots.Screenshot[];
  }

  export namespace Screenshots {
    export interface Screenshot {
      filename?: string;
      ordinal?: number;
      alt_text?: string;
      category?: Enums.EScreenshotCategory;
    }
  }

  export interface Trailers {
    highlights?: StoreItem.Trailers.Trailer[];
    other_trailers?: StoreItem.Trailers.Trailer[];
  }

  export namespace Trailers {
    export interface VideoSource {
      filename?: string;
      type?: string;
    }

    export interface AdaptiveTrailer {
      cdn_path?: string;
      encoding?: string;
    }

    export interface Trailer {
      trailer_name?: string;
      trailer_url_format?: string;
      trailer_category?: Enums.ETrailerCategory;
      microtrailer?: StoreItem.Trailers.VideoSource[];
      adaptive_trailers?: StoreItem.Trailers.AdaptiveTrailer[];
      captions_manifest?: string;
      screenshot_medium?: string;
      screenshot_full?: string;
      trailer_base_id?: number;
      all_ages?: boolean;
      screenshot_small?: string;
      trailer_id?: number;
    }
  }

  export interface SupportedLanguage {
    elanguage?: number;
    eadditionallanguage?: number;
    supported?: boolean;
    full_audio?: boolean;
    subtitles?: boolean;
  }

  export interface FreeWeekend {
    start_time?: number;
    end_time?: number;
    text?: string;
    appid?: number;
  }

  export interface Link {
    link_type?: Enums.EStoreLinkType;
    url?: string;
    text?: string;
  }

  export interface PackageGroup {
    name?: string;
    heading?: string;
    display_type?: StoreItem.PackageGroup.EPackageGroupDisplayType;
    dropdown_title?: string;
    dropdown_description_bbcode?: string;
  }

  export namespace PackageGroup {
    export const EPackageGroupDisplayType = {
      k_EPackageGroupDisplayType_Default: 0,
      k_EPackageGroupDisplayType_Dropdown: 1,
    } as const;

    export type EPackageGroupDisplayType =
      (typeof EPackageGroupDisplayType)[keyof typeof EPackageGroupDisplayType];
  }

  export interface ExtraDetails {
    steam_award?: SteamAward[];
    vetted?: boolean;
    no_mouse_keyboard_support?: boolean;
    controller_wizard_complete?: boolean;
    drm_third_party_type?: string;
    drm_activation_limit?: string;
    user_account_third_party?: string;
    user_account_third_party_link_to_steam?: boolean;
    anticheat?: StoreItem.ExtraDetails.Anticheat;
    eula?: StoreItem.ExtraDetails.Eula[];
    ai_generation_service?: StoreItem.ExtraDetails.AIGeneratedContentService;
    refund_checks_ea_playtime?: boolean;
    section?: StoreItem.ExtraDetails.PageSection[];
    legal_notice_bbcode?: string;
    interactive_elements?: Enums.EInteractiveElement[];
    content_survey_notes?: string;
    content_survey_ai_notes?: string;
    press_review?: StoreItem.ExtraDetails.PressReview[];
    partner_awards_bbcode?: string;
    early_access?: StoreItem.ExtraDetails.EarlyAccess;
    season_pass?: CSeasonPass;
    links_and_info?: StoreItem.ExtraDetails.LinksAndInfo;
    item_store_eligible?: boolean;
    points_shop_eligible?: boolean;
    metacritic?: StoreItem.ExtraDetails.Metacritic;
    cast_and_crew?: StoreItem.ExtraDetails.CastAndCrew;
    system_requirements?: StoreItem.ExtraDetails.SystemRequirements;
    running_time_minutes?: number;
    episode?: StoreItem.ExtraDetails.Episode;
    seasons?: StoreItem.ExtraDetails.Season[];
    video_extras_note?: StoreItem.ExtraDetails.EVideoExtrasNote;
    has_community_hub?: boolean;
    event_spotlight?: StoreItem.ExtraDetails.EventSpotlight;
    music_album?: StoreItem.ExtraDetails.MusicAlbum;
    sale_pages?: StoreItem.ExtraDetails.SalePage[];
    item_store_show_featured?: boolean;
    hardware_compatibility?: StoreItem.ExtraDetails.HardwareCompatibility;
    dlc_for_purchase?: StoreItem.ExtraDetails.DLCForPurchase;
  }

  export namespace ExtraDetails {
    export const EVideoExtrasNote = {
      k_EVideoExtrasNote_Purchase: 0,
      k_EVideoExtrasNote_Rental: 1,
      k_EVideoExtrasNote_PurchaseRental: 2,
      k_EVideoExtrasNote_PurchaseSpecialEdition: 3,
      k_EVideoExtrasNote_PurchaseDeluxeEdition: 4,
    } as const;

    export type EVideoExtrasNote = (typeof EVideoExtrasNote)[keyof typeof EVideoExtrasNote];

    export interface Anticheat {
      kernel_mode?: boolean;
      uninstall_completely?: boolean;
      boot_protection?: boolean;
      boot_protection_name?: string;
      name?: string;
      name_loc?: string;
    }

    export interface Eula {
      name?: string;
      url?: string;
    }

    export interface AIGeneratedContentService {
      name?: string;
      url?: string;
    }

    export interface PageSection {
      label?: string;
      content_bbcode?: string;
      banner?: StoreItem.ExtraDetails.PageSection.EPageSectionBanner;
    }

    export namespace PageSection {
      export const EPageSectionBanner = {
        k_EPageSectionBanner_None: 0,
        k_EPageSectionBanner_Workshop: 1,
        k_EPageSectionBanner_Follow: 2,
        k_EPageSectionBanner_MachineController: 3,
      } as const;

      export type EPageSectionBanner = (typeof EPageSectionBanner)[keyof typeof EPageSectionBanner];
    }

    export interface PressReview {
      quote?: string;
      score?: string;
      site?: string;
      url?: string;
    }

    export interface EarlyAccess {
      why_bbcode?: string;
      how_long_bbcode?: string;
      full_version_bbcode?: string;
      current_state_bbcode?: string;
      pricing_bbcode?: string;
      community_bbcode?: string;
      description_bbcode?: string;
    }

    export interface LinksAndInfo {
      website?: string;
      stats_url?: string;
      online_manual_url?: string;
      health_warning_url?: string;
      privacy_policy_url?: string;
      available_documents?: Enums.EStoreAppDocumentType[];
      genreids?: number[];
      manufacturers?: string[];
      achievements_visible?: boolean;
      achievement_count?: number;
    }

    export interface Metacritic {
      score?: number;
      url?: string;
      always_show?: boolean;
    }

    export interface CastAndCrew {
      directors?: string[];
      producers?: string[];
      writers?: string[];
      music?: string[];
      actors?: string[];
    }

    export interface SystemRequirements {
      platforms?: StoreItem.ExtraDetails.SystemRequirements.PlatformRequirements[];
    }

    export namespace SystemRequirements {
      export const EUnsupportedOSNote = {
        k_EUnsupportedOSNote_None: 0,
        k_EUnsupportedOSNote_Windows: 1,
        k_EUnsupportedOSNote_Mac: 2,
      } as const;

      export type EUnsupportedOSNote = (typeof EUnsupportedOSNote)[keyof typeof EUnsupportedOSNote];

      export const ESysReqPlatform = {
        k_ESysReqPlatform_Unknown: 0,
        k_ESysReqPlatform_Windows: 1,
        k_ESysReqPlatform_Mac: 2,
        k_ESysReqPlatform_Linux: 3,
        k_ESysReqPlatform_Android: 4,
      } as const;

      export type ESysReqPlatform = (typeof ESysReqPlatform)[keyof typeof ESysReqPlatform];

      export interface Size {
        amount?: string;
        units?: string;
      }

      export interface Requirements {
        os_version?: string;
        os_version_unsupported?: boolean;
        processor?: string;
        memory?: StoreItem.ExtraDetails.SystemRequirements.Size;
        graphics?: string;
        directx?: string;
        broadband?: boolean;
        storage?: StoreItem.ExtraDetails.SystemRequirements.Size;
        storage_hq?: StoreItem.ExtraDetails.SystemRequirements.Size;
        sound_card?: string;
        vr_support?: string;
        notes?: string;
        legacy_bbcode?: string;
      }

      export interface PlatformRequirements {
        platform?: StoreItem.ExtraDetails.SystemRequirements.ESysReqPlatform;
        minimum?: StoreItem.ExtraDetails.SystemRequirements.Requirements;
        recommended?: StoreItem.ExtraDetails.SystemRequirements.Requirements;
        requires_64bit?: boolean;
        requires_apple_silicon?: boolean;
        unsupported_os_note?: StoreItem.ExtraDetails.SystemRequirements.EUnsupportedOSNote;
      }
    }

    export interface Episode {
      number?: string;
      type?: StoreItem.ExtraDetails.Episode.EEpisodeType;
      hide_details?: boolean;
    }

    export namespace Episode {
      export const EEpisodeType = {
        k_EEpisodeType_Unknown: 0,
        k_EEpisodeType_Episode: 1,
        k_EEpisodeType_Chapter: 2,
        k_EEpisodeType_Bonus: 3,
        k_EEpisodeType_BehindTheScenes: 4,
        k_EEpisodeType_Deleted: 5,
      } as const;

      export type EEpisodeType = (typeof EEpisodeType)[keyof typeof EEpisodeType];
    }

    export interface Season {
      index?: number;
      name?: string;
      episode_appids?: number[];
    }

    export interface EventSpotlight {
      clan_account_id?: number;
      event_gid?: bigint;
      announcement_gid?: bigint;
    }

    export interface MusicAlbum {
      tracks?: StoreItem.ExtraDetails.MusicAlbum.Track[];
      artist?: string;
      composer?: string;
      label?: string;
      other_credits?: string;
    }

    export namespace MusicAlbum {
      export interface Track {
        disc_number?: number;
        track_number?: number;
        name?: string;
        other_name?: string;
        duration_seconds?: number;
      }
    }

    export interface SalePage {
      clan_account_id?: number;
      event_gid?: bigint;
    }

    export interface HardwareCompatibility {
      steam_deck_tests?: StoreItem.ExtraDetails.HardwareCompatibility.TestResult[];
      steam_os_tests?: StoreItem.ExtraDetails.HardwareCompatibility.SteamOSTestResult[];
      steam_machine_tests?: StoreItem.ExtraDetails.HardwareCompatibility.TestResult[];
      steam_frame_tests?: StoreItem.ExtraDetails.HardwareCompatibility.TestResult[];
      steam_deck_blog_url?: string;
    }

    export namespace HardwareCompatibility {
      export interface TestResult {
        display_type?: Enums.ESteamDeckCompatibilityResultDisplayType;
        loc_token?: string;
      }

      export interface SteamOSTestResult {
        display_type?: Enums.ESteamOSCompatibilityResultDisplayType;
        loc_token?: string;
      }
    }

    export interface DLCForPurchase {
      dlc?: StoreItem.ExtraDetails.DLCForPurchase.DLC[];
      dlc_count?: number;
      dependencies?: StoreItem.ExtraDetails.DLCForPurchase.Dependency[];
      packageid?: number;
      formatted_total_price?: string;
    }

    export namespace DLCForPurchase {
      export interface DLC {
        appid?: number;
        packageid?: number;
        content_descriptorids?: Enums.EContentDescriptorID[];
        highlight_reason?: Enums.EDLCHighlightReason;
      }

      export interface Dependency {
        appid?: number;
        packageid?: number;
        required?: boolean;
      }
    }
  }

  export interface OptInRegistrationTags {
    optin_name?: string;
    values?: string[];
  }

  export interface PurchaseNote {
    type?: StoreItem.PurchaseNote.EPurchaseNoteType;
    highlighted?: boolean;
    text_bbcode?: string;
  }

  export namespace PurchaseNote {
    export const EPurchaseNoteType = {
      k_EPurchaseNoteType_None: 0,
      k_EPurchaseNoteType_Notice: 1,
      k_EPurchaseNoteType_LowViolence: 2,
      k_EPurchaseNoteType_CreditCardRequired: 3,
      k_EPurchaseNoteType_SystemRequirements: 4,
    } as const;

    export type EPurchaseNoteType = (typeof EPurchaseNoteType)[keyof typeof EPurchaseNoteType];
  }
}

export interface StoreItemID {
  appid?: number;
  packageid?: number;
  bundleid?: number;
  tagid?: number;
  creatorid?: number;
  hubcategoryid?: number;
  salepagegid?: bigint;
}

export interface UserContentDescriptorPreferences {
  content_descriptors_to_exclude?: UserContentDescriptorPreferences.ContentDescriptor[];
}

export namespace UserContentDescriptorPreferences {
  export interface ContentDescriptor {
    content_descriptorid?: number;
    timestamp_added?: number;
  }
}

export interface UserSystemInformation {
  manufacturer?: string;
  model?: string;
  dx_video_card?: string;
  dx_vendorid?: number;
  dx_deviceid?: number;
  num_gpu?: number;
  system_ram?: bigint;
  os?: string;
  cpu_vendor?: string;
  cpu_name?: string;
  gaming_device_type?: number;
  dx_driver_version?: string;
  adapter_description?: string;
  driver_version?: string;
  driver_date?: string;
  vram_size?: number;
  screen_width?: number;
  screen_height?: number;
  precise_frame_rate?: boolean;
  screen_refresh_rate?: number;
}

export interface VideoBookmark {
  app_id?: number;
  playback_position_in_seconds?: number;
  video_track_id?: bigint;
  audio_track_id?: bigint;
  timedtext_track_id?: bigint;
  last_modified?: number;
  hide_from_watch_history?: boolean;
  hide_from_library?: boolean;
}

export type WebUINoResponse = Record<string, never>;

export interface SteamProtos {
  AppCloudStatus: AppCloudStatus;
  AppRating: AppRating;
  AppRatingAuxData: AppRatingAuxData;
  AppStageProgress: AppStageProgress;
  AppUpdateInfo: AppUpdateInfo;
  CAccountHardware_CompleteSteamControllerRegistration_Request: CAccountHardware_CompleteSteamControllerRegistration_Request;
  CAccountHardware_CompleteSteamControllerRegistration_Response: CAccountHardware_CompleteSteamControllerRegistration_Response;
  CAccountHardware_DeRegisterSteamController_Request: CAccountHardware_DeRegisterSteamController_Request;
  CAccountHardware_DeRegisterSteamController_Response: CAccountHardware_DeRegisterSteamController_Response;
  CAccountHardware_GetPersonalizationFile_Request: CAccountHardware_GetPersonalizationFile_Request;
  CAccountHardware_GetPersonalizationFile_Response: CAccountHardware_GetPersonalizationFile_Response;
  CAccountHardware_GetSavedHardwareList_Request: CAccountHardware_GetSavedHardwareList_Request;
  CAccountHardware_GetSavedHardwareList_Response: CAccountHardware_GetSavedHardwareList_Response;
  CAccountHardware_GetSteamDeckComponents_Request: CAccountHardware_GetSteamDeckComponents_Request;
  CAccountHardware_GetSteamDeckComponents_Response: CAccountHardware_GetSteamDeckComponents_Response;
  CAccountHardware_ManageSavedHardware_Request: CAccountHardware_ManageSavedHardware_Request;
  CAccountHardware_ManageSavedHardware_Response: CAccountHardware_ManageSavedHardware_Response;
  CAccountHardware_QueryAccountsRegisteredToSerial_Accounts: CAccountHardware_QueryAccountsRegisteredToSerial_Accounts;
  CAccountHardware_QueryAccountsRegisteredToSerial_Request: CAccountHardware_QueryAccountsRegisteredToSerial_Request;
  CAccountHardware_QueryAccountsRegisteredToSerial_Response: CAccountHardware_QueryAccountsRegisteredToSerial_Response;
  CAccountHardware_RegisterSteamController_Request: CAccountHardware_RegisterSteamController_Request;
  CAccountHardware_RegisterSteamController_Response: CAccountHardware_RegisterSteamController_Response;
  CAccountHardware_RegisterSteamMachine_Request: CAccountHardware_RegisterSteamMachine_Request;
  CAccountHardware_RegisterSteamMachine_Response: CAccountHardware_RegisterSteamMachine_Response;
  CAccountHardware_RegisterValveIndexComponent_Request: CAccountHardware_RegisterValveIndexComponent_Request;
  CAccountHardware_RegisterValveIndexComponent_Response: CAccountHardware_RegisterValveIndexComponent_Response;
  CAccountHardware_SavedHardware_Details: CAccountHardware_SavedHardware_Details;
  CAccountHardware_SaveHardware_Request: CAccountHardware_SaveHardware_Request;
  CAccountHardware_SaveHardware_Response: CAccountHardware_SaveHardware_Response;
  CAccountHardware_SetPersonalizationFile_Request: CAccountHardware_SetPersonalizationFile_Request;
  CAccountHardware_SetPersonalizationFile_Response: CAccountHardware_SetPersonalizationFile_Response;
  CAccountHardware_SteamControllerGetConfig_ControllerConfig: CAccountHardware_SteamControllerGetConfig_ControllerConfig;
  CAccountHardware_SteamControllerGetConfig_Request: CAccountHardware_SteamControllerGetConfig_Request;
  CAccountHardware_SteamControllerGetConfig_Response: CAccountHardware_SteamControllerGetConfig_Response;
  CAccountHardware_SteamControllerSetConfig_ControllerConfig: CAccountHardware_SteamControllerSetConfig_ControllerConfig;
  CAccountHardware_SteamControllerSetConfig_Request: CAccountHardware_SteamControllerSetConfig_Request;
  CAccountHardware_SteamControllerSetConfig_Response: CAccountHardware_SteamControllerSetConfig_Response;
  CAccountHardware_UpdateControllerUsageReport_Request: CAccountHardware_UpdateControllerUsageReport_Request;
  CAccountHardware_UpdateControllerUsageReport_Response: CAccountHardware_UpdateControllerUsageReport_Response;
  CAccountHardware_VRCompatibilityCheck_Request: CAccountHardware_VRCompatibilityCheck_Request;
  CAccountHardware_VRCompatibilityCheck_Response: CAccountHardware_VRCompatibilityCheck_Response;
  CAccountHardwarePromotions_RedeemFramePromoPackage_Request: CAccountHardwarePromotions_RedeemFramePromoPackage_Request;
  CAccountHardwarePromotions_RedeemFramePromoPackage_Response: CAccountHardwarePromotions_RedeemFramePromoPackage_Response;
  CAchievements_GetGameAchievements_Request: CAchievements_GetGameAchievements_Request;
  CAchievements_GetGameAchievements_Response: CAchievements_GetGameAchievements_Response;
  CAchievements_GetInfo_Request: CAchievements_GetInfo_Request;
  CAchievements_GetInfo_Response: CAchievements_GetInfo_Response;
  CAchievements_GetUserAchievements_Request: CAchievements_GetUserAchievements_Request;
  CAchievements_GetUserAchievements_Response: CAchievements_GetUserAchievements_Response;
  CApp_GetCachedDetails_Request: CApp_GetCachedDetails_Request;
  CApp_GetCachedDetails_Response: CApp_GetCachedDetails_Response;
  CApp_SetCachedDetails_Request: CApp_SetCachedDetails_Request;
  CApp_SetCachedDetails_Response: CApp_SetCachedDetails_Response;
  CAppOverview: CAppOverview;
  CAppOverview_Change: CAppOverview_Change;
  CAppOverview_PerClientData: CAppOverview_PerClientData;
  CAppPriority: CAppPriority;
  CAudio_GetBluetoothAudioPreference_Request: CAudio_GetBluetoothAudioPreference_Request;
  CAudio_GetBluetoothAudioPreference_Response: CAudio_GetBluetoothAudioPreference_Response;
  CAudio_GetEchoCancellationEnabledForDevice_Request: CAudio_GetEchoCancellationEnabledForDevice_Request;
  CAudio_GetEchoCancellationEnabledForDevice_Response: CAudio_GetEchoCancellationEnabledForDevice_Response;
  CAudio_GetHdmiCecActive_Request: CAudio_GetHdmiCecActive_Request;
  CAudio_GetHdmiCecActive_Response: CAudio_GetHdmiCecActive_Response;
  CAudio_GetHdmiCecEnabled_Request: CAudio_GetHdmiCecEnabled_Request;
  CAudio_GetHdmiCecEnabled_Response: CAudio_GetHdmiCecEnabled_Response;
  CAudio_GetMonoDownmixEnabled_Request: CAudio_GetMonoDownmixEnabled_Request;
  CAudio_GetMonoDownmixEnabled_Response: CAudio_GetMonoDownmixEnabled_Response;
  CAudio_GetNoiseSuppressionEnabledForDevice_Request: CAudio_GetNoiseSuppressionEnabledForDevice_Request;
  CAudio_GetNoiseSuppressionEnabledForDevice_Response: CAudio_GetNoiseSuppressionEnabledForDevice_Response;
  CAudio_GetSpatializeEnabled_Request: CAudio_GetSpatializeEnabled_Request;
  CAudio_GetSpatializeEnabled_Response: CAudio_GetSpatializeEnabled_Response;
  CAudio_GetSpatializeSurroundEnabled_Request: CAudio_GetSpatializeSurroundEnabled_Request;
  CAudio_GetSpatializeSurroundEnabled_Response: CAudio_GetSpatializeSurroundEnabled_Response;
  CAudio_GetSupportedFeatures_Request: CAudio_GetSupportedFeatures_Request;
  CAudio_GetSupportedFeatures_Response: CAudio_GetSupportedFeatures_Response;
  CAudio_GetUseBluetoothForMic_Request: CAudio_GetUseBluetoothForMic_Request;
  CAudio_GetUseBluetoothForMic_Response: CAudio_GetUseBluetoothForMic_Response;
  CAudio_PlaySpeakerTestOnChannel_Request: CAudio_PlaySpeakerTestOnChannel_Request;
  CAudio_PlaySpeakerTestOnChannel_Response: CAudio_PlaySpeakerTestOnChannel_Response;
  CAudio_ResetConfig_Request: CAudio_ResetConfig_Request;
  CAudio_ResetConfig_Response: CAudio_ResetConfig_Response;
  CAudio_SendHdmiCecVolume_Request: CAudio_SendHdmiCecVolume_Request;
  CAudio_SendHdmiCecVolume_Response: CAudio_SendHdmiCecVolume_Response;
  CAudio_SetBluetoothAudioPreference_Request: CAudio_SetBluetoothAudioPreference_Request;
  CAudio_SetBluetoothAudioPreference_Response: CAudio_SetBluetoothAudioPreference_Response;
  CAudio_SetEchoCancellationEnabledForDevice_Request: CAudio_SetEchoCancellationEnabledForDevice_Request;
  CAudio_SetEchoCancellationEnabledForDevice_Response: CAudio_SetEchoCancellationEnabledForDevice_Response;
  CAudio_SetHdmiCecEnabled_Request: CAudio_SetHdmiCecEnabled_Request;
  CAudio_SetHdmiCecEnabled_Response: CAudio_SetHdmiCecEnabled_Response;
  CAudio_SetMonoDownmixEnabled_Request: CAudio_SetMonoDownmixEnabled_Request;
  CAudio_SetMonoDownmixEnabled_Response: CAudio_SetMonoDownmixEnabled_Response;
  CAudio_SetNoiseSuppressionEnabledForDevice_Request: CAudio_SetNoiseSuppressionEnabledForDevice_Request;
  CAudio_SetNoiseSuppressionEnabledForDevice_Response: CAudio_SetNoiseSuppressionEnabledForDevice_Response;
  CAudio_SetSpatializeEnabled_Request: CAudio_SetSpatializeEnabled_Request;
  CAudio_SetSpatializeEnabled_Response: CAudio_SetSpatializeEnabled_Response;
  CAudio_SetSpatializeSurroundEnabled_Request: CAudio_SetSpatializeSurroundEnabled_Request;
  CAudio_SetSpatializeSurroundEnabled_Response: CAudio_SetSpatializeSurroundEnabled_Response;
  CAudio_SetSpeakerConfiguration_Request: CAudio_SetSpeakerConfiguration_Request;
  CAudio_SetSpeakerConfiguration_Response: CAudio_SetSpeakerConfiguration_Response;
  CAudio_SetUseBluetoothForMic_Request: CAudio_SetUseBluetoothForMic_Request;
  CAudio_SetUseBluetoothForMic_Response: CAudio_SetUseBluetoothForMic_Response;
  CAudio_SupportsHdmiCec_Request: CAudio_SupportsHdmiCec_Request;
  CAudio_SupportsHdmiCec_Response: CAudio_SupportsHdmiCec_Response;
  CAudio_ToggleHdmiCecMute_Request: CAudio_ToggleHdmiCecMute_Request;
  CAudio_ToggleHdmiCecMute_Response: CAudio_ToggleHdmiCecMute_Response;
  CAudioFormat: CAudioFormat;
  CAuthentication_AccessToken_GenerateForApp_Request: CAuthentication_AccessToken_GenerateForApp_Request;
  CAuthentication_AccessToken_GenerateForApp_Response: CAuthentication_AccessToken_GenerateForApp_Response;
  CAuthentication_AllowedConfirmation: CAuthentication_AllowedConfirmation;
  CAuthentication_BeginAuthSessionViaCredentials_Request: CAuthentication_BeginAuthSessionViaCredentials_Request;
  CAuthentication_BeginAuthSessionViaCredentials_Response: CAuthentication_BeginAuthSessionViaCredentials_Response;
  CAuthentication_BeginAuthSessionViaQR_Request: CAuthentication_BeginAuthSessionViaQR_Request;
  CAuthentication_BeginAuthSessionViaQR_Response: CAuthentication_BeginAuthSessionViaQR_Response;
  CAuthentication_DeviceDetails: CAuthentication_DeviceDetails;
  CAuthentication_GetAuthSessionInfo_Request: CAuthentication_GetAuthSessionInfo_Request;
  CAuthentication_GetAuthSessionInfo_Response: CAuthentication_GetAuthSessionInfo_Response;
  CAuthentication_GetAuthSessionRiskInfo_Request: CAuthentication_GetAuthSessionRiskInfo_Request;
  CAuthentication_GetAuthSessionRiskInfo_Response: CAuthentication_GetAuthSessionRiskInfo_Response;
  CAuthentication_GetAuthSessionsForAccount_Request: CAuthentication_GetAuthSessionsForAccount_Request;
  CAuthentication_GetAuthSessionsForAccount_Response: CAuthentication_GetAuthSessionsForAccount_Response;
  CAuthentication_GetPasswordRSAPublicKey_Request: CAuthentication_GetPasswordRSAPublicKey_Request;
  CAuthentication_GetPasswordRSAPublicKey_Response: CAuthentication_GetPasswordRSAPublicKey_Response;
  CAuthentication_NotifyRiskQuizResults_Notification: CAuthentication_NotifyRiskQuizResults_Notification;
  CAuthentication_PollAuthSessionStatus_Request: CAuthentication_PollAuthSessionStatus_Request;
  CAuthentication_PollAuthSessionStatus_Response: CAuthentication_PollAuthSessionStatus_Response;
  CAuthentication_RefreshToken_Enumerate_Request: CAuthentication_RefreshToken_Enumerate_Request;
  CAuthentication_RefreshToken_Enumerate_Response: CAuthentication_RefreshToken_Enumerate_Response;
  CAuthentication_RefreshToken_Revoke_Request: CAuthentication_RefreshToken_Revoke_Request;
  CAuthentication_RefreshToken_Revoke_Response: CAuthentication_RefreshToken_Revoke_Response;
  CAuthentication_Token_Revoke_Request: CAuthentication_Token_Revoke_Request;
  CAuthentication_Token_Revoke_Response: CAuthentication_Token_Revoke_Response;
  CAuthentication_UpdateAuthSessionWithMobileConfirmation_Request: CAuthentication_UpdateAuthSessionWithMobileConfirmation_Request;
  CAuthentication_UpdateAuthSessionWithMobileConfirmation_Response: CAuthentication_UpdateAuthSessionWithMobileConfirmation_Response;
  CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request: CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request;
  CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response: CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response;
  CAuthenticationRequestMsg: CAuthenticationRequestMsg;
  CAuthenticationResponseMsg: CAuthenticationResponseMsg;
  CAuthenticationSupport_GetTokenHistory_Request: CAuthenticationSupport_GetTokenHistory_Request;
  CAuthenticationSupport_GetTokenHistory_Response: CAuthenticationSupport_GetTokenHistory_Response;
  CAuthenticationSupport_MarkTokenCompromised_Request: CAuthenticationSupport_MarkTokenCompromised_Request;
  CAuthenticationSupport_MarkTokenCompromised_Response: CAuthenticationSupport_MarkTokenCompromised_Response;
  CAuthenticationSupport_QueryRefreshTokenByID_Request: CAuthenticationSupport_QueryRefreshTokenByID_Request;
  CAuthenticationSupport_QueryRefreshTokenByID_Response: CAuthenticationSupport_QueryRefreshTokenByID_Response;
  CAuthenticationSupport_QueryRefreshTokensByAccount_Request: CAuthenticationSupport_QueryRefreshTokensByAccount_Request;
  CAuthenticationSupport_QueryRefreshTokensByAccount_Response: CAuthenticationSupport_QueryRefreshTokensByAccount_Response;
  CAuthenticationSupport_RevokeToken_Request: CAuthenticationSupport_RevokeToken_Request;
  CAuthenticationSupport_RevokeToken_Response: CAuthenticationSupport_RevokeToken_Response;
  CBilling_Address: CBilling_Address;
  CBluetoothManager_CancelPair_Request: CBluetoothManager_CancelPair_Request;
  CBluetoothManager_CancelPair_Response: CBluetoothManager_CancelPair_Response;
  CBluetoothManager_Connect_Request: CBluetoothManager_Connect_Request;
  CBluetoothManager_Connect_Response: CBluetoothManager_Connect_Response;
  CBluetoothManager_Disconnect_Request: CBluetoothManager_Disconnect_Request;
  CBluetoothManager_Disconnect_Response: CBluetoothManager_Disconnect_Response;
  CBluetoothManager_Forget_Request: CBluetoothManager_Forget_Request;
  CBluetoothManager_Forget_Response: CBluetoothManager_Forget_Response;
  CBluetoothManager_GetAdapterDetails_Request: CBluetoothManager_GetAdapterDetails_Request;
  CBluetoothManager_GetAdapterDetails_Response: CBluetoothManager_GetAdapterDetails_Response;
  CBluetoothManager_GetDeviceDetails_Request: CBluetoothManager_GetDeviceDetails_Request;
  CBluetoothManager_GetDeviceDetails_Response: CBluetoothManager_GetDeviceDetails_Response;
  CBluetoothManager_GetState_Request: CBluetoothManager_GetState_Request;
  CBluetoothManager_GetState_Response: CBluetoothManager_GetState_Response;
  CBluetoothManager_Pair_Request: CBluetoothManager_Pair_Request;
  CBluetoothManager_Pair_Response: CBluetoothManager_Pair_Response;
  CBluetoothManager_SetDiscovering_Request: CBluetoothManager_SetDiscovering_Request;
  CBluetoothManager_SetDiscovering_Response: CBluetoothManager_SetDiscovering_Response;
  CBluetoothManager_SetLoginAdvertising_Request: CBluetoothManager_SetLoginAdvertising_Request;
  CBluetoothManager_SetLoginAdvertising_Response: CBluetoothManager_SetLoginAdvertising_Response;
  CBluetoothManager_SetTrusted_Request: CBluetoothManager_SetTrusted_Request;
  CBluetoothManager_SetTrusted_Response: CBluetoothManager_SetTrusted_Response;
  CBluetoothManager_SetWakeAllowed_Request: CBluetoothManager_SetWakeAllowed_Request;
  CBluetoothManager_SetWakeAllowed_Response: CBluetoothManager_SetWakeAllowed_Response;
  CBluetoothManager_StateChanged_Notification: CBluetoothManager_StateChanged_Notification;
  CBroadcast_BeginBroadcastSession_Request: CBroadcast_BeginBroadcastSession_Request;
  CBroadcast_BeginBroadcastSession_Response: CBroadcast_BeginBroadcastSession_Response;
  CBroadcast_BroadcastChannelLive_Notification: CBroadcast_BroadcastChannelLive_Notification;
  CBroadcast_BroadcastStatus_Notification: CBroadcast_BroadcastStatus_Notification;
  CBroadcast_BroadcastUploadStarted_Notification: CBroadcast_BroadcastUploadStarted_Notification;
  CBroadcast_BroadcastViewerState_Notification: CBroadcast_BroadcastViewerState_Notification;
  CBroadcast_EndBroadcastSession_Request: CBroadcast_EndBroadcastSession_Request;
  CBroadcast_EndBroadcastSession_Response: CBroadcast_EndBroadcastSession_Response;
  CBroadcast_GetBroadcastChatInfo_Request: CBroadcast_GetBroadcastChatInfo_Request;
  CBroadcast_GetBroadcastChatInfo_Response: CBroadcast_GetBroadcastChatInfo_Response;
  CBroadcast_GetBroadcastChatUserNames_Request: CBroadcast_GetBroadcastChatUserNames_Request;
  CBroadcast_GetBroadcastChatUserNames_Response: CBroadcast_GetBroadcastChatUserNames_Response;
  CBroadcast_GetBroadcastStatus_Request: CBroadcast_GetBroadcastStatus_Request;
  CBroadcast_GetBroadcastStatus_Response: CBroadcast_GetBroadcastStatus_Response;
  CBroadcast_GetBroadcastThumbnail_Request: CBroadcast_GetBroadcastThumbnail_Request;
  CBroadcast_GetBroadcastThumbnail_Response: CBroadcast_GetBroadcastThumbnail_Response;
  CBroadcast_GetBroadcastUploadStats_Request: CBroadcast_GetBroadcastUploadStats_Request;
  CBroadcast_GetBroadcastUploadStats_Response: CBroadcast_GetBroadcastUploadStats_Response;
  CBroadcast_GetBroadcastViewerStats_Request: CBroadcast_GetBroadcastViewerStats_Request;
  CBroadcast_GetBroadcastViewerStats_Response: CBroadcast_GetBroadcastViewerStats_Response;
  CBroadcast_GetBuildClipStatus_Request: CBroadcast_GetBuildClipStatus_Request;
  CBroadcast_GetBuildClipStatus_Response: CBroadcast_GetBuildClipStatus_Response;
  CBroadcast_GetClipDetails_Request: CBroadcast_GetClipDetails_Request;
  CBroadcast_GetClipDetails_Response: CBroadcast_GetClipDetails_Response;
  CBroadcast_GetRTMPInfo_Request: CBroadcast_GetRTMPInfo_Request;
  CBroadcast_GetRTMPInfo_Response: CBroadcast_GetRTMPInfo_Response;
  CBroadcast_HeartbeatBroadcast_Notification: CBroadcast_HeartbeatBroadcast_Notification;
  CBroadcast_InviteToBroadcast_Request: CBroadcast_InviteToBroadcast_Request;
  CBroadcast_InviteToBroadcast_Response: CBroadcast_InviteToBroadcast_Response;
  CBroadcast_MuteBroadcastChatUser_Request: CBroadcast_MuteBroadcastChatUser_Request;
  CBroadcast_MuteBroadcastChatUser_Response: CBroadcast_MuteBroadcastChatUser_Response;
  CBroadcast_NotifyBroadcastSessionHeartbeat_Notification: CBroadcast_NotifyBroadcastSessionHeartbeat_Notification;
  CBroadcast_NotifyBroadcastUploadStop_Notification: CBroadcast_NotifyBroadcastUploadStop_Notification;
  CBroadcast_PostChatMessage_Request: CBroadcast_PostChatMessage_Request;
  CBroadcast_PostChatMessage_Response: CBroadcast_PostChatMessage_Response;
  CBroadcast_RemoveUserChatText_Request: CBroadcast_RemoveUserChatText_Request;
  CBroadcast_RemoveUserChatText_Response: CBroadcast_RemoveUserChatText_Response;
  CBroadcast_SendBroadcastStateToServer_Request: CBroadcast_SendBroadcastStateToServer_Request;
  CBroadcast_SendBroadcastStateToServer_Response: CBroadcast_SendBroadcastStateToServer_Response;
  CBroadcast_SendThumbnailToRelay_Notification: CBroadcast_SendThumbnailToRelay_Notification;
  CBroadcast_SessionClosed_Notification: CBroadcast_SessionClosed_Notification;
  CBroadcast_SetClipDetails_Request: CBroadcast_SetClipDetails_Request;
  CBroadcast_SetClipDetails_Response: CBroadcast_SetClipDetails_Response;
  CBroadcast_SetRTMPInfo_Request: CBroadcast_SetRTMPInfo_Request;
  CBroadcast_SetRTMPInfo_Response: CBroadcast_SetRTMPInfo_Response;
  CBroadcast_StartBroadcastUpload_Request: CBroadcast_StartBroadcastUpload_Request;
  CBroadcast_StartBroadcastUpload_Response: CBroadcast_StartBroadcastUpload_Response;
  CBroadcast_StartBuildClip_Request: CBroadcast_StartBuildClip_Request;
  CBroadcast_StartBuildClip_Response: CBroadcast_StartBuildClip_Response;
  CBroadcast_StopBroadcastUpload_Notification: CBroadcast_StopBroadcastUpload_Notification;
  CBroadcast_StopWatchingBroadcast_Notification: CBroadcast_StopWatchingBroadcast_Notification;
  CBroadcast_UpdateChatMessageFlair_Request: CBroadcast_UpdateChatMessageFlair_Request;
  CBroadcast_UpdateChatMessageFlair_Response: CBroadcast_UpdateChatMessageFlair_Response;
  CBroadcast_ViewerBroadcastInvite_Notification: CBroadcast_ViewerBroadcastInvite_Notification;
  CBroadcast_WaitingBroadcastViewer_Notification: CBroadcast_WaitingBroadcastViewer_Notification;
  CBroadcast_WatchBroadcast_Request: CBroadcast_WatchBroadcast_Request;
  CBroadcast_WatchBroadcast_Response: CBroadcast_WatchBroadcast_Response;
  CBroadcast_WebRTC_Candidate: CBroadcast_WebRTC_Candidate;
  CBroadcast_WebRTCAddHostCandidate_Request: CBroadcast_WebRTCAddHostCandidate_Request;
  CBroadcast_WebRTCAddHostCandidate_Response: CBroadcast_WebRTCAddHostCandidate_Response;
  CBroadcast_WebRTCAddViewerCandidate_Notification: CBroadcast_WebRTCAddViewerCandidate_Notification;
  CBroadcast_WebRTCAddViewerCandidate_Request: CBroadcast_WebRTCAddViewerCandidate_Request;
  CBroadcast_WebRTCAddViewerCandidate_Response: CBroadcast_WebRTCAddViewerCandidate_Response;
  CBroadcast_WebRTCGetHostCandidates_Request: CBroadcast_WebRTCGetHostCandidates_Request;
  CBroadcast_WebRTCGetHostCandidates_Response: CBroadcast_WebRTCGetHostCandidates_Response;
  CBroadcast_WebRTCHaveTURNServer_Notification: CBroadcast_WebRTCHaveTURNServer_Notification;
  CBroadcast_WebRTCLookupTURNServer_Request: CBroadcast_WebRTCLookupTURNServer_Request;
  CBroadcast_WebRTCLookupTURNServer_Response: CBroadcast_WebRTCLookupTURNServer_Response;
  CBroadcast_WebRTCNeedTURNServer_Notification: CBroadcast_WebRTCNeedTURNServer_Notification;
  CBroadcast_WebRTCSetAnswer_Notification: CBroadcast_WebRTCSetAnswer_Notification;
  CBroadcast_WebRTCSetAnswer_Request: CBroadcast_WebRTCSetAnswer_Request;
  CBroadcast_WebRTCSetAnswer_Response: CBroadcast_WebRTCSetAnswer_Response;
  CBroadcast_WebRTCStart_Notification: CBroadcast_WebRTCStart_Notification;
  CBroadcast_WebRTCStartResult_Request: CBroadcast_WebRTCStartResult_Request;
  CBroadcast_WebRTCStartResult_Response: CBroadcast_WebRTCStartResult_Response;
  CBroadcast_WebRTCStopped_Request: CBroadcast_WebRTCStopped_Request;
  CBroadcast_WebRTCStopped_Response: CBroadcast_WebRTCStopped_Response;
  CCaptureFailedMsg: CCaptureFailedMsg;
  CCDDBAppDetailCommon: CCDDBAppDetailCommon;
  CChat_RequestFriendPersonaStates_Request: CChat_RequestFriendPersonaStates_Request;
  CChat_RequestFriendPersonaStates_Response: CChat_RequestFriendPersonaStates_Response;
  CChatMentions: CChatMentions;
  CChatPartyBeacon: CChatPartyBeacon;
  CChatRole: CChatRole;
  CChatRoleActions: CChatRoleActions;
  CChatRoom_AckChatMessage_Notification: CChatRoom_AckChatMessage_Notification;
  CChatRoom_AddRoleToUser_Request: CChatRoom_AddRoleToUser_Request;
  CChatRoom_AddRoleToUser_Response: CChatRoom_AddRoleToUser_Response;
  CChatRoom_ChatMessageModified_Notification: CChatRoom_ChatMessageModified_Notification;
  CChatRoom_ChatRoomGroupRoomsChange_Notification: CChatRoom_ChatRoomGroupRoomsChange_Notification;
  CChatRoom_ChatRoomHeaderState_Notification: CChatRoom_ChatRoomHeaderState_Notification;
  CChatRoom_ChatRoomNotice_Notification: CChatRoom_ChatRoomNotice_Notification;
  CChatRoom_CreateChatRoom_Request: CChatRoom_CreateChatRoom_Request;
  CChatRoom_CreateChatRoom_Response: CChatRoom_CreateChatRoom_Response;
  CChatRoom_CreateChatRoomGroup_Request: CChatRoom_CreateChatRoomGroup_Request;
  CChatRoom_CreateChatRoomGroup_Response: CChatRoom_CreateChatRoomGroup_Response;
  CChatRoom_CreateInviteLink_Request: CChatRoom_CreateInviteLink_Request;
  CChatRoom_CreateInviteLink_Response: CChatRoom_CreateInviteLink_Response;
  CChatRoom_CreateRole_Request: CChatRoom_CreateRole_Request;
  CChatRoom_CreateRole_Response: CChatRoom_CreateRole_Response;
  CChatRoom_DeleteChatMessages_Request: CChatRoom_DeleteChatMessages_Request;
  CChatRoom_DeleteChatMessages_Response: CChatRoom_DeleteChatMessages_Response;
  CChatRoom_DeleteChatRoom_Request: CChatRoom_DeleteChatRoom_Request;
  CChatRoom_DeleteChatRoom_Response: CChatRoom_DeleteChatRoom_Response;
  CChatRoom_DeleteInviteLink_Request: CChatRoom_DeleteInviteLink_Request;
  CChatRoom_DeleteInviteLink_Response: CChatRoom_DeleteInviteLink_Response;
  CChatRoom_DeleteRole_Request: CChatRoom_DeleteRole_Request;
  CChatRoom_DeleteRole_Response: CChatRoom_DeleteRole_Response;
  CChatRoom_DeleteRoleFromUser_Request: CChatRoom_DeleteRoleFromUser_Request;
  CChatRoom_DeleteRoleFromUser_Response: CChatRoom_DeleteRoleFromUser_Response;
  CChatRoom_DismissChatRoomNotice_Notification: CChatRoom_DismissChatRoomNotice_Notification;
  CChatRoom_EndMiniGameForChatRoomGroup_Request: CChatRoom_EndMiniGameForChatRoomGroup_Request;
  CChatRoom_EndMiniGameForChatRoomGroup_Response: CChatRoom_EndMiniGameForChatRoomGroup_Response;
  CChatRoom_GetBanList_Request: CChatRoom_GetBanList_Request;
  CChatRoom_GetBanList_Response: CChatRoom_GetBanList_Response;
  CChatRoom_GetChatRoomGroupState_Request: CChatRoom_GetChatRoomGroupState_Request;
  CChatRoom_GetChatRoomGroupState_Response: CChatRoom_GetChatRoomGroupState_Response;
  CChatRoom_GetChatRoomGroupSummary_Response: CChatRoom_GetChatRoomGroupSummary_Response;
  CChatRoom_GetInviteInfo_Request: CChatRoom_GetInviteInfo_Request;
  CChatRoom_GetInviteInfo_Response: CChatRoom_GetInviteInfo_Response;
  CChatRoom_GetInviteLinkInfo_Request: CChatRoom_GetInviteLinkInfo_Request;
  CChatRoom_GetInviteLinkInfo_Response: CChatRoom_GetInviteLinkInfo_Response;
  CChatRoom_GetInviteLinksForGroup_Request: CChatRoom_GetInviteLinksForGroup_Request;
  CChatRoom_GetInviteLinksForGroup_Response: CChatRoom_GetInviteLinksForGroup_Response;
  CChatRoom_GetInviteList_Request: CChatRoom_GetInviteList_Request;
  CChatRoom_GetInviteList_Response: CChatRoom_GetInviteList_Response;
  CChatRoom_GetMessageHistory_Request: CChatRoom_GetMessageHistory_Request;
  CChatRoom_GetMessageHistory_Response: CChatRoom_GetMessageHistory_Response;
  CChatRoom_GetMessageReactionReactors_Request: CChatRoom_GetMessageReactionReactors_Request;
  CChatRoom_GetMessageReactionReactors_Response: CChatRoom_GetMessageReactionReactors_Response;
  CChatRoom_GetMyChatRoomGroups_Request: CChatRoom_GetMyChatRoomGroups_Request;
  CChatRoom_GetMyChatRoomGroups_Response: CChatRoom_GetMyChatRoomGroups_Response;
  CChatRoom_GetRoleActions_Request: CChatRoom_GetRoleActions_Request;
  CChatRoom_GetRoleActions_Response: CChatRoom_GetRoleActions_Response;
  CChatRoom_GetRoles_Request: CChatRoom_GetRoles_Request;
  CChatRoom_GetRoles_Response: CChatRoom_GetRoles_Response;
  CChatRoom_GetRolesForUser_Request: CChatRoom_GetRolesForUser_Request;
  CChatRoom_GetRolesForUser_Response: CChatRoom_GetRolesForUser_Response;
  CChatRoom_IncomingChatMessage_Notification: CChatRoom_IncomingChatMessage_Notification;
  CChatRoom_InviteFriendToChatRoomGroup_Request: CChatRoom_InviteFriendToChatRoomGroup_Request;
  CChatRoom_InviteFriendToChatRoomGroup_Response: CChatRoom_InviteFriendToChatRoomGroup_Response;
  CChatRoom_JoinChatRoomGroup_Request: CChatRoom_JoinChatRoomGroup_Request;
  CChatRoom_JoinChatRoomGroup_Response: CChatRoom_JoinChatRoomGroup_Response;
  CChatRoom_JoinMiniGameForChatRoomGroup_Request: CChatRoom_JoinMiniGameForChatRoomGroup_Request;
  CChatRoom_JoinMiniGameForChatRoomGroup_Response: CChatRoom_JoinMiniGameForChatRoomGroup_Response;
  CChatRoom_JoinVoiceChat_Request: CChatRoom_JoinVoiceChat_Request;
  CChatRoom_JoinVoiceChat_Response: CChatRoom_JoinVoiceChat_Response;
  CChatRoom_KickUser_Request: CChatRoom_KickUser_Request;
  CChatRoom_KickUser_Response: CChatRoom_KickUser_Response;
  CChatRoom_LeaveChatRoomGroup_Request: CChatRoom_LeaveChatRoomGroup_Request;
  CChatRoom_LeaveChatRoomGroup_Response: CChatRoom_LeaveChatRoomGroup_Response;
  CChatRoom_LeaveVoiceChat_Request: CChatRoom_LeaveVoiceChat_Request;
  CChatRoom_LeaveVoiceChat_Response: CChatRoom_LeaveVoiceChat_Response;
  CChatRoom_MemberStateChange_Notification: CChatRoom_MemberStateChange_Notification;
  CChatRoom_MessageReaction_Notification: CChatRoom_MessageReaction_Notification;
  CChatRoom_MuteUser_Request: CChatRoom_MuteUser_Request;
  CChatRoom_MuteUser_Response: CChatRoom_MuteUser_Response;
  CChatRoom_NotifyShouldRejoinChatRoomVoiceChat_Notification: CChatRoom_NotifyShouldRejoinChatRoomVoiceChat_Notification;
  CChatRoom_RenameChatRoom_Request: CChatRoom_RenameChatRoom_Request;
  CChatRoom_RenameChatRoom_Response: CChatRoom_RenameChatRoom_Response;
  CChatRoom_RenameChatRoomGroup_Request: CChatRoom_RenameChatRoomGroup_Request;
  CChatRoom_RenameChatRoomGroup_Response: CChatRoom_RenameChatRoomGroup_Response;
  CChatRoom_RenameRole_Request: CChatRoom_RenameRole_Request;
  CChatRoom_RenameRole_Response: CChatRoom_RenameRole_Response;
  CChatRoom_ReorderChatRoom_Request: CChatRoom_ReorderChatRoom_Request;
  CChatRoom_ReorderChatRoom_Response: CChatRoom_ReorderChatRoom_Response;
  CChatRoom_ReorderRole_Request: CChatRoom_ReorderRole_Request;
  CChatRoom_ReorderRole_Response: CChatRoom_ReorderRole_Response;
  CChatRoom_ReplaceRoleActions_Request: CChatRoom_ReplaceRoleActions_Request;
  CChatRoom_ReplaceRoleActions_Response: CChatRoom_ReplaceRoleActions_Response;
  CChatRoom_ReportMessage_Request: CChatRoom_ReportMessage_Request;
  CChatRoom_ReportMessage_Response: CChatRoom_ReportMessage_Response;
  CChatRoom_ResolveReport_Request: CChatRoom_ResolveReport_Request;
  CChatRoom_ResolveReport_Response: CChatRoom_ResolveReport_Response;
  CChatRoom_RevokeInvite_Request: CChatRoom_RevokeInvite_Request;
  CChatRoom_RevokeInvite_Response: CChatRoom_RevokeInvite_Response;
  CChatRoom_SaveChatRoomGroup_Request: CChatRoom_SaveChatRoomGroup_Request;
  CChatRoom_SaveChatRoomGroup_Response: CChatRoom_SaveChatRoomGroup_Response;
  CChatRoom_SearchMembers_Request: CChatRoom_SearchMembers_Request;
  CChatRoom_SearchMembers_Response: CChatRoom_SearchMembers_Response;
  CChatRoom_SendChatMessage_Request: CChatRoom_SendChatMessage_Request;
  CChatRoom_SendChatMessage_Response: CChatRoom_SendChatMessage_Response;
  CChatRoom_SetAppChatRoomGroupForceActive_Request: CChatRoom_SetAppChatRoomGroupForceActive_Request;
  CChatRoom_SetAppChatRoomGroupForceActive_Response: CChatRoom_SetAppChatRoomGroupForceActive_Response;
  CChatRoom_SetAppChatRoomGroupStopForceActive_Notification: CChatRoom_SetAppChatRoomGroupStopForceActive_Notification;
  CChatRoom_SetChatRoomGroupAvatar_Request: CChatRoom_SetChatRoomGroupAvatar_Request;
  CChatRoom_SetChatRoomGroupAvatar_Response: CChatRoom_SetChatRoomGroupAvatar_Response;
  CChatRoom_SetChatRoomGroupTagline_Request: CChatRoom_SetChatRoomGroupTagline_Request;
  CChatRoom_SetChatRoomGroupTagline_Response: CChatRoom_SetChatRoomGroupTagline_Response;
  CChatRoom_SetChatRoomGroupWatchingBroadcast_Request: CChatRoom_SetChatRoomGroupWatchingBroadcast_Request;
  CChatRoom_SetChatRoomGroupWatchingBroadcast_Response: CChatRoom_SetChatRoomGroupWatchingBroadcast_Response;
  CChatRoom_SetSessionActiveChatRoomGroups_Request: CChatRoom_SetSessionActiveChatRoomGroups_Request;
  CChatRoom_SetSessionActiveChatRoomGroups_Response: CChatRoom_SetSessionActiveChatRoomGroups_Response;
  CChatRoom_SetUserBanState_Request: CChatRoom_SetUserBanState_Request;
  CChatRoom_SetUserBanState_Response: CChatRoom_SetUserBanState_Response;
  CChatRoom_SetUserChatGroupPreferences_Request: CChatRoom_SetUserChatGroupPreferences_Request;
  CChatRoom_SetUserChatGroupPreferences_Response: CChatRoom_SetUserChatGroupPreferences_Response;
  CChatRoom_UpdateMemberListView_Notification: CChatRoom_UpdateMemberListView_Notification;
  CChatRoom_UpdateMessageReaction_Request: CChatRoom_UpdateMessageReaction_Request;
  CChatRoom_UpdateMessageReaction_Response: CChatRoom_UpdateMessageReaction_Response;
  CChatRoomClient_MemberListViewUpdated_Notification: CChatRoomClient_MemberListViewUpdated_Notification;
  CChatRoomGroupHeaderState: CChatRoomGroupHeaderState;
  CChatRoomGroupInvite: CChatRoomGroupInvite;
  CChatRoomGroupMemberNotices: CChatRoomGroupMemberNotices;
  CChatRoomGroupState: CChatRoomGroupState;
  CChatRoomMember: CChatRoomMember;
  CChatRoomMemberListView: CChatRoomMemberListView;
  CChatRoomMemberNotice: CChatRoomMemberNotice;
  CChatRoomMemberSummaryCounts: CChatRoomMemberSummaryCounts;
  CChatRoomState: CChatRoomState;
  CChatRoomSummaryPair: CChatRoomSummaryPair;
  CChatUsability_ClientUsabilityMetrics_Notification: CChatUsability_ClientUsabilityMetrics_Notification;
  CChatUsability_RequestClientUsabilityMetrics_Notification: CChatUsability_RequestClientUsabilityMetrics_Notification;
  CClanChatRooms_GetClanChatRoomInfo_Request: CClanChatRooms_GetClanChatRoomInfo_Request;
  CClanChatRooms_GetClanChatRoomInfo_Response: CClanChatRooms_GetClanChatRoomInfo_Response;
  CClanChatRooms_SetClanChatRoomPrivate_Request: CClanChatRooms_SetClanChatRoomPrivate_Request;
  CClanChatRooms_SetClanChatRoomPrivate_Response: CClanChatRooms_SetClanChatRoomPrivate_Response;
  CClanEventData: CClanEventData;
  CClanEventUserNewsTuple: CClanEventUserNewsTuple;
  CClanMatchEventByRange: CClanMatchEventByRange;
  CClientHandshakeMsg: CClientHandshakeMsg;
  CClientMetrics_AppInterfaceCreation: CClientMetrics_AppInterfaceCreation;
  CClientMetrics_AppInterfaceMethodCounts: CClientMetrics_AppInterfaceMethodCounts;
  CClientMetrics_AppInterfaceStats_Notification: CClientMetrics_AppInterfaceStats_Notification;
  CClientMetrics_ClientBootstrap_Notification: CClientMetrics_ClientBootstrap_Notification;
  CClientMetrics_ClientBootstrap_RequestInfo: CClientMetrics_ClientBootstrap_RequestInfo;
  CClientMetrics_ClientBootstrap_Summary: CClientMetrics_ClientBootstrap_Summary;
  CClientMetrics_ClipRange_Notification: CClientMetrics_ClipRange_Notification;
  CClientMetrics_ClipShare_Notification: CClientMetrics_ClipShare_Notification;
  CClientMetrics_CloudAppSyncStats_Notification: CClientMetrics_CloudAppSyncStats_Notification;
  CClientMetrics_ContentDownloadResponse_Counts: CClientMetrics_ContentDownloadResponse_Counts;
  CClientMetrics_ContentDownloadResponse_Counts_Notification: CClientMetrics_ContentDownloadResponse_Counts_Notification;
  CClientMetrics_ContentDownloadResponse_HostCounts: CClientMetrics_ContentDownloadResponse_HostCounts;
  CClientMetrics_ContentDownloadResponse_Hosts: CClientMetrics_ContentDownloadResponse_Hosts;
  CClientMetrics_ContentValidation_Notification: CClientMetrics_ContentValidation_Notification;
  CClientMetrics_DownloadRates_Notification: CClientMetrics_DownloadRates_Notification;
  CClientMetrics_EndGameRecording_Notification: CClientMetrics_EndGameRecording_Notification;
  CClientMetrics_GamePerformance_Notification: CClientMetrics_GamePerformance_Notification;
  CClientMetrics_IPv6Connectivity_Notification: CClientMetrics_IPv6Connectivity_Notification;
  CClientMetrics_IPv6Connectivity_Result: CClientMetrics_IPv6Connectivity_Result;
  CClientMetrics_ReportAccessibilitySettings_Notification: CClientMetrics_ReportAccessibilitySettings_Notification;
  CClientMetrics_ReportClientArgs_Notification: CClientMetrics_ReportClientArgs_Notification;
  CClientMetrics_ReportClientError_Notification: CClientMetrics_ReportClientError_Notification;
  CClientMetrics_ReportLinuxStats_Notification: CClientMetrics_ReportLinuxStats_Notification;
  CClientMetrics_ReportReactUsage_Notification: CClientMetrics_ReportReactUsage_Notification;
  CClientMetrics_SteamPipeWorkStats_Notification: CClientMetrics_SteamPipeWorkStats_Notification;
  CClientMetrics_SteamPipeWorkStats_Operation: CClientMetrics_SteamPipeWorkStats_Operation;
  CClientNotificationAchievement: CClientNotificationAchievement;
  CClientNotificationBatteryTemperature: CClientNotificationBatteryTemperature;
  CClientNotificationBroadcastAvailableToWatch: CClientNotificationBroadcastAvailableToWatch;
  CClientNotificationCannotReadControllerGuideButton: CClientNotificationCannotReadControllerGuideButton;
  CClientNotificationClaimSteamDeckRewards: CClientNotificationClaimSteamDeckRewards;
  CClientNotificationCloudSyncConflict: CClientNotificationCloudSyncConflict;
  CClientNotificationCloudSyncFailure: CClientNotificationCloudSyncFailure;
  CClientNotificationControllerConnected: CClientNotificationControllerConnected;
  CClientNotificationControllerDisconnected: CClientNotificationControllerDisconnected;
  CClientNotificationControllerLowBattery: CClientNotificationControllerLowBattery;
  CClientNotificationDockUnsupportedFirmware: CClientNotificationDockUnsupportedFirmware;
  CClientNotificationDownloadCompleted: CClientNotificationDownloadCompleted;
  CClientNotificationFamilySharingDeviceAuthorizationChanged: CClientNotificationFamilySharingDeviceAuthorizationChanged;
  CClientNotificationFamilySharingLibraryAvailable: CClientNotificationFamilySharingLibraryAvailable;
  CClientNotificationFamilySharingStopPlaying: CClientNotificationFamilySharingStopPlaying;
  CClientNotificationFriendInGame: CClientNotificationFriendInGame;
  CClientNotificationFriendInvite: CClientNotificationFriendInvite;
  CClientNotificationFriendInviteRollup: CClientNotificationFriendInviteRollup;
  CClientNotificationFriendMessage: CClientNotificationFriendMessage;
  CClientNotificationFriendOnline: CClientNotificationFriendOnline;
  CClientNotificationGameRecordingError: CClientNotificationGameRecordingError;
  CClientNotificationGameRecordingInstantClip: CClientNotificationGameRecordingInstantClip;
  CClientNotificationGameRecordingStart: CClientNotificationGameRecordingStart;
  CClientNotificationGameRecordingStop: CClientNotificationGameRecordingStop;
  CClientNotificationGameRecordingUserMarkerAdded: CClientNotificationGameRecordingUserMarkerAdded;
  CClientNotificationGiftReceived: CClientNotificationGiftReceived;
  CClientNotificationGroupChatMessage: CClientNotificationGroupChatMessage;
  CClientNotificationHardwareSurveyPending: CClientNotificationHardwareSurveyPending;
  CClientNotificationHardwareUpdateAvailable: CClientNotificationHardwareUpdateAvailable;
  CClientNotificationIncomingVoiceChat: CClientNotificationIncomingVoiceChat;
  CClientNotificationItemAnnouncement: CClientNotificationItemAnnouncement;
  CClientNotificationLoggedInAsUser: CClientNotificationLoggedInAsUser;
  CClientNotificationLoginRefresh: CClientNotificationLoginRefresh;
  CClientNotificationLowBattery: CClientNotificationLowBattery;
  CClientNotificationLowDiskSpace: CClientNotificationLowDiskSpace;
  CClientNotificationOverlaySplashScreen: CClientNotificationOverlaySplashScreen;
  CClientNotificationPeerContentUpload: CClientNotificationPeerContentUpload;
  CClientNotificationPlaytimeWarning: CClientNotificationPlaytimeWarning;
  CClientNotificationRedeemFramePromo: CClientNotificationRedeemFramePromo;
  CClientNotificationRemoteClientConnection: CClientNotificationRemoteClientConnection;
  CClientNotificationRemoteClientStartStream: CClientNotificationRemoteClientStartStream;
  CClientNotificationRestartNeeded: CClientNotificationRestartNeeded;
  CClientNotificationScreenshot: CClientNotificationScreenshot;
  CClientNotificationSteamInputActionSetChanged: CClientNotificationSteamInputActionSetChanged;
  CClientNotificationStreamingClientConnection: CClientNotificationStreamingClientConnection;
  CClientNotificationSystemUpdate: CClientNotificationSystemUpdate;
  CClientNotificationTimedTrialRemaining: CClientNotificationTimedTrialRemaining;
  CClientNotificationTimerExpired: CClientNotificationTimerExpired;
  CCloud_AppCloudStateChange_Notification: CCloud_AppCloudStateChange_Notification;
  CCloud_AppExitSyncDone_Notification: CCloud_AppExitSyncDone_Notification;
  CCloud_AppFileInfo: CCloud_AppFileInfo;
  CCloud_AppLaunchIntent_Request: CCloud_AppLaunchIntent_Request;
  CCloud_AppLaunchIntent_Response: CCloud_AppLaunchIntent_Response;
  CCloud_AppSessionResume_Request: CCloud_AppSessionResume_Request;
  CCloud_AppSessionResume_Response: CCloud_AppSessionResume_Response;
  CCloud_AppSessionSuspend_Request: CCloud_AppSessionSuspend_Request;
  CCloud_AppSessionSuspend_Response: CCloud_AppSessionSuspend_Response;
  CCloud_BeginAppUploadBatch_Request: CCloud_BeginAppUploadBatch_Request;
  CCloud_BeginAppUploadBatch_Response: CCloud_BeginAppUploadBatch_Response;
  CCloud_BeginHTTPUpload_Request: CCloud_BeginHTTPUpload_Request;
  CCloud_BeginHTTPUpload_Response: CCloud_BeginHTTPUpload_Response;
  CCloud_BeginUGCUpload_Request: CCloud_BeginUGCUpload_Request;
  CCloud_BeginUGCUpload_Response: CCloud_BeginUGCUpload_Response;
  CCloud_CDNReport_Notification: CCloud_CDNReport_Notification;
  CCloud_ClientBeginFileUpload_Request: CCloud_ClientBeginFileUpload_Request;
  CCloud_ClientBeginFileUpload_Response: CCloud_ClientBeginFileUpload_Response;
  CCloud_ClientCommitFileUpload_Request: CCloud_ClientCommitFileUpload_Request;
  CCloud_ClientCommitFileUpload_Response: CCloud_ClientCommitFileUpload_Response;
  CCloud_ClientConflictResolution_Notification: CCloud_ClientConflictResolution_Notification;
  CCloud_ClientDeleteFile_Request: CCloud_ClientDeleteFile_Request;
  CCloud_ClientDeleteFile_Response: CCloud_ClientDeleteFile_Response;
  CCloud_ClientFileDownload_Request: CCloud_ClientFileDownload_Request;
  CCloud_ClientFileDownload_Response: CCloud_ClientFileDownload_Response;
  CCloud_ClientGetAppQuotaUsage_Request: CCloud_ClientGetAppQuotaUsage_Request;
  CCloud_ClientGetAppQuotaUsage_Response: CCloud_ClientGetAppQuotaUsage_Response;
  CCloud_ClientLogUploadCheck_Notification: CCloud_ClientLogUploadCheck_Notification;
  CCloud_ClientLogUploadComplete_Notification: CCloud_ClientLogUploadComplete_Notification;
  CCloud_ClientLogUploadRequest_Notification: CCloud_ClientLogUploadRequest_Notification;
  CCloud_CommitHTTPUpload_Request: CCloud_CommitHTTPUpload_Request;
  CCloud_CommitHTTPUpload_Response: CCloud_CommitHTTPUpload_Response;
  CCloud_CommitUGCUpload_Request: CCloud_CommitUGCUpload_Request;
  CCloud_CommitUGCUpload_Response: CCloud_CommitUGCUpload_Response;
  CCloud_CompleteAppUploadBatch_Notification: CCloud_CompleteAppUploadBatch_Notification;
  CCloud_CompleteAppUploadBatch_Request: CCloud_CompleteAppUploadBatch_Request;
  CCloud_CompleteAppUploadBatch_Response: CCloud_CompleteAppUploadBatch_Response;
  CCloud_Delete_Request: CCloud_Delete_Request;
  CCloud_Delete_Response: CCloud_Delete_Response;
  CCloud_EnumerateUserFiles_Request: CCloud_EnumerateUserFiles_Request;
  CCloud_EnumerateUserFiles_Response: CCloud_EnumerateUserFiles_Response;
  CCloud_ExternalStorageTransferReport_Notification: CCloud_ExternalStorageTransferReport_Notification;
  CCloud_GetAppFileChangelist_Request: CCloud_GetAppFileChangelist_Request;
  CCloud_GetAppFileChangelist_Response: CCloud_GetAppFileChangelist_Response;
  CCloud_GetClientEncryptionKey_Request: CCloud_GetClientEncryptionKey_Request;
  CCloud_GetClientEncryptionKey_Response: CCloud_GetClientEncryptionKey_Response;
  CCloud_GetFileDetails_Request: CCloud_GetFileDetails_Request;
  CCloud_GetFileDetails_Response: CCloud_GetFileDetails_Response;
  CCloud_GetSingleFileInfo_Request: CCloud_GetSingleFileInfo_Request;
  CCloud_GetSingleFileInfo_Response: CCloud_GetSingleFileInfo_Response;
  CCloud_PendingRemoteOperation: CCloud_PendingRemoteOperation;
  CCloud_ShareFile_Request: CCloud_ShareFile_Request;
  CCloud_ShareFile_Response: CCloud_ShareFile_Response;
  CCloud_UserFile: CCloud_UserFile;
  CCloudGaming_GetTimeRemaining_Request: CCloudGaming_GetTimeRemaining_Request;
  CCloudGaming_GetTimeRemaining_Response: CCloudGaming_GetTimeRemaining_Response;
  CCloudGaming_TimeRemaining: CCloudGaming_TimeRemaining;
  CCMRemoteClient_ClientMessage: CCMRemoteClient_ClientMessage;
  CCMRemoteClient_ServerMessage: CCMRemoteClient_ServerMessage;
  CCommentModeration_UpdateCommentReportState_Request: CCommentModeration_UpdateCommentReportState_Request;
  CCommentModeration_UpdateCommentReportState_Response: CCommentModeration_UpdateCommentReportState_Response;
  CCommunity_ClanAnnouncementInfo: CCommunity_ClanAnnouncementInfo;
  CCommunity_ClanLocGroupImage: CCommunity_ClanLocGroupImage;
  CCommunity_ClearSinglePartnerEventsAppPriority_Request: CCommunity_ClearSinglePartnerEventsAppPriority_Request;
  CCommunity_ClearSinglePartnerEventsAppPriority_Response: CCommunity_ClearSinglePartnerEventsAppPriority_Response;
  CCommunity_ClearUserPartnerEventsAppPriorities_Request: CCommunity_ClearUserPartnerEventsAppPriorities_Request;
  CCommunity_ClearUserPartnerEventsAppPriorities_Response: CCommunity_ClearUserPartnerEventsAppPriorities_Response;
  CCommunity_Comment: CCommunity_Comment;
  CCommunity_DeleteCommentFromThread_Request: CCommunity_DeleteCommentFromThread_Request;
  CCommunity_DeleteCommentFromThread_Response: CCommunity_DeleteCommentFromThread_Response;
  CCommunity_FetchTranslationFromCrowdIn_Request: CCommunity_FetchTranslationFromCrowdIn_Request;
  CCommunity_FetchTranslationFromCrowdIn_Response: CCommunity_FetchTranslationFromCrowdIn_Response;
  CCommunity_GetAppRichPresenceLocalization_Request: CCommunity_GetAppRichPresenceLocalization_Request;
  CCommunity_GetAppRichPresenceLocalization_Response: CCommunity_GetAppRichPresenceLocalization_Response;
  CCommunity_GetApps_Request: CCommunity_GetApps_Request;
  CCommunity_GetApps_Response: CCommunity_GetApps_Response;
  CCommunity_GetAvatarHistory_Request: CCommunity_GetAvatarHistory_Request;
  CCommunity_GetAvatarHistory_Response: CCommunity_GetAvatarHistory_Response;
  CCommunity_GetBestEventsForUser_Request: CCommunity_GetBestEventsForUser_Request;
  CCommunity_GetBestEventsForUser_Response: CCommunity_GetBestEventsForUser_Response;
  CCommunity_GetClanAnnouncementVoteForUser_Request: CCommunity_GetClanAnnouncementVoteForUser_Request;
  CCommunity_GetClanAnnouncementVoteForUser_Response: CCommunity_GetClanAnnouncementVoteForUser_Response;
  CCommunity_GetClanCrowdInMetadata_Request: CCommunity_GetClanCrowdInMetadata_Request;
  CCommunity_GetClanCrowdInMetadata_Response: CCommunity_GetClanCrowdInMetadata_Response;
  CCommunity_GetClanEventCrowdInMetadata_Request: CCommunity_GetClanEventCrowdInMetadata_Request;
  CCommunity_GetClanEventCrowdInMetadata_Response: CCommunity_GetClanEventCrowdInMetadata_Response;
  CCommunity_GetClanLocGroupImages_Request: CCommunity_GetClanLocGroupImages_Request;
  CCommunity_GetClanLocGroupImages_Response: CCommunity_GetClanLocGroupImages_Response;
  CCommunity_GetClanMetadata_Request: CCommunity_GetClanMetadata_Request;
  CCommunity_GetClanMetadata_Response: CCommunity_GetClanMetadata_Response;
  CCommunity_GetComment_Request: CCommunity_GetComment_Request;
  CCommunity_GetComment_Response: CCommunity_GetComment_Response;
  CCommunity_GetCommentThread_Request: CCommunity_GetCommentThread_Request;
  CCommunity_GetCommentThread_Response: CCommunity_GetCommentThread_Response;
  CCommunity_GetCommentThreadRatings_Request: CCommunity_GetCommentThreadRatings_Request;
  CCommunity_GetCommentThreadRatings_Response: CCommunity_GetCommentThreadRatings_Response;
  CCommunity_GetLinkFilterHashes_Request: CCommunity_GetLinkFilterHashes_Request;
  CCommunity_GetLinkFilterHashes_Response: CCommunity_GetLinkFilterHashes_Response;
  CCommunity_GetLinkFilterHashPrefixes_Request: CCommunity_GetLinkFilterHashPrefixes_Request;
  CCommunity_GetLinkFilterHashPrefixes_Response: CCommunity_GetLinkFilterHashPrefixes_Response;
  CCommunity_GetLinkFilterListVersion_Request: CCommunity_GetLinkFilterListVersion_Request;
  CCommunity_GetLinkFilterListVersion_Response: CCommunity_GetLinkFilterListVersion_Response;
  CCommunity_GetUserPartnerEventNews_Request: CCommunity_GetUserPartnerEventNews_Request;
  CCommunity_GetUserPartnerEventNews_Response: CCommunity_GetUserPartnerEventNews_Response;
  CCommunity_GetUserPartnerEventsAppPriorities_Request: CCommunity_GetUserPartnerEventsAppPriorities_Request;
  CCommunity_GetUserPartnerEventsAppPriorities_Response: CCommunity_GetUserPartnerEventsAppPriorities_Response;
  CCommunity_GetUserPartnerEventViewStatus_Request: CCommunity_GetUserPartnerEventViewStatus_Request;
  CCommunity_GetUserPartnerEventViewStatus_Response: CCommunity_GetUserPartnerEventViewStatus_Response;
  CCommunity_HideAndReportComment_Request: CCommunity_HideAndReportComment_Request;
  CCommunity_HideAndReportComment_Response: CCommunity_HideAndReportComment_Response;
  CCommunity_MarkPartnerEventsForUser_Request: CCommunity_MarkPartnerEventsForUser_Request;
  CCommunity_MarkPartnerEventsForUser_Response: CCommunity_MarkPartnerEventsForUser_Response;
  CCommunity_PartnerEventResult: CCommunity_PartnerEventResult;
  CCommunity_PartnerEventsAppPriority: CCommunity_PartnerEventsAppPriority;
  CCommunity_PartnerEventsShowLessForApp_Request: CCommunity_PartnerEventsShowLessForApp_Request;
  CCommunity_PartnerEventsShowLessForApp_Response: CCommunity_PartnerEventsShowLessForApp_Response;
  CCommunity_PartnerEventsShowMoreForApp_Request: CCommunity_PartnerEventsShowMoreForApp_Request;
  CCommunity_PartnerEventsShowMoreForApp_Response: CCommunity_PartnerEventsShowMoreForApp_Response;
  CCommunity_PostCommentToThread_Request: CCommunity_PostCommentToThread_Request;
  CCommunity_PostCommentToThread_Response: CCommunity_PostCommentToThread_Response;
  CCommunity_RateClanAnnouncement_Request: CCommunity_RateClanAnnouncement_Request;
  CCommunity_RateClanAnnouncement_Response: CCommunity_RateClanAnnouncement_Response;
  CCommunity_RateCommentThread_Request: CCommunity_RateCommentThread_Request;
  CCommunity_RateCommentThread_Response: CCommunity_RateCommentThread_Response;
  CCommunity_SanctionComment_Request: CCommunity_SanctionComment_Request;
  CCommunity_SanctionComment_Response: CCommunity_SanctionComment_Response;
  CCommunity_SetRecommendationBotReviewStatus_Request: CCommunity_SetRecommendationBotReviewStatus_Request;
  CCommunity_SetRecommendationBotReviewStatus_Response: CCommunity_SetRecommendationBotReviewStatus_Response;
  CCommunity_VerifyClanMembership_Request: CCommunity_VerifyClanMembership_Request;
  CCommunity_VerifyClanMembership_Response: CCommunity_VerifyClanMembership_Response;
  CCompatManager_GetCompatTools_Request: CCompatManager_GetCompatTools_Request;
  CCompatManager_GetCompatTools_Response: CCompatManager_GetCompatTools_Response;
  CCompatManager_SpecifyCompatTool_Request: CCompatManager_SpecifyCompatTool_Request;
  CCompatManager_SpecifyCompatTool_Response: CCompatManager_SpecifyCompatTool_Response;
  CCompatManager_StateChanged_Notification: CCompatManager_StateChanged_Notification;
  CContentBuilder_CommitAppBuild_Request: CContentBuilder_CommitAppBuild_Request;
  CContentBuilder_CommitAppBuild_Response: CContentBuilder_CommitAppBuild_Response;
  CContentBuilder_FinishDepotUpload_Request: CContentBuilder_FinishDepotUpload_Request;
  CContentBuilder_FinishDepotUpload_Response: CContentBuilder_FinishDepotUpload_Response;
  CContentBuilder_GetMissingDepotChunks_Request: CContentBuilder_GetMissingDepotChunks_Request;
  CContentBuilder_GetMissingDepotChunks_Response: CContentBuilder_GetMissingDepotChunks_Response;
  CContentBuilder_InitDepotBuild_Request: CContentBuilder_InitDepotBuild_Request;
  CContentBuilder_InitDepotBuild_Response: CContentBuilder_InitDepotBuild_Response;
  CContentBuilder_SignInstallScript_Request: CContentBuilder_SignInstallScript_Request;
  CContentBuilder_SignInstallScript_Response: CContentBuilder_SignInstallScript_Response;
  CContentBuilder_StartDepotUpload_Request: CContentBuilder_StartDepotUpload_Request;
  CContentBuilder_StartDepotUpload_Response: CContentBuilder_StartDepotUpload_Response;
  CContentServerDirectory_ConnectedSteamPipeServerInfo: CContentServerDirectory_ConnectedSteamPipeServerInfo;
  CContentServerDirectory_GetCDNAuthToken_Request: CContentServerDirectory_GetCDNAuthToken_Request;
  CContentServerDirectory_GetCDNAuthToken_Response: CContentServerDirectory_GetCDNAuthToken_Response;
  CContentServerDirectory_GetClientUpdateHosts_Request: CContentServerDirectory_GetClientUpdateHosts_Request;
  CContentServerDirectory_GetClientUpdateHosts_Response: CContentServerDirectory_GetClientUpdateHosts_Response;
  CContentServerDirectory_GetDepotPatchInfo_Request: CContentServerDirectory_GetDepotPatchInfo_Request;
  CContentServerDirectory_GetDepotPatchInfo_Response: CContentServerDirectory_GetDepotPatchInfo_Response;
  CContentServerDirectory_GetManifestRequestCode_Request: CContentServerDirectory_GetManifestRequestCode_Request;
  CContentServerDirectory_GetManifestRequestCode_Response: CContentServerDirectory_GetManifestRequestCode_Response;
  CContentServerDirectory_GetPeerContentInfo_Request: CContentServerDirectory_GetPeerContentInfo_Request;
  CContentServerDirectory_GetPeerContentInfo_Response: CContentServerDirectory_GetPeerContentInfo_Response;
  CContentServerDirectory_GetServersForSteamPipe_Request: CContentServerDirectory_GetServersForSteamPipe_Request;
  CContentServerDirectory_GetServersForSteamPipe_Response: CContentServerDirectory_GetServersForSteamPipe_Response;
  CContentServerDirectory_RequestPeerContentServer_Request: CContentServerDirectory_RequestPeerContentServer_Request;
  CContentServerDirectory_RequestPeerContentServer_Response: CContentServerDirectory_RequestPeerContentServer_Response;
  CContentServerDirectory_ServerInfo: CContentServerDirectory_ServerInfo;
  CControllerAccessibilityString: CControllerAccessibilityString;
  CControllerConfigMsg: CControllerConfigMsg;
  CControllerOriginKey: CControllerOriginKey;
  CControllerPersonalizationUpdateMsg: CControllerPersonalizationUpdateMsg;
  CCookie: CCookie;
  CCredentials_GetAccountAuthSecret_Request: CCredentials_GetAccountAuthSecret_Request;
  CCredentials_GetAccountAuthSecret_Response: CCredentials_GetAccountAuthSecret_Response;
  CCredentials_GetSteamGuardDetails_Request: CCredentials_GetSteamGuardDetails_Request;
  CCredentials_GetSteamGuardDetails_Response: CCredentials_GetSteamGuardDetails_Response;
  CCredentials_LastCredentialChangeTime_Request: CCredentials_LastCredentialChangeTime_Request;
  CCredentials_LastCredentialChangeTime_Response: CCredentials_LastCredentialChangeTime_Response;
  CCredentials_SteamGuardPhishingReport_Request: CCredentials_SteamGuardPhishingReport_Request;
  CCredentials_SteamGuardPhishingReport_Response: CCredentials_SteamGuardPhishingReport_Response;
  CCredentials_ValidateEmailAddress_Request: CCredentials_ValidateEmailAddress_Request;
  CCredentials_ValidateEmailAddress_Response: CCredentials_ValidateEmailAddress_Response;
  CCuratorPreferences: CCuratorPreferences;
  CDataPublisher_AddVRDeviceInfo_Request: CDataPublisher_AddVRDeviceInfo_Request;
  CDataPublisher_AddVRDeviceInfo_Response: CDataPublisher_AddVRDeviceInfo_Response;
  CDataPublisher_ClientContentCorruptionReport_Notification: CDataPublisher_ClientContentCorruptionReport_Notification;
  CDataPublisher_ClientUpdateAppJob_Notification: CDataPublisher_ClientUpdateAppJob_Notification;
  CDataPublisher_GetVRDeviceInfo_Request: CDataPublisher_GetVRDeviceInfo_Request;
  CDataPublisher_GetVRDeviceInfo_Response: CDataPublisher_GetVRDeviceInfo_Response;
  CDataPublisher_SetVRDeviceInfoAggregationReference_Request: CDataPublisher_SetVRDeviceInfoAggregationReference_Request;
  CDataPublisher_SetVRDeviceInfoAggregationReference_Response: CDataPublisher_SetVRDeviceInfoAggregationReference_Response;
  CDebugDumpMsg: CDebugDumpMsg;
  CDeleteCursorMsg: CDeleteCursorMsg;
  CDepotContentDetection_GetAllDetectedAppContent_Request: CDepotContentDetection_GetAllDetectedAppContent_Request;
  CDepotContentDetection_GetAllDetectedAppContent_Response: CDepotContentDetection_GetAllDetectedAppContent_Response;
  CDisableHighResCaptureMsg: CDisableHighResCaptureMsg;
  CDiscoveryPingRequest: CDiscoveryPingRequest;
  CDiscoveryPingResponse: CDiscoveryPingResponse;
  CDisplayMarketingMessage: CDisplayMarketingMessage;
  CEcon_Asset: CEcon_Asset;
  CEcon_ClientGetItemShopOverlayAuthURL_Request: CEcon_ClientGetItemShopOverlayAuthURL_Request;
  CEcon_ClientGetItemShopOverlayAuthURL_Response: CEcon_ClientGetItemShopOverlayAuthURL_Response;
  CEcon_GetAssetClassInfo_Request: CEcon_GetAssetClassInfo_Request;
  CEcon_GetAssetClassInfo_Response: CEcon_GetAssetClassInfo_Response;
  CEcon_GetAssetPropertySchema_Request: CEcon_GetAssetPropertySchema_Request;
  CEcon_GetAssetPropertySchema_Response: CEcon_GetAssetPropertySchema_Response;
  CEcon_GetInventoryItemsWithDescriptions_Request: CEcon_GetInventoryItemsWithDescriptions_Request;
  CEcon_GetInventoryItemsWithDescriptions_Response: CEcon_GetInventoryItemsWithDescriptions_Response;
  CEcon_GetTradeOfferAccessToken_Request: CEcon_GetTradeOfferAccessToken_Request;
  CEcon_GetTradeOfferAccessToken_Response: CEcon_GetTradeOfferAccessToken_Response;
  CEconItem_Action: CEconItem_Action;
  CEconItem_AssetAccessory: CEconItem_AssetAccessory;
  CEconItem_AssetProperties: CEconItem_AssetProperties;
  CEconItem_AssetProperty: CEconItem_AssetProperty;
  CEconItem_AssetPropertySchema: CEconItem_AssetPropertySchema;
  CEconItem_ClassIdentifiers: CEconItem_ClassIdentifiers;
  CEconItem_ContainerProperties: CEconItem_ContainerProperties;
  CEconItem_Description: CEconItem_Description;
  CEconItem_DescriptionLine: CEconItem_DescriptionLine;
  CEconItem_Tag: CEconItem_Tag;
  CEconMarket_IsMarketplaceAllowed_Request: CEconMarket_IsMarketplaceAllowed_Request;
  CEconMarket_IsMarketplaceAllowed_Response: CEconMarket_IsMarketplaceAllowed_Response;
  CEmbeddedClient_AuthorizeCurrentDevice_Request: CEmbeddedClient_AuthorizeCurrentDevice_Request;
  CEmbeddedClient_AuthorizeDevice_Response: CEmbeddedClient_AuthorizeDevice_Response;
  CEmbeddedClient_Token: CEmbeddedClient_Token;
  CEnableHighResCaptureMsg: CEnableHighResCaptureMsg;
  CFamilyGroups_CancelFamilyGroupInvite_Request: CFamilyGroups_CancelFamilyGroupInvite_Request;
  CFamilyGroups_CancelFamilyGroupInvite_Response: CFamilyGroups_CancelFamilyGroupInvite_Response;
  CFamilyGroups_ClearCooldownSkip_Request: CFamilyGroups_ClearCooldownSkip_Request;
  CFamilyGroups_ClearCooldownSkip_Response: CFamilyGroups_ClearCooldownSkip_Response;
  CFamilyGroups_ConfirmInviteToFamilyGroup_Request: CFamilyGroups_ConfirmInviteToFamilyGroup_Request;
  CFamilyGroups_ConfirmInviteToFamilyGroup_Response: CFamilyGroups_ConfirmInviteToFamilyGroup_Response;
  CFamilyGroups_ConfirmJoinFamilyGroup_Request: CFamilyGroups_ConfirmJoinFamilyGroup_Request;
  CFamilyGroups_ConfirmJoinFamilyGroup_Response: CFamilyGroups_ConfirmJoinFamilyGroup_Response;
  CFamilyGroups_CreateFamilyGroup_Request: CFamilyGroups_CreateFamilyGroup_Request;
  CFamilyGroups_CreateFamilyGroup_Response: CFamilyGroups_CreateFamilyGroup_Response;
  CFamilyGroups_DeleteFamilyGroup_Request: CFamilyGroups_DeleteFamilyGroup_Request;
  CFamilyGroups_DeleteFamilyGroup_Response: CFamilyGroups_DeleteFamilyGroup_Response;
  CFamilyGroups_ForceAcceptInvite_Request: CFamilyGroups_ForceAcceptInvite_Request;
  CFamilyGroups_ForceAcceptInvite_Response: CFamilyGroups_ForceAcceptInvite_Response;
  CFamilyGroups_GetChangeLog_Request: CFamilyGroups_GetChangeLog_Request;
  CFamilyGroups_GetChangeLog_Response: CFamilyGroups_GetChangeLog_Response;
  CFamilyGroups_GetFamilyGroup_Request: CFamilyGroups_GetFamilyGroup_Request;
  CFamilyGroups_GetFamilyGroup_Response: CFamilyGroups_GetFamilyGroup_Response;
  CFamilyGroups_GetFamilyGroupForUser_Request: CFamilyGroups_GetFamilyGroupForUser_Request;
  CFamilyGroups_GetFamilyGroupForUser_Response: CFamilyGroups_GetFamilyGroupForUser_Response;
  CFamilyGroups_GetInviteCheckResults_Request: CFamilyGroups_GetInviteCheckResults_Request;
  CFamilyGroups_GetInviteCheckResults_Response: CFamilyGroups_GetInviteCheckResults_Response;
  CFamilyGroups_GetPlaytimeSummary_Request: CFamilyGroups_GetPlaytimeSummary_Request;
  CFamilyGroups_GetPlaytimeSummary_Response: CFamilyGroups_GetPlaytimeSummary_Response;
  CFamilyGroups_GetPreferredLenders_Request: CFamilyGroups_GetPreferredLenders_Request;
  CFamilyGroups_GetPreferredLenders_Response: CFamilyGroups_GetPreferredLenders_Response;
  CFamilyGroups_GetPurchaseRequests_Request: CFamilyGroups_GetPurchaseRequests_Request;
  CFamilyGroups_GetPurchaseRequests_Response: CFamilyGroups_GetPurchaseRequests_Response;
  CFamilyGroups_GetSharedLibraryApps_Request: CFamilyGroups_GetSharedLibraryApps_Request;
  CFamilyGroups_GetSharedLibraryApps_Response: CFamilyGroups_GetSharedLibraryApps_Response;
  CFamilyGroups_GetUsersSharingDevice_Request: CFamilyGroups_GetUsersSharingDevice_Request;
  CFamilyGroups_GetUsersSharingDevice_Response: CFamilyGroups_GetUsersSharingDevice_Response;
  CFamilyGroups_InviteToFamilyGroup_Request: CFamilyGroups_InviteToFamilyGroup_Request;
  CFamilyGroups_InviteToFamilyGroup_Response: CFamilyGroups_InviteToFamilyGroup_Response;
  CFamilyGroups_JoinFamilyGroup_Request: CFamilyGroups_JoinFamilyGroup_Request;
  CFamilyGroups_JoinFamilyGroup_Response: CFamilyGroups_JoinFamilyGroup_Response;
  CFamilyGroups_ModifyFamilyGroupDetails_Request: CFamilyGroups_ModifyFamilyGroupDetails_Request;
  CFamilyGroups_ModifyFamilyGroupDetails_Response: CFamilyGroups_ModifyFamilyGroupDetails_Response;
  CFamilyGroups_PlaytimeEntry: CFamilyGroups_PlaytimeEntry;
  CFamilyGroups_RemoveFromFamilyGroup_Request: CFamilyGroups_RemoveFromFamilyGroup_Request;
  CFamilyGroups_RemoveFromFamilyGroup_Response: CFamilyGroups_RemoveFromFamilyGroup_Response;
  CFamilyGroups_RequestPurchase_Request: CFamilyGroups_RequestPurchase_Request;
  CFamilyGroups_RequestPurchase_Response: CFamilyGroups_RequestPurchase_Response;
  CFamilyGroups_ResendInvitationToFamilyGroup_Request: CFamilyGroups_ResendInvitationToFamilyGroup_Request;
  CFamilyGroups_ResendInvitationToFamilyGroup_Response: CFamilyGroups_ResendInvitationToFamilyGroup_Response;
  CFamilyGroups_RespondToRequestedPurchase_Request: CFamilyGroups_RespondToRequestedPurchase_Request;
  CFamilyGroups_RespondToRequestedPurchase_Response: CFamilyGroups_RespondToRequestedPurchase_Response;
  CFamilyGroups_RollbackFamilyGroup_Request: CFamilyGroups_RollbackFamilyGroup_Request;
  CFamilyGroups_RollbackFamilyGroup_Response: CFamilyGroups_RollbackFamilyGroup_Response;
  CFamilyGroups_SetFamilyCooldownOverrides_Request: CFamilyGroups_SetFamilyCooldownOverrides_Request;
  CFamilyGroups_SetFamilyCooldownOverrides_Response: CFamilyGroups_SetFamilyCooldownOverrides_Response;
  CFamilyGroups_SetPreferredLender_Request: CFamilyGroups_SetPreferredLender_Request;
  CFamilyGroups_SetPreferredLender_Response: CFamilyGroups_SetPreferredLender_Response;
  CFamilyGroups_UndeleteFamilyGroup_Request: CFamilyGroups_UndeleteFamilyGroup_Request;
  CFamilyGroups_UndeleteFamilyGroup_Response: CFamilyGroups_UndeleteFamilyGroup_Response;
  CFamilyGroupsClient_GroupChanged_Notification: CFamilyGroupsClient_GroupChanged_Notification;
  CFamilyGroupsClient_InviteStatus_Notification: CFamilyGroupsClient_InviteStatus_Notification;
  CFamilyGroupsClient_NotifyRunningApps_Notification: CFamilyGroupsClient_NotifyRunningApps_Notification;
  CFileVerification_SignatureCheck_Request: CFileVerification_SignatureCheck_Request;
  CFileVerification_SignatureCheck_Response: CFileVerification_SignatureCheck_Response;
  CFileVerification_SteamServiceCheck_Request: CFileVerification_SteamServiceCheck_Request;
  CFileVerification_SteamServiceCheck_Response: CFileVerification_SteamServiceCheck_Response;
  CFovasVideo_ClientGetOPFSettings_Request: CFovasVideo_ClientGetOPFSettings_Request;
  CFovasVideo_ClientGetOPFSettings_Response: CFovasVideo_ClientGetOPFSettings_Response;
  CFrameEvent: CFrameEvent;
  CFrameStatAccumulatedValue: CFrameStatAccumulatedValue;
  CFrameStats: CFrameStats;
  CFrameStatsListMsg: CFrameStatsListMsg;
  CFriendMessages_AckMessage_Notification: CFriendMessages_AckMessage_Notification;
  CFriendMessages_DismissSessionNotice_Notification: CFriendMessages_DismissSessionNotice_Notification;
  CFriendMessages_GetPartnerSharedChatGroup_Request: CFriendMessages_GetPartnerSharedChatGroup_Request;
  CFriendMessages_GetPartnerSharedChatGroup_Response: CFriendMessages_GetPartnerSharedChatGroup_Response;
  CFriendMessages_GetRecentMessages_Request: CFriendMessages_GetRecentMessages_Request;
  CFriendMessages_GetRecentMessages_Response: CFriendMessages_GetRecentMessages_Response;
  CFriendMessages_IncomingMessage_Notification: CFriendMessages_IncomingMessage_Notification;
  CFriendMessages_IsInFriendsUIBeta_Request: CFriendMessages_IsInFriendsUIBeta_Request;
  CFriendMessages_IsInFriendsUIBeta_Response: CFriendMessages_IsInFriendsUIBeta_Response;
  CFriendMessages_MessageReaction_Notification: CFriendMessages_MessageReaction_Notification;
  CFriendMessages_ReportMessage_Request: CFriendMessages_ReportMessage_Request;
  CFriendMessages_ReportMessage_Response: CFriendMessages_ReportMessage_Response;
  CFriendMessages_ResolveReport_Request: CFriendMessages_ResolveReport_Request;
  CFriendMessages_ResolveReport_Response: CFriendMessages_ResolveReport_Response;
  CFriendMessages_SendMessage_Request: CFriendMessages_SendMessage_Request;
  CFriendMessages_SendMessage_Response: CFriendMessages_SendMessage_Response;
  CFriendMessages_SessionNotice_Notification: CFriendMessages_SessionNotice_Notification;
  CFriendMessages_UpdateMessageReaction_Request: CFriendMessages_UpdateMessageReaction_Request;
  CFriendMessages_UpdateMessageReaction_Response: CFriendMessages_UpdateMessageReaction_Response;
  CFriendsMessages_GetActiveMessageSessions_Request: CFriendsMessages_GetActiveMessageSessions_Request;
  CFriendsMessages_GetActiveMessageSessions_Response: CFriendsMessages_GetActiveMessageSessions_Response;
  CGameNetworking_AllocateFakeIP_Request: CGameNetworking_AllocateFakeIP_Request;
  CGameNetworking_AllocateFakeIP_Response: CGameNetworking_AllocateFakeIP_Response;
  CGameNetworking_ReleaseFakeIP_Notification: CGameNetworking_ReleaseFakeIP_Notification;
  CGameNetworkingUI_AppSummary: CGameNetworkingUI_AppSummary;
  CGameNetworkingUI_ConnectionState: CGameNetworkingUI_ConnectionState;
  CGameNetworkingUI_ConnectionSummary: CGameNetworkingUI_ConnectionSummary;
  CGameNetworkingUI_GlobalState: CGameNetworkingUI_GlobalState;
  CGameNetworkingUI_Message: CGameNetworkingUI_Message;
  CGameNotes_UploadImage_Request: CGameNotes_UploadImage_Request;
  CGameNotes_UploadImage_Response: CGameNotes_UploadImage_Response;
  CGameNotifications_CreateSession_Request: CGameNotifications_CreateSession_Request;
  CGameNotifications_CreateSession_Response: CGameNotifications_CreateSession_Response;
  CGameNotifications_DeleteSession_Request: CGameNotifications_DeleteSession_Request;
  CGameNotifications_DeleteSession_Response: CGameNotifications_DeleteSession_Response;
  CGameNotifications_EnumerateSessions_Request: CGameNotifications_EnumerateSessions_Request;
  CGameNotifications_EnumerateSessions_Response: CGameNotifications_EnumerateSessions_Response;
  CGameNotifications_GetSessionDetails_Request: CGameNotifications_GetSessionDetails_Request;
  CGameNotifications_GetSessionDetails_Response: CGameNotifications_GetSessionDetails_Response;
  CGameNotifications_LocalizedText: CGameNotifications_LocalizedText;
  CGameNotifications_OnNotificationsRequested_Notification: CGameNotifications_OnNotificationsRequested_Notification;
  CGameNotifications_OnUserStatusChanged_Notification: CGameNotifications_OnUserStatusChanged_Notification;
  CGameNotifications_Session: CGameNotifications_Session;
  CGameNotifications_UpdateNotificationSettings_Request: CGameNotifications_UpdateNotificationSettings_Request;
  CGameNotifications_UpdateNotificationSettings_Response: CGameNotifications_UpdateNotificationSettings_Response;
  CGameNotifications_UpdateSession_Request: CGameNotifications_UpdateSession_Request;
  CGameNotifications_UpdateSession_Response: CGameNotifications_UpdateSession_Response;
  CGameNotifications_UserStatus: CGameNotifications_UserStatus;
  CGameNotifications_Variable: CGameNotifications_Variable;
  CGameRecording_AudioSessionsChanged_Notification: CGameRecording_AudioSessionsChanged_Notification;
  CGameRecording_CleanupBackgroundRecordings_Request: CGameRecording_CleanupBackgroundRecordings_Request;
  CGameRecording_CleanupBackgroundRecordings_Response: CGameRecording_CleanupBackgroundRecordings_Response;
  CGameRecording_ClipCreated_Notification: CGameRecording_ClipCreated_Notification;
  CGameRecording_ClipDeleted_Notification: CGameRecording_ClipDeleted_Notification;
  CGameRecording_ClipSummary: CGameRecording_ClipSummary;
  CGameRecording_CreateShareClip_Request: CGameRecording_CreateShareClip_Request;
  CGameRecording_CreateShareClip_Response: CGameRecording_CreateShareClip_Response;
  CGameRecording_DeleteClip_Request: CGameRecording_DeleteClip_Request;
  CGameRecording_DeleteClip_Response: CGameRecording_DeleteClip_Response;
  CGameRecording_DeletePerGameSettings_Request: CGameRecording_DeletePerGameSettings_Request;
  CGameRecording_DeletePerGameSettings_Response: CGameRecording_DeletePerGameSettings_Response;
  CGameRecording_DeleteSharedClip_Request: CGameRecording_DeleteSharedClip_Request;
  CGameRecording_DeleteSharedClip_Response: CGameRecording_DeleteSharedClip_Response;
  CGameRecording_ExportClip_Request: CGameRecording_ExportClip_Request;
  CGameRecording_ExportClip_Response: CGameRecording_ExportClip_Response;
  CGameRecording_ExportClip_Settings: CGameRecording_ExportClip_Settings;
  CGameRecording_ExportClipPreview_Request: CGameRecording_ExportClipPreview_Request;
  CGameRecording_ExportClipPreview_Response: CGameRecording_ExportClipPreview_Response;
  CGameRecording_ExportProgress_Notification: CGameRecording_ExportProgress_Notification;
  CGameRecording_GetAndTrimPostGameHighlights_Request: CGameRecording_GetAndTrimPostGameHighlights_Request;
  CGameRecording_GetAndTrimPostGameHighlights_Response: CGameRecording_GetAndTrimPostGameHighlights_Response;
  CGameRecording_GetAppsWithBackgroundVideo_Request: CGameRecording_GetAppsWithBackgroundVideo_Request;
  CGameRecording_GetAppsWithBackgroundVideo_Response: CGameRecording_GetAppsWithBackgroundVideo_Response;
  CGameRecording_GetAvailableDiskSpace_Request: CGameRecording_GetAvailableDiskSpace_Request;
  CGameRecording_GetAvailableDiskSpace_Response: CGameRecording_GetAvailableDiskSpace_Response;
  CGameRecording_GetClips_Request: CGameRecording_GetClips_Request;
  CGameRecording_GetClips_Response: CGameRecording_GetClips_Response;
  CGameRecording_GetEnoughDiskSpace_Request: CGameRecording_GetEnoughDiskSpace_Request;
  CGameRecording_GetEnoughDiskSpace_Response: CGameRecording_GetEnoughDiskSpace_Response;
  CGameRecording_GetPerGameSettings_Request: CGameRecording_GetPerGameSettings_Request;
  CGameRecording_GetPerGameSettings_Response: CGameRecording_GetPerGameSettings_Response;
  CGameRecording_GetPlatformCapabilities_Request: CGameRecording_GetPlatformCapabilities_Request;
  CGameRecording_GetPlatformCapabilities_Response: CGameRecording_GetPlatformCapabilities_Response;
  CGameRecording_GetRecordingSize_Request: CGameRecording_GetRecordingSize_Request;
  CGameRecording_GetRecordingSize_Response: CGameRecording_GetRecordingSize_Response;
  CGameRecording_GetSingleSharedClip_Request: CGameRecording_GetSingleSharedClip_Request;
  CGameRecording_GetSingleSharedClip_Response: CGameRecording_GetSingleSharedClip_Response;
  CGameRecording_GetState_Request: CGameRecording_GetState_Request;
  CGameRecording_GetState_Response: CGameRecording_GetState_Response;
  CGameRecording_GetTags_Request: CGameRecording_GetTags_Request;
  CGameRecording_GetTags_Response: CGameRecording_GetTags_Response;
  CGameRecording_GetThumbnails_Request: CGameRecording_GetThumbnails_Request;
  CGameRecording_GetThumbnails_Response: CGameRecording_GetThumbnails_Response;
  CGameRecording_GetTimelinesForApp_Request: CGameRecording_GetTimelinesForApp_Request;
  CGameRecording_GetTimelinesForApp_Response: CGameRecording_GetTimelinesForApp_Response;
  CGameRecording_GetTimelinesForClip_Request: CGameRecording_GetTimelinesForClip_Request;
  CGameRecording_GetTimelinesForClip_Response: CGameRecording_GetTimelinesForClip_Response;
  CGameRecording_GetTotalDiskSpaceUsage_Request: CGameRecording_GetTotalDiskSpaceUsage_Request;
  CGameRecording_GetTotalDiskSpaceUsage_Response: CGameRecording_GetTotalDiskSpaceUsage_Response;
  CGameRecording_LowDiskSpace_Notification: CGameRecording_LowDiskSpace_Notification;
  CGameRecording_ManuallyDeleteRecordingsForApps_Request: CGameRecording_ManuallyDeleteRecordingsForApps_Request;
  CGameRecording_ManuallyDeleteRecordingsForApps_Response: CGameRecording_ManuallyDeleteRecordingsForApps_Response;
  CGameRecording_OpenOverlayToGamePhase_Notification: CGameRecording_OpenOverlayToGamePhase_Notification;
  CGameRecording_OpenOverlayToTimelineEvent_Notification: CGameRecording_OpenOverlayToTimelineEvent_Notification;
  CGameRecording_PerGameSettings: CGameRecording_PerGameSettings;
  CGameRecording_PhaseListChanged_Notification: CGameRecording_PhaseListChanged_Notification;
  CGameRecording_PostGameHighlightsChanged_Notification: CGameRecording_PostGameHighlightsChanged_Notification;
  CGameRecording_QueryPhases_Request: CGameRecording_QueryPhases_Request;
  CGameRecording_QueryPhases_Response: CGameRecording_QueryPhases_Response;
  CGameRecording_RecordingSessionChanged_Notification: CGameRecording_RecordingSessionChanged_Notification;
  CGameRecording_SaveClip_Request: CGameRecording_SaveClip_Request;
  CGameRecording_SaveClip_Response: CGameRecording_SaveClip_Response;
  CGameRecording_SetPerGameSettings_Request: CGameRecording_SetPerGameSettings_Request;
  CGameRecording_SetPerGameSettings_Response: CGameRecording_SetPerGameSettings_Response;
  CGameRecording_StartRecording_Request: CGameRecording_StartRecording_Request;
  CGameRecording_StartRecording_Response: CGameRecording_StartRecording_Response;
  CGameRecording_StateChanged_Notification: CGameRecording_StateChanged_Notification;
  CGameRecording_StopRecording_Request: CGameRecording_StopRecording_Request;
  CGameRecording_StopRecording_Response: CGameRecording_StopRecording_Response;
  CGameRecording_SwitchBackgroundRecordingGame_Request: CGameRecording_SwitchBackgroundRecordingGame_Request;
  CGameRecording_SwitchBackgroundRecordingGame_Response: CGameRecording_SwitchBackgroundRecordingGame_Response;
  CGameRecording_TakeScreenshot_Request: CGameRecording_TakeScreenshot_Request;
  CGameRecording_TakeScreenshot_Response: CGameRecording_TakeScreenshot_Response;
  CGameRecording_TimelineChanged_Notification: CGameRecording_TimelineChanged_Notification;
  CGameRecording_TimelineEntryChanged_Notification: CGameRecording_TimelineEntryChanged_Notification;
  CGameRecording_TimelineEntryRemoved_Notification: CGameRecording_TimelineEntryRemoved_Notification;
  CGameRecording_UploadClipToSteam_Request: CGameRecording_UploadClipToSteam_Request;
  CGameRecording_UploadClipToSteam_Response: CGameRecording_UploadClipToSteam_Response;
  CGameRecording_UploadProgress_Notification: CGameRecording_UploadProgress_Notification;
  CGameRecording_UserAddTimelineEntry_Request: CGameRecording_UserAddTimelineEntry_Request;
  CGameRecording_UserAddTimelineEntry_Response: CGameRecording_UserAddTimelineEntry_Response;
  CGameRecording_UserRemoveTimelineEntry_Request: CGameRecording_UserRemoveTimelineEntry_Request;
  CGameRecording_UserRemoveTimelineEntry_Response: CGameRecording_UserRemoveTimelineEntry_Response;
  CGameRecording_UserUpdateTimelineEntry_Request: CGameRecording_UserUpdateTimelineEntry_Request;
  CGameRecording_UserUpdateTimelineEntry_Response: CGameRecording_UserUpdateTimelineEntry_Response;
  CGameRecording_ZipClip_Request: CGameRecording_ZipClip_Request;
  CGameRecording_ZipClip_Response: CGameRecording_ZipClip_Response;
  CGameRecordingClip: CGameRecordingClip;
  CGameRecordingClipFile: CGameRecordingClipFile;
  CGameRecordingFile: CGameRecordingFile;
  CGameRecordingPhase: CGameRecordingPhase;
  CGameRecordingPostGameSummary: CGameRecordingPostGameSummary;
  CGameRecordingTag: CGameRecordingTag;
  CGameRecordingTagInstance: CGameRecordingTagInstance;
  CGameRecordingTimelineEvent: CGameRecordingTimelineEvent;
  CGameRecordingTimelineMetadata: CGameRecordingTimelineMetadata;
  CGamescope_GetState_Request: CGamescope_GetState_Request;
  CGamescope_GetState_Response: CGamescope_GetState_Response;
  CGamescope_ReArmMuraCalibration_Request: CGamescope_ReArmMuraCalibration_Request;
  CGamescope_ReArmMuraCalibration_Response: CGamescope_ReArmMuraCalibration_Response;
  CGamescope_SetBlurParams_Request: CGamescope_SetBlurParams_Request;
  CGamescope_SetBlurParams_Response: CGamescope_SetBlurParams_Response;
  CGamescope_SetDisplayPowerState_Request: CGamescope_SetDisplayPowerState_Request;
  CGamescope_SetDisplayPowerState_Response: CGamescope_SetDisplayPowerState_Response;
  CGamescope_StateChanged_Notification: CGamescope_StateChanged_Notification;
  CGameServers_FriendsQuery_Request: CGameServers_FriendsQuery_Request;
  CGameServers_FriendsQuery_Response: CGameServers_FriendsQuery_Response;
  CGameServers_GameServerQuery_Response: CGameServers_GameServerQuery_Response;
  CGameServers_GetServerIPsBySteamID_Request: CGameServers_GetServerIPsBySteamID_Request;
  CGameServers_GetServerSteamIDsByIP_Request: CGameServers_GetServerSteamIDsByIP_Request;
  CGameServers_IPsWithSteamIDs_Response: CGameServers_IPsWithSteamIDs_Response;
  CGameServers_MasterServerQuery_Request: CGameServers_MasterServerQuery_Request;
  CGameServers_MasterServerQuery_Response: CGameServers_MasterServerQuery_Response;
  CGameServers_QueryByFakeIP_Request: CGameServers_QueryByFakeIP_Request;
  CGameServers_QueryListedServer_Request: CGameServers_QueryListedServer_Request;
  CGameServers_ReportServerPingReply_Notification: CGameServers_ReportServerPingReply_Notification;
  CGameServers_RestrictPlayersToSteamClan_Request: CGameServers_RestrictPlayersToSteamClan_Request;
  CGameServers_RestrictPlayersToSteamClan_Response: CGameServers_RestrictPlayersToSteamClan_Response;
  CGetCursorImageMsg: CGetCursorImageMsg;
  CGetTouchConfigDataMsg: CGetTouchConfigDataMsg;
  CGetTouchIconDataMsg: CGetTouchIconDataMsg;
  CHardwarePackageDetails: CHardwarePackageDetails;
  CHardwareUpdate_CheckForUpdates_Request: CHardwareUpdate_CheckForUpdates_Request;
  CHardwareUpdate_CheckForUpdates_Response: CHardwareUpdate_CheckForUpdates_Response;
  CHardwareUpdate_EnumerateDevices_Request: CHardwareUpdate_EnumerateDevices_Request;
  CHardwareUpdate_EnumerateDevices_Response: CHardwareUpdate_EnumerateDevices_Response;
  CHardwareUpdate_GetState_Request: CHardwareUpdate_GetState_Request;
  CHardwareUpdate_GetState_Response: CHardwareUpdate_GetState_Response;
  CHardwareUpdate_PrepForUpdate_Request: CHardwareUpdate_PrepForUpdate_Request;
  CHardwareUpdate_PrepForUpdate_Response: CHardwareUpdate_PrepForUpdate_Response;
  CHardwareUpdate_StateChanged_Notification: CHardwareUpdate_StateChanged_Notification;
  CHardwareUpdate_Update_Request: CHardwareUpdate_Update_Request;
  CHardwareUpdate_Update_Response: CHardwareUpdate_Update_Response;
  CHardwareUpdate_UpdateProgress_Notification: CHardwareUpdate_UpdateProgress_Notification;
  CHardwareUpdate_UpdateStateChanged_Notification: CHardwareUpdate_UpdateStateChanged_Notification;
  ChatRoomClient_NotifyChatGroupUserStateChanged_Notification: ChatRoomClient_NotifyChatGroupUserStateChanged_Notification;
  ChatRoomClient_NotifyChatRoomDisconnect_Notification: ChatRoomClient_NotifyChatRoomDisconnect_Notification;
  CHIDDeviceInfo: CHIDDeviceInfo;
  CHIDDeviceInputReport: CHIDDeviceInputReport;
  CHideCursorMsg: CHideCursorMsg;
  CHIDMessageFromRemote: CHIDMessageFromRemote;
  CHIDMessageToRemote: CHIDMessageToRemote;
  CHistoryEntry: CHistoryEntry;
  CHTMLHeader: CHTMLHeader;
  CHTMLPageSecurityInfo: CHTMLPageSecurityInfo;
  CInputKeyDownMsg: CInputKeyDownMsg;
  CInputKeyUpMsg: CInputKeyUpMsg;
  CInputMouseDownMsg: CInputMouseDownMsg;
  CInputMouseMotionMsg: CInputMouseMotionMsg;
  CInputMouseUpMsg: CInputMouseUpMsg;
  CInputMouseWheelMsg: CInputMouseWheelMsg;
  CInputTextMsg: CInputTextMsg;
  CInputTouchFingerDownMsg: CInputTouchFingerDownMsg;
  CInputTouchFingerMotionMsg: CInputTouchFingerMotionMsg;
  CInputTouchFingerUpMsg: CInputTouchFingerUpMsg;
  CInventory_AddItem_Request: CInventory_AddItem_Request;
  CInventory_CombineItemStacks_Request: CInventory_CombineItemStacks_Request;
  CInventory_ConsumeItem_Request: CInventory_ConsumeItem_Request;
  CInventory_ConsumePlaytime_Request: CInventory_ConsumePlaytime_Request;
  CInventory_DevSetNextDrop_Request: CInventory_DevSetNextDrop_Request;
  CInventory_ExchangeItem_Request: CInventory_ExchangeItem_Request;
  CInventory_GetEligiblePromoItemDefIDs_Request: CInventory_GetEligiblePromoItemDefIDs_Request;
  CInventory_GetEligiblePromoItemDefIDs_Response: CInventory_GetEligiblePromoItemDefIDs_Response;
  CInventory_GetInventory_Request: CInventory_GetInventory_Request;
  CInventory_GetItemDefMeta_Request: CInventory_GetItemDefMeta_Request;
  CInventory_GetItemDefMeta_Response: CInventory_GetItemDefMeta_Response;
  CInventory_GetUserPurchaseInfo_Request: CInventory_GetUserPurchaseInfo_Request;
  CInventory_GetUserPurchaseInfo_Response: CInventory_GetUserPurchaseInfo_Response;
  CInventory_InspectItem_Request: CInventory_InspectItem_Request;
  CInventory_ModifyItems_Request: CInventory_ModifyItems_Request;
  CInventory_PurchaseFinalize_Request: CInventory_PurchaseFinalize_Request;
  CInventory_PurchaseInit_Request: CInventory_PurchaseInit_Request;
  CInventory_PurchaseInit_Response: CInventory_PurchaseInit_Response;
  CInventory_Response: CInventory_Response;
  CInventory_SplitItemStack_Request: CInventory_SplitItemStack_Request;
  CInventoryClient_NewItems_Notification: CInventoryClient_NewItems_Notification;
  CKeepAliveMsg: CKeepAliveMsg;
  CKeyEscrow_Request: CKeyEscrow_Request;
  CKeyEscrow_Response: CKeyEscrow_Response;
  CKeyEscrow_Ticket: CKeyEscrow_Ticket;
  CLEDManager_GetState_Request: CLEDManager_GetState_Request;
  CLEDManager_GetState_Response: CLEDManager_GetState_Response;
  CLEDManager_SetBrightness_Request: CLEDManager_SetBrightness_Request;
  CLEDManager_SetBrightness_Response: CLEDManager_SetBrightness_Response;
  CLEDManager_SetColor_Request: CLEDManager_SetColor_Request;
  CLEDManager_SetColor_Response: CLEDManager_SetColor_Response;
  CLEDManager_SetEffect_Request: CLEDManager_SetEffect_Request;
  CLEDManager_SetEffect_Response: CLEDManager_SetEffect_Response;
  CLEDManager_SetEnabled_Request: CLEDManager_SetEnabled_Request;
  CLEDManager_SetEnabled_Response: CLEDManager_SetEnabled_Response;
  CLEDManager_SetManagerMode_Request: CLEDManager_SetManagerMode_Request;
  CLEDManager_SetManagerMode_Response: CLEDManager_SetManagerMode_Response;
  CLEDManager_SetSpeed_Request: CLEDManager_SetSpeed_Request;
  CLEDManager_SetSpeed_Response: CLEDManager_SetSpeed_Response;
  CLEDManager_SetStartupBrightness_Request: CLEDManager_SetStartupBrightness_Request;
  CLEDManager_SetStartupBrightness_Response: CLEDManager_SetStartupBrightness_Response;
  CLEDManager_StateChanged_Notification: CLEDManager_StateChanged_Notification;
  ClientCloudFileUploadBlockDetails: ClientCloudFileUploadBlockDetails;
  CLocalizationToken: CLocalizationToken;
  CLogMsg: CLogMsg;
  CLogUploadMsg: CLogUploadMsg;
  CMarketingMessage_GetMarketingMessagesForApps_Request: CMarketingMessage_GetMarketingMessagesForApps_Request;
  CMarketingMessage_GetMarketingMessagesForApps_Response: CMarketingMessage_GetMarketingMessagesForApps_Response;
  CMarketingMessage_GetMarketingMessagesForPartner_Request: CMarketingMessage_GetMarketingMessagesForPartner_Request;
  CMarketingMessage_GetMarketingMessagesForPartner_Response: CMarketingMessage_GetMarketingMessagesForPartner_Response;
  CMarketingMessageClickedHourlyStats: CMarketingMessageClickedHourlyStats;
  CMarketingMessageHourlyStats: CMarketingMessageHourlyStats;
  CMarketingMessageProto: CMarketingMessageProto;
  CMarketingMessages_CreateMarketingMessage_Request: CMarketingMessages_CreateMarketingMessage_Request;
  CMarketingMessages_CreateMarketingMessage_Response: CMarketingMessages_CreateMarketingMessage_Response;
  CMarketingMessages_DeleteMarketingMessage_Request: CMarketingMessages_DeleteMarketingMessage_Request;
  CMarketingMessages_DeleteMarketingMessage_Response: CMarketingMessages_DeleteMarketingMessage_Response;
  CMarketingMessages_DoesUserHavePendingMarketingMessages_Request: CMarketingMessages_DoesUserHavePendingMarketingMessages_Request;
  CMarketingMessages_DoesUserHavePendingMarketingMessages_Response: CMarketingMessages_DoesUserHavePendingMarketingMessages_Response;
  CMarketingMessages_FindMarketingMessages_Request: CMarketingMessages_FindMarketingMessages_Request;
  CMarketingMessages_FindMarketingMessages_Response: CMarketingMessages_FindMarketingMessages_Response;
  CMarketingMessages_GetActiveMarketingMessages_Request: CMarketingMessages_GetActiveMarketingMessages_Request;
  CMarketingMessages_GetActiveMarketingMessages_Response: CMarketingMessages_GetActiveMarketingMessages_Response;
  CMarketingMessages_GetDisplayMarketingMessage_Request: CMarketingMessages_GetDisplayMarketingMessage_Request;
  CMarketingMessages_GetDisplayMarketingMessage_Response: CMarketingMessages_GetDisplayMarketingMessage_Response;
  CMarketingMessages_GetMarketingMessage_Request: CMarketingMessages_GetMarketingMessage_Request;
  CMarketingMessages_GetMarketingMessage_Response: CMarketingMessages_GetMarketingMessage_Response;
  CMarketingMessages_GetMarketingMessageClickedStats_Request: CMarketingMessages_GetMarketingMessageClickedStats_Request;
  CMarketingMessages_GetMarketingMessageClickedStats_Response: CMarketingMessages_GetMarketingMessageClickedStats_Response;
  CMarketingMessages_GetMarketingMessagesForUser_Request: CMarketingMessages_GetMarketingMessagesForUser_Request;
  CMarketingMessages_GetMarketingMessagesForUser_Response: CMarketingMessages_GetMarketingMessagesForUser_Response;
  CMarketingMessages_GetMarketingMessagesViewerRangeStats_Request: CMarketingMessages_GetMarketingMessagesViewerRangeStats_Request;
  CMarketingMessages_GetMarketingMessagesViewerRangeStats_Response: CMarketingMessages_GetMarketingMessagesViewerRangeStats_Response;
  CMarketingMessages_GetMarketingMessageViewerStats_Request: CMarketingMessages_GetMarketingMessageViewerStats_Request;
  CMarketingMessages_GetMarketingMessageViewerStats_Response: CMarketingMessages_GetMarketingMessageViewerStats_Response;
  CMarketingMessages_GetPartnerMessagePreview_Request: CMarketingMessages_GetPartnerMessagePreview_Request;
  CMarketingMessages_GetPartnerMessagePreview_Response: CMarketingMessages_GetPartnerMessagePreview_Response;
  CMarketingMessages_GetPartnerReadyToPublishMessages_Request: CMarketingMessages_GetPartnerReadyToPublishMessages_Request;
  CMarketingMessages_GetPartnerReadyToPublishMessages_Response: CMarketingMessages_GetPartnerReadyToPublishMessages_Response;
  CMarketingMessages_GetPastMarketingMessages_Request: CMarketingMessages_GetPastMarketingMessages_Request;
  CMarketingMessages_GetPastMarketingMessages_Response: CMarketingMessages_GetPastMarketingMessages_Response;
  CMarketingMessages_MarkMessageClicked_Notification: CMarketingMessages_MarkMessageClicked_Notification;
  CMarketingMessages_MarkMessageSeen_Notification: CMarketingMessages_MarkMessageSeen_Notification;
  CMarketingMessages_PartnerPublishMessage_Request: CMarketingMessages_PartnerPublishMessage_Request;
  CMarketingMessages_PartnerPublishMessage_Response: CMarketingMessages_PartnerPublishMessage_Response;
  CMarketingMessages_UpdateMarketingMessage_Request: CMarketingMessages_UpdateMarketingMessage_Request;
  CMarketingMessages_UpdateMarketingMessage_Response: CMarketingMessages_UpdateMarketingMessage_Response;
  CMsgAchievementChange: CMsgAchievementChange;
  CMsgAckPIDShuttingDown: CMsgAckPIDShuttingDown;
  CMsgAckScreenDPI: CMsgAckScreenDPI;
  CMsgAckSharedPaintBuffers: CMsgAckSharedPaintBuffers;
  CMsgAddHeader: CMsgAddHeader;
  CMsgAMUnlockH264: CMsgAMUnlockH264;
  CMsgAMUnlockH264Response: CMsgAMUnlockH264Response;
  CMsgAppRights: CMsgAppRights;
  CMsgAuthedSteamDomains: CMsgAuthedSteamDomains;
  CMsgAuthTicket: CMsgAuthTicket;
  CMsgAvailableHardwareUpdate: CMsgAvailableHardwareUpdate;
  CMsgBadgeCraftedNotification: CMsgBadgeCraftedNotification;
  CMsgBlockedRequest: CMsgBlockedRequest;
  CMsgBluetoothDevicesData: CMsgBluetoothDevicesData;
  CMsgBluetoothManagerAdapterDetails: CMsgBluetoothManagerAdapterDetails;
  CMsgBluetoothManagerAdapterInfo: CMsgBluetoothManagerAdapterInfo;
  CMsgBluetoothManagerDeviceDetails: CMsgBluetoothManagerDeviceDetails;
  CMsgBluetoothManagerDeviceInfo: CMsgBluetoothManagerDeviceInfo;
  CMsgBringWindowToFront: CMsgBringWindowToFront;
  CMsgBrowserCreate: CMsgBrowserCreate;
  CMsgBrowserCreateResponse: CMsgBrowserCreateResponse;
  CMsgBrowserErrorStrings: CMsgBrowserErrorStrings;
  CMsgBrowserFocusChanged: CMsgBrowserFocusChanged;
  CMsgBrowserPosition: CMsgBrowserPosition;
  CMsgBrowserReady: CMsgBrowserReady;
  CMsgBrowserRemove: CMsgBrowserRemove;
  CMsgBrowserResized: CMsgBrowserResized;
  CMsgBrowserSetMinSize: CMsgBrowserSetMinSize;
  CMsgBrowserSetName: CMsgBrowserSetName;
  CMsgBrowserSize: CMsgBrowserSize;
  CMsgBrowserViewPostMessageToParentRequest: CMsgBrowserViewPostMessageToParentRequest;
  CMsgBuildID: CMsgBuildID;
  CMsgCanGoBackAndForward: CMsgCanGoBackAndForward;
  CMsgCellList: CMsgCellList;
  CMsgChildProcessQueryEnumerateHostAppsLinux: CMsgChildProcessQueryEnumerateHostAppsLinux;
  CMsgChildProcessQueryGetHostAppLinux: CMsgChildProcessQueryGetHostAppLinux;
  CMsgChildProcessQueryGpuTopology: CMsgChildProcessQueryGpuTopology;
  CMsgChildProcessQueryResponse: CMsgChildProcessQueryResponse;
  CMsgClearAllBrowsingData: CMsgClearAllBrowsingData;
  CMsgClearAllCookies: CMsgClearAllCookies;
  CMsgClearHistory: CMsgClearHistory;
  CMsgClientAccountInfo: CMsgClientAccountInfo;
  CMsgClientActivateOEMLicense: CMsgClientActivateOEMLicense;
  CMsgClientAddFriend: CMsgClientAddFriend;
  CMsgClientAddFriendResponse: CMsgClientAddFriendResponse;
  CMsgClientAddFriendToGroup: CMsgClientAddFriendToGroup;
  CMsgClientAddFriendToGroupResponse: CMsgClientAddFriendToGroupResponse;
  CMsgClientAMGetClanOfficers: CMsgClientAMGetClanOfficers;
  CMsgClientAMGetClanOfficersResponse: CMsgClientAMGetClanOfficersResponse;
  CMsgClientAMGetPersonaNameHistory: CMsgClientAMGetPersonaNameHistory;
  CMsgClientAMGetPersonaNameHistoryResponse: CMsgClientAMGetPersonaNameHistoryResponse;
  CMsgClientAppInfoChanges: CMsgClientAppInfoChanges;
  CMsgClientAppInfoRequest: CMsgClientAppInfoRequest;
  CMsgClientAppInfoUpdate: CMsgClientAppInfoUpdate;
  CMsgClientAuthList: CMsgClientAuthList;
  CMsgClientAuthListAck: CMsgClientAuthListAck;
  CMsgClientAuthorizeLocalDevice: CMsgClientAuthorizeLocalDevice;
  CMsgClientAuthorizeLocalDeviceNotification: CMsgClientAuthorizeLocalDeviceNotification;
  CMsgClientAuthorizeLocalDeviceRequest: CMsgClientAuthorizeLocalDeviceRequest;
  CMsgClientChallengeRequest: CMsgClientChallengeRequest;
  CMsgClientChallengeResponse: CMsgClientChallengeResponse;
  CMsgClientChangeStatus: CMsgClientChangeStatus;
  CMsgClientChatGetFriendMessageHistory: CMsgClientChatGetFriendMessageHistory;
  CMsgClientChatGetFriendMessageHistoryForOfflineMessages: CMsgClientChatGetFriendMessageHistoryForOfflineMessages;
  CMsgClientChatGetFriendMessageHistoryResponse: CMsgClientChatGetFriendMessageHistoryResponse;
  CMsgClientChatInvite: CMsgClientChatInvite;
  CMsgClientCheckAppBetaPassword: CMsgClientCheckAppBetaPassword;
  CMsgClientCheckAppBetaPasswordResponse: CMsgClientCheckAppBetaPasswordResponse;
  CMsgClientCheckFileSignature: CMsgClientCheckFileSignature;
  CMsgClientCheckFileSignatureResponse: CMsgClientCheckFileSignatureResponse;
  CMsgClientClanState: CMsgClientClanState;
  CMsgClientCommentNotifications: CMsgClientCommentNotifications;
  CMsgClientConnectionStats: CMsgClientConnectionStats;
  CMsgClientCreateFriendsGroup: CMsgClientCreateFriendsGroup;
  CMsgClientCreateFriendsGroupResponse: CMsgClientCreateFriendsGroupResponse;
  CMsgClientDeauthorizeDevice: CMsgClientDeauthorizeDevice;
  CMsgClientDeauthorizeDeviceRequest: CMsgClientDeauthorizeDeviceRequest;
  CMsgClientDeleteFriendsGroup: CMsgClientDeleteFriendsGroup;
  CMsgClientDeleteFriendsGroupResponse: CMsgClientDeleteFriendsGroupResponse;
  CMsgClientDeregisterWithServer: CMsgClientDeregisterWithServer;
  CMsgClientDPCheckSpecialSurvey: CMsgClientDPCheckSpecialSurvey;
  CMsgClientDPCheckSpecialSurveyResponse: CMsgClientDPCheckSpecialSurveyResponse;
  CMsgClientDPSendSpecialSurveyResponse: CMsgClientDPSendSpecialSurveyResponse;
  CMsgClientDPSendSpecialSurveyResponseReply: CMsgClientDPSendSpecialSurveyResponseReply;
  CMsgClientEmailAddrInfo: CMsgClientEmailAddrInfo;
  CMsgClientEmoticonList: CMsgClientEmoticonList;
  CMsgClientEnableOrDisableDownloads: CMsgClientEnableOrDisableDownloads;
  CMsgClientEnableOrDisableDownloadsResponse: CMsgClientEnableOrDisableDownloadsResponse;
  CMsgClientFriendMsg: CMsgClientFriendMsg;
  CMsgClientFriendMsgIncoming: CMsgClientFriendMsgIncoming;
  CMsgClientFriendProfileInfo: CMsgClientFriendProfileInfo;
  CMsgClientFriendProfileInfoResponse: CMsgClientFriendProfileInfoResponse;
  CMsgClientFriendsGroupsList: CMsgClientFriendsGroupsList;
  CMsgClientFriendsList: CMsgClientFriendsList;
  CMsgClientFriendUserStatusPublished: CMsgClientFriendUserStatusPublished;
  CMsgClientFSGetFriendsSteamLevels: CMsgClientFSGetFriendsSteamLevels;
  CMsgClientFSGetFriendsSteamLevelsResponse: CMsgClientFSGetFriendsSteamLevelsResponse;
  CMsgClientGameConnectTokens: CMsgClientGameConnectTokens;
  CMsgClientGamesPlayed: CMsgClientGamesPlayed;
  CMsgClientGetAppOwnershipTicket: CMsgClientGetAppOwnershipTicket;
  CMsgClientGetAppOwnershipTicketResponse: CMsgClientGetAppOwnershipTicketResponse;
  CMsgClientGetAuthorizedDevices: CMsgClientGetAuthorizedDevices;
  CMsgClientGetAuthorizedDevicesResponse: CMsgClientGetAuthorizedDevicesResponse;
  CMsgClientGetClanActivityCounts: CMsgClientGetClanActivityCounts;
  CMsgClientGetClanActivityCountsResponse: CMsgClientGetClanActivityCountsResponse;
  CMsgClientGetClientAppList: CMsgClientGetClientAppList;
  CMsgClientGetClientAppListResponse: CMsgClientGetClientAppListResponse;
  CMsgClientGetClientDetails: CMsgClientGetClientDetails;
  CMsgClientGetClientDetailsResponse: CMsgClientGetClientDetailsResponse;
  CMsgClientGetDepotDecryptionKey: CMsgClientGetDepotDecryptionKey;
  CMsgClientGetDepotDecryptionKeyResponse: CMsgClientGetDepotDecryptionKeyResponse;
  CMsgClientGetEmoticonList: CMsgClientGetEmoticonList;
  CMsgClientGetPeerContentInfo: CMsgClientGetPeerContentInfo;
  CMsgClientGetPeerContentInfoResponse: CMsgClientGetPeerContentInfoResponse;
  CMsgClientGetUserStats: CMsgClientGetUserStats;
  CMsgClientGetUserStatsResponse: CMsgClientGetUserStatsResponse;
  CMsgClientGMSServerQuery: CMsgClientGMSServerQuery;
  CMsgClientHeartBeat: CMsgClientHeartBeat;
  CMsgClientHello: CMsgClientHello;
  CMsgClientHideFriend: CMsgClientHideFriend;
  CMsgClientInstallClientApp: CMsgClientInstallClientApp;
  CMsgClientInstallClientAppResponse: CMsgClientInstallClientAppResponse;
  CMsgClientInviteToGame: CMsgClientInviteToGame;
  CMsgClientIsLimitedAccount: CMsgClientIsLimitedAccount;
  CMsgClientItemAnnouncements: CMsgClientItemAnnouncements;
  CMsgClientKickPlayingSession: CMsgClientKickPlayingSession;
  CMsgClientLANP2PRequestChunks: CMsgClientLANP2PRequestChunks;
  CMsgClientLANP2PRequestChunksResponse: CMsgClientLANP2PRequestChunksResponse;
  CMsgClientLaunchClientApp: CMsgClientLaunchClientApp;
  CMsgClientLaunchClientAppResponse: CMsgClientLaunchClientAppResponse;
  CMsgClientLBSFindOrCreateLB: CMsgClientLBSFindOrCreateLB;
  CMsgClientLBSFindOrCreateLBResponse: CMsgClientLBSFindOrCreateLBResponse;
  CMsgClientLBSGetLBEntries: CMsgClientLBSGetLBEntries;
  CMsgClientLBSGetLBEntriesResponse: CMsgClientLBSGetLBEntriesResponse;
  CMsgClientLBSSetScore: CMsgClientLBSSetScore;
  CMsgClientLBSSetScoreResponse: CMsgClientLBSSetScoreResponse;
  CMsgClientLBSSetUGC: CMsgClientLBSSetUGC;
  CMsgClientLBSSetUGCResponse: CMsgClientLBSSetUGCResponse;
  CMsgClientLicenseList: CMsgClientLicenseList;
  CMsgClientLoggedOff: CMsgClientLoggedOff;
  CMsgClientLogOff: CMsgClientLogOff;
  CMsgClientLogon: CMsgClientLogon;
  CMsgClientLogOnResponse: CMsgClientLogOnResponse;
  CMsgClientManageFriendsGroup: CMsgClientManageFriendsGroup;
  CMsgClientManageFriendsGroupResponse: CMsgClientManageFriendsGroupResponse;
  CMsgClientMMSCreateLobby: CMsgClientMMSCreateLobby;
  CMsgClientMMSCreateLobbyResponse: CMsgClientMMSCreateLobbyResponse;
  CMsgClientMMSGetLobbyData: CMsgClientMMSGetLobbyData;
  CMsgClientMMSGetLobbyList: CMsgClientMMSGetLobbyList;
  CMsgClientMMSGetLobbyListResponse: CMsgClientMMSGetLobbyListResponse;
  CMsgClientMMSGetLobbyStatus: CMsgClientMMSGetLobbyStatus;
  CMsgClientMMSGetLobbyStatusResponse: CMsgClientMMSGetLobbyStatusResponse;
  CMsgClientMMSInviteToLobby: CMsgClientMMSInviteToLobby;
  CMsgClientMMSJoinLobby: CMsgClientMMSJoinLobby;
  CMsgClientMMSJoinLobbyResponse: CMsgClientMMSJoinLobbyResponse;
  CMsgClientMMSLeaveLobby: CMsgClientMMSLeaveLobby;
  CMsgClientMMSLeaveLobbyResponse: CMsgClientMMSLeaveLobbyResponse;
  CMsgClientMMSLobbyChatMsg: CMsgClientMMSLobbyChatMsg;
  CMsgClientMMSLobbyData: CMsgClientMMSLobbyData;
  CMsgClientMMSLobbyGameServerSet: CMsgClientMMSLobbyGameServerSet;
  CMsgClientMMSSendLobbyChatMsg: CMsgClientMMSSendLobbyChatMsg;
  CMsgClientMMSSetLobbyData: CMsgClientMMSSetLobbyData;
  CMsgClientMMSSetLobbyDataResponse: CMsgClientMMSSetLobbyDataResponse;
  CMsgClientMMSSetLobbyGameServer: CMsgClientMMSSetLobbyGameServer;
  CMsgClientMMSSetLobbyLinked: CMsgClientMMSSetLobbyLinked;
  CMsgClientMMSSetLobbyOwner: CMsgClientMMSSetLobbyOwner;
  CMsgClientMMSSetLobbyOwnerResponse: CMsgClientMMSSetLobbyOwnerResponse;
  CMsgClientMMSSetRatelimitPolicyOnClient: CMsgClientMMSSetRatelimitPolicyOnClient;
  CMsgClientMMSUserJoinedLobby: CMsgClientMMSUserJoinedLobby;
  CMsgClientMMSUserLeftLobby: CMsgClientMMSUserLeftLobby;
  CMsgClientNetworkingCertReply: CMsgClientNetworkingCertReply;
  CMsgClientNetworkingCertRequest: CMsgClientNetworkingCertRequest;
  CMsgClientNetworkingMobileCertReply: CMsgClientNetworkingMobileCertReply;
  CMsgClientNetworkingMobileCertRequest: CMsgClientNetworkingMobileCertRequest;
  CMsgClientNewLoginKey: CMsgClientNewLoginKey;
  CMsgClientNewLoginKeyAccepted: CMsgClientNewLoginKeyAccepted;
  CMsgClientOfflineMessageNotification: CMsgClientOfflineMessageNotification;
  CMsgClientOGSReportBug: CMsgClientOGSReportBug;
  CMsgClientOGSReportString: CMsgClientOGSReportString;
  CMsgClientP2PConnectionFailInfo: CMsgClientP2PConnectionFailInfo;
  CMsgClientP2PConnectionInfo: CMsgClientP2PConnectionInfo;
  CMsgClientPeerChunkRequest: CMsgClientPeerChunkRequest;
  CMsgClientPeerChunkResponse: CMsgClientPeerChunkResponse;
  CMsgClientPendingGameLaunch: CMsgClientPendingGameLaunch;
  CMsgClientPendingGameLaunchResponse: CMsgClientPendingGameLaunchResponse;
  CMsgClientPersonaState: CMsgClientPersonaState;
  CMsgClientPICSAccessTokenRequest: CMsgClientPICSAccessTokenRequest;
  CMsgClientPICSAccessTokenResponse: CMsgClientPICSAccessTokenResponse;
  CMsgClientPICSChangesSinceRequest: CMsgClientPICSChangesSinceRequest;
  CMsgClientPICSChangesSinceResponse: CMsgClientPICSChangesSinceResponse;
  CMsgClientPICSPrivateBetaRequest: CMsgClientPICSPrivateBetaRequest;
  CMsgClientPICSPrivateBetaResponse: CMsgClientPICSPrivateBetaResponse;
  CMsgClientPICSProductInfoRequest: CMsgClientPICSProductInfoRequest;
  CMsgClientPICSProductInfoResponse: CMsgClientPICSProductInfoResponse;
  CMsgClientPlayerNicknameList: CMsgClientPlayerNicknameList;
  CMsgClientPlayingSessionState: CMsgClientPlayingSessionState;
  CMsgClientPurchaseResponse: CMsgClientPurchaseResponse;
  CMsgClientPurchaseWithMachineID: CMsgClientPurchaseWithMachineID;
  CMsgClientRedeemGuestPass: CMsgClientRedeemGuestPass;
  CMsgClientRedeemGuestPassResponse: CMsgClientRedeemGuestPassResponse;
  CMsgClientRegisterAuthTicketWithCM: CMsgClientRegisterAuthTicketWithCM;
  CMsgClientRegisterKey: CMsgClientRegisterKey;
  CMsgClientRegisterOEMMachine: CMsgClientRegisterOEMMachine;
  CMsgClientRegisterOEMMachineResponse: CMsgClientRegisterOEMMachineResponse;
  CMsgClientRemoveFriend: CMsgClientRemoveFriend;
  CMsgClientRemoveFriendFromGroup: CMsgClientRemoveFriendFromGroup;
  CMsgClientRemoveFriendFromGroupResponse: CMsgClientRemoveFriendFromGroupResponse;
  CMsgClientReportOverlayDetourFailure: CMsgClientReportOverlayDetourFailure;
  CMsgClientRequestCommentNotifications: CMsgClientRequestCommentNotifications;
  CMsgClientRequestedClientStats: CMsgClientRequestedClientStats;
  CMsgClientRequestEncryptedAppTicket: CMsgClientRequestEncryptedAppTicket;
  CMsgClientRequestEncryptedAppTicketResponse: CMsgClientRequestEncryptedAppTicketResponse;
  CMsgClientRequestForgottenPasswordEmail: CMsgClientRequestForgottenPasswordEmail;
  CMsgClientRequestForgottenPasswordEmailResponse: CMsgClientRequestForgottenPasswordEmailResponse;
  CMsgClientRequestFreeLicense: CMsgClientRequestFreeLicense;
  CMsgClientRequestFreeLicenseResponse: CMsgClientRequestFreeLicenseResponse;
  CMsgClientRequestFriendData: CMsgClientRequestFriendData;
  CMsgClientRequestItemAnnouncements: CMsgClientRequestItemAnnouncements;
  CMsgClientRequestOfflineMessageCount: CMsgClientRequestOfflineMessageCount;
  CMsgClientRequestWebAPIAuthenticateUserNonce: CMsgClientRequestWebAPIAuthenticateUserNonce;
  CMsgClientRequestWebAPIAuthenticateUserNonceResponse: CMsgClientRequestWebAPIAuthenticateUserNonceResponse;
  CMsgClientRichPresenceInfo: CMsgClientRichPresenceInfo;
  CMsgClientRichPresenceRequest: CMsgClientRichPresenceRequest;
  CMsgClientRichPresenceUpload: CMsgClientRichPresenceUpload;
  CMsgClientScreenshotsChanged: CMsgClientScreenshotsChanged;
  CMsgClientSecret: CMsgClientSecret;
  CMsgClientSentLogs: CMsgClientSentLogs;
  CMsgClientServersAvailable: CMsgClientServersAvailable;
  CMsgClientServerTimestampRequest: CMsgClientServerTimestampRequest;
  CMsgClientServerTimestampResponse: CMsgClientServerTimestampResponse;
  CMsgClientServiceCall: CMsgClientServiceCall;
  CMsgClientServiceCallResponse: CMsgClientServiceCallResponse;
  CMsgClientServiceMethodLegacy: CMsgClientServiceMethodLegacy;
  CMsgClientServiceMethodLegacyResponse: CMsgClientServiceMethodLegacyResponse;
  CMsgClientServiceModule: CMsgClientServiceModule;
  CMsgClientSessionToken: CMsgClientSessionToken;
  CMsgClientSetClientAppUpdateState: CMsgClientSetClientAppUpdateState;
  CMsgClientSetClientAppUpdateStateResponse: CMsgClientSetClientAppUpdateStateResponse;
  CMsgClientSetPlayerNickname: CMsgClientSetPlayerNickname;
  CMsgClientSetPlayerNicknameResponse: CMsgClientSetPlayerNicknameResponse;
  CMsgClientSettings: CMsgClientSettings;
  CMsgClientShaderHitCache: CMsgClientShaderHitCache;
  CMsgClientShaderHitCacheEntry: CMsgClientShaderHitCacheEntry;
  CMsgClientSharedLibraryLockStatus: CMsgClientSharedLibraryLockStatus;
  CMsgClientSharedLibraryStopPlaying: CMsgClientSharedLibraryStopPlaying;
  CMsgClientSiteInfo: CMsgClientSiteInfo;
  CMsgClientSiteLicenseCheckout: CMsgClientSiteLicenseCheckout;
  CMsgClientSiteLicenseCheckoutResponse: CMsgClientSiteLicenseCheckoutResponse;
  CMsgClientSiteLicenseGetAvailableSeats: CMsgClientSiteLicenseGetAvailableSeats;
  CMsgClientSiteLicenseGetAvailableSeatsResponse: CMsgClientSiteLicenseGetAvailableSeatsResponse;
  CMsgClientSiteLicenseGetContentCacheInfo: CMsgClientSiteLicenseGetContentCacheInfo;
  CMsgClientSiteLicenseGetContentCacheInfoResponse: CMsgClientSiteLicenseGetContentCacheInfoResponse;
  CMsgClientStartPeerContentServer: CMsgClientStartPeerContentServer;
  CMsgClientStartPeerContentServerResponse: CMsgClientStartPeerContentServerResponse;
  CMsgClientStat2: CMsgClientStat2;
  CMsgClientStatsUpdated: CMsgClientStatsUpdated;
  CMsgClientStoreUserStats2: CMsgClientStoreUserStats2;
  CMsgClientStoreUserStatsResponse: CMsgClientStoreUserStatsResponse;
  CMsgClientTicketAuthComplete: CMsgClientTicketAuthComplete;
  CMsgClientUCMAddScreenshot: CMsgClientUCMAddScreenshot;
  CMsgClientUCMAddScreenshotResponse: CMsgClientUCMAddScreenshotResponse;
  CMsgClientUCMDeletePublishedFile: CMsgClientUCMDeletePublishedFile;
  CMsgClientUCMDeletePublishedFileResponse: CMsgClientUCMDeletePublishedFileResponse;
  CMsgClientUCMDeleteScreenshot: CMsgClientUCMDeleteScreenshot;
  CMsgClientUCMDeleteScreenshotResponse: CMsgClientUCMDeleteScreenshotResponse;
  CMsgClientUCMEnumeratePublishedFilesByUserAction: CMsgClientUCMEnumeratePublishedFilesByUserAction;
  CMsgClientUCMEnumeratePublishedFilesByUserActionResponse: CMsgClientUCMEnumeratePublishedFilesByUserActionResponse;
  CMsgClientUCMEnumerateUserSubscribedFilesWithUpdates: CMsgClientUCMEnumerateUserSubscribedFilesWithUpdates;
  CMsgClientUCMEnumerateUserSubscribedFilesWithUpdatesResponse: CMsgClientUCMEnumerateUserSubscribedFilesWithUpdatesResponse;
  CMsgClientUCMPublishedFileUpdated: CMsgClientUCMPublishedFileUpdated;
  CMsgClientUCMPublishFile: CMsgClientUCMPublishFile;
  CMsgClientUCMPublishFileResponse: CMsgClientUCMPublishFileResponse;
  CMsgClientUCMSetUserPublishedFileAction: CMsgClientUCMSetUserPublishedFileAction;
  CMsgClientUCMSetUserPublishedFileActionResponse: CMsgClientUCMSetUserPublishedFileActionResponse;
  CMsgClientUCMUpdatePublishedFile: CMsgClientUCMUpdatePublishedFile;
  CMsgClientUCMUpdatePublishedFileResponse: CMsgClientUCMUpdatePublishedFileResponse;
  CMsgClientUDSP2PSessionEnded: CMsgClientUDSP2PSessionEnded;
  CMsgClientUDSP2PSessionStarted: CMsgClientUDSP2PSessionStarted;
  CMsgClientUGSGetGlobalStats: CMsgClientUGSGetGlobalStats;
  CMsgClientUGSGetGlobalStatsResponse: CMsgClientUGSGetGlobalStatsResponse;
  CMsgClientUIMode: CMsgClientUIMode;
  CMsgClientUninstallClientApp: CMsgClientUninstallClientApp;
  CMsgClientUninstallClientAppResponse: CMsgClientUninstallClientAppResponse;
  CMsgClientUpdateUserGameInfo: CMsgClientUpdateUserGameInfo;
  CMsgClientUseLocalDeviceAuthorizations: CMsgClientUseLocalDeviceAuthorizations;
  CMsgClientUserNotifications: CMsgClientUserNotifications;
  CMsgClientVanityURLChangedNotification: CMsgClientVanityURLChangedNotification;
  CMsgClientVoiceCallPreAuthorize: CMsgClientVoiceCallPreAuthorize;
  CMsgClientVoiceCallPreAuthorizeResponse: CMsgClientVoiceCallPreAuthorizeResponse;
  CMsgClientWalletInfoUpdate: CMsgClientWalletInfoUpdate;
  CMsgClientWorkshopItemChangesRequest: CMsgClientWorkshopItemChangesRequest;
  CMsgClientWorkshopItemChangesResponse: CMsgClientWorkshopItemChangesResponse;
  CMsgClose: CMsgClose;
  CMsgCloseDevTools: CMsgCloseDevTools;
  CMsgCloudPendingRemoteOperations: CMsgCloudPendingRemoteOperations;
  CMsgComboNeedsPaint: CMsgComboNeedsPaint;
  CMsgCompatManagerAlias: CMsgCompatManagerAlias;
  CMsgCompatManagerTool: CMsgCompatManagerTool;
  CMsgCopy: CMsgCopy;
  CMsgCREGetUserPublishedItemVoteDetails: CMsgCREGetUserPublishedItemVoteDetails;
  CMsgCREGetUserPublishedItemVoteDetailsResponse: CMsgCREGetUserPublishedItemVoteDetailsResponse;
  CMsgCREItemVoteSummary: CMsgCREItemVoteSummary;
  CMsgCREItemVoteSummaryResponse: CMsgCREItemVoteSummaryResponse;
  CMsgCREUpdateUserPublishedItemVote: CMsgCREUpdateUserPublishedItemVote;
  CMsgCREUpdateUserPublishedItemVoteResponse: CMsgCREUpdateUserPublishedItemVoteResponse;
  CMsgCtrlTabPressed: CMsgCtrlTabPressed;
  CMsgDisableBackgroundThrottling: CMsgDisableBackgroundThrottling;
  CMsgDisableF5: CMsgDisableF5;
  CMsgDisplayInfo: CMsgDisplayInfo;
  CMsgDPGetNumberOfCurrentPlayers: CMsgDPGetNumberOfCurrentPlayers;
  CMsgDPGetNumberOfCurrentPlayersResponse: CMsgDPGetNumberOfCurrentPlayersResponse;
  CMsgDraggableRegionsChanged: CMsgDraggableRegionsChanged;
  CMsgDRMDownloadRequestWithCrashData: CMsgDRMDownloadRequestWithCrashData;
  CMsgDRMDownloadResponse: CMsgDRMDownloadResponse;
  CMsgDRMFinalResult: CMsgDRMFinalResult;
  CMsgExecuteJavaScript: CMsgExecuteJavaScript;
  CMsgExitFullScreen: CMsgExitFullScreen;
  CMsgFactoryResetState: CMsgFactoryResetState;
  CMsgFavIconURLChanged: CMsgFavIconURLChanged;
  CMsgFileLoadDialog: CMsgFileLoadDialog;
  CMsgFileLoadDialogResponse: CMsgFileLoadDialogResponse;
  CMsgFind: CMsgFind;
  CMsgFinishedRequest: CMsgFinishedRequest;
  CMsgFSEnumerateFollowingList: CMsgFSEnumerateFollowingList;
  CMsgFSEnumerateFollowingListResponse: CMsgFSEnumerateFollowingListResponse;
  CMsgFSGetFollowerCount: CMsgFSGetFollowerCount;
  CMsgFSGetFollowerCountResponse: CMsgFSGetFollowerCountResponse;
  CMsgFSGetIsFollowing: CMsgFSGetIsFollowing;
  CMsgFSGetIsFollowingResponse: CMsgFSGetIsFollowingResponse;
  CMsgFullRepaint: CMsgFullRepaint;
  CMsgGamescopeState: CMsgGamescopeState;
  CMsgGameServerData: CMsgGameServerData;
  CMsgGameServerOutOfDate: CMsgGameServerOutOfDate;
  CMsgGameServerPingQueryData: CMsgGameServerPingQueryData;
  CMsgGameServerPlayersQueryData: CMsgGameServerPlayersQueryData;
  CMsgGameServerPolicyUpdate: CMsgGameServerPolicyUpdate;
  CMsgGameServerRemove: CMsgGameServerRemove;
  CMsgGameServerRulesQueryData: CMsgGameServerRulesQueryData;
  CMsgGCClient: CMsgGCClient;
  CMsgGCRoutingProtoBufHeader: CMsgGCRoutingProtoBufHeader;
  CMsgGenerateSystemReportReply: CMsgGenerateSystemReportReply;
  CMsgGetCookiesForURL: CMsgGetCookiesForURL;
  CMsgGetCookiesForURLResponse: CMsgGetCookiesForURLResponse;
  CMsgGetZoom: CMsgGetZoom;
  CMsgGetZoomResponse: CMsgGetZoomResponse;
  CMsgGMSClientServerQueryResponse: CMsgGMSClientServerQueryResponse;
  CMsgGoBack: CMsgGoBack;
  CMsgGoForward: CMsgGoForward;
  CMsgGSApprove: CMsgGSApprove;
  CMsgGSAssociateWithClan: CMsgGSAssociateWithClan;
  CMsgGSAssociateWithClanResponse: CMsgGSAssociateWithClanResponse;
  CMsgGSComputeNewPlayerCompatibility: CMsgGSComputeNewPlayerCompatibility;
  CMsgGSComputeNewPlayerCompatibilityResponse: CMsgGSComputeNewPlayerCompatibilityResponse;
  CMsgGSDeny: CMsgGSDeny;
  CMsgGSDisconnectNotice: CMsgGSDisconnectNotice;
  CMsgGSKick: CMsgGSKick;
  CMsgGSPlayerList: CMsgGSPlayerList;
  CMsgGSServerType: CMsgGSServerType;
  CMsgGSStatusReply: CMsgGSStatusReply;
  CMsgGSUserPlaying: CMsgGSUserPlaying;
  CMsgHandleContextMenuCommand: CMsgHandleContextMenuCommand;
  CMsgHidePopup: CMsgHidePopup;
  CMsgHideToolTip: CMsgHideToolTip;
  CMsgHideWindow: CMsgHideWindow;
  CMsgHistoryChanged: CMsgHistoryChanged;
  CMsgHorizontalScrollBarSize: CMsgHorizontalScrollBarSize;
  CMsgHorizontalScrollBarSizeResponse: CMsgHorizontalScrollBarSizeResponse;
  CMsgHostAppInfo: CMsgHostAppInfo;
  CMsgHotkey: CMsgHotkey;
  CMsgICECandidate: CMsgICECandidate;
  CMsgICERendezvous: CMsgICERendezvous;
  CMsgImeCancelComposition: CMsgImeCancelComposition;
  CMsgImeCommitText: CMsgImeCommitText;
  CMsgImeCompositionRangeChanged: CMsgImeCompositionRangeChanged;
  CMsgImeSetComposition: CMsgImeSetComposition;
  CMsgInputBlocked: CMsgInputBlocked;
  CMsgInspectElement: CMsgInspectElement;
  CMsgIPAddress: CMsgIPAddress;
  CMsgIPAddressBucket: CMsgIPAddressBucket;
  CMsgJSAlert: CMsgJSAlert;
  CMsgJSConfirm: CMsgJSConfirm;
  CMsgJSDialogResponse: CMsgJSDialogResponse;
  CMsgJSExecuteCallback: CMsgJSExecuteCallback;
  CMsgJSExecutePromise: CMsgJSExecutePromise;
  CMsgJSMethodCall: CMsgJSMethodCall;
  CMsgJSRaiseException: CMsgJSRaiseException;
  CMsgJSRegisterMethod: CMsgJSRegisterMethod;
  CMsgJSReleaseCallback: CMsgJSReleaseCallback;
  CMsgJSValue: CMsgJSValue;
  CMsgKeyChar: CMsgKeyChar;
  CMsgKeyDown: CMsgKeyDown;
  CMsgKeyUp: CMsgKeyUp;
  CMsgKeyValuePair: CMsgKeyValuePair;
  CMsgKeyValueSet: CMsgKeyValueSet;
  CMsgKubeRPCPacket: CMsgKubeRPCPacket;
  CMsgLEDColor: CMsgLEDColor;
  CMsgLEDManagerDevice: CMsgLEDManagerDevice;
  CMsgLEDManagerState: CMsgLEDManagerState;
  CMsgLinkAtPosition: CMsgLinkAtPosition;
  CMsgLinkAtPositionResponse: CMsgLinkAtPositionResponse;
  CMsgLoadedRequest: CMsgLoadedRequest;
  CMsgLoadError: CMsgLoadError;
  CMsgLoadingResource: CMsgLoadingResource;
  CMsgMaximizeRestoreWindow: CMsgMaximizeRestoreWindow;
  CMsgMinimizeWindow: CMsgMinimizeWindow;
  CMsgMonitorInfo: CMsgMonitorInfo;
  CMsgMouseDblClick: CMsgMouseDblClick;
  CMsgMouseDown: CMsgMouseDown;
  CMsgMouseLeave: CMsgMouseLeave;
  CMsgMouseMove: CMsgMouseMove;
  CMsgMouseUp: CMsgMouseUp;
  CMsgMouseWheel: CMsgMouseWheel;
  CMsgMulti: CMsgMulti;
  CMsgNeedsPaint: CMsgNeedsPaint;
  CMsgNetworkDeviceConnect: CMsgNetworkDeviceConnect;
  CMsgNetworkDeviceIP4Address: CMsgNetworkDeviceIP4Address;
  CMsgNetworkDeviceIP4Config: CMsgNetworkDeviceIP4Config;
  CMsgNetworkDeviceIP6Address: CMsgNetworkDeviceIP6Address;
  CMsgNetworkDeviceIP6Config: CMsgNetworkDeviceIP6Config;
  CMsgNetworkDevicesData: CMsgNetworkDevicesData;
  CMsgNetworkDeviceSetOptions: CMsgNetworkDeviceSetOptions;
  CMsgNodeHasFocus: CMsgNodeHasFocus;
  CMsgNotifyUserActivation: CMsgNotifyUserActivation;
  CMsgOpenDevTools: CMsgOpenDevTools;
  CMsgOpenNewTab: CMsgOpenNewTab;
  CMsgOpenSteamURL: CMsgOpenSteamURL;
  CMsgPageSecurity: CMsgPageSecurity;
  CMsgPaste: CMsgPaste;
  CMsgPauseRepaint: CMsgPauseRepaint;
  CMsgPersonaChangeResponse: CMsgPersonaChangeResponse;
  CMsgPopupCreated: CMsgPopupCreated;
  CMsgPopupHTMLWindow: CMsgPopupHTMLWindow;
  CMsgPostURL: CMsgPostURL;
  CMsgProcessInfoNotification: CMsgProcessInfoNotification;
  CMsgProtoBufHeader: CMsgProtoBufHeader;
  CMsgProtobufWrapped: CMsgProtobufWrapped;
  CMsgReload: CMsgReload;
  CMsgRemoteClientAcceptAllEULAs: CMsgRemoteClientAcceptAllEULAs;
  CMsgRemoteClientAcceptEULA: CMsgRemoteClientAcceptEULA;
  CMsgRemoteClientAppStatus: CMsgRemoteClientAppStatus;
  CMsgRemoteClientAppUpdateInfoComplete: CMsgRemoteClientAppUpdateInfoComplete;
  CMsgRemoteClientAppUpdateStopped: CMsgRemoteClientAppUpdateStopped;
  CMsgRemoteClientBroadcastClientIDDeconflict: CMsgRemoteClientBroadcastClientIDDeconflict;
  CMsgRemoteClientBroadcastClientPairingExclusivity: CMsgRemoteClientBroadcastClientPairingExclusivity;
  CMsgRemoteClientBroadcastClientPairingState: CMsgRemoteClientBroadcastClientPairingState;
  CMsgRemoteClientBroadcastDiscovery: CMsgRemoteClientBroadcastDiscovery;
  CMsgRemoteClientBroadcastHeader: CMsgRemoteClientBroadcastHeader;
  CMsgRemoteClientBroadcastStatus: CMsgRemoteClientBroadcastStatus;
  CMsgRemoteClientDownloadingAppChanged: CMsgRemoteClientDownloadingAppChanged;
  CMsgRemoteClientDownloadingAppID: CMsgRemoteClientDownloadingAppID;
  CMsgRemoteClientDownloadScheduleChanged: CMsgRemoteClientDownloadScheduleChanged;
  CMsgRemoteClientDownloadScheduleItemChanged: CMsgRemoteClientDownloadScheduleItemChanged;
  CMsgRemoteClientDownloadsManagement: CMsgRemoteClientDownloadsManagement;
  CMsgRemoteClientDownloadStatus: CMsgRemoteClientDownloadStatus;
  CMsgRemoteClientGetControllerConfig: CMsgRemoteClientGetControllerConfig;
  CMsgRemoteClientGetControllerConfigResponse: CMsgRemoteClientGetControllerConfigResponse;
  CMsgRemoteClientInstallApp: CMsgRemoteClientInstallApp;
  CMsgRemoteClientInstallAppResponse: CMsgRemoteClientInstallAppResponse;
  CMsgRemoteClientPairWifiAP: CMsgRemoteClientPairWifiAP;
  CMsgRemoteClientPairWifiAPResponse: CMsgRemoteClientPairWifiAPResponse;
  CMsgRemoteClientPeerContentServerChanged: CMsgRemoteClientPeerContentServerChanged;
  CMsgRemoteClientPing: CMsgRemoteClientPing;
  CMsgRemoteClientPingResponse: CMsgRemoteClientPingResponse;
  CMsgRemoteClientRestrictAutoUpdates: CMsgRemoteClientRestrictAutoUpdates;
  CMsgRemoteClientStartStream: CMsgRemoteClientStartStream;
  CMsgRemoteClientStartStreamResponse: CMsgRemoteClientStartStreamResponse;
  CMsgRemoteClientStatus: CMsgRemoteClientStatus;
  CMsgRemoteClientStreamingEnabled: CMsgRemoteClientStreamingEnabled;
  CMsgRemoteClientSuspendLanPeerContent: CMsgRemoteClientSuspendLanPeerContent;
  CMsgRemoteClientUpdateDownloadsController: CMsgRemoteClientUpdateDownloadsController;
  CMsgRemoteClientUploadStatus: CMsgRemoteClientUploadStatus;
  CMsgRemoteClientWifiAPStatus: CMsgRemoteClientWifiAPStatus;
  CMsgRemoteDeviceAuthorizationCancelRequest: CMsgRemoteDeviceAuthorizationCancelRequest;
  CMsgRemoteDeviceAuthorizationConfirmed: CMsgRemoteDeviceAuthorizationConfirmed;
  CMsgRemoteDeviceAuthorizationRequest: CMsgRemoteDeviceAuthorizationRequest;
  CMsgRemoteDeviceAuthorizationResponse: CMsgRemoteDeviceAuthorizationResponse;
  CMsgRemoteDeviceProofRequest: CMsgRemoteDeviceProofRequest;
  CMsgRemoteDeviceProofResponse: CMsgRemoteDeviceProofResponse;
  CMsgRemoteDeviceStreamingCancelRequest: CMsgRemoteDeviceStreamingCancelRequest;
  CMsgRemoteDeviceStreamingProgress: CMsgRemoteDeviceStreamingProgress;
  CMsgRemoteDeviceStreamingRequest: CMsgRemoteDeviceStreamingRequest;
  CMsgRemoteDeviceStreamingResponse: CMsgRemoteDeviceStreamingResponse;
  CMsgRemoteDeviceStreamTransportSignal: CMsgRemoteDeviceStreamTransportSignal;
  CMsgRenderProcessTerminated: CMsgRenderProcessTerminated;
  CMsgRequestFullScreen: CMsgRequestFullScreen;
  CMsgRequestProcessInfo: CMsgRequestProcessInfo;
  CMsgResizeGripChanged: CMsgResizeGripChanged;
  CMsgSavePageToJPEG: CMsgSavePageToJPEG;
  CMsgSavePageToJPEGResponse: CMsgSavePageToJPEGResponse;
  CMsgScalePageToValue: CMsgScalePageToValue;
  CMsgScreenDPI: CMsgScreenDPI;
  CMsgScreenInformationChanged: CMsgScreenInformationChanged;
  CMsgSearchResults: CMsgSearchResults;
  CMsgSelectOSBranchParams: CMsgSelectOSBranchParams;
  CMsgSetAccessibilitySettings: CMsgSetAccessibilitySettings;
  CMsgSetBlockInput: CMsgSetBlockInput;
  CMsgSetBrowserViewDomainRequestMapping: CMsgSetBrowserViewDomainRequestMapping;
  CMsgSetCookie: CMsgSetCookie;
  CMsgSetCursor: CMsgSetCursor;
  CMsgSetFocus: CMsgSetFocus;
  CMsgSetForceDeviceScaleFactors: CMsgSetForceDeviceScaleFactors;
  CMsgSetForegroundWindow: CMsgSetForegroundWindow;
  CMsgSetHorizontalScroll: CMsgSetHorizontalScroll;
  CMsgSetHTMLTitle: CMsgSetHTMLTitle;
  CMsgSetLocalFileRequestMapping: CMsgSetLocalFileRequestMapping;
  CMsgSetNetFakeLocalSystemState: CMsgSetNetFakeLocalSystemState;
  CMsgSetPIDShuttingDown: CMsgSetPIDShuttingDown;
  CMsgSetProtocolBlockList: CMsgSetProtocolBlockList;
  CMsgSetSharedPaintBuffers: CMsgSetSharedPaintBuffers;
  CMsgSetSimulatedLatency: CMsgSetSimulatedLatency;
  CMsgSetSteamBetaName: CMsgSetSteamBetaName;
  CMsgSetSteamID: CMsgSetSteamID;
  CMsgSetTargetFrameRate: CMsgSetTargetFrameRate;
  CMsgSettingVariant: CMsgSettingVariant;
  CMsgSetTouchGesturesToCancel: CMsgSetTouchGesturesToCancel;
  CMsgSetUIMode: CMsgSetUIMode;
  CMsgSetVerticalScroll: CMsgSetVerticalScroll;
  CMsgSetVRKeyboardVisibility: CMsgSetVRKeyboardVisibility;
  CMsgSetWindowPosition: CMsgSetWindowPosition;
  CMsgSetWindowStackingOrder: CMsgSetWindowStackingOrder;
  CMsgSetWindowVisibility: CMsgSetWindowVisibility;
  CMsgSetZoomLevel: CMsgSetZoomLevel;
  CMsgShortcutAppIds: CMsgShortcutAppIds;
  CMsgShortcutInfo: CMsgShortcutInfo;
  CMsgShortcutInfos: CMsgShortcutInfos;
  CMsgShowBrowserContextMenu: CMsgShowBrowserContextMenu;
  CMsgShowPopup: CMsgShowPopup;
  CMsgShowToolTip: CMsgShowToolTip;
  CMsgShowWindow: CMsgShowWindow;
  CMsgSizePopup: CMsgSizePopup;
  CMsgSleepManagerState: CMsgSleepManagerState;
  CMsgSplashWindow: CMsgSplashWindow;
  CMsgStartDownload: CMsgStartDownload;
  CMsgStartRequest: CMsgStartRequest;
  CMsgStartRequestResponse: CMsgStartRequestResponse;
  CMsgStartTracing: CMsgStartTracing;
  CMsgStatusText: CMsgStatusText;
  CMsgSteamAuthCookiesSet: CMsgSteamAuthCookiesSet;
  CMsgSteamAuthNeeded: CMsgSteamAuthNeeded;
  CMsgSteamDatagramCachedCredentialsForApp: CMsgSteamDatagramCachedCredentialsForApp;
  CMsgSteamDatagramCertificate: CMsgSteamDatagramCertificate;
  CMsgSteamDatagramCertificateRequest: CMsgSteamDatagramCertificateRequest;
  CMsgSteamDatagramCertificateSigned: CMsgSteamDatagramCertificateSigned;
  CMsgSteamDatagramClientPingSampleReply: CMsgSteamDatagramClientPingSampleReply;
  CMsgSteamDatagramClientPingSampleRequest: CMsgSteamDatagramClientPingSampleRequest;
  CMsgSteamDatagramClientSwitchedPrimary: CMsgSteamDatagramClientSwitchedPrimary;
  CMsgSteamDatagramConnectionClosed: CMsgSteamDatagramConnectionClosed;
  CMsgSteamDatagramConnectionQuality: CMsgSteamDatagramConnectionQuality;
  CMsgSteamDatagramConnectionStatsClientToRouter: CMsgSteamDatagramConnectionStatsClientToRouter;
  CMsgSteamDatagramConnectionStatsP2PClientToRouter: CMsgSteamDatagramConnectionStatsP2PClientToRouter;
  CMsgSteamDatagramConnectionStatsP2PRouterToClient: CMsgSteamDatagramConnectionStatsP2PRouterToClient;
  CMsgSteamDatagramConnectionStatsRouterToClient: CMsgSteamDatagramConnectionStatsRouterToClient;
  CMsgSteamDatagramConnectionStatsRouterToServer: CMsgSteamDatagramConnectionStatsRouterToServer;
  CMsgSteamDatagramConnectionStatsServerToRouter: CMsgSteamDatagramConnectionStatsServerToRouter;
  CMsgSteamDatagramConnectOK: CMsgSteamDatagramConnectOK;
  CMsgSteamDatagramConnectRequest: CMsgSteamDatagramConnectRequest;
  CMsgSteamDatagramDiagnostic: CMsgSteamDatagramDiagnostic;
  CMsgSteamDatagramGameCoordinatorServerLogin: CMsgSteamDatagramGameCoordinatorServerLogin;
  CMsgSteamDatagramGameserverPingReplyData: CMsgSteamDatagramGameserverPingReplyData;
  CMsgSteamDatagramGameserverPingRequestBody: CMsgSteamDatagramGameserverPingRequestBody;
  CMsgSteamDatagramGameserverPingRequestEnvelope: CMsgSteamDatagramGameserverPingRequestEnvelope;
  CMsgSteamDatagramGameserverSessionEstablished: CMsgSteamDatagramGameserverSessionEstablished;
  CMsgSteamDatagramGameserverSessionRequest: CMsgSteamDatagramGameserverSessionRequest;
  CMsgSteamDatagramHostedServerAddressPlaintext: CMsgSteamDatagramHostedServerAddressPlaintext;
  CMsgSteamDatagramLinkInstantaneousStats: CMsgSteamDatagramLinkInstantaneousStats;
  CMsgSteamDatagramLinkLifetimeStats: CMsgSteamDatagramLinkLifetimeStats;
  CMsgSteamDatagramNoConnection: CMsgSteamDatagramNoConnection;
  CMsgSteamDatagramNoSessionRelayToClient: CMsgSteamDatagramNoSessionRelayToClient;
  CMsgSteamDatagramNoSessionRelayToPeer: CMsgSteamDatagramNoSessionRelayToPeer;
  CMsgSteamDatagramP2PBadRouteRouterToClient: CMsgSteamDatagramP2PBadRouteRouterToClient;
  CMsgSteamDatagramP2PRoutes: CMsgSteamDatagramP2PRoutes;
  CMsgSteamDatagramP2PRoutingSummary: CMsgSteamDatagramP2PRoutingSummary;
  CMsgSteamDatagramP2PSessionEstablished: CMsgSteamDatagramP2PSessionEstablished;
  CMsgSteamDatagramP2PSessionRequest: CMsgSteamDatagramP2PSessionRequest;
  CMsgSteamDatagramP2PSessionRequestBody: CMsgSteamDatagramP2PSessionRequestBody;
  CMsgSteamDatagramRelayAuthTicket: CMsgSteamDatagramRelayAuthTicket;
  CMsgSteamDatagramRouterPingReply: CMsgSteamDatagramRouterPingReply;
  CMsgSteamDatagramSessionCryptInfo: CMsgSteamDatagramSessionCryptInfo;
  CMsgSteamDatagramSessionCryptInfoSigned: CMsgSteamDatagramSessionCryptInfoSigned;
  CMsgSteamDatagramSetSecondaryAddressRequest: CMsgSteamDatagramSetSecondaryAddressRequest;
  CMsgSteamDatagramSetSecondaryAddressResult: CMsgSteamDatagramSetSecondaryAddressResult;
  CMsgSteamDatagramSignedGameCoordinatorServerLogin: CMsgSteamDatagramSignedGameCoordinatorServerLogin;
  CMsgSteamDatagramSignedMessageGeneric: CMsgSteamDatagramSignedMessageGeneric;
  CMsgSteamDatagramSignedRelayAuthTicket: CMsgSteamDatagramSignedRelayAuthTicket;
  CMsgSteamNetworkingICESessionSummary: CMsgSteamNetworkingICESessionSummary;
  CMsgSteamNetworkingIdentityLegacyBinary: CMsgSteamNetworkingIdentityLegacyBinary;
  CMsgSteamNetworkingIPAddress: CMsgSteamNetworkingIPAddress;
  CMsgSteamNetworkingP2PRendezvous: CMsgSteamNetworkingP2PRendezvous;
  CMsgSteamNetworkingP2PSDRRoutingSummary: CMsgSteamNetworkingP2PSDRRoutingSummary;
  CMsgSteamSockets_UDP_ChallengeReply: CMsgSteamSockets_UDP_ChallengeReply;
  CMsgSteamSockets_UDP_ChallengeRequest: CMsgSteamSockets_UDP_ChallengeRequest;
  CMsgSteamSockets_UDP_ConnectionClosed: CMsgSteamSockets_UDP_ConnectionClosed;
  CMsgSteamSockets_UDP_ConnectOK: CMsgSteamSockets_UDP_ConnectOK;
  CMsgSteamSockets_UDP_ConnectRequest: CMsgSteamSockets_UDP_ConnectRequest;
  CMsgSteamSockets_UDP_NoConnection: CMsgSteamSockets_UDP_NoConnection;
  CMsgSteamSockets_UDP_Stats: CMsgSteamSockets_UDP_Stats;
  CMsgSteamUIBrowserWindow: CMsgSteamUIBrowserWindow;
  CMsgStopFind: CMsgStopFind;
  CMsgStopLoad: CMsgStopLoad;
  CMsgStorageDevicesData: CMsgStorageDevicesData;
  CMsgSystemAudioManagerDevice: CMsgSystemAudioManagerDevice;
  CMsgSystemAudioManagerLink: CMsgSystemAudioManagerLink;
  CMsgSystemAudioManagerNode: CMsgSystemAudioManagerNode;
  CMsgSystemAudioManagerObject: CMsgSystemAudioManagerObject;
  CMsgSystemAudioManagerPort: CMsgSystemAudioManagerPort;
  CMsgSystemAudioManagerState: CMsgSystemAudioManagerState;
  CMsgSystemAudioManagerStateHW: CMsgSystemAudioManagerStateHW;
  CMsgSystemAudioManagerUpdateSomething: CMsgSystemAudioManagerUpdateSomething;
  CMsgSystemAudioVolume: CMsgSystemAudioVolume;
  CMsgSystemDisplay: CMsgSystemDisplay;
  CMsgSystemDisplayManagerGameResolution: CMsgSystemDisplayManagerGameResolution;
  CMsgSystemDisplayManagerSetMode: CMsgSystemDisplayManagerSetMode;
  CMsgSystemDisplayManagerState: CMsgSystemDisplayManagerState;
  CMsgSystemDisplayMode: CMsgSystemDisplayMode;
  CMsgSystemDockState: CMsgSystemDockState;
  CMsgSystemDockUpdateFirmware: CMsgSystemDockUpdateFirmware;
  CMsgSystemDockUpdateState: CMsgSystemDockUpdateState;
  CMsgSystemManagerSettings: CMsgSystemManagerSettings;
  CMsgSystemPerfDiagnosticEntry: CMsgSystemPerfDiagnosticEntry;
  CMsgSystemPerfDiagnosticInfo: CMsgSystemPerfDiagnosticInfo;
  CMsgSystemPerfLegacySettingEntry: CMsgSystemPerfLegacySettingEntry;
  CMsgSystemPerfLegacySettings: CMsgSystemPerfLegacySettings;
  CMsgSystemPerfLimits: CMsgSystemPerfLimits;
  CMsgSystemPerfNetworkInterface: CMsgSystemPerfNetworkInterface;
  CMsgSystemPerfSettings: CMsgSystemPerfSettings;
  CMsgSystemPerfSettingsGlobal: CMsgSystemPerfSettingsGlobal;
  CMsgSystemPerfSettingsPerApp: CMsgSystemPerfSettingsPerApp;
  CMsgSystemPerfSettingsV1: CMsgSystemPerfSettingsV1;
  CMsgSystemPerfState: CMsgSystemPerfState;
  CMsgSystemPerfUpdateSettings: CMsgSystemPerfUpdateSettings;
  CMsgSystemUpdateApplyParams: CMsgSystemUpdateApplyParams;
  CMsgSystemUpdateApplyResult: CMsgSystemUpdateApplyResult;
  CMsgSystemUpdateCheckResult: CMsgSystemUpdateCheckResult;
  CMsgSystemUpdateProgress: CMsgSystemUpdateProgress;
  CMsgSystemUpdateState: CMsgSystemUpdateState;
  CMsgTest_CallClient_Response: CMsgTest_CallClient_Response;
  CMsgTest_MessageToClient_Request: CMsgTest_MessageToClient_Request;
  CMsgTest_MessageToClient_Response: CMsgTest_MessageToClient_Response;
  CMsgTest_MessageToServer_Request: CMsgTest_MessageToServer_Request;
  CMsgTest_MessageToServer_Response: CMsgTest_MessageToServer_Response;
  CMsgTest_NoBody_Request: CMsgTest_NoBody_Request;
  CMsgTest_NotifyClient_Notification: CMsgTest_NotifyClient_Notification;
  CMsgTest_NotifyServer_Notification: CMsgTest_NotifyServer_Notification;
  CMsgTest_TestClientCall_Request: CMsgTest_TestClientCall_Request;
  CMsgTest_TestClientCall_Response: CMsgTest_TestClientCall_Response;
  CMsgToggleFindInPageDialog: CMsgToggleFindInPageDialog;
  CMsgTOSTreatment: CMsgTOSTreatment;
  CMsgTouchGesture: CMsgTouchGesture;
  CMsgTrading_CancelTradeRequest: CMsgTrading_CancelTradeRequest;
  CMsgTrading_InitiateTradeRequest: CMsgTrading_InitiateTradeRequest;
  CMsgTrading_InitiateTradeResponse: CMsgTrading_InitiateTradeResponse;
  CMsgTrading_StartSession: CMsgTrading_StartSession;
  CMsgUnlockH264: CMsgUnlockH264;
  CMsgUpdateToolTip: CMsgUpdateToolTip;
  CMsgURLChanged: CMsgURLChanged;
  CMsgVerticalScrollBarSize: CMsgVerticalScrollBarSize;
  CMsgVerticalScrollBarSizeResponse: CMsgVerticalScrollBarSizeResponse;
  CMsgVideoGameRecordingComponent: CMsgVideoGameRecordingComponent;
  CMsgVideoGameRecordingDef: CMsgVideoGameRecordingDef;
  CMsgVideoGameRecordingRepresentation: CMsgVideoGameRecordingRepresentation;
  CMsgViewSource: CMsgViewSource;
  CMsgWasHidden: CMsgWasHidden;
  CMsgWebUITransportFailure: CMsgWebUITransportFailure;
  CMsgWebUITransportInfo: CMsgWebUITransportInfo;
  CNegotiatedConfig: CNegotiatedConfig;
  CNegotiationCompleteMsg: CNegotiationCompleteMsg;
  CNegotiationInitMsg: CNegotiationInitMsg;
  CNegotiationSetConfigMsg: CNegotiationSetConfigMsg;
  COffline_GetOfflineLogonTicket_Request: COffline_GetOfflineLogonTicket_Request;
  COffline_GetOfflineLogonTicket_Response: COffline_GetOfflineLogonTicket_Response;
  COffline_GetUnsignedOfflineLogonTicket_Request: COffline_GetUnsignedOfflineLogonTicket_Request;
  COffline_GetUnsignedOfflineLogonTicket_Response: COffline_GetUnsignedOfflineLogonTicket_Response;
  COffline_OfflineLogonTicket: COffline_OfflineLogonTicket;
  CommentClassification: CommentClassification;
  ContentDeltaChunks: ContentDeltaChunks;
  ContentManifestMetadata: ContentManifestMetadata;
  ContentManifestPayload: ContentManifestPayload;
  ContentManifestSignature: ContentManifestSignature;
  ControllerGyroEulerAngles: ControllerGyroEulerAngles;
  ControllerQuaternion: ControllerQuaternion;
  ControllerVector2: ControllerVector2;
  ControllerVector3: ControllerVector3;
  COverlayEnabledMsg: COverlayEnabledMsg;
  CPackageReservationStatus: CPackageReservationStatus;
  CParental_ApproveFeatureAccess_Request: CParental_ApproveFeatureAccess_Request;
  CParental_ApproveFeatureAccess_Response: CParental_ApproveFeatureAccess_Response;
  CParental_ApprovePlaytime_Request: CParental_ApprovePlaytime_Request;
  CParental_ApprovePlaytime_Response: CParental_ApprovePlaytime_Response;
  CParental_DisableParentalSettings_Request: CParental_DisableParentalSettings_Request;
  CParental_DisableParentalSettings_Response: CParental_DisableParentalSettings_Response;
  CParental_EnableParentalSettings_Request: CParental_EnableParentalSettings_Request;
  CParental_EnableParentalSettings_Response: CParental_EnableParentalSettings_Response;
  CParental_GetParentalSettings_Request: CParental_GetParentalSettings_Request;
  CParental_GetParentalSettings_Response: CParental_GetParentalSettings_Response;
  CParental_GetRequests_Request: CParental_GetRequests_Request;
  CParental_GetRequests_Response: CParental_GetRequests_Response;
  CParental_GetSignedParentalSettings_Request: CParental_GetSignedParentalSettings_Request;
  CParental_GetSignedParentalSettings_Response: CParental_GetSignedParentalSettings_Response;
  CParental_LockClient_Request: CParental_LockClient_Request;
  CParental_LockClient_Response: CParental_LockClient_Response;
  CParental_ParentalLock_Notification: CParental_ParentalLock_Notification;
  CParental_ParentalSettingsChange_Notification: CParental_ParentalSettingsChange_Notification;
  CParental_ParentalUnlock_Notification: CParental_ParentalUnlock_Notification;
  CParental_PlaytimeUsed_Notification: CParental_PlaytimeUsed_Notification;
  CParental_ReportPlaytimeAndNotify_Request: CParental_ReportPlaytimeAndNotify_Request;
  CParental_ReportPlaytimeAndNotify_Response: CParental_ReportPlaytimeAndNotify_Response;
  CParental_RequestFeatureAccess_Request: CParental_RequestFeatureAccess_Request;
  CParental_RequestFeatureAccess_Response: CParental_RequestFeatureAccess_Response;
  CParental_RequestPlaytime_Request: CParental_RequestPlaytime_Request;
  CParental_RequestPlaytime_Response: CParental_RequestPlaytime_Response;
  CParental_RequestRecoveryCode_Request: CParental_RequestRecoveryCode_Request;
  CParental_RequestRecoveryCode_Response: CParental_RequestRecoveryCode_Response;
  CParental_SetParentalSettings_Request: CParental_SetParentalSettings_Request;
  CParental_SetParentalSettings_Response: CParental_SetParentalSettings_Response;
  CParental_ValidatePassword_Request: CParental_ValidatePassword_Request;
  CParental_ValidatePassword_Response: CParental_ValidatePassword_Response;
  CParental_ValidateToken_Request: CParental_ValidateToken_Request;
  CParental_ValidateToken_Response: CParental_ValidateToken_Response;
  CParties_BeaconLocation: CParties_BeaconLocation;
  CParties_CancelReservation_Request: CParties_CancelReservation_Request;
  CParties_CancelReservation_Response: CParties_CancelReservation_Response;
  CParties_ChangeNumOpenSlots_Request: CParties_ChangeNumOpenSlots_Request;
  CParties_ChangeNumOpenSlots_Response: CParties_ChangeNumOpenSlots_Response;
  CParties_CreateBeacon_Request: CParties_CreateBeacon_Request;
  CParties_CreateBeacon_Response: CParties_CreateBeacon_Response;
  CParties_DestroyBeacon_Request: CParties_DestroyBeacon_Request;
  CParties_DestroyBeacon_Response: CParties_DestroyBeacon_Response;
  CParties_JoinParty_Request: CParties_JoinParty_Request;
  CParties_JoinParty_Response: CParties_JoinParty_Response;
  CParties_OnReservationCompleted_Request: CParties_OnReservationCompleted_Request;
  CParties_OnReservationCompleted_Response: CParties_OnReservationCompleted_Response;
  CPartnerApps_Download_Request: CPartnerApps_Download_Request;
  CPartnerApps_Download_Response: CPartnerApps_Download_Response;
  CPartnerApps_ExistingDRMUpload: CPartnerApps_ExistingDRMUpload;
  CPartnerApps_FindDRMUploads_Request: CPartnerApps_FindDRMUploads_Request;
  CPartnerApps_FindDRMUploads_Response: CPartnerApps_FindDRMUploads_Response;
  CPartnerApps_FinishUpload_Request: CPartnerApps_FinishUpload_Request;
  CPartnerApps_FinishUpload_Response: CPartnerApps_FinishUpload_Response;
  CPartnerApps_FinishUploadDepot_Request: CPartnerApps_FinishUploadDepot_Request;
  CPartnerApps_FinishUploadDepot_Response: CPartnerApps_FinishUploadDepot_Response;
  CPartnerApps_FinishUploadKVSign_Response: CPartnerApps_FinishUploadKVSign_Response;
  CPartnerApps_FinishUploadLegacyDRM_Request: CPartnerApps_FinishUploadLegacyDRM_Request;
  CPartnerApps_FinishUploadLegacyDRM_Response: CPartnerApps_FinishUploadLegacyDRM_Response;
  CPartnerApps_GetDepotBuildResult_Request: CPartnerApps_GetDepotBuildResult_Request;
  CPartnerApps_GetDepotBuildResult_Response: CPartnerApps_GetDepotBuildResult_Response;
  CPartnerApps_RequestUploadToken_Request: CPartnerApps_RequestUploadToken_Request;
  CPartnerApps_RequestUploadToken_Response: CPartnerApps_RequestUploadToken_Response;
  CPauseControllerInputMsg: CPauseControllerInputMsg;
  CPauseMsg: CPauseMsg;
  CPerAppEmailOptions: CPerAppEmailOptions;
  CPerClanEmailOptions: CPerClanEmailOptions;
  CPhaseAttribute: CPhaseAttribute;
  CPlayer_AcceptSSA_Request: CPlayer_AcceptSSA_Request;
  CPlayer_AcceptSSA_Response: CPlayer_AcceptSSA_Response;
  CPlayer_AddFriend_Request: CPlayer_AddFriend_Request;
  CPlayer_AddFriend_Response: CPlayer_AddFriend_Response;
  CPlayer_CommunityPreferences: CPlayer_CommunityPreferences;
  CPlayer_CommunityPreferencesChanged_Notification: CPlayer_CommunityPreferencesChanged_Notification;
  CPlayer_DeletePostedStatus_Request: CPlayer_DeletePostedStatus_Request;
  CPlayer_DeletePostedStatus_Response: CPlayer_DeletePostedStatus_Response;
  CPlayer_FriendEquippedProfileItemsChanged_Notification: CPlayer_FriendEquippedProfileItemsChanged_Notification;
  CPlayer_FriendNicknameChanged_Notification: CPlayer_FriendNicknameChanged_Notification;
  CPlayer_GetAchievementsProgress_Request: CPlayer_GetAchievementsProgress_Request;
  CPlayer_GetAchievementsProgress_Response: CPlayer_GetAchievementsProgress_Response;
  CPlayer_GetAnimatedAvatar_Request: CPlayer_GetAnimatedAvatar_Request;
  CPlayer_GetAnimatedAvatar_Response: CPlayer_GetAnimatedAvatar_Response;
  CPlayer_GetAvatarFrame_Request: CPlayer_GetAvatarFrame_Request;
  CPlayer_GetAvatarFrame_Response: CPlayer_GetAvatarFrame_Response;
  CPlayer_GetCommunityBadgeProgress_Request: CPlayer_GetCommunityBadgeProgress_Request;
  CPlayer_GetCommunityBadgeProgress_Response: CPlayer_GetCommunityBadgeProgress_Response;
  CPlayer_GetCommunityPreferences_Request: CPlayer_GetCommunityPreferences_Request;
  CPlayer_GetCommunityPreferences_Response: CPlayer_GetCommunityPreferences_Response;
  CPlayer_GetDurationControl_Request: CPlayer_GetDurationControl_Request;
  CPlayer_GetDurationControl_Response: CPlayer_GetDurationControl_Response;
  CPlayer_GetEmoticonList_Request: CPlayer_GetEmoticonList_Request;
  CPlayer_GetEmoticonList_Response: CPlayer_GetEmoticonList_Response;
  CPlayer_GetFavoriteBadge_Request: CPlayer_GetFavoriteBadge_Request;
  CPlayer_GetFavoriteBadge_Response: CPlayer_GetFavoriteBadge_Response;
  CPlayer_GetFriendsGameplayInfo_Request: CPlayer_GetFriendsGameplayInfo_Request;
  CPlayer_GetFriendsGameplayInfo_Response: CPlayer_GetFriendsGameplayInfo_Response;
  CPlayer_GetGameAchievements_Request: CPlayer_GetGameAchievements_Request;
  CPlayer_GetGameAchievements_Response: CPlayer_GetGameAchievements_Response;
  CPlayer_GetGameBadgeLevels_Request: CPlayer_GetGameBadgeLevels_Request;
  CPlayer_GetGameBadgeLevels_Response: CPlayer_GetGameBadgeLevels_Response;
  CPlayer_GetGlobalAchievementPercentages_Request: CPlayer_GetGlobalAchievementPercentages_Request;
  CPlayer_GetGlobalAchievementPercentages_Response: CPlayer_GetGlobalAchievementPercentages_Response;
  CPlayer_GetLastPlayedTimes_Request: CPlayer_GetLastPlayedTimes_Request;
  CPlayer_GetLastPlayedTimes_Response: CPlayer_GetLastPlayedTimes_Response;
  CPlayer_GetMiniProfileBackground_Request: CPlayer_GetMiniProfileBackground_Request;
  CPlayer_GetMiniProfileBackground_Response: CPlayer_GetMiniProfileBackground_Response;
  CPlayer_GetMiniprofileData_Request: CPlayer_GetMiniprofileData_Request;
  CPlayer_GetMiniprofileData_Response: CPlayer_GetMiniprofileData_Response;
  CPlayer_GetMutualFriendsForIncomingInvites_Request: CPlayer_GetMutualFriendsForIncomingInvites_Request;
  CPlayer_GetMutualFriendsForIncomingInvites_Response: CPlayer_GetMutualFriendsForIncomingInvites_Response;
  CPlayer_GetNewSteamAnnouncementState_Request: CPlayer_GetNewSteamAnnouncementState_Request;
  CPlayer_GetNewSteamAnnouncementState_Response: CPlayer_GetNewSteamAnnouncementState_Response;
  CPlayer_GetNicknameList_Request: CPlayer_GetNicknameList_Request;
  CPlayer_GetNicknameList_Response: CPlayer_GetNicknameList_Response;
  CPlayer_GetOwnedGames_Request: CPlayer_GetOwnedGames_Request;
  CPlayer_GetOwnedGames_Response: CPlayer_GetOwnedGames_Response;
  CPlayer_GetPerFriendPreferences_Request: CPlayer_GetPerFriendPreferences_Request;
  CPlayer_GetPerFriendPreferences_Response: CPlayer_GetPerFriendPreferences_Response;
  CPlayer_GetPlayerLinkDetails_Request: CPlayer_GetPlayerLinkDetails_Request;
  CPlayer_GetPlayerLinkDetails_Response: CPlayer_GetPlayerLinkDetails_Response;
  CPlayer_GetPlayNext_Request: CPlayer_GetPlayNext_Request;
  CPlayer_GetPlayNext_Response: CPlayer_GetPlayNext_Response;
  CPlayer_GetPostedStatus_Request: CPlayer_GetPostedStatus_Request;
  CPlayer_GetPostedStatus_Response: CPlayer_GetPostedStatus_Response;
  CPlayer_GetPrivacySettings_Request: CPlayer_GetPrivacySettings_Request;
  CPlayer_GetPrivacySettings_Response: CPlayer_GetPrivacySettings_Response;
  CPlayer_GetProfileBackground_Request: CPlayer_GetProfileBackground_Request;
  CPlayer_GetProfileBackground_Response: CPlayer_GetProfileBackground_Response;
  CPlayer_GetProfileCustomization_Request: CPlayer_GetProfileCustomization_Request;
  CPlayer_GetProfileCustomization_Response: CPlayer_GetProfileCustomization_Response;
  CPlayer_GetProfileItemsEquipped_Request: CPlayer_GetProfileItemsEquipped_Request;
  CPlayer_GetProfileItemsEquipped_Response: CPlayer_GetProfileItemsEquipped_Response;
  CPlayer_GetProfileItemsOwned_Request: CPlayer_GetProfileItemsOwned_Request;
  CPlayer_GetProfileItemsOwned_Response: CPlayer_GetProfileItemsOwned_Response;
  CPlayer_GetProfileThemesAvailable_Request: CPlayer_GetProfileThemesAvailable_Request;
  CPlayer_GetProfileThemesAvailable_Response: CPlayer_GetProfileThemesAvailable_Response;
  CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Request: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Request;
  CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response;
  CPlayer_GetPurchasedProfileCustomizations_Request: CPlayer_GetPurchasedProfileCustomizations_Request;
  CPlayer_GetPurchasedProfileCustomizations_Response: CPlayer_GetPurchasedProfileCustomizations_Response;
  CPlayer_GetRecentPlaytimeSessionsForChild_Request: CPlayer_GetRecentPlaytimeSessionsForChild_Request;
  CPlayer_GetRecentPlaytimeSessionsForChild_Response: CPlayer_GetRecentPlaytimeSessionsForChild_Response;
  CPlayer_GetSteamDeckKeyboardSkin_Request: CPlayer_GetSteamDeckKeyboardSkin_Request;
  CPlayer_GetSteamDeckKeyboardSkin_Response: CPlayer_GetSteamDeckKeyboardSkin_Response;
  CPlayer_GetTextFilterWords_Request: CPlayer_GetTextFilterWords_Request;
  CPlayer_GetTextFilterWords_Response: CPlayer_GetTextFilterWords_Response;
  CPlayer_GetTimeSSAAccepted_Request: CPlayer_GetTimeSSAAccepted_Request;
  CPlayer_GetTimeSSAAccepted_Response: CPlayer_GetTimeSSAAccepted_Response;
  CPlayer_GetTopAchievementsForGames_Request: CPlayer_GetTopAchievementsForGames_Request;
  CPlayer_GetTopAchievementsForGames_Response: CPlayer_GetTopAchievementsForGames_Response;
  CPlayer_GetUserAchievements_Request: CPlayer_GetUserAchievements_Request;
  CPlayer_GetUserAchievements_Response: CPlayer_GetUserAchievements_Response;
  CPlayer_GetUserStats_Request: CPlayer_GetUserStats_Request;
  CPlayer_GetUserStats_Response: CPlayer_GetUserStats_Response;
  CPlayer_IgnoreFriend_Request: CPlayer_IgnoreFriend_Request;
  CPlayer_IgnoreFriend_Response: CPlayer_IgnoreFriend_Response;
  CPlayer_IncomingInviteMutualFriendList: CPlayer_IncomingInviteMutualFriendList;
  CPlayer_LastPlayedTimes_Notification: CPlayer_LastPlayedTimes_Notification;
  CPlayer_NewSteamAnnouncementState_Notification: CPlayer_NewSteamAnnouncementState_Notification;
  CPlayer_PerFriendPreferencesChanged_Notification: CPlayer_PerFriendPreferencesChanged_Notification;
  CPlayer_PostStatusToFriends_Request: CPlayer_PostStatusToFriends_Request;
  CPlayer_PostStatusToFriends_Response: CPlayer_PostStatusToFriends_Response;
  CPlayer_PrivacySettingsChanged_Notification: CPlayer_PrivacySettingsChanged_Notification;
  CPlayer_RecordDisconnectedPlaytime_Request: CPlayer_RecordDisconnectedPlaytime_Request;
  CPlayer_RecordDisconnectedPlaytime_Response: CPlayer_RecordDisconnectedPlaytime_Response;
  CPlayer_RemoveFriend_Request: CPlayer_RemoveFriend_Request;
  CPlayer_RemoveFriend_Response: CPlayer_RemoveFriend_Response;
  CPlayer_SetAnimatedAvatar_Request: CPlayer_SetAnimatedAvatar_Request;
  CPlayer_SetAnimatedAvatar_Response: CPlayer_SetAnimatedAvatar_Response;
  CPlayer_SetAvatarFrame_Request: CPlayer_SetAvatarFrame_Request;
  CPlayer_SetAvatarFrame_Response: CPlayer_SetAvatarFrame_Response;
  CPlayer_SetCommunityPreferences_Request: CPlayer_SetCommunityPreferences_Request;
  CPlayer_SetCommunityPreferences_Response: CPlayer_SetCommunityPreferences_Response;
  CPlayer_SetEquippedProfileItemFlags_Request: CPlayer_SetEquippedProfileItemFlags_Request;
  CPlayer_SetEquippedProfileItemFlags_Response: CPlayer_SetEquippedProfileItemFlags_Response;
  CPlayer_SetFavoriteBadge_Request: CPlayer_SetFavoriteBadge_Request;
  CPlayer_SetFavoriteBadge_Response: CPlayer_SetFavoriteBadge_Response;
  CPlayer_SetMiniProfileBackground_Request: CPlayer_SetMiniProfileBackground_Request;
  CPlayer_SetMiniProfileBackground_Response: CPlayer_SetMiniProfileBackground_Response;
  CPlayer_SetPerFriendPreferences_Request: CPlayer_SetPerFriendPreferences_Request;
  CPlayer_SetPerFriendPreferences_Response: CPlayer_SetPerFriendPreferences_Response;
  CPlayer_SetProfileBackground_Request: CPlayer_SetProfileBackground_Request;
  CPlayer_SetProfileBackground_Response: CPlayer_SetProfileBackground_Response;
  CPlayer_SetProfilePreferences_Request: CPlayer_SetProfilePreferences_Request;
  CPlayer_SetProfilePreferences_Response: CPlayer_SetProfilePreferences_Response;
  CPlayer_SetProfileTheme_Request: CPlayer_SetProfileTheme_Request;
  CPlayer_SetProfileTheme_Response: CPlayer_SetProfileTheme_Response;
  CPlayer_SetSteamDeckKeyboardSkin_Request: CPlayer_SetSteamDeckKeyboardSkin_Request;
  CPlayer_SetSteamDeckKeyboardSkin_Response: CPlayer_SetSteamDeckKeyboardSkin_Response;
  CPlayer_TextFilterWords: CPlayer_TextFilterWords;
  CPlayer_TextFilterWordsChanged_Notification: CPlayer_TextFilterWordsChanged_Notification;
  CPlayer_UpdateSteamAnnouncementLastRead_Request: CPlayer_UpdateSteamAnnouncementLastRead_Request;
  CPlayer_UpdateSteamAnnouncementLastRead_Response: CPlayer_UpdateSteamAnnouncementLastRead_Response;
  CPrivacySettings: CPrivacySettings;
  CPublishedFile_AcquitPublishedFile_Request: CPublishedFile_AcquitPublishedFile_Request;
  CPublishedFile_AcquitPublishedFile_Response: CPublishedFile_AcquitPublishedFile_Response;
  CPublishedFile_AddAppRelationship_Request: CPublishedFile_AddAppRelationship_Request;
  CPublishedFile_AddAppRelationship_Response: CPublishedFile_AddAppRelationship_Response;
  CPublishedFile_AddChild_Request: CPublishedFile_AddChild_Request;
  CPublishedFile_AddChild_Response: CPublishedFile_AddChild_Response;
  CPublishedFile_AreFilesInSubscriptionList_Request: CPublishedFile_AreFilesInSubscriptionList_Request;
  CPublishedFile_AreFilesInSubscriptionList_Response: CPublishedFile_AreFilesInSubscriptionList_Response;
  CPublishedFile_CanSubscribe_Request: CPublishedFile_CanSubscribe_Request;
  CPublishedFile_CanSubscribe_Response: CPublishedFile_CanSubscribe_Response;
  CPublishedFile_Delete_Request: CPublishedFile_Delete_Request;
  CPublishedFile_Delete_Response: CPublishedFile_Delete_Response;
  CPublishedFile_FileDeleted_Client_Notification: CPublishedFile_FileDeleted_Client_Notification;
  CPublishedFile_FileSubscribed_Notification: CPublishedFile_FileSubscribed_Notification;
  CPublishedFile_FileUnsubscribed_Notification: CPublishedFile_FileUnsubscribed_Notification;
  CPublishedFile_GetAppRelationships_Request: CPublishedFile_GetAppRelationships_Request;
  CPublishedFile_GetAppRelationships_Response: CPublishedFile_GetAppRelationships_Response;
  CPublishedFile_GetAppRelationshipsBatched_Request: CPublishedFile_GetAppRelationshipsBatched_Request;
  CPublishedFile_GetAppRelationshipsBatched_Response: CPublishedFile_GetAppRelationshipsBatched_Response;
  CPublishedFile_GetChangeHistory_Request: CPublishedFile_GetChangeHistory_Request;
  CPublishedFile_GetChangeHistory_Response: CPublishedFile_GetChangeHistory_Response;
  CPublishedFile_GetChangeHistoryEntry_Request: CPublishedFile_GetChangeHistoryEntry_Request;
  CPublishedFile_GetChangeHistoryEntry_Response: CPublishedFile_GetChangeHistoryEntry_Response;
  CPublishedFile_GetContentDescriptors_Request: CPublishedFile_GetContentDescriptors_Request;
  CPublishedFile_GetContentDescriptors_Response: CPublishedFile_GetContentDescriptors_Response;
  CPublishedFile_GetDetails_Request: CPublishedFile_GetDetails_Request;
  CPublishedFile_GetDetails_Response: CPublishedFile_GetDetails_Response;
  CPublishedFile_GetItemChanges_Request: CPublishedFile_GetItemChanges_Request;
  CPublishedFile_GetItemChanges_Response: CPublishedFile_GetItemChanges_Response;
  CPublishedFile_GetItemInfo_Request: CPublishedFile_GetItemInfo_Request;
  CPublishedFile_GetItemInfo_Response: CPublishedFile_GetItemInfo_Response;
  CPublishedFile_GetSubSectionData_Request: CPublishedFile_GetSubSectionData_Request;
  CPublishedFile_GetSubSectionData_Response: CPublishedFile_GetSubSectionData_Response;
  CPublishedFile_GetUserFiles_Request: CPublishedFile_GetUserFiles_Request;
  CPublishedFile_GetUserFiles_Response: CPublishedFile_GetUserFiles_Response;
  CPublishedFile_GetUserVoteSummary_Request: CPublishedFile_GetUserVoteSummary_Request;
  CPublishedFile_GetUserVoteSummary_Response: CPublishedFile_GetUserVoteSummary_Response;
  CPublishedFile_Publish_Request: CPublishedFile_Publish_Request;
  CPublishedFile_Publish_Response: CPublishedFile_Publish_Response;
  CPublishedFile_QueryFiles_Request: CPublishedFile_QueryFiles_Request;
  CPublishedFile_QueryFiles_Response: CPublishedFile_QueryFiles_Response;
  CPublishedFile_RefreshVotingQueue_Request: CPublishedFile_RefreshVotingQueue_Request;
  CPublishedFile_RefreshVotingQueue_Response: CPublishedFile_RefreshVotingQueue_Response;
  CPublishedFile_RemoveAppRelationship_Request: CPublishedFile_RemoveAppRelationship_Request;
  CPublishedFile_RemoveAppRelationship_Response: CPublishedFile_RemoveAppRelationship_Response;
  CPublishedFile_RemoveChild_Request: CPublishedFile_RemoveChild_Request;
  CPublishedFile_RemoveChild_Response: CPublishedFile_RemoveChild_Response;
  CPublishedFile_SanctionPublishedFile_Request: CPublishedFile_SanctionPublishedFile_Request;
  CPublishedFile_SanctionPublishedFile_Response: CPublishedFile_SanctionPublishedFile_Response;
  CPublishedFile_SetCollectionChildren_Request: CPublishedFile_SetCollectionChildren_Request;
  CPublishedFile_SetCollectionChildren_Response: CPublishedFile_SetCollectionChildren_Response;
  CPublishedFile_SetPlaytimeForControllerConfigs_Request: CPublishedFile_SetPlaytimeForControllerConfigs_Request;
  CPublishedFile_SetPlaytimeForControllerConfigs_Response: CPublishedFile_SetPlaytimeForControllerConfigs_Response;
  CPublishedFile_SetSubscriptionListFromCollection_Request: CPublishedFile_SetSubscriptionListFromCollection_Request;
  CPublishedFile_SetSubscriptionListFromCollection_Response: CPublishedFile_SetSubscriptionListFromCollection_Response;
  CPublishedFile_StartPlaytimeTracking_Request: CPublishedFile_StartPlaytimeTracking_Request;
  CPublishedFile_StartPlaytimeTracking_Response: CPublishedFile_StartPlaytimeTracking_Response;
  CPublishedFile_StopPlaytimeTracking_Request: CPublishedFile_StopPlaytimeTracking_Request;
  CPublishedFile_StopPlaytimeTracking_Response: CPublishedFile_StopPlaytimeTracking_Response;
  CPublishedFile_StopPlaytimeTrackingForAllAppItems_Request: CPublishedFile_StopPlaytimeTrackingForAllAppItems_Request;
  CPublishedFile_StopPlaytimeTrackingForAllAppItems_Response: CPublishedFile_StopPlaytimeTrackingForAllAppItems_Response;
  CPublishedFile_Subscribe_Request: CPublishedFile_Subscribe_Request;
  CPublishedFile_Subscribe_Response: CPublishedFile_Subscribe_Response;
  CPublishedFile_Unsubscribe_Request: CPublishedFile_Unsubscribe_Request;
  CPublishedFile_Unsubscribe_Response: CPublishedFile_Unsubscribe_Response;
  CPublishedFile_Update_Request: CPublishedFile_Update_Request;
  CPublishedFile_Update_Response: CPublishedFile_Update_Response;
  CPublishedFile_UpdateContentDescriptors_Request: CPublishedFile_UpdateContentDescriptors_Request;
  CPublishedFile_UpdateContentDescriptors_Response: CPublishedFile_UpdateContentDescriptors_Response;
  CPublishedFile_Vote_Request: CPublishedFile_Vote_Request;
  CPublishedFile_Vote_Response: CPublishedFile_Vote_Response;
  CQueryCache_GetDocument_Request: CQueryCache_GetDocument_Request;
  CQueryCache_GetDocument_Response: CQueryCache_GetDocument_Response;
  CQueryCache_SetDocument_Notification: CQueryCache_SetDocument_Notification;
  CQueuedMatchmaking_SearchForGame_Request: CQueuedMatchmaking_SearchForGame_Request;
  CQueuedMatchmaking_SearchForGame_Response: CQueuedMatchmaking_SearchForGame_Response;
  CQueuedMatchmakingGameHost_EndGame_Request: CQueuedMatchmakingGameHost_EndGame_Request;
  CQueuedMatchmakingGameHost_EndGame_Response: CQueuedMatchmakingGameHost_EndGame_Response;
  CQueuedMatchmakingGameHost_SearchForPlayers_Request: CQueuedMatchmakingGameHost_SearchForPlayers_Request;
  CQueuedMatchmakingGameHost_SearchForPlayers_Response: CQueuedMatchmakingGameHost_SearchForPlayers_Response;
  CQueuedMatchmakingGameHost_SubmitPlayerResult_Request: CQueuedMatchmakingGameHost_SubmitPlayerResult_Request;
  CQueuedMatchmakingGameHost_SubmitPlayerResult_Response: CQueuedMatchmakingGameHost_SubmitPlayerResult_Response;
  CQuitRequest: CQuitRequest;
  CRecordedInput: CRecordedInput;
  CRecordedInputStream: CRecordedInputStream;
  CRemoteClient_AddClientTask_Request: CRemoteClient_AddClientTask_Request;
  CRemoteClient_AddClientTask_Response: CRemoteClient_AddClientTask_Response;
  CRemoteClient_AllocateRelayServer_Request: CRemoteClient_AllocateRelayServer_Request;
  CRemoteClient_AllocateRelayServer_Response: CRemoteClient_AllocateRelayServer_Response;
  CRemoteClient_AllocateSDR_Request: CRemoteClient_AllocateSDR_Request;
  CRemoteClient_AllocateSDR_Response: CRemoteClient_AllocateSDR_Response;
  CRemoteClient_CancelPairing_Notification: CRemoteClient_CancelPairing_Notification;
  CRemoteClient_CancelPairing_Request: CRemoteClient_CancelPairing_Request;
  CRemoteClient_CancelPairing_Response: CRemoteClient_CancelPairing_Response;
  CRemoteClient_ClientDetails: CRemoteClient_ClientDetails;
  CRemoteClient_ClientLogin: CRemoteClient_ClientLogin;
  CRemoteClient_CreateRemotePlayTogetherInvitation_Request: CRemoteClient_CreateRemotePlayTogetherInvitation_Request;
  CRemoteClient_CreateRemotePlayTogetherInvitation_Response: CRemoteClient_CreateRemotePlayTogetherInvitation_Response;
  CRemoteClient_CreateSession_Request: CRemoteClient_CreateSession_Request;
  CRemoteClient_CreateSession_Response: CRemoteClient_CreateSession_Response;
  CRemoteClient_DeleteRemotePlayTogetherInvitation_Request: CRemoteClient_DeleteRemotePlayTogetherInvitation_Request;
  CRemoteClient_DeleteRemotePlayTogetherInvitation_Response: CRemoteClient_DeleteRemotePlayTogetherInvitation_Response;
  CRemoteClient_DeleteSession_Notification: CRemoteClient_DeleteSession_Notification;
  CRemoteClient_DeviceDetails: CRemoteClient_DeviceDetails;
  CRemoteClient_DisableSteamBroadcast_Notification: CRemoteClient_DisableSteamBroadcast_Notification;
  CRemoteClient_EnableSteamBroadcast_Notification: CRemoteClient_EnableSteamBroadcast_Notification;
  CRemoteClient_GetPairingInfo_Request: CRemoteClient_GetPairingInfo_Request;
  CRemoteClient_GetPairingInfo_Response: CRemoteClient_GetPairingInfo_Response;
  CRemoteClient_GetRecentClients_Request: CRemoteClient_GetRecentClients_Request;
  CRemoteClient_GetRecentClients_Response: CRemoteClient_GetRecentClients_Response;
  CRemoteClient_GetReplies_Request: CRemoteClient_GetReplies_Request;
  CRemoteClient_GetReplies_Response: CRemoteClient_GetReplies_Response;
  CRemoteClient_LookupRemotePlayTogetherInvitation_Request: CRemoteClient_LookupRemotePlayTogetherInvitation_Request;
  CRemoteClient_LookupRemotePlayTogetherInvitation_Response: CRemoteClient_LookupRemotePlayTogetherInvitation_Response;
  CRemoteClient_MarkTaskComplete_Request: CRemoteClient_MarkTaskComplete_Request;
  CRemoteClient_MarkTaskComplete_Response: CRemoteClient_MarkTaskComplete_Response;
  CRemoteClient_Offline_Notification: CRemoteClient_Offline_Notification;
  CRemoteClient_Online_Notification: CRemoteClient_Online_Notification;
  CRemoteClient_RegisterStatusUpdate_Notification: CRemoteClient_RegisterStatusUpdate_Notification;
  CRemoteClient_RemotePacket_Notification: CRemoteClient_RemotePacket_Notification;
  CRemoteClient_ReplyPacket_Notification: CRemoteClient_ReplyPacket_Notification;
  CRemoteClient_SetPairingInfo_Request: CRemoteClient_SetPairingInfo_Request;
  CRemoteClient_SetPairingInfo_Response: CRemoteClient_SetPairingInfo_Response;
  CRemoteClient_StartPairing_Request: CRemoteClient_StartPairing_Request;
  CRemoteClient_StartPairing_Response: CRemoteClient_StartPairing_Response;
  CRemoteClient_SteamBroadcast_Notification: CRemoteClient_SteamBroadcast_Notification;
  CRemoteClient_SteamToSteam_Notification: CRemoteClient_SteamToSteam_Notification;
  CRemoteClient_Task: CRemoteClient_Task;
  CRemoteClient_TaskList_Notification: CRemoteClient_TaskList_Notification;
  CRemoteClient_UnregisterStatusUpdate_Notification: CRemoteClient_UnregisterStatusUpdate_Notification;
  CRemoteHIDMsg: CRemoteHIDMsg;
  CRemotePlay_SessionStarted_Request: CRemotePlay_SessionStarted_Request;
  CRemotePlay_SessionStarted_Response: CRemotePlay_SessionStarted_Response;
  CRemotePlay_SessionStopped_Notification: CRemotePlay_SessionStopped_Notification;
  CRemotePlayTogether_Notification: CRemotePlayTogether_Notification;
  CRemotePlayTogetherGroupUpdateMsg: CRemotePlayTogetherGroupUpdateMsg;
  CRemoveAuthenticatorViaChallengeContinue_Replacement_Token: CRemoveAuthenticatorViaChallengeContinue_Replacement_Token;
  CReservationPositionMessage: CReservationPositionMessage;
  CResumeControllerInputMsg: CResumeControllerInputMsg;
  CResumeMsg: CResumeMsg;
  CSaveTouchConfigLayoutMsg: CSaveTouchConfigLayoutMsg;
  CScreensaver_ActiveStateChanged_Notification: CScreensaver_ActiveStateChanged_Notification;
  CScreensaver_ForceScreensaver_Request: CScreensaver_ForceScreensaver_Request;
  CScreensaver_ForceScreensaver_Response: CScreensaver_ForceScreensaver_Response;
  CScreensaver_GetActiveState_Request: CScreensaver_GetActiveState_Request;
  CScreensaver_GetActiveState_Response: CScreensaver_GetActiveState_Response;
  CScreensaver_GetLocalScreensavers_Request: CScreensaver_GetLocalScreensavers_Request;
  CScreensaver_GetLocalScreensavers_Response: CScreensaver_GetLocalScreensavers_Response;
  CSeasonPass: CSeasonPass;
  CSeasonPassDateAndDisplay: CSeasonPassDateAndDisplay;
  CSeasonPassMilestone: CSeasonPassMilestone;
  CServerHandshakeMsg: CServerHandshakeMsg;
  CSetActivityMsg: CSetActivityMsg;
  CSetBitrateOverrideMsg: CSetBitrateOverrideMsg;
  CSetCapslockMsg: CSetCapslockMsg;
  CSetCaptureSizeMsg: CSetCaptureSizeMsg;
  CSetCursorImageMsg: CSetCursorImageMsg;
  CSetCursorMsg: CSetCursorMsg;
  CSetCursorScaleMsg: CSetCursorScaleMsg;
  CSetFlashStateMsg: CSetFlashStateMsg;
  CSetGammaRampMsg: CSetGammaRampMsg;
  CSetIconMsg: CSetIconMsg;
  CSetInputTemporarilyDisabledMsg: CSetInputTemporarilyDisabledMsg;
  CSetKeymapMsg: CSetKeymapMsg;
  CSetQoSMsg: CSetQoSMsg;
  CSetQualityOverrideMsg: CSetQualityOverrideMsg;
  CSetSpectatorModeMsg: CSetSpectatorModeMsg;
  CSetStreamingClientConfig: CSetStreamingClientConfig;
  CSetSupportedColorspacesMsg: CSetSupportedColorspacesMsg;
  CSetTargetBitrateMsg: CSetTargetBitrateMsg;
  CSetTargetFramerateMsg: CSetTargetFramerateMsg;
  CSetTitleMsg: CSetTitleMsg;
  CSetTouchConfigDataMsg: CSetTouchConfigDataMsg;
  CSetTouchIconDataMsg: CSetTouchIconDataMsg;
  CShader_GetBucketManifest_Request: CShader_GetBucketManifest_Request;
  CShader_GetBucketManifest_Response: CShader_GetBucketManifest_Response;
  CShader_GetShaderReportingCadence_Request: CShader_GetShaderReportingCadence_Request;
  CShader_GetShaderReportingCadence_Response: CShader_GetShaderReportingCadence_Response;
  CShader_GetStaleBucket_Request: CShader_GetStaleBucket_Request;
  CShader_GetStaleBucket_Response: CShader_GetStaleBucket_Response;
  CShader_RegisterShader_Request: CShader_RegisterShader_Request;
  CShader_RegisterShader_Response: CShader_RegisterShader_Response;
  CShader_ReportBucketProcessingComplete_Request: CShader_ReportBucketProcessingComplete_Request;
  CShader_ReportBucketProcessingComplete_Response: CShader_ReportBucketProcessingComplete_Response;
  CShader_ReportExternalBuild_Request: CShader_ReportExternalBuild_Request;
  CShader_ReportExternalBuild_Response: CShader_ReportExternalBuild_Response;
  CShader_SendShader_Request: CShader_SendShader_Request;
  CShader_SendShader_Response: CShader_SendShader_Response;
  CSharedJSContext_GetDesiredSteamUIWindows_Request: CSharedJSContext_GetDesiredSteamUIWindows_Request;
  CSharedJSContext_GetDesiredSteamUIWindows_Response: CSharedJSContext_GetDesiredSteamUIWindows_Response;
  CShowCursorMsg: CShowCursorMsg;
  CShowOnScreenKeyboardMsg: CShowOnScreenKeyboardMsg;
  CSiteLicense_ClientGetAvailableSeats_Request: CSiteLicense_ClientGetAvailableSeats_Request;
  CSiteLicense_ClientGetAvailableSeats_Response: CSiteLicense_ClientGetAvailableSeats_Response;
  CSiteLicense_ClientSeatCheckout_Notification: CSiteLicense_ClientSeatCheckout_Notification;
  CSiteLicense_ClientSeatCheckout_Request: CSiteLicense_ClientSeatCheckout_Request;
  CSiteLicense_ClientSeatCheckout_Response: CSiteLicense_ClientSeatCheckout_Response;
  CSiteLicense_InitiateAssociation_Request: CSiteLicense_InitiateAssociation_Request;
  CSiteLicense_InitiateAssociation_Response: CSiteLicense_InitiateAssociation_Response;
  CSiteLicense_LCSAssociateUser_Request: CSiteLicense_LCSAssociateUser_Request;
  CSiteLicense_LCSAssociateUser_Response: CSiteLicense_LCSAssociateUser_Response;
  CSiteLicense_LCSAuthenticate_Request: CSiteLicense_LCSAuthenticate_Request;
  CSiteLicense_LCSAuthenticate_Response: CSiteLicense_LCSAuthenticate_Response;
  CSiteManagerClient_IncomingClient_Request: CSiteManagerClient_IncomingClient_Request;
  CSiteManagerClient_IncomingClient_Response: CSiteManagerClient_IncomingClient_Response;
  CSleepManager_GetState_Request: CSleepManager_GetState_Request;
  CSleepManager_GetState_Response: CSleepManager_GetState_Response;
  CSleepManager_RequestSleep_Request: CSleepManager_RequestSleep_Request;
  CSleepManager_RequestSleep_Response: CSleepManager_RequestSleep_Response;
  CSleepManager_RequestSuspend_Notification: CSleepManager_RequestSuspend_Notification;
  CSleepManager_ResumeFromSuspend_Notification: CSleepManager_ResumeFromSuspend_Notification;
  CSleepManager_ShowPowerMenu_Notification: CSleepManager_ShowPowerMenu_Notification;
  CSleepManager_StateChanged_Notification: CSleepManager_StateChanged_Notification;
  CSleepManager_SwitchToPowerState_Request: CSleepManager_SwitchToPowerState_Request;
  CSleepManager_SwitchToPowerState_Response: CSleepManager_SwitchToPowerState_Response;
  CStartAudioDataMsg: CStartAudioDataMsg;
  CStartNetworkTestMsg: CStartNetworkTestMsg;
  CStartVideoDataMsg: CStartVideoDataMsg;
  CSteamDeckCompatibility_SetFeedback_Request: CSteamDeckCompatibility_SetFeedback_Request;
  CSteamDeckCompatibility_SetFeedback_Response: CSteamDeckCompatibility_SetFeedback_Response;
  CSteamDeckCompatibility_ShouldPrompt_Request: CSteamDeckCompatibility_ShouldPrompt_Request;
  CSteamDeckCompatibility_ShouldPrompt_Response: CSteamDeckCompatibility_ShouldPrompt_Response;
  CSteamEngine_GetGameIDForPID_Request: CSteamEngine_GetGameIDForPID_Request;
  CSteamEngine_GetGameIDForPID_Response: CSteamEngine_GetGameIDForPID_Response;
  CSteamEngine_GetTextFilterDictionary_Request: CSteamEngine_GetTextFilterDictionary_Request;
  CSteamEngine_GetTextFilterDictionary_Response: CSteamEngine_GetTextFilterDictionary_Response;
  CSteamEngine_SearchAppDataCacheByStoreKeywords_Request: CSteamEngine_SearchAppDataCacheByStoreKeywords_Request;
  CSteamEngine_SearchAppDataCacheByStoreKeywords_Response: CSteamEngine_SearchAppDataCacheByStoreKeywords_Response;
  CSteamEngine_SetOverlayEscapeKeyHandling_Notification: CSteamEngine_SetOverlayEscapeKeyHandling_Notification;
  CSteamEngine_TextFilterDictionaryChanged_Notification: CSteamEngine_TextFilterDictionaryChanged_Notification;
  CSteamEngine_UpdateTextFilterDictionary_Notification: CSteamEngine_UpdateTextFilterDictionary_Notification;
  CSteamInputService_ControllerAccessibilityStrings_Request: CSteamInputService_ControllerAccessibilityStrings_Request;
  CSteamInputService_ControllerAccessibilityStrings_Response: CSteamInputService_ControllerAccessibilityStrings_Response;
  CSteamInputService_ControllerAxesStateChange_Notification: CSteamInputService_ControllerAxesStateChange_Notification;
  CSteamInputService_ControllerBatteryState_Notification: CSteamInputService_ControllerBatteryState_Notification;
  CSteamInputService_ControllerButtonStateChanged_Notification: CSteamInputService_ControllerButtonStateChanged_Notification;
  CSteamInputService_ControllerDisconnected_Notification: CSteamInputService_ControllerDisconnected_Notification;
  CSteamInputService_ControllerListChanged_Notification: CSteamInputService_ControllerListChanged_Notification;
  CSteamInputService_ControllerPairingChanged_Notification: CSteamInputService_ControllerPairingChanged_Notification;
  CSteamInputService_ControllerPowerMenu_Notification: CSteamInputService_ControllerPowerMenu_Notification;
  CSteamInputService_ControllerStateFlow_Request: CSteamInputService_ControllerStateFlow_Request;
  CSteamInputService_ControllerStateFlow_Response: CSteamInputService_ControllerStateFlow_Response;
  CSteamInputService_EnableDockedInput_Request: CSteamInputService_EnableDockedInput_Request;
  CSteamInputService_EnableDockedInput_Response: CSteamInputService_EnableDockedInput_Response;
  CSteamInputService_EnableQosStatus_Request: CSteamInputService_EnableQosStatus_Request;
  CSteamInputService_EnableQosStatus_Response: CSteamInputService_EnableQosStatus_Response;
  CSteamInputService_FirstSteamControllerConnection_Notification: CSteamInputService_FirstSteamControllerConnection_Notification;
  CSteamInputService_ForgetDonglePairingBond_Request: CSteamInputService_ForgetDonglePairingBond_Request;
  CSteamInputService_ForgetDonglePairingBond_Response: CSteamInputService_ForgetDonglePairingBond_Response;
  CSteamInputService_ForgetTritonPairingBond_Request: CSteamInputService_ForgetTritonPairingBond_Request;
  CSteamInputService_ForgetTritonPairingBond_Response: CSteamInputService_ForgetTritonPairingBond_Response;
  CSteamInputService_GetControllerList_Request: CSteamInputService_GetControllerList_Request;
  CSteamInputService_GetControllerList_Response: CSteamInputService_GetControllerList_Response;
  CSteamInputService_GetControllerName_Request: CSteamInputService_GetControllerName_Request;
  CSteamInputService_GetControllerName_Response: CSteamInputService_GetControllerName_Response;
  CSteamInputService_GetDongles_Request: CSteamInputService_GetDongles_Request;
  CSteamInputService_GetDongles_Response: CSteamInputService_GetDongles_Response;
  CSteamInputService_GetTritonPairingInfo_Request: CSteamInputService_GetTritonPairingInfo_Request;
  CSteamInputService_GetTritonPairingInfo_Response: CSteamInputService_GetTritonPairingInfo_Response;
  CSteamInputService_GyroAccelerometerChanged_Notification: CSteamInputService_GyroAccelerometerChanged_Notification;
  CSteamInputService_GyroCalibration_Notification: CSteamInputService_GyroCalibration_Notification;
  CSteamInputService_GyroQuaternionChanged_Notification: CSteamInputService_GyroQuaternionChanged_Notification;
  CSteamInputService_GyroSoftwareCalibration_Request: CSteamInputService_GyroSoftwareCalibration_Request;
  CSteamInputService_GyroSoftwareCalibration_Response: CSteamInputService_GyroSoftwareCalibration_Response;
  CSteamInputService_GyroSpeedChanged_Notification: CSteamInputService_GyroSpeedChanged_Notification;
  CSteamInputService_InitControllerList_Request: CSteamInputService_InitControllerList_Request;
  CSteamInputService_InitControllerList_Response: CSteamInputService_InitControllerList_Response;
  CSteamInputService_PairDongleTritonConnected_Request: CSteamInputService_PairDongleTritonConnected_Request;
  CSteamInputService_PairDongleTritonConnected_Response: CSteamInputService_PairDongleTritonConnected_Response;
  CSteamInputService_RawControllerDetailItem: CSteamInputService_RawControllerDetailItem;
  CSteamInputService_ShouldTritonPairInOobe_Request: CSteamInputService_ShouldTritonPairInOobe_Request;
  CSteamInputService_ShouldTritonPairInOobe_Response: CSteamInputService_ShouldTritonPairInOobe_Response;
  CSteamInputService_SteamDonglesChanged_Notification: CSteamInputService_SteamDonglesChanged_Notification;
  CSteamInputService_TritonQos_Notification: CSteamInputService_TritonQos_Notification;
  CSteamInputService_TritonUndocked_Notification: CSteamInputService_TritonUndocked_Notification;
  CSteamInputService_UnpairedTritonDocked_Notification: CSteamInputService_UnpairedTritonDocked_Notification;
  CSteamInputService_UnpairedTritonPluggedIn_Notification: CSteamInputService_UnpairedTritonPluggedIn_Notification;
  CSteamInputService_WaitInitialControllerStateEnumerated_Request: CSteamInputService_WaitInitialControllerStateEnumerated_Request;
  CSteamInputService_WaitInitialControllerStateEnumerated_Response: CSteamInputService_WaitInitialControllerStateEnumerated_Response;
  CSteamNotification_NotificationsReceived_Notification: CSteamNotification_NotificationsReceived_Notification;
  CSteamNotification_PreferencesUpdated_Notification: CSteamNotification_PreferencesUpdated_Notification;
  CSteamOS_GetUserHasPassword_Request: CSteamOS_GetUserHasPassword_Request;
  CSteamOS_GetUserHasPassword_Response: CSteamOS_GetUserHasPassword_Response;
  CSteamOS_SetUserPassword_Request: CSteamOS_SetUserPassword_Request;
  CSteamOS_SetUserPassword_Response: CSteamOS_SetUserPassword_Response;
  CSteamOSManager_ApplyMandatoryUpdate_Request: CSteamOSManager_ApplyMandatoryUpdate_Request;
  CSteamOSManager_ApplyMandatoryUpdate_Response: CSteamOSManager_ApplyMandatoryUpdate_Response;
  CSteamOSManager_CECWakeAndSetActive_Request: CSteamOSManager_CECWakeAndSetActive_Request;
  CSteamOSManager_CECWakeAndSetActive_Response: CSteamOSManager_CECWakeAndSetActive_Response;
  CSteamOSManager_FactoryReset_Request: CSteamOSManager_FactoryReset_Request;
  CSteamOSManager_FactoryReset_Response: CSteamOSManager_FactoryReset_Response;
  CSteamOSManager_GetState_Request: CSteamOSManager_GetState_Request;
  CSteamOSManager_GetState_Response: CSteamOSManager_GetState_Response;
  CSteamOSManager_GetSteamVRPaths_Request: CSteamOSManager_GetSteamVRPaths_Request;
  CSteamOSManager_GetSteamVRPaths_Response: CSteamOSManager_GetSteamVRPaths_Response;
  CSteamOSManager_IsTelemetryHelperAvailable_Request: CSteamOSManager_IsTelemetryHelperAvailable_Request;
  CSteamOSManager_IsTelemetryHelperAvailable_Response: CSteamOSManager_IsTelemetryHelperAvailable_Response;
  CSteamOSManager_OptOutOfSideloadedClient_Request: CSteamOSManager_OptOutOfSideloadedClient_Request;
  CSteamOSManager_OptOutOfSideloadedClient_Response: CSteamOSManager_OptOutOfSideloadedClient_Response;
  CSteamOSManager_PrepareFactoryImageTest_Request: CSteamOSManager_PrepareFactoryImageTest_Request;
  CSteamOSManager_PrepareFactoryImageTest_Response: CSteamOSManager_PrepareFactoryImageTest_Response;
  CSteamOSManager_RefreshScreenReaderAutoLocale_Request: CSteamOSManager_RefreshScreenReaderAutoLocale_Request;
  CSteamOSManager_RefreshScreenReaderAutoLocale_Response: CSteamOSManager_RefreshScreenReaderAutoLocale_Response;
  CSteamOSManager_SetDefaultDesktopSession_Request: CSteamOSManager_SetDefaultDesktopSession_Request;
  CSteamOSManager_SetDefaultDesktopSession_Response: CSteamOSManager_SetDefaultDesktopSession_Response;
  CSteamOSManager_SetDesktopAsDefaultLoginMode_Request: CSteamOSManager_SetDesktopAsDefaultLoginMode_Request;
  CSteamOSManager_SetDesktopAsDefaultLoginMode_Response: CSteamOSManager_SetDesktopAsDefaultLoginMode_Response;
  CSteamOSManager_SetSteamVRPath_Request: CSteamOSManager_SetSteamVRPath_Request;
  CSteamOSManager_SetSteamVRPath_Response: CSteamOSManager_SetSteamVRPath_Response;
  CSteamOSManager_StateChanged_Notification: CSteamOSManager_StateChanged_Notification;
  CSteamOSManager_SwitchToDesktop_Request: CSteamOSManager_SwitchToDesktop_Request;
  CSteamOSManager_SwitchToDesktop_Response: CSteamOSManager_SwitchToDesktop_Response;
  CSteamOSManagerState: CSteamOSManagerState;
  CSteamOSSLS_GetState_Request: CSteamOSSLS_GetState_Request;
  CSteamOSSLS_GetState_Response: CSteamOSSLS_GetState_Response;
  CSteamOSSLS_SetEnabled_Request: CSteamOSSLS_SetEnabled_Request;
  CSteamOSSLS_SetEnabled_Response: CSteamOSSLS_SetEnabled_Response;
  CSteamOSSLS_SetPluginEnabled_Request: CSteamOSSLS_SetPluginEnabled_Request;
  CSteamOSSLS_SetPluginEnabled_Response: CSteamOSSLS_SetPluginEnabled_Response;
  CSteamOSSLS_StateChanged_Notification: CSteamOSSLS_StateChanged_Notification;
  CSteamOSSLSPlugin: CSteamOSSLSPlugin;
  CSteamOSSLSState: CSteamOSSLSState;
  CSteamTV_AddChatBan_Request: CSteamTV_AddChatBan_Request;
  CSteamTV_AddChatBan_Response: CSteamTV_AddChatBan_Response;
  CSteamTV_AddChatModerator_Request: CSteamTV_AddChatModerator_Request;
  CSteamTV_AddChatModerator_Response: CSteamTV_AddChatModerator_Response;
  CSteamTV_AddWordBan_Request: CSteamTV_AddWordBan_Request;
  CSteamTV_AddWordBan_Response: CSteamTV_AddWordBan_Response;
  CSteamTV_AppCheer_Request: CSteamTV_AppCheer_Request;
  CSteamTV_AppCheer_Response: CSteamTV_AppCheer_Response;
  CSteamTV_AppCheer_SingleCheerType: CSteamTV_AppCheer_SingleCheerType;
  CSteamTV_BroadcastClipInfo: CSteamTV_BroadcastClipInfo;
  CSteamTV_ChatBan: CSteamTV_ChatBan;
  CSteamTV_ChatModerator: CSteamTV_ChatModerator;
  CSteamTV_CreateBroadcastChannel_Request: CSteamTV_CreateBroadcastChannel_Request;
  CSteamTV_CreateBroadcastChannel_Response: CSteamTV_CreateBroadcastChannel_Response;
  CSteamTV_FollowBroadcastChannel_Request: CSteamTV_FollowBroadcastChannel_Request;
  CSteamTV_FollowBroadcastChannel_Response: CSteamTV_FollowBroadcastChannel_Response;
  CSteamTV_Game: CSteamTV_Game;
  CSteamTV_GetBroadcastChannelBroadcasters_Request: CSteamTV_GetBroadcastChannelBroadcasters_Request;
  CSteamTV_GetBroadcastChannelBroadcasters_Response: CSteamTV_GetBroadcastChannelBroadcasters_Response;
  CSteamTV_GetBroadcastChannelClips_Request: CSteamTV_GetBroadcastChannelClips_Request;
  CSteamTV_GetBroadcastChannelClips_Response: CSteamTV_GetBroadcastChannelClips_Response;
  CSteamTV_GetBroadcastChannelID_Request: CSteamTV_GetBroadcastChannelID_Request;
  CSteamTV_GetBroadcastChannelID_Response: CSteamTV_GetBroadcastChannelID_Response;
  CSteamTV_GetBroadcastChannelImages_Request: CSteamTV_GetBroadcastChannelImages_Request;
  CSteamTV_GetBroadcastChannelImages_Response: CSteamTV_GetBroadcastChannelImages_Response;
  CSteamTV_GetBroadcastChannelInteraction_Request: CSteamTV_GetBroadcastChannelInteraction_Request;
  CSteamTV_GetBroadcastChannelInteraction_Response: CSteamTV_GetBroadcastChannelInteraction_Response;
  CSteamTV_GetBroadcastChannelLinks_Request: CSteamTV_GetBroadcastChannelLinks_Request;
  CSteamTV_GetBroadcastChannelLinks_Response: CSteamTV_GetBroadcastChannelLinks_Response;
  CSteamTV_GetBroadcastChannelProfile_Request: CSteamTV_GetBroadcastChannelProfile_Request;
  CSteamTV_GetBroadcastChannelProfile_Response: CSteamTV_GetBroadcastChannelProfile_Response;
  CSteamTV_GetBroadcastChannelStatus_Request: CSteamTV_GetBroadcastChannelStatus_Request;
  CSteamTV_GetBroadcastChannelStatus_Response: CSteamTV_GetBroadcastChannelStatus_Response;
  CSteamTV_GetChannels_Request: CSteamTV_GetChannels_Request;
  CSteamTV_GetChannels_Response: CSteamTV_GetChannels_Response;
  CSteamTV_GetChatBans_Request: CSteamTV_GetChatBans_Request;
  CSteamTV_GetChatBans_Response: CSteamTV_GetChatBans_Response;
  CSteamTV_GetChatModerators_Request: CSteamTV_GetChatModerators_Request;
  CSteamTV_GetChatModerators_Response: CSteamTV_GetChatModerators_Response;
  CSteamTV_GetFollowedChannels_Request: CSteamTV_GetFollowedChannels_Request;
  CSteamTV_GetFollowedChannels_Response: CSteamTV_GetFollowedChannels_Response;
  CSteamTV_GetGames_Request: CSteamTV_GetGames_Request;
  CSteamTV_GetGames_Response: CSteamTV_GetGames_Response;
  CSteamTV_GetHomePageContents_Request: CSteamTV_GetHomePageContents_Request;
  CSteamTV_GetHomePageContents_Response: CSteamTV_GetHomePageContents_Response;
  CSteamTV_GetMyBroadcastChannels_Request: CSteamTV_GetMyBroadcastChannels_Request;
  CSteamTV_GetMyBroadcastChannels_Response: CSteamTV_GetMyBroadcastChannels_Response;
  CSteamTV_GetSteamTVUserSettings_Request: CSteamTV_GetSteamTVUserSettings_Request;
  CSteamTV_GetSteamTVUserSettings_Response: CSteamTV_GetSteamTVUserSettings_Response;
  CSteamTV_GetSubscribedChannels_Request: CSteamTV_GetSubscribedChannels_Request;
  CSteamTV_GetSubscribedChannels_Response: CSteamTV_GetSubscribedChannels_Response;
  CSteamTV_GetWordBans_Request: CSteamTV_GetWordBans_Request;
  CSteamTV_GetWordBans_Response: CSteamTV_GetWordBans_Response;
  CSteamTV_HomePageContentRow: CSteamTV_HomePageContentRow;
  CSteamTV_HomePageTemplate_ConveyorBelt: CSteamTV_HomePageTemplate_ConveyorBelt;
  CSteamTV_HomePageTemplate_Developer: CSteamTV_HomePageTemplate_Developer;
  CSteamTV_HomePageTemplate_Event: CSteamTV_HomePageTemplate_Event;
  CSteamTV_HomePageTemplate_GameList: CSteamTV_HomePageTemplate_GameList;
  CSteamTV_HomePageTemplate_QuickExplore: CSteamTV_HomePageTemplate_QuickExplore;
  CSteamTV_HomePageTemplate_SingleGame: CSteamTV_HomePageTemplate_SingleGame;
  CSteamTV_HomePageTemplate_Takeover: CSteamTV_HomePageTemplate_Takeover;
  CSteamTV_HomePageTemplate_WatchParty: CSteamTV_HomePageTemplate_WatchParty;
  CSteamTV_JoinChat_Request: CSteamTV_JoinChat_Request;
  CSteamTV_JoinChat_Response: CSteamTV_JoinChat_Response;
  CSteamTV_ReportBroadcastChannel_Request: CSteamTV_ReportBroadcastChannel_Request;
  CSteamTV_ReportBroadcastChannel_Response: CSteamTV_ReportBroadcastChannel_Response;
  CSteamTV_Search_Request: CSteamTV_Search_Request;
  CSteamTV_Search_Response: CSteamTV_Search_Response;
  CSteamTV_SetBroadcastChannelImage_Request: CSteamTV_SetBroadcastChannelImage_Request;
  CSteamTV_SetBroadcastChannelImage_Response: CSteamTV_SetBroadcastChannelImage_Response;
  CSteamTV_SetBroadcastChannelLinkRegions_Request: CSteamTV_SetBroadcastChannelLinkRegions_Request;
  CSteamTV_SetBroadcastChannelLinkRegions_Response: CSteamTV_SetBroadcastChannelLinkRegions_Response;
  CSteamTV_SetBroadcastChannelProfile_Request: CSteamTV_SetBroadcastChannelProfile_Request;
  CSteamTV_SetBroadcastChannelProfile_Response: CSteamTV_SetBroadcastChannelProfile_Response;
  CSteamTV_SetSteamTVUserSettings_Request: CSteamTV_SetSteamTVUserSettings_Request;
  CSteamTV_SetSteamTVUserSettings_Response: CSteamTV_SetSteamTVUserSettings_Response;
  CSteamTV_SubscribeBroadcastChannel_Request: CSteamTV_SubscribeBroadcastChannel_Request;
  CSteamTV_SubscribeBroadcastChannel_Response: CSteamTV_SubscribeBroadcastChannel_Response;
  CSteamVRPathRecord: CSteamVRPathRecord;
  CStopAudioDataMsg: CStopAudioDataMsg;
  CStopRequest: CStopRequest;
  CStopVideoDataMsg: CStopVideoDataMsg;
  CStorageDeviceManager_Adopt_Request: CStorageDeviceManager_Adopt_Request;
  CStorageDeviceManager_Adopt_Response: CStorageDeviceManager_Adopt_Response;
  CStorageDeviceManager_Eject_Request: CStorageDeviceManager_Eject_Request;
  CStorageDeviceManager_Eject_Response: CStorageDeviceManager_Eject_Response;
  CStorageDeviceManager_Format_Request: CStorageDeviceManager_Format_Request;
  CStorageDeviceManager_Format_Response: CStorageDeviceManager_Format_Response;
  CStorageDeviceManager_GetState_Request: CStorageDeviceManager_GetState_Request;
  CStorageDeviceManager_GetState_Response: CStorageDeviceManager_GetState_Response;
  CStorageDeviceManager_IsServiceAvailable_Request: CStorageDeviceManager_IsServiceAvailable_Request;
  CStorageDeviceManager_IsServiceAvailable_Response: CStorageDeviceManager_IsServiceAvailable_Response;
  CStorageDeviceManager_StateChanged_Notification: CStorageDeviceManager_StateChanged_Notification;
  CStorageDeviceManager_TrimAll_Request: CStorageDeviceManager_TrimAll_Request;
  CStorageDeviceManager_TrimAll_Response: CStorageDeviceManager_TrimAll_Response;
  CStorageDeviceManager_Unmount_Request: CStorageDeviceManager_Unmount_Request;
  CStorageDeviceManager_Unmount_Response: CStorageDeviceManager_Unmount_Response;
  CStorageDeviceManagerBlockDevice: CStorageDeviceManagerBlockDevice;
  CStorageDeviceManagerDrive: CStorageDeviceManagerDrive;
  CStorageDeviceManagerState: CStorageDeviceManagerState;
  CStore_DeleteReservationPositionMessage_Request: CStore_DeleteReservationPositionMessage_Request;
  CStore_DeleteReservationPositionMessage_Response: CStore_DeleteReservationPositionMessage_Response;
  CStore_GetAllReservationPositionMessages_Request: CStore_GetAllReservationPositionMessages_Request;
  CStore_GetAllReservationPositionMessages_Response: CStore_GetAllReservationPositionMessages_Response;
  CStore_GetDiscoveryQueue_Request: CStore_GetDiscoveryQueue_Request;
  CStore_GetDiscoveryQueue_Response: CStore_GetDiscoveryQueue_Response;
  CStore_GetDiscoveryQueueSettings_Request: CStore_GetDiscoveryQueueSettings_Request;
  CStore_GetDiscoveryQueueSettings_Response: CStore_GetDiscoveryQueueSettings_Response;
  CStore_GetDiscoveryQueueSkippedApps_Request: CStore_GetDiscoveryQueueSkippedApps_Request;
  CStore_GetDiscoveryQueueSkippedApps_Response: CStore_GetDiscoveryQueueSkippedApps_Response;
  CStore_GetGamesFollowed_Request: CStore_GetGamesFollowed_Request;
  CStore_GetGamesFollowed_Response: CStore_GetGamesFollowed_Response;
  CStore_GetGamesFollowedCount_Request: CStore_GetGamesFollowedCount_Request;
  CStore_GetGamesFollowedCount_Response: CStore_GetGamesFollowedCount_Response;
  CStore_GetLocalizedNameForTags_Request: CStore_GetLocalizedNameForTags_Request;
  CStore_GetLocalizedNameForTags_Response: CStore_GetLocalizedNameForTags_Response;
  CStore_GetMostPopularTags_Request: CStore_GetMostPopularTags_Request;
  CStore_GetMostPopularTags_Response: CStore_GetMostPopularTags_Response;
  CStore_GetRecommendedTagsForUser_Request: CStore_GetRecommendedTagsForUser_Request;
  CStore_GetRecommendedTagsForUser_Response: CStore_GetRecommendedTagsForUser_Response;
  CStore_GetStorePreferences_Request: CStore_GetStorePreferences_Request;
  CStore_GetStorePreferences_Response: CStore_GetStorePreferences_Response;
  CStore_GetTagList_Request: CStore_GetTagList_Request;
  CStore_GetTagList_Response: CStore_GetTagList_Response;
  CStore_GetTrendingAppsAmongFriends_Request: CStore_GetTrendingAppsAmongFriends_Request;
  CStore_GetTrendingAppsAmongFriends_Response: CStore_GetTrendingAppsAmongFriends_Response;
  CStore_GetUserGameInterestState_Request: CStore_GetUserGameInterestState_Request;
  CStore_GetUserGameInterestState_Response: CStore_GetUserGameInterestState_Response;
  CStore_GetWishlistDemoEmailStatus_Request: CStore_GetWishlistDemoEmailStatus_Request;
  CStore_GetWishlistDemoEmailStatus_Response: CStore_GetWishlistDemoEmailStatus_Response;
  CStore_MigratePartnerLinkTracking_Notification: CStore_MigratePartnerLinkTracking_Notification;
  CStore_PurchaseReceiptInfo: CStore_PurchaseReceiptInfo;
  CStore_QueueWishlistDemoEmailToFire_Request: CStore_QueueWishlistDemoEmailToFire_Request;
  CStore_QueueWishlistDemoEmailToFire_Response: CStore_QueueWishlistDemoEmailToFire_Response;
  CStore_RegisterCDKey_Request: CStore_RegisterCDKey_Request;
  CStore_RegisterCDKey_Response: CStore_RegisterCDKey_Response;
  CStore_ReloadAllReservationPositionMessages_Notification: CStore_ReloadAllReservationPositionMessages_Notification;
  CStore_ReportApp_Request: CStore_ReportApp_Request;
  CStore_ReportApp_Response: CStore_ReportApp_Response;
  CStore_SetReservationPositionMessage_Request: CStore_SetReservationPositionMessage_Request;
  CStore_SetReservationPositionMessage_Response: CStore_SetReservationPositionMessage_Response;
  CStore_SkipDiscoveryQueueItem_Request: CStore_SkipDiscoveryQueueItem_Request;
  CStore_SkipDiscoveryQueueItem_Response: CStore_SkipDiscoveryQueueItem_Response;
  CStore_StorePreferencesChanged_Notification: CStore_StorePreferencesChanged_Notification;
  CStore_UpdatePackageReservations_Request: CStore_UpdatePackageReservations_Request;
  CStore_UpdatePackageReservations_Response: CStore_UpdatePackageReservations_Response;
  CStore_UserPreferences: CStore_UserPreferences;
  CStore_UserTagPreferences: CStore_UserTagPreferences;
  CStoreBrowse_GetContentHubConfig_Request: CStoreBrowse_GetContentHubConfig_Request;
  CStoreBrowse_GetContentHubConfig_Response: CStoreBrowse_GetContentHubConfig_Response;
  CStoreBrowse_GetDLCForApps_Request: CStoreBrowse_GetDLCForApps_Request;
  CStoreBrowse_GetDLCForApps_Response: CStoreBrowse_GetDLCForApps_Response;
  CStoreBrowse_GetDLCForAppsSolr_Request: CStoreBrowse_GetDLCForAppsSolr_Request;
  CStoreBrowse_GetDLCForAppsSolr_Response: CStoreBrowse_GetDLCForAppsSolr_Response;
  CStoreBrowse_GetHardwareItems_Request: CStoreBrowse_GetHardwareItems_Request;
  CStoreBrowse_GetHardwareItems_Response: CStoreBrowse_GetHardwareItems_Response;
  CStoreBrowse_GetItems_Request: CStoreBrowse_GetItems_Request;
  CStoreBrowse_GetItems_Response: CStoreBrowse_GetItems_Response;
  CStoreBrowse_GetPriceStops_Request: CStoreBrowse_GetPriceStops_Request;
  CStoreBrowse_GetPriceStops_Response: CStoreBrowse_GetPriceStops_Response;
  CStoreBrowse_GetStoreCategories_Request: CStoreBrowse_GetStoreCategories_Request;
  CStoreBrowse_GetStoreCategories_Response: CStoreBrowse_GetStoreCategories_Response;
  CStoreDiscoveryQueueSettings: CStoreDiscoveryQueueSettings;
  CStorePageFilter: CStorePageFilter;
  CStreamDataLostMsg: CStreamDataLostMsg;
  CStreamingClientCaps: CStreamingClientCaps;
  CStreamingClientConfig: CStreamingClientConfig;
  CStreamingClientHandshakeInfo: CStreamingClientHandshakeInfo;
  CStreamingKeymap: CStreamingKeymap;
  CStreamingKeymapEntry: CStreamingKeymapEntry;
  CStreamingServerConfig: CStreamingServerConfig;
  CStreamingServerHandshakeInfo: CStreamingServerHandshakeInfo;
  CStreamingSessionStats: CStreamingSessionStats;
  CStreamPlayerConfig: CStreamPlayerConfig;
  CStreamVideoLimit: CStreamVideoLimit;
  CStreamVideoMode: CStreamVideoMode;
  CStreamVideoOverflowMsg: CStreamVideoOverflowMsg;
  CSupportRefreshTokenAudit: CSupportRefreshTokenAudit;
  CSupportRefreshTokenDescription: CSupportRefreshTokenDescription;
  CSystemManager_Hibernate_Request: CSystemManager_Hibernate_Request;
  CSystemManager_Hibernate_Response: CSystemManager_Hibernate_Response;
  CSystemManager_WriteFile_Request: CSystemManager_WriteFile_Request;
  CSystemManager_WriteFile_Response: CSystemManager_WriteFile_Response;
  CSystemReport_Generate_Request: CSystemReport_Generate_Request;
  CSystemReport_Generate_Response: CSystemReport_Generate_Response;
  CSystemReport_SaveToDesktop_Request: CSystemReport_SaveToDesktop_Request;
  CSystemReport_SaveToDesktop_Response: CSystemReport_SaveToDesktop_Response;
  CSystemReport_Submit_Request: CSystemReport_Submit_Request;
  CSystemReport_Submit_Response: CSystemReport_Submit_Response;
  CSystemSuspendMsg: CSystemSuspendMsg;
  CTimedTrial_GetTimeRemaining_Request: CTimedTrial_GetTimeRemaining_Request;
  CTimedTrial_GetTimeRemaining_Response: CTimedTrial_GetTimeRemaining_Response;
  CTimedTrial_RecordPlaytime_Request: CTimedTrial_RecordPlaytime_Request;
  CTimedTrial_RecordPlaytime_Response: CTimedTrial_RecordPlaytime_Response;
  CTimedTrial_ResetPlaytime_Request: CTimedTrial_ResetPlaytime_Request;
  CTimedTrial_ResetPlaytime_Response: CTimedTrial_ResetPlaytime_Response;
  CTimelineEntry: CTimelineEntry;
  CTimelineTag: CTimelineTag;
  CToggleMagnificationMsg: CToggleMagnificationMsg;
  CTouchActionSetActiveMsg: CTouchActionSetActiveMsg;
  CTouchActionSetLayerAddedMsg: CTouchActionSetLayerAddedMsg;
  CTouchActionSetLayerRemovedMsg: CTouchActionSetLayerRemovedMsg;
  CTouchConfigActiveMsg: CTouchConfigActiveMsg;
  CTransportAuth_Authenticate_Request: CTransportAuth_Authenticate_Request;
  CTransportAuth_Authenticate_Response: CTransportAuth_Authenticate_Response;
  CTransportAuth_StartShutdown_Notification: CTransportAuth_StartShutdown_Notification;
  CTransportSignalMsg: CTransportSignalMsg;
  CTransportValidation_AddNumbers_Request: CTransportValidation_AddNumbers_Request;
  CTransportValidation_AddNumbers_Response: CTransportValidation_AddNumbers_Response;
  CTransportValidation_AppendToString_Request: CTransportValidation_AppendToString_Request;
  CTransportValidation_AppendToString_Response: CTransportValidation_AppendToString_Response;
  CTransportValidation_CountOrderedBytes_Request: CTransportValidation_CountOrderedBytes_Request;
  CTransportValidation_CountOrderedBytes_Response: CTransportValidation_CountOrderedBytes_Response;
  CTransportValidation_DataRequest_Request: CTransportValidation_DataRequest_Request;
  CTransportValidation_DataRequest_Response: CTransportValidation_DataRequest_Response;
  CTransportValidation_GetLargeResponse_Request: CTransportValidation_GetLargeResponse_Request;
  CTransportValidation_GetLargeResponse_Response: CTransportValidation_GetLargeResponse_Response;
  CTransportValidation_GetLastNotifyNumber_Request: CTransportValidation_GetLastNotifyNumber_Request;
  CTransportValidation_GetLastNotifyNumber_Response: CTransportValidation_GetLastNotifyNumber_Response;
  CTransportValidation_NotifyCount_Notification: CTransportValidation_NotifyCount_Notification;
  CTransportValidation_NotifyLarge_Notification: CTransportValidation_NotifyLarge_Notification;
  CTransportValidation_NotifyNumber_Notification: CTransportValidation_NotifyNumber_Notification;
  CTransportValidation_NotifySyntheticEvent_Notification: CTransportValidation_NotifySyntheticEvent_Notification;
  CTransportValidation_NotifyText_Notification: CTransportValidation_NotifyText_Notification;
  CTransportValidation_RequestInvalidBool_Request: CTransportValidation_RequestInvalidBool_Request;
  CTransportValidation_RequestInvalidBool_Response: CTransportValidation_RequestInvalidBool_Response;
  CTransportValidation_RequestLargeNotification_Request: CTransportValidation_RequestLargeNotification_Request;
  CTransportValidation_RequestLargeNotification_Response: CTransportValidation_RequestLargeNotification_Response;
  CTransportValidation_ThreadedCount_Request: CTransportValidation_ThreadedCount_Request;
  CTransportValidation_ThreadedCount_Response: CTransportValidation_ThreadedCount_Response;
  CTransportValidation_TriggerDataRequest_Request: CTransportValidation_TriggerDataRequest_Request;
  CTransportValidation_TriggerDataRequest_Response: CTransportValidation_TriggerDataRequest_Response;
  CTransportValidation_TriggerSyntheticEvents_Request: CTransportValidation_TriggerSyntheticEvents_Request;
  CTransportValidation_TriggerSyntheticEvents_Response: CTransportValidation_TriggerSyntheticEvents_Response;
  CTransportValidationClient_AddNumbers_Request: CTransportValidationClient_AddNumbers_Request;
  CTransportValidationClient_AddNumbers_Response: CTransportValidationClient_AddNumbers_Response;
  CTritonQosStatus: CTritonQosStatus;
  CTwoFactor_AddAuthenticator_Request: CTwoFactor_AddAuthenticator_Request;
  CTwoFactor_AddAuthenticator_Response: CTwoFactor_AddAuthenticator_Response;
  CTwoFactor_FinalizeAddAuthenticator_Request: CTwoFactor_FinalizeAddAuthenticator_Request;
  CTwoFactor_FinalizeAddAuthenticator_Response: CTwoFactor_FinalizeAddAuthenticator_Response;
  CTwoFactor_RemoveAuthenticator_Request: CTwoFactor_RemoveAuthenticator_Request;
  CTwoFactor_RemoveAuthenticator_Response: CTwoFactor_RemoveAuthenticator_Response;
  CTwoFactor_RemoveAuthenticatorViaChallengeContinue_Request: CTwoFactor_RemoveAuthenticatorViaChallengeContinue_Request;
  CTwoFactor_RemoveAuthenticatorViaChallengeContinue_Response: CTwoFactor_RemoveAuthenticatorViaChallengeContinue_Response;
  CTwoFactor_RemoveAuthenticatorViaChallengeStart_Request: CTwoFactor_RemoveAuthenticatorViaChallengeStart_Request;
  CTwoFactor_RemoveAuthenticatorViaChallengeStart_Response: CTwoFactor_RemoveAuthenticatorViaChallengeStart_Response;
  CTwoFactor_Status_Request: CTwoFactor_Status_Request;
  CTwoFactor_Status_Response: CTwoFactor_Status_Response;
  CTwoFactor_Time_Request: CTwoFactor_Time_Request;
  CTwoFactor_Time_Response: CTwoFactor_Time_Response;
  CTwoFactor_UpdateTokenVersion_Request: CTwoFactor_UpdateTokenVersion_Request;
  CTwoFactor_UpdateTokenVersion_Response: CTwoFactor_UpdateTokenVersion_Response;
  CTwoFactor_UsageEvent: CTwoFactor_UsageEvent;
  CUIFontFilePackagePB: CUIFontFilePackagePB;
  CUIFontFilePB: CUIFontFilePB;
  CUser_GetCachedFriendData_Request: CUser_GetCachedFriendData_Request;
  CUser_GetCachedFriendData_Response: CUser_GetCachedFriendData_Response;
  CUser_GetSavedHardwareInfo_Request: CUser_GetSavedHardwareInfo_Request;
  CUser_GetSavedHardwareInfo_Response: CUser_GetSavedHardwareInfo_Response;
  CUser_SaveHardwareInfo_Request: CUser_SaveHardwareInfo_Request;
  CUser_SaveHardwareInfo_Response: CUser_SaveHardwareInfo_Response;
  CUserAccount_CancelLicenseForApp_Request: CUserAccount_CancelLicenseForApp_Request;
  CUserAccount_CancelLicenseForApp_Response: CUserAccount_CancelLicenseForApp_Response;
  CUserAccount_CreateFriendInviteToken_Request: CUserAccount_CreateFriendInviteToken_Request;
  CUserAccount_CreateFriendInviteToken_Response: CUserAccount_CreateFriendInviteToken_Response;
  CUserAccount_GetAccountLinkStatus_Request: CUserAccount_GetAccountLinkStatus_Request;
  CUserAccount_GetAccountLinkStatus_Response: CUserAccount_GetAccountLinkStatus_Response;
  CUserAccount_GetAvailableValveDiscountPromotions_Request: CUserAccount_GetAvailableValveDiscountPromotions_Request;
  CUserAccount_GetAvailableValveDiscountPromotions_Response: CUserAccount_GetAvailableValveDiscountPromotions_Response;
  CUserAccount_GetClientWalletDetails_Request: CUserAccount_GetClientWalletDetails_Request;
  CUserAccount_GetFriendInviteTokens_Request: CUserAccount_GetFriendInviteTokens_Request;
  CUserAccount_GetFriendInviteTokens_Response: CUserAccount_GetFriendInviteTokens_Response;
  CUserAccount_GetOptOutEmailOptions_Request: CUserAccount_GetOptOutEmailOptions_Request;
  CUserAccount_GetOptOutEmailOptions_Response: CUserAccount_GetOptOutEmailOptions_Response;
  CUserAccount_GetUserCountry_Request: CUserAccount_GetUserCountry_Request;
  CUserAccount_GetUserCountry_Response: CUserAccount_GetUserCountry_Response;
  CUserAccount_GetWalletDetails_Response: CUserAccount_GetWalletDetails_Response;
  CUserAccount_RedeemFriendInviteToken_Request: CUserAccount_RedeemFriendInviteToken_Request;
  CUserAccount_RedeemFriendInviteToken_Response: CUserAccount_RedeemFriendInviteToken_Response;
  CUserAccount_RegisterCompatTool_Request: CUserAccount_RegisterCompatTool_Request;
  CUserAccount_RegisterCompatTool_Response: CUserAccount_RegisterCompatTool_Response;
  CUserAccount_RevokeFriendInviteToken_Request: CUserAccount_RevokeFriendInviteToken_Request;
  CUserAccount_RevokeFriendInviteToken_Response: CUserAccount_RevokeFriendInviteToken_Response;
  CUserAccount_SetOptOutEmailOptions_Request: CUserAccount_SetOptOutEmailOptions_Request;
  CUserAccount_SetOptOutEmailOptions_Response: CUserAccount_SetOptOutEmailOptions_Response;
  CUserAccount_ViewFriendInviteToken_Request: CUserAccount_ViewFriendInviteToken_Request;
  CUserAccount_ViewFriendInviteToken_Response: CUserAccount_ViewFriendInviteToken_Response;
  CUserChatRoomGroupState: CUserChatRoomGroupState;
  CUserChatRoomState: CUserChatRoomState;
  CValveHWSurvey_GetSurveySchedule_Request: CValveHWSurvey_GetSurveySchedule_Request;
  CValveHWSurvey_GetSurveySchedule_Response: CValveHWSurvey_GetSurveySchedule_Response;
  CVideo_BeginGameRecordingSegmentsUpload_Request: CVideo_BeginGameRecordingSegmentsUpload_Request;
  CVideo_BeginGameRecordingSegmentsUpload_Response: CVideo_BeginGameRecordingSegmentsUpload_Response;
  CVideo_ClientGetVideoURL_Request: CVideo_ClientGetVideoURL_Request;
  CVideo_ClientGetVideoURL_Response: CVideo_ClientGetVideoURL_Response;
  CVideo_CommitGameRecordingSegmentsUpload_Request: CVideo_CommitGameRecordingSegmentsUpload_Request;
  CVideo_CommitGameRecordingSegmentsUpload_Response: CVideo_CommitGameRecordingSegmentsUpload_Response;
  CVideo_GameRecordingCommitSegmentUploads_Request: CVideo_GameRecordingCommitSegmentUploads_Request;
  CVideo_GameRecordingCommitSegmentUploads_Response: CVideo_GameRecordingCommitSegmentUploads_Response;
  CVideo_GameRecordingGetNextBatchOfSegmentsToUpload_Request: CVideo_GameRecordingGetNextBatchOfSegmentsToUpload_Request;
  CVideo_GameRecordingGetNextBatchOfSegmentsToUpload_Response: CVideo_GameRecordingGetNextBatchOfSegmentsToUpload_Response;
  CVideo_GameRecordingSegmentInfo: CVideo_GameRecordingSegmentInfo;
  CVideo_GameRecordingSegmentUploadInfo: CVideo_GameRecordingSegmentUploadInfo;
  CVideo_GetVideoBookmarks_Request: CVideo_GetVideoBookmarks_Request;
  CVideo_GetVideoBookmarks_Response: CVideo_GetVideoBookmarks_Response;
  CVideo_SetVideoBookmark_Notification: CVideo_SetVideoBookmark_Notification;
  CVideo_UnlockedH264_Notification: CVideo_UnlockedH264_Notification;
  CVideoDecoderInfoMsg: CVideoDecoderInfoMsg;
  CVideoEncoderInfoMsg: CVideoEncoderInfoMsg;
  CVideoFrameHeader: CVideoFrameHeader;
  CVideoManagerClipID: CVideoManagerClipID;
  CVirtualControllerColor: CVirtualControllerColor;
  CVirtualControllerConfig: CVirtualControllerConfig;
  CVirtualControllerElement: CVirtualControllerElement;
  CVirtualControllerGlobalConfig: CVirtualControllerGlobalConfig;
  CVirtualControllerLayout: CVirtualControllerLayout;
  CVirtualControllerLayoutPackage: CVirtualControllerLayoutPackage;
  CVirtualControllerLayouts: CVirtualControllerLayouts;
  CVirtualHereReadyMsg: CVirtualHereReadyMsg;
  CVirtualHereRequestMsg: CVirtualHereRequestMsg;
  CVirtualHereShareDeviceMsg: CVirtualHereShareDeviceMsg;
  CVRConnectionReady: CVRConnectionReady;
  CWorkshop_GetEULAStatus_Request: CWorkshop_GetEULAStatus_Request;
  CWorkshop_GetEULAStatus_Response: CWorkshop_GetEULAStatus_Response;
  DetectedAppContent: DetectedAppContent;
  EncryptedAppTicket: EncryptedAppTicket;
  FamilyGroupFormerMember: FamilyGroupFormerMember;
  FamilyGroupMember: FamilyGroupMember;
  FamilyGroupMembership: FamilyGroupMembership;
  FamilyGroupPendingInvite: FamilyGroupPendingInvite;
  FamilyGroupPendingInviteForUser: FamilyGroupPendingInviteForUser;
  GameListEntry: GameListEntry;
  GameNotificationSettings: GameNotificationSettings;
  GamePerformanceSettings: GamePerformanceSettings;
  GameSearchParam: GameSearchParam;
  GameServerClient_QueryServerData_Request: GameServerClient_QueryServerData_Request;
  GameServerClient_QueryServerData_Response: GameServerClient_QueryServerData_Response;
  GetBroadcastChannelEntry: GetBroadcastChannelEntry;
  LobbyMatchmakingLegacy_GetLobbyStatus_Request: LobbyMatchmakingLegacy_GetLobbyStatus_Request;
  LobbyMatchmakingLegacy_GetLobbyStatus_Response: LobbyMatchmakingLegacy_GetLobbyStatus_Response;
  MMSKeyValuePair: MMSKeyValuePair;
  NoResponse: NoResponse;
  Offline_Ticket: Offline_Ticket;
  ParentalApp: ParentalApp;
  ParentalFeatureRequest: ParentalFeatureRequest;
  ParentalPlaytimeDay: ParentalPlaytimeDay;
  ParentalPlaytimeRequest: ParentalPlaytimeRequest;
  ParentalPlaytimeRestrictions: ParentalPlaytimeRestrictions;
  ParentalSettings: ParentalSettings;
  ParentalTemporaryPlaytimeRestrictions: ParentalTemporaryPlaytimeRestrictions;
  PerFriendPreferences: PerFriendPreferences;
  PlayerFound: PlayerFound;
  PlayerResult: PlayerResult;
  ProfileCustomization: ProfileCustomization;
  ProfileCustomizationSlot: ProfileCustomizationSlot;
  ProfileItem: ProfileItem;
  ProfilePreferences: ProfilePreferences;
  ProfileTheme: ProfileTheme;
  PublishedFileAuthorSnapshot: PublishedFileAuthorSnapshot;
  PublishedFileDetails: PublishedFileDetails;
  PublishedFileSubSection: PublishedFileSubSection;
  PurchaseRequest: PurchaseRequest;
  ServerMessage: ServerMessage;
  SiteServerUI_CancelLogin_Request: SiteServerUI_CancelLogin_Request;
  SiteServerUI_CancelLogin_Response: SiteServerUI_CancelLogin_Response;
  SiteServerUI_ClientStatus_Request: SiteServerUI_ClientStatus_Request;
  SiteServerUI_ClientStatus_Response: SiteServerUI_ClientStatus_Response;
  SiteServerUI_ContentCacheConfig_Request: SiteServerUI_ContentCacheConfig_Request;
  SiteServerUI_ContentCacheConfig_Response: SiteServerUI_ContentCacheConfig_Response;
  SiteServerUI_ContentCacheStatus_Request: SiteServerUI_ContentCacheStatus_Request;
  SiteServerUI_ContentCacheStatus_Response: SiteServerUI_ContentCacheStatus_Response;
  SiteServerUI_GetLanguage_Request: SiteServerUI_GetLanguage_Request;
  SiteServerUI_GetLanguage_Response: SiteServerUI_GetLanguage_Response;
  SiteServerUI_Login_Request: SiteServerUI_Login_Request;
  SiteServerUI_Login_Response: SiteServerUI_Login_Response;
  SiteServerUI_LoginStatus_Request: SiteServerUI_LoginStatus_Request;
  SiteServerUI_LoginStatus_Response: SiteServerUI_LoginStatus_Response;
  SiteServerUI_Logout_Request: SiteServerUI_Logout_Request;
  SiteServerUI_Logout_Response: SiteServerUI_Logout_Response;
  SiteServerUI_Quit_Request: SiteServerUI_Quit_Request;
  SiteServerUI_Quit_Response: SiteServerUI_Quit_Response;
  SiteServerUI_SetLanguage_Request: SiteServerUI_SetLanguage_Request;
  SiteServerUI_SetLanguage_Response: SiteServerUI_SetLanguage_Response;
  SiteServerUI_Status_Request: SiteServerUI_Status_Request;
  SiteServerUI_Status_Response: SiteServerUI_Status_Response;
  SteamAward: SteamAward;
  SteamAward_Localization: SteamAward_Localization;
  SteamMessagesClientIClientForcedEnumDependencies: SteamMessagesClientIClientForcedEnumDependencies;
  SteamNotificationData: SteamNotificationData;
  SteamNotificationPreference: SteamNotificationPreference;
  StoreBrowseContext: StoreBrowseContext;
  StoreBrowseFilterFailure: StoreBrowseFilterFailure;
  StoreBrowseItemDataRequest: StoreBrowseItemDataRequest;
  StoreGameRating: StoreGameRating;
  StoreItem: StoreItem;
  StoreItemID: StoreItemID;
  UserContentDescriptorPreferences: UserContentDescriptorPreferences;
  UserSystemInformation: UserSystemInformation;
  VideoBookmark: VideoBookmark;
  WebUINoResponse: WebUINoResponse;
}
