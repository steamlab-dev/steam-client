/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface AccountCartContents {
  line_items?: AccountCartLineItem[];
  subtotal?: CartAmount;
  is_valid?: boolean;
  validation_details?: AccountCartValidationDetails;
}

export interface AccountCartLineItem {
  line_item_id?: bigint;
  type?: number;
  packageid?: number;
  bundleid?: number;
  is_valid?: boolean;
  validation_details?: AccountCartValidationDetails;
  time_added?: number;
  price_when_added?: CartAmount;
  gift_info?: CartGiftInfo;
  flags?: AccountCartLineItemFlags;
  gidcoupon_applied?: bigint;
}

export interface AccountCartLineItemFlags {
  is_gift?: boolean;
  is_private?: boolean;
}

export interface AccountCartValidationDetails {
  validation_failure?: number;
}

export interface AdditionalSubjectData {
  data?: AdditionalSubjectData_DataEntry[];
}

export interface AdditionalSubjectData_DataEntry {
  key?: string;
  value?: string;
}

export interface AIContentSurvey {
  desc_code_generated?: string;
  desc_copyright_infringement_guarantee?: string;
  desc_content_moderation_strategy?: string;
  external_service_name?: string;
  external_service_url?: string;
  desc_external_service_how_content_available_to_players?: string;
  desc_external_service_monetization?: string;
}

export interface AppRating {
  rating_agency?: number;
  rating?: string;
  source?: number;
  banned?: boolean;
  required_age?: number;
  use_age_gate?: boolean;
  aux_data?: AppRatingAuxData;
  agency_rating?: number;
}

export interface AppRatingAuxData {
  descriptors?: string[];
  interactive_elements?: string[];
  official_id?: string;
  esrb_online_music_not_rated?: boolean;
  esrb_online_interactions_not_rated?: boolean;
  descriptor_images?: number[];
}

export interface AssetPropertyFilter {
  property_id?: number;
  float_min?: number;
  float_max?: number;
  int_min?: bigint;
  int_max?: bigint;
}

export interface CAccountCart_AddItemsToCart_Request {
  user_country?: string;
  items?: CAccountCart_AddItemsToCart_Request_ItemToAdd[];
  navdata?: CUserInterface_NavData;
  navdata_appid?: number;
}

export interface CAccountCart_AddItemsToCart_Request_ItemToAdd {
  packageid?: number;
  bundleid?: number;
  gift_info?: CartGiftInfo;
  flags?: AccountCartLineItemFlags;
}

export interface CAccountCart_AddItemsToCart_Response {
  line_item_ids?: bigint[];
  cart?: AccountCartContents;
  replaced_packages?: number[];
  existing_billing_agreementid?: bigint;
  new_billing_agreement_recurring_packageid?: number;
}

export type CAccountCart_DeleteCart_Request = Record<string, never>;

export type CAccountCart_DeleteCart_Response = Record<string, never>;

export interface CAccountCart_GetCart_Request {
  user_country?: string;
}

export interface CAccountCart_GetCart_Response {
  cart?: AccountCartContents;
}

export interface CAccountCart_GetRelevantCoupons_Request {
  language?: number;
}

export interface CAccountCart_GetRelevantCoupons_Response {
  line_items?: CAccountCart_GetRelevantCoupons_Response_LineItemCoupons[];
}

export interface CAccountCart_GetRelevantCoupons_Response_LineItemCoupons {
  line_item_id?: bigint;
  coupons?: CartCoupon[];
}

export interface CAccountCart_MergeShoppingCartContents_Request {
  gidshoppingcart?: bigint;
  user_country?: string;
}

export interface CAccountCart_MergeShoppingCartContents_Response {
  cart?: AccountCartContents;
}

export interface CAccountCart_ModifyLineItem_Request {
  line_item_id?: bigint;
  user_country?: string;
  gift_info?: CartGiftInfo;
  flags?: AccountCartLineItemFlags;
  apply_gidcoupon?: bigint;
}

export interface CAccountCart_ModifyLineItem_Response {
  cart?: AccountCartContents;
}

export interface CAccountCart_RemoveItemFromCart_Request {
  line_item_id?: bigint;
  user_country?: string;
}

export interface CAccountCart_RemoveItemFromCart_Response {
  cart?: AccountCartContents;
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

export interface CAccountHardwarePromotions_RedeemFramePromoPackage_Request {
  serial?: string;
  component_serial?: string;
}

export type CAccountHardwarePromotions_RedeemFramePromoPackage_Response = Record<string, never>;

export interface CAccountLinking_GetLinkedAccountInfo_Request {
  account_type?: number;
  account_id?: bigint;
  filter?: number;
  return_access_token?: boolean;
}

export interface CAccountLinking_GetLinkedAccountInfo_Response {
  external_accounts?: CAccountLinking_GetLinkedAccountInfo_Response_CExternalAccountTuple_Response[];
}

export interface CAccountLinking_GetLinkedAccountInfo_Response_CExternalAccountTuple_Response {
  external_type?: number;
  external_id?: string;
  external_user_name?: string;
  external_url?: string;
  access_token?: string;
  access_token_secret?: string;
  is_valid?: boolean;
}

export type CAccountPrivacy_GetCookiePreferences_Request = Record<string, never>;

export interface CAccountPrivacy_GetCookiePreferences_Response {
  preferences?: CAccountPrivacyCookiePreferences;
}

export interface CAccountPrivacyCookiePreferences {
  version?: number;
  preference_state?: number;
  content_customization?: CAccountPrivacyCookiePreferences_ContentCustomization;
  valve_analytics?: CAccountPrivacyCookiePreferences_ValveAnalytics;
  third_party_analytics?: CAccountPrivacyCookiePreferences_ThirdPartyAnalytics;
  third_party_content?: CAccountPrivacyCookiePreferences_ThirdPartyContent;
  utm_enabled?: boolean;
}

export interface CAccountPrivacyCookiePreferences_ContentCustomization {
  recentapps?: boolean;
}

export interface CAccountPrivacyCookiePreferences_ThirdPartyAnalytics {
  google_analytics?: boolean;
}

export interface CAccountPrivacyCookiePreferences_ThirdPartyContent {
  youtube?: boolean;
  vimeo?: boolean;
  sketchfab?: boolean;
  twitter?: boolean;
}

export interface CAccountPrivacyCookiePreferences_ValveAnalytics {
  product_impressions_tracking?: boolean;
}

export interface CAccountPrivateAppList {
  appids?: number[];
}

export type CAccountPrivateApps_GetPrivateAppList_Request = Record<string, never>;

export interface CAccountPrivateApps_GetPrivateAppList_Response {
  private_apps?: CAccountPrivateAppList;
}

export interface CAccountPrivateApps_ToggleAppPrivacy_Request {
  appids?: number[];
  private?: boolean;
}

export type CAccountPrivateApps_ToggleAppPrivacy_Response = Record<string, never>;

export interface CAccountPrivateApsClient_NotifyPrivateAppListChanged_Notification {
  private_apps?: CAccountPrivateAppList;
}

export interface CAchievementDetails {
  statid?: number;
  fieldid?: number;
  achievement_name_internal?: string;
  rtime_unlocked?: number;
}

export interface CAchievements_GetGameAchievements_Request {
  gameid?: bigint;
}

export interface CAchievements_GetGameAchievements_Response {
  achievements?: CAchievements_GetGameAchievements_Response_Achievement[];
  schema_version?: number;
  groups?: CAchievements_GetGameAchievements_Response_Group[];
}

export interface CAchievements_GetGameAchievements_Response_Achievement {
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

export interface CAchievements_GetGameAchievements_Response_Group {
  groupid?: number;
  localized_name?: string;
  dlcappid?: number;
  archived?: boolean;
  developeronly?: boolean;
  order?: number;
  ispublic?: boolean;
}

export interface CAchievements_GetInfo_Request {
  gameid?: bigint;
}

export interface CAchievements_GetInfo_Response {
  achievements?: CAchievements_GetInfo_Response_Info[];
}

export interface CAchievements_GetInfo_Response_Info {
  id?: string;
  name?: string;
  desc?: string;
  image_url_achieved?: string;
  image_url_not_achieved?: string;
  achieved?: boolean;
  unlock_time?: number;
}

export interface CAchievements_GetUserAchievements_Request {
  gameid?: bigint;
}

export interface CAchievements_GetUserAchievements_Response {
  achievements?: CAchievements_GetUserAchievements_Response_Achievement[];
  groups?: CAchievements_GetUserAchievements_Response_Group[];
  schema_version?: number;
}

export interface CAchievements_GetUserAchievements_Response_Achievement {
  internal_key?: number;
  unlocked?: boolean;
  unlock_time?: number;
  progress_int?: number;
  progress_float?: number;
}

export interface CAchievements_GetUserAchievements_Response_Group {
  groupid?: number;
  is_achievable?: boolean;
  completed_achievements?: number;
  is_completed?: boolean;
  time_completed?: number;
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

export interface CAppContentDescriptors_GetActiveSurvey_Request {
  appid?: number;
  include_descriptors?: boolean;
  include_keyvalues?: boolean;
  include_categories?: boolean;
  include_ai_survey?: boolean;
  include_all_ratings?: boolean;
}

export interface CAppContentDescriptors_GetSurvey_Response {
  surveyid?: bigint;
  survey?: ContentDescriptorSurvey;
}

export interface CAppContentDescriptors_GetWorkingSurvey_Request {
  appid?: number;
  include_descriptors?: boolean;
  include_keyvalues?: boolean;
  include_categories?: boolean;
  include_ai_survey?: boolean;
  include_all_ratings?: boolean;
}

export interface CAppOverview {
  appid?: number;
  display_name?: string;
  visible_in_game_list?: boolean;
  subscribed_to?: boolean;
  sort_as?: string;
  app_type?: number;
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
  xbox_controller_support?: number;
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
  content_descriptors?: number[];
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
  display_status?: number;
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

export interface CartAmount {
  amount_in_cents?: bigint;
  currency_code?: number;
  formatted_amount?: string;
}

export interface CartCoupon {
  couponid?: number;
  gidcoupon?: bigint;
  title?: string;
  coupon_description?: string;
  large_icon_url?: string;
  discount_pct?: number;
}

export interface CartGiftInfo {
  accountid_giftee?: number;
  gift_message?: CartGiftMessage;
  time_scheduled_send?: number;
  email_giftee?: string;
}

export interface CartGiftMessage {
  gifteename?: string;
  message?: string;
  sentiment?: string;
  signature?: string;
}

export interface CAssetSet {
  appid?: number;
  assetset_id?: bigint;
  name?: string;
  desc?: string;
  branches?: string[];
  last_update_rtime?: number;
  priority?: number;
  last_publish_rtime?: number;
}

export interface CAssetSetPublishing_AddBranchToAssetSet_Request {
  appid?: number;
  assetset_id?: bigint;
  branch?: string;
}

export interface CAssetSetPublishing_AddBranchToAssetSet_Response {
  updated?: CAssetSet;
}

export interface CAssetSetPublishing_CreateAssetSet_Request {
  appid?: number;
  assetset?: CAssetSet;
}

export interface CAssetSetPublishing_CreateAssetSet_Response {
  assetset?: CAssetSet;
}

export interface CAssetSetPublishing_DeleteAssetSet_Request {
  appid?: number;
  assetset_id?: bigint;
}

export type CAssetSetPublishing_DeleteAssetSet_Response = Record<string, never>;

export interface CAssetSetPublishing_GetAllAssetSets_Request {
  appid?: number;
}

export interface CAssetSetPublishing_GetAllAssetSets_Response {
  assetset?: CAssetSet[];
}

export interface CAssetSetPublishing_RemoseBranchFromAssetSet_Response {
  updated?: CAssetSet;
}

export interface CAssetSetPublishing_RemoveBranchFromAssetSet_Request {
  appid?: number;
  assetset_id?: bigint;
  branch?: string;
}

export interface CAssetSetPublishing_SwapAssetSetPriority_Request {
  appid?: number;
  first_assetset_id?: bigint;
  second_assetset_id?: bigint;
}

export interface CAssetSetPublishing_SwapAssetSetPriority_Response {
  updated_first?: CAssetSet;
  updated_second?: CAssetSet;
}

export interface CAssetSetPublishing_UpdateAssetSet_Request {
  appid?: number;
  assetset?: CAssetSet;
}

export type CAssetSetPublishing_UpdateAssetSet_Response = Record<string, never>;

export interface CAssetSetPublishing_UpdatePublishTime_Request {
  appid?: number;
  assetset_id?: bigint;
}

export interface CAssetSetPublishing_UpdatePublishTime_Response {
  updated?: CAssetSet;
}

export interface CAuction_Bid {
  accountid?: number;
  auctiondescriptionid?: bigint;
  state?: number;
  time_created?: number;
  time_updated?: number;
  amount_bid?: bigint;
  amount_paid?: bigint;
  auctionbidid?: bigint;
}

export interface CAuction_CancelBid_Request {
  auctiondescriptionid?: bigint;
}

export interface CAuction_CancelBid_Response {
  amount_returned?: bigint;
}

export type CAuction_GetAllItems_Request = Record<string, never>;

export interface CAuction_GetAllItems_Response {
  items?: CAuction_Item[];
}

export interface CAuction_GetBidsForItem_Request {
  auctiondescriptionid?: bigint;
}

export interface CAuction_GetBidsForItem_Response {
  item?: CAuction_Item;
  count_total?: number;
  current_user_position?: number;
  winning_bids?: CAuction_Bid[];
}

export interface CAuction_GetBidsForUser_Request {
  steamid?: bigint;
}

export interface CAuction_GetBidsForUser_Response {
  bids?: CAuction_Bid[];
}

export interface CAuction_GetItemDetails_Request {
  auctiondescriptionid?: bigint;
}

export interface CAuction_GetItemDetails_Response {
  item?: CAuction_Item;
}

export interface CAuction_GetUserBidForItem_Request {
  auctiondescriptionid?: bigint;
}

export interface CAuction_GetUserBidForItem_Response {
  bid?: CAuction_Bid;
}

export interface CAuction_Item {
  auctiondescriptionid?: bigint;
  time_start?: number;
  time_end?: number;
  amount_total?: bigint;
  amount_remaining?: bigint;
  highest_amount?: bigint;
  highest_bidder_accountid?: number;
  community_item_appid?: number;
  community_item_type?: number;
  store_appid?: number;
  store_packageids?: number[];
  reserve_price?: bigint;
}

export interface CAuction_PlaceBid_Request {
  auctiondescriptionid?: bigint;
  amount_bid?: bigint;
  expected_amount_remaining?: number;
}

export type CAuction_PlaceBid_Response = Record<string, never>;

export type CAudio_GetBluetoothAudioPreference_Request = Record<string, never>;

export interface CAudio_GetBluetoothAudioPreference_Response {
  preference?: number;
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
  preference?: number;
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
  config?: number;
}

export interface CAudio_SetSpeakerConfiguration_Response {
  config?: number;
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

export interface CAuthentication_AccessToken_GenerateForApp_Request {
  refresh_token?: string;
  steamid?: bigint;
  renewal_type?: number;
}

export interface CAuthentication_AccessToken_GenerateForApp_Response {
  access_token?: string;
  refresh_token?: string;
}

export interface CAuthentication_AllowedConfirmation {
  confirmation_type?: number;
  associated_message?: string;
}

export interface CAuthentication_BeginAuthSessionViaCredentials_Request {
  device_friendly_name?: string;
  account_name?: string;
  encrypted_password?: string;
  encryption_timestamp?: bigint;
  remember_login?: boolean;
  platform_type?: number;
  persistence?: number;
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
  platform_type?: number;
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
  platform_type?: number;
  os_type?: number;
  gaming_device_type?: number;
  client_count?: number;
  machine_id?: Buffer;
  app_type?: number;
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
  platform_type?: number;
  device_friendly_name?: string;
  version?: number;
  login_history?: number;
  requestor_location_mismatch?: boolean;
  high_usage_login?: boolean;
  requested_persistence?: number;
  device_trust?: number;
  app_type?: number;
}

export interface CAuthentication_GetAuthSessionRiskInfo_Request {
  client_id?: bigint;
  language?: number;
}

export interface CAuthentication_GetAuthSessionRiskInfo_Response {
  location_confirmer?: string;
  location_requestor?: string;
  location_other?: string;
  platform_type?: number;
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

export interface CAuthentication_MigrateMobileSession_Request {
  steamid?: bigint;
  token?: string;
  signature?: string;
}

export interface CAuthentication_MigrateMobileSession_Response {
  refresh_token?: string;
  access_token?: string;
}

export interface CAuthentication_NotifyRiskQuizResults_Notification {
  client_id?: bigint;
  results?: CAuthentication_NotifyRiskQuizResults_Notification_RiskQuizResults;
  selected_action?: string;
  did_confirm_login?: boolean;
}

export interface CAuthentication_NotifyRiskQuizResults_Notification_RiskQuizResults {
  platform?: boolean;
  location?: boolean;
  action?: boolean;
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
  refresh_tokens?: CAuthentication_RefreshToken_Enumerate_Response_RefreshTokenDescription[];
  requesting_token?: bigint;
}

export interface CAuthentication_RefreshToken_Enumerate_Response_RefreshTokenDescription {
  token_id?: bigint;
  token_description?: string;
  time_updated?: number;
  platform_type?: number;
  logged_in?: boolean;
  os_platform?: number;
  auth_type?: number;
  gaming_device_type?: number;
  first_seen?: CAuthentication_RefreshToken_Enumerate_Response_TokenUsageEvent;
  last_seen?: CAuthentication_RefreshToken_Enumerate_Response_TokenUsageEvent;
  os_type?: number;
  authentication_type?: number;
  effective_token_state?: number;
}

export interface CAuthentication_RefreshToken_Enumerate_Response_TokenUsageEvent {
  time?: number;
  ip?: CMsgIPAddress;
  locale?: string;
  country?: string;
  state?: string;
  city?: string;
}

export interface CAuthentication_RefreshToken_Revoke_Request {
  token_id?: bigint;
  steamid?: bigint;
  revoke_action?: number;
  signature?: Buffer;
}

export type CAuthentication_RefreshToken_Revoke_Response = Record<string, never>;

export interface CAuthentication_Token_Revoke_Request {
  token?: string;
  revoke_action?: number;
}

export type CAuthentication_Token_Revoke_Response = Record<string, never>;

export interface CAuthentication_UpdateAuthSessionWithMobileConfirmation_Request {
  version?: number;
  client_id?: bigint;
  steamid?: bigint;
  signature?: Buffer;
  confirm?: boolean;
  persistence?: number;
}

export type CAuthentication_UpdateAuthSessionWithMobileConfirmation_Response = Record<
  string,
  never
>;

export interface CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request {
  client_id?: bigint;
  steamid?: bigint;
  code?: string;
  code_type?: number;
}

export interface CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response {
  agreement_session_url?: string;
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

export type CBilling_GetRecurringSubscriptionsCount_Request = Record<string, never>;

export interface CBilling_GetRecurringSubscriptionsCount_Response {
  active_subscriptions_count?: number;
  inactive_subscriptions_count?: number;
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
  state?: number;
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
  persona_names?: CBroadcast_GetBroadcastChatUserNames_Response_PersonaName[];
}

export interface CBroadcast_GetBroadcastChatUserNames_Response_PersonaName {
  steam_id?: bigint;
  persona?: string;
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
  upload_stats?: CBroadcast_GetBroadcastUploadStats_Response_UploadStats[];
}

export interface CBroadcast_GetBroadcastUploadStats_Response_UploadStats {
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

export interface CBroadcast_GetBroadcastViewerStats_Request {
  upload_id?: bigint;
  steamid?: bigint;
}

export interface CBroadcast_GetBroadcastViewerStats_Response {
  viewer_stats?: CBroadcast_GetBroadcastViewerStats_Response_ViewerStats[];
  country_stats?: CBroadcast_GetBroadcastViewerStats_Response_CountryStats[];
}

export interface CBroadcast_GetBroadcastViewerStats_Response_CountryStats {
  country_code?: string;
  num_viewers?: number;
}

export interface CBroadcast_GetBroadcastViewerStats_Response_ViewerStats {
  time?: number;
  num_viewers?: number;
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
  broadcast_chat_permission?: number;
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
  broadcast_chat_permission?: number;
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
  watch_location?: number;
  is_webrtc?: boolean;
}

export interface CBroadcast_WatchBroadcast_Response {
  response?: number;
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

export interface CBuildManagement_SetAppBuildLiveConfirmed_Request {
  appid?: number;
  buildid?: number;
  betakey?: string;
  desc?: string;
}

export type CBuildManagement_SetAppBuildLiveConfirmed_Response = Record<string, never>;

export interface CBuildManagement_SetAppBuildSortOrder_Request {
  appid?: number;
  betakeys?: string[];
}

export type CBuildManagement_SetAppBuildSortOrder_Response = Record<string, never>;

export interface CBundleDetails {
  bundleid?: number;
  package_quantities?: CPackageQuantity[];
  discount_percentage?: number;
  enabled?: boolean;
  name?: string;
  must_purchase_as_set?: boolean;
  publisherid?: number;
  min_bundle_item_price_exempt?: boolean;
  localized_names?: CBundleDetails_LocalizedName[];
  collaborative_bundle?: boolean;
  changenumber?: number;
}

export interface CBundleDetails_LocalizedName {
  elanguage?: number;
  name?: string;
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
  messages?: CChatRoom_ChatMessageModified_Notification_ChatMessage[];
}

export interface CChatRoom_ChatMessageModified_Notification_ChatMessage {
  server_timestamp?: number;
  ordinal?: number;
  deleted?: boolean;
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
  notice_type?: number;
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
  messages?: CChatRoom_DeleteChatMessages_Request_Message[];
}

export interface CChatRoom_DeleteChatMessages_Request_Message {
  server_timestamp?: number;
  ordinal?: number;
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
  notice_type?: number;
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
  bans?: CChatRoom_GetBanList_Response_BanInfo[];
}

export interface CChatRoom_GetBanList_Response_BanInfo {
  accountid?: number;
  accountid_actor?: number;
  time_banned?: number;
  ban_reason?: string;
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
  rank?: number;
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
  invite_links?: CChatRoom_GetInviteLinksForGroup_Response_LinkInfo[];
}

export interface CChatRoom_GetInviteLinksForGroup_Response_LinkInfo {
  invite_code?: string;
  steamid_creator?: bigint;
  time_expires?: number;
  chat_id?: bigint;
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
  messages?: CChatRoom_GetMessageHistory_Response_ChatMessage[];
  more_available?: boolean;
}

export interface CChatRoom_GetMessageHistory_Response_ChatMessage {
  sender?: number;
  server_timestamp?: number;
  message?: string;
  ordinal?: number;
  server_message?: ServerMessage;
  deleted?: boolean;
  reactions?: CChatRoom_GetMessageHistory_Response_ChatMessage_MessageReaction[];
}

export interface CChatRoom_GetMessageHistory_Response_ChatMessage_MessageReaction {
  reaction_type?: number;
  reaction?: string;
  num_reactors?: number;
  has_user_reacted?: boolean;
}

export interface CChatRoom_GetMessageReactionReactors_Request {
  chat_group_id?: bigint;
  chat_id?: bigint;
  server_timestamp?: number;
  ordinal?: number;
  reaction_type?: number;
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
  change?: number;
}

export interface CChatRoom_MessageReaction_Notification {
  chat_group_id?: bigint;
  chat_id?: bigint;
  server_timestamp?: number;
  ordinal?: number;
  reactor?: bigint;
  reaction_type?: number;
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
  report_reason?: number;
  report_text?: string;
  language?: string;
  subject_type?: number;
}

export type CChatRoom_ReportMessage_Response = Record<string, never>;

export interface CChatRoom_ResolveReport_Request {
  subject_group_id?: bigint;
  subject_id?: bigint;
  resolution?: number;
  reason?: number;
  subject_type?: number;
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
  matching_members?: CChatRoom_SearchMembers_Response_MemberMatch[];
  status_flags?: number;
}

export interface CChatRoom_SearchMembers_Response_MemberMatch {
  accountid?: number;
  persona?: CMsgClientPersonaState_Friend;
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
  chat_group_preferences?: CChatRoom_SetUserChatGroupPreferences_Request_ChatGroupPreferences;
  chat_room_preferences?: CChatRoom_SetUserChatGroupPreferences_Request_ChatRoomPreferences[];
}

export interface CChatRoom_SetUserChatGroupPreferences_Request_ChatGroupPreferences {
  desktop_notification_level?: number;
  mobile_notification_level?: number;
  unread_indicator_muted?: boolean;
  direct_messages_allowed?: boolean;
}

export interface CChatRoom_SetUserChatGroupPreferences_Request_ChatRoomPreferences {
  chat_id?: bigint;
  desktop_notification_level?: number;
  mobile_notification_level?: number;
  unread_indicator_muted?: boolean;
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
  reaction_type?: number;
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
  members?: CChatRoomClient_MemberListViewUpdated_Notification_MemberListViewEntry[];
  status_flags?: number;
  member_summary?: CChatRoomMemberSummaryCounts;
  subscribed_personas?: CMsgClientPersonaState_Friend[];
}

export interface CChatRoomClient_MemberListViewUpdated_Notification_MemberListViewEntry {
  rank?: number;
  accountid?: number;
  persona?: CMsgClientPersonaState_Friend;
}

export interface CChatRoomGroupHeaderState {
  chat_group_id?: bigint;
  chat_name?: string;
  clanid?: number;
  accountid_owner?: number;
  tagline?: string;
  avatar_sha?: Buffer;
  default_role_id?: bigint;
  roles?: CChatRole[];
  role_actions?: CChatRoleActions[];
  watching_broadcast_accountid?: number;
  appid?: number;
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
  state?: number;
  rank?: number;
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
  notice_type?: number;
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
  settings?: CChatUsability_ClientUsabilityMetrics_Notification_Settings;
  voice_settings?: CChatUsability_ClientUsabilityMetrics_Notification_VoiceSettings;
  ui_state?: CChatUsability_ClientUsabilityMetrics_Notification_UIState;
  metrics?: CChatUsability_ClientUsabilityMetrics_Notification_Metrics;
}

export interface CChatUsability_ClientUsabilityMetrics_Notification_Metrics {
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

export interface CChatUsability_ClientUsabilityMetrics_Notification_Settings {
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

export interface CChatUsability_ClientUsabilityMetrics_Notification_UIState {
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
  category_collapse?: CChatUsability_ClientUsabilityMetrics_Notification_UIState_CategoryCollapseState;
  group_chat_left_col_collapsed?: number;
  group_chat_right_col_collapsed?: number;
  in_one_on_one_voice_chat?: boolean;
  in_group_voice_chat?: boolean;
}

export interface CChatUsability_ClientUsabilityMetrics_Notification_UIState_CategoryCollapseState {
  in_game_collapsed?: boolean;
  online_collapsed?: boolean;
  offline_collapsed?: boolean;
  game_groups_collapsed?: number;
  categories_collapsed?: number;
}

export interface CChatUsability_ClientUsabilityMetrics_Notification_VoiceSettings {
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

export interface CChatUsability_RequestClientUsabilityMetrics_Notification {
  metrics_run_id?: number;
}

export interface CCheckout_AddFreeLicense_Request {
  item_id?: StoreItemID;
}

export interface CCheckout_AddFreeLicense_Response {
  packageids_added?: number[];
  appids_added?: number[];
  purchase_result_detail?: number;
}

export interface CCheckout_GetFriendOwnershipForGifting_Request {
  item_ids?: StoreItemID[];
}

export interface CCheckout_GetFriendOwnershipForGifting_Response {
  ownership_info?: CCheckout_GetFriendOwnershipForGifting_Response_OwnershipInfo[];
}

export interface CCheckout_GetFriendOwnershipForGifting_Response_FriendOwnership {
  accountid?: number;
  already_owns?: boolean;
  wishes_for?: boolean;
  partial_owns_appids?: number[];
  partial_wishes_for?: number[];
}

export interface CCheckout_GetFriendOwnershipForGifting_Response_OwnershipInfo {
  item_id?: StoreItemID;
  friend_ownership?: CCheckout_GetFriendOwnershipForGifting_Response_FriendOwnership[];
}

export interface CCheckout_ValidateCart_Request {
  gidshoppingcart?: bigint;
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
  gift_info?: CartGiftInfo;
  gidreplayoftransid?: bigint;
  for_init_purchase?: boolean;
}

export interface CCheckout_ValidateCart_Response {
  cart_items?: CCheckout_ValidateCart_Response_CartItem[];
  estimated_totals?: CCheckout_ValidateCart_Response_EstimatedTotals;
}

export interface CCheckout_ValidateCart_Response_CartItem {
  line_item_id?: bigint;
  item_id?: StoreItemID;
  store_item?: StoreItem;
  gift_info?: CartGiftInfo;
  errors?: CCheckout_ValidateCart_Response_CartItem_Errors;
  warnings?: CCheckout_ValidateCart_Response_CartItem_Warnings;
  subtotal?: CartAmount;
  price_when_added?: CartAmount;
  original_price?: CartAmount;
  coupon_applied?: CartCoupon;
  coupon_discount?: CartAmount;
  can_purchase_as_gift?: boolean;
  restrict_add_additional_to_cart?: boolean;
  quantity?: number;
  included_packageids?: number[];
}

export interface CCheckout_ValidateCart_Response_CartItem_Errors {
  owned_appids?: number[];
  duplicate_appids_in_cart?: number[];
  unavailable_in_country?: boolean;
  invalid_coupon?: boolean;
  invalid_coupon_for_item?: boolean;
  coupon_exclusive_promo?: boolean;
  cannot_purchase_as_gift?: boolean;
  invalid_item?: boolean;
  too_many_in_cart?: boolean;
  has_existing_billing_agreement?: boolean;
  missing_must_own_appids?: number[];
  adult_content_restricted?: boolean;
  commercial_license_restricted?: boolean;
  gift_not_valid_for_recipient_region?: boolean;
}

export interface CCheckout_ValidateCart_Response_CartItem_Warnings {
  owned_appids?: number[];
  owned_appids_extra_copy?: number[];
  appids_in_mastersub?: CCheckout_ValidateCart_Response_CartItem_Warnings_AppInMasterSub[];
  price_has_changed?: boolean;
  non_refundable?: boolean;
  gift_recipient_higher_price?: boolean;
}

export interface CCheckout_ValidateCart_Response_CartItem_Warnings_AppInMasterSub {
  cart_appid?: number;
  mastersub_appid?: number;
}

export interface CCheckout_ValidateCart_Response_EstimatedTotals {
  subtotal?: CartAmount;
  wallet_balance?: CartAmount;
  exceeding_wallet_balance?: CartAmount;
  remaining_wallet_balance?: CartAmount;
}

export interface CClan_GetAdjacentPartnerEvents_Request {
  steamid?: bigint;
  clan_event_gid?: bigint;
  clan_announcement_gid?: bigint;
  count_earlier?: number;
  count_later?: number;
  required_tags?: string[];
  require_no_tags?: boolean;
  language_preference?: number[];
  rtime_oldest_date?: number;
  include_old_announcements?: boolean;
  include_old_events?: boolean;
  exclude_tags?: string[];
  event_type_filter?: number[];
  exclude_event_types?: number[];
  only_summaries?: boolean;
}

export interface CClan_GetAdjacentPartnerEvents_Response {
  event_data?: CClanEventData[];
  more_before?: boolean;
  more_after?: boolean;
  clan_is_creator_home?: boolean;
  clan_is_ogg?: boolean;
  clan_is_ovg?: boolean;
}

export interface CClan_GetDraftAndRecentPartnerEventSnippet_Request {
  steamid?: bigint;
  rtime_oldest_date?: number;
}

export interface CClan_GetDraftAndRecentPartnerEventSnippet_Response {
  snippets?: CClan_GetDraftAndRecentPartnerEventSnippet_Response_CEventSnippetData[];
}

export interface CClan_GetDraftAndRecentPartnerEventSnippet_Response_CEventSnippetData {
  gid?: bigint;
  announcement_gid?: bigint;
  hidden?: boolean;
  published?: boolean;
  rtime32_start_time?: number;
  event_name?: string;
  event_type?: number;
}

export interface CClan_GetPartnerEventsByBuildIDRange_Request {
  requests?: CClan_GetPartnerEventsByBuildIDRange_Request_PatchNoteRange[];
  cursor?: string;
  count?: number;
}

export interface CClan_GetPartnerEventsByBuildIDRange_Request_PatchNoteRange {
  appid?: number;
  start_build_id?: number;
  end_build_id?: number;
  branch?: string;
}

export interface CClan_GetPartnerEventsByBuildIDRange_Response {
  matches?: CClan_GetPartnerEventsByBuildIDRange_Response_PatchNotesDesc[];
  num_total_results?: number;
  next_cursor?: string;
}

export interface CClan_GetPartnerEventsByBuildIDRange_Response_PatchNotesDesc {
  appid?: number;
  build_id?: number;
  branch?: string;
  clan_event_gid?: bigint;
  clan_account_id?: number;
}

export interface CClan_GetPartnerEventSummaries_Request {
  steamid?: bigint;
  events?: CClan_GetPartnerEventSummaries_Request_Event[];
  language?: number;
}

export interface CClan_GetPartnerEventSummaries_Request_Event {
  clan_accountid?: number;
  clan_event_gid?: bigint;
  announcement_gid?: bigint;
}

export interface CClan_GetPartnerEventSummaries_Response {
  summaries?: CPartnerEventSummary[];
}

export interface CClan_RespondToClanInvite_Request {
  steamid?: bigint;
  accept?: boolean;
}

export type CClan_RespondToClanInvite_Response = Record<string, never>;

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
  event_type?: number;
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

export interface CClanFAQContent {
  faq_id?: bigint;
  language?: number;
  version?: bigint;
  content?: string;
  title?: string;
  timestamp?: number;
  author_account_id?: bigint;
  url_code?: string;
}

export interface CClanFAQS_CheckFAQPermissions_Request {
  steamid?: bigint;
}

export type CClanFAQS_CheckFAQPermissions_Response = Record<string, never>;

export interface CClanFAQS_Create_Request {
  steamid?: bigint;
  internal_name?: string;
  json_data?: string;
}

export interface CClanFAQS_Create_Response {
  faq_id?: bigint;
}

export interface CClanFAQS_Delete_Request {
  steamid?: bigint;
  faq_id?: bigint;
}

export type CClanFAQS_Delete_Response = Record<string, never>;

export interface CClanFAQs_FetchLocalizationFromCrowdIn_Request {
  faq_id?: bigint;
  language?: number;
  steamid?: bigint;
}

export type CClanFAQs_FetchLocalizationFromCrowdIn_Response = Record<string, never>;

export interface CClanFAQS_GetAllDrafts_Request {
  steamid?: bigint;
  faq_id?: bigint;
}

export interface CClanFAQS_GetAllDrafts_Response {
  summary?: CClanFAQSummary;
  draft?: CClanFAQContent[];
}

export interface CClanFAQS_GetAllFAQsForClan_Request {
  steamid?: bigint;
}

export interface CClanFAQS_GetAllFAQsForClan_Response {
  faq?: CClanFAQSummary[];
}

export interface CClanFAQS_GetAllLatestVersionPublishedFAQS_Request {
  steamid?: bigint;
  faq_id?: bigint;
}

export interface CClanFAQS_GetAllLatestVersionPublishedFAQS_Response {
  faqs?: CClanFAQContent[];
}

export interface CClanFAQs_GetCrowdInMetadata_Request {
  faq_id?: bigint;
  steamid?: bigint;
}

export interface CClanFAQs_GetCrowdInMetadata_Response {
  crowdin_project_id?: bigint;
  crowdin_file_id?: bigint;
}

export interface CClanFAQS_GetFAQ_Request {
  faq_id?: bigint;
  language?: number;
}

export interface CClanFAQS_GetFAQ_Response {
  faq?: CClanFAQContent;
  faq_exists?: boolean;
}

export interface CClanFAQS_GetFAQVersion_Request {
  steamid?: bigint;
  faq_id?: bigint;
  language?: number;
  version?: bigint;
}

export interface CClanFAQS_GetFAQVersion_Response {
  faq?: CClanFAQContent;
}

export interface CClanFAQS_PreviewDraft_Request {
  steamid?: bigint;
  faq_id?: bigint;
  language?: number;
}

export interface CClanFAQS_PreviewDraft_Response {
  faq?: CClanFAQContent;
}

export interface CClanFAQS_PublishDraft_Request {
  steamid?: bigint;
  faq_id?: bigint;
  language?: number[];
}

export interface CClanFAQS_PublishDraft_Response {
  last_publish_timestamp?: number;
}

export interface CClanFAQS_SearchFAQs_Request {
  search_text?: string;
  elanguages?: number[];
  count?: number;
  cursor?: string;
  filter_clanids?: number[];
}

export interface CClanFAQS_SearchFAQs_Response {
  faqs?: CClanFAQS_SearchFAQs_Response_CFAQSearchResult[];
  num_total_results?: number;
  next_cursor?: string;
}

export interface CClanFAQS_SearchFAQs_Response_CFAQSearchResult {
  articleid?: bigint;
  name?: string;
  content?: string;
  clan_accountid?: number;
  url_code?: string;
  localized_names?: string[];
}

export interface CClanFAQS_SetVisibility_Request {
  steamid?: bigint;
  faq_id?: bigint;
  visible_in_global_realm?: boolean;
  visible_in_china_realm?: boolean;
}

export type CClanFAQS_SetVisibility_Response = Record<string, never>;

export interface CClanFAQS_UpdateDraft_Request {
  steamid?: bigint;
  faq_id?: bigint;
  language?: number;
  content?: string;
  title?: string;
}

export interface CClanFAQS_UpdateDraft_Response {
  last_update_timestamp?: number;
}

export interface CClanFAQS_UpdateInternalName_Request {
  steamid?: bigint;
  faq_id?: bigint;
  internal_name?: string;
}

export type CClanFAQS_UpdateInternalName_Response = Record<string, never>;

export interface CClanFAQS_UpdateJsonData_Request {
  steamid?: bigint;
  faq_id?: bigint;
  json_data?: string;
}

export type CClanFAQS_UpdateJsonData_Response = Record<string, never>;

export interface CClanFAQSummary {
  faq_id?: bigint;
  internal_name?: string;
  visible_in_global_realm?: boolean;
  visible_in_china_realm?: boolean;
  json_data?: string;
  per_language_info?: CClanFAQSummary_CLanguageInfo[];
  url_code?: string;
}

export interface CClanFAQSummary_CLanguageInfo {
  language?: number;
  last_update_timestamp?: number;
  last_publish_timestamp?: number;
}

export interface CClanMatchEventByRange {
  rtime_before?: number;
  rtime_after?: number;
  qualified?: number;
  events?: CClanEventUserNewsTuple[];
}

export interface CClientComm_ClientData {
  package_version?: number;
  os?: string;
  machine_name?: string;
  ip_public?: string;
  ip_private?: string;
  bytes_available?: bigint;
  running_games?: CClientComm_ClientData_RunningGames[];
  protocol_version?: number;
  clientcomm_version?: number;
  local_users?: number[];
}

export interface CClientComm_ClientData_RunningGames {
  appid?: number;
  extra_info?: string;
  time_running_sec?: number;
}

export interface CClientComm_EnableOrDisableDownloads_Request {
  client_instanceid?: bigint;
  enable?: boolean;
}

export type CClientComm_EnableOrDisableDownloads_Response = Record<string, never>;

export type CClientComm_GetAllClientLogonInfo_Request = Record<string, never>;

export interface CClientComm_GetAllClientLogonInfo_Response {
  sessions?: CClientComm_GetAllClientLogonInfo_Response_Session[];
  refetch_interval_sec?: number;
}

export interface CClientComm_GetAllClientLogonInfo_Response_Session {
  client_instanceid?: bigint;
  protocol_version?: number;
  os_name?: string;
  machine_name?: string;
  os_type?: number;
  device_type?: number;
  realm?: number;
}

export interface CClientComm_GetClientAppList_Request {
  fields?: string;
  filters?: string;
  client_instanceid?: bigint;
  include_client_info?: boolean;
  language?: string;
  filter_appids?: number[];
}

export interface CClientComm_GetClientAppList_Response {
  bytes_available?: bigint;
  apps?: CClientComm_GetClientAppList_Response_AppData[];
  client_info?: CClientComm_ClientData;
  refetch_interval_sec_full?: number;
  refetch_interval_sec_changing?: number;
  refetch_interval_sec_updating?: number;
}

export interface CClientComm_GetClientAppList_Response_AppData {
  appid?: number;
  app?: string;
  category?: string;
  app_type?: string;
  num_downloading?: number;
  bytes_download_rate?: number;
  bytes_downloaded?: bigint;
  bytes_to_download?: bigint;
  dlcs?: CClientComm_GetClientAppList_Response_AppData_DLCData[];
  favorite?: boolean;
  auto_update?: boolean;
  installed?: boolean;
  download_paused?: boolean;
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

export interface CClientComm_GetClientAppList_Response_AppData_DLCData {
  appid?: number;
  app?: string;
  installed?: number;
}

export interface CClientComm_GetClientInfo_Request {
  client_instanceid?: bigint;
}

export interface CClientComm_GetClientInfo_Response {
  client_info?: CClientComm_ClientData;
}

export interface CClientComm_GetClientLogonInfo_Request {
  client_instanceid?: bigint;
}

export interface CClientComm_GetClientLogonInfo_Response {
  protocol_version?: number;
  os?: string;
  machine_name?: string;
}

export interface CClientComm_InstallClientApp_Request {
  appid?: number;
  client_instanceid?: bigint;
}

export type CClientComm_InstallClientApp_Response = Record<string, never>;

export interface CClientComm_LaunchClientApp_Request {
  client_instanceid?: bigint;
  appid?: number;
  query_params?: string;
}

export type CClientComm_LaunchClientApp_Response = Record<string, never>;

export interface CClientComm_SetClientAppUpdateState_Request {
  appid?: number;
  action?: number;
  client_instanceid?: bigint;
}

export type CClientComm_SetClientAppUpdateState_Response = Record<string, never>;

export interface CClientComm_UninstallClientApp_Request {
  appid?: number;
  client_instanceid?: bigint;
}

export type CClientComm_UninstallClientApp_Response = Record<string, never>;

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
  original_range_method?: number;
  start?: CClientMetrics_ClipRange_Notification_RelativeRangeEdge;
  end?: CClientMetrics_ClipRange_Notification_RelativeRangeEdge;
  seconds?: number;
  gameid?: bigint;
}

export interface CClientMetrics_ClipRange_Notification_RelativeRangeEdge {
  original_range_method?: number;
  latest_range_method?: number;
  delta_ms?: number;
}

export interface CClientMetrics_ClipShare_Notification {
  eresult?: number;
  share_method?: number;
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
  stats?: CClientMetrics_DownloadRates_Notification_StatsInfo[];
  throttling_kbps?: number;
  os_type?: number;
  device_type?: number;
}

export interface CClientMetrics_DownloadRates_Notification_StatsInfo {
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

export interface CClientMetrics_EndGameRecording_Notification {
  recording_type?: number;
  seconds?: number;
  bytes?: bigint;
  gameid?: bigint;
  instant_clip?: boolean;
}

export interface CClientMetrics_GamePerformance_Notification {
  frame_rates?: CClientMetrics_GamePerformance_Notification_FrameRate[];
  system_info?: UserSystemInformation;
}

export interface CClientMetrics_GamePerformance_Notification_FrameRate {
  gameid?: bigint;
  frame_rate?: number;
  session_seconds?: number;
  framegen_frame_rate?: number;
  game_settings?: GamePerformanceSettings;
  seconds_since_active?: number;
  frame_rate_limit?: number;
  width?: number;
  height?: number;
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
  gr_mode?: number;
}

export interface CClientMetrics_ReportClientError_Notification {
  product?: string;
  version?: string;
  errors?: CClientMetrics_ReportClientError_Notification_Error[];
  tags?: string[];
}

export interface CClientMetrics_ReportClientError_Notification_Error {
  identifier?: string;
  message?: string;
  count?: number;
  context?: string;
  url?: string;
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
  routes?: CClientMetrics_ReportReactUsage_Notification_RouteData[];
  components?: CClientMetrics_ReportReactUsage_Notification_ComponentData[];
  actions?: CClientMetrics_ReportReactUsage_Notification_ActionData[];
}

export interface CClientMetrics_ReportReactUsage_Notification_ActionData {
  action?: string;
  count?: number;
}

export interface CClientMetrics_ReportReactUsage_Notification_ComponentData {
  component?: string;
  count?: number;
}

export interface CClientMetrics_ReportReactUsage_Notification_RouteData {
  route?: string;
  count?: number;
}

export interface CClientMetrics_SteamPipeWorkStats_Notification {
  appid?: number;
  depotid?: number;
  work_type?: number;
  operations?: CClientMetrics_SteamPipeWorkStats_Operation[];
  hardware_type?: number;
}

export interface CClientMetrics_SteamPipeWorkStats_Operation {
  type?: number;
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

export interface CClientNotificationFamilySharingStopPlaying {
  accountid_owner?: number;
  seconds_remaining?: number;
  appid?: number;
}

export interface CClientNotificationFriendInGame {
  steamid?: bigint;
  game_name?: string;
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
  error_type?: number;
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
  type?: number;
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
  persist_state?: number;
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
  request_headers?: CCloud_BeginHTTPUpload_Response_HTTPHeaders[];
}

export interface CCloud_BeginHTTPUpload_Response_HTTPHeaders {
  name?: string;
  value?: string;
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
  storage_system?: number;
  ugcid?: bigint;
  timestamp?: number;
  url_host?: string;
  url_path?: string;
  use_https?: boolean;
  request_headers?: CCloud_BeginUGCUpload_Response_HTTPHeaders[];
}

export interface CCloud_BeginUGCUpload_Response_HTTPHeaders {
  name?: string;
  value?: string;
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
  request_headers?: CCloud_ClientFileDownload_Response_HTTPHeaders[];
  encrypted?: boolean;
}

export interface CCloud_ClientFileDownload_Response_HTTPHeaders {
  name?: string;
  value?: string;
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
  operation?: number;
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

export interface CCloudConfigStore_Change_Notification {
  versions?: CCloudConfigStore_NamespaceVersion[];
}

export interface CCloudConfigStore_Download_Request {
  versions?: CCloudConfigStore_NamespaceVersion[];
}

export interface CCloudConfigStore_Download_Response {
  data?: CCloudConfigStore_NamespaceData[];
}

export interface CCloudConfigStore_Entry {
  key?: string;
  is_deleted?: boolean;
  value?: string;
  timestamp?: number;
  version?: bigint;
}

export interface CCloudConfigStore_NamespaceData {
  enamespace?: number;
  version?: bigint;
  entries?: CCloudConfigStore_Entry[];
  horizon?: bigint;
}

export interface CCloudConfigStore_NamespaceVersion {
  enamespace?: number;
  version?: bigint;
}

export interface CCloudConfigStore_Upload_Request {
  data?: CCloudConfigStore_NamespaceData[];
}

export interface CCloudConfigStore_Upload_Response {
  versions?: CCloudConfigStore_NamespaceVersion[];
}

export interface CCloudGaming_CreateNonce_Request {
  platform?: string;
  appid?: number;
}

export interface CCloudGaming_CreateNonce_Response {
  nonce?: string;
  expiry?: number;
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

export interface CCommentModeration_UpdateCommentReportState_Request {
  resolve?: boolean;
  reportid?: bigint;
  report_action?: number;
  gidcomment?: bigint;
  commentthreadtype?: string;
  steamid?: bigint;
  gidfeature?: bigint;
  gidfeature2?: bigint;
  classification?: CommentClassification;
  reason?: number;
  comment_thread_id?: bigint;
  sanctions?: CCommentModeration_UpdateCommentReportState_Request_Sanction[];
  note?: string;
  skip_lock?: boolean;
}

export interface CCommentModeration_UpdateCommentReportState_Request_Sanction {
  sanction?: number;
  days?: number;
  escalate_to?: number;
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
  ban_check_result?: number;
  banned?: boolean;
}

export interface CCommunity_ClanLocGroupImage {
  loc_group_id?: bigint;
  image_hash?: string;
  thumbnail_hash?: string;
  file_type?: number;
  group?: number;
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
  reactions?: CCommunity_Comment_Reaction[];
  gidparentcomment?: bigint;
  delete_reason?: number;
}

export interface CCommunity_Comment_Reaction {
  reactionid?: number;
  count?: number;
}

export interface CCommunity_DeleteCommentFromThread_Request {
  steamid?: bigint;
  comment_thread_type?: number;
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
  token_lists?: CCommunity_GetAppRichPresenceLocalization_Response_TokenList[];
}

export interface CCommunity_GetAppRichPresenceLocalization_Response_Token {
  name?: string;
  value?: string;
}

export interface CCommunity_GetAppRichPresenceLocalization_Response_TokenList {
  language?: string;
  tokens?: CCommunity_GetAppRichPresenceLocalization_Response_Token[];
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
  avatars?: CCommunity_GetAvatarHistory_Response_AvatarData[];
}

export interface CCommunity_GetAvatarHistory_Response_AvatarData {
  avatar_sha1?: string;
  user_uploaded?: boolean;
  timestamp?: number;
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
  group?: number;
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
  comment_thread_type?: number;
  gidfeature?: bigint;
  gidfeature2?: bigint;
  gidcomment?: bigint;
  comment_thread_id?: bigint;
}

export interface CCommunity_GetComment_Response {
  comment?: CCommunity_Comment;
  comment_thread_type?: number;
  gidfeature?: bigint;
  gidfeature2?: bigint;
}

export interface CCommunity_GetCommentThread_Request {
  steamid?: bigint;
  comment_thread_type?: number;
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

export interface CCommunity_GetUserPartnerEventNews_Request {
  count?: number;
  offset?: number;
  rtime32_start_time?: number;
  rtime32_end_time?: number;
  language_preference?: number[];
  filter_event_type?: number[];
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
  events?: CCommunity_GetUserPartnerEventViewStatus_Response_PartnerEvent[];
}

export interface CCommunity_GetUserPartnerEventViewStatus_Response_PartnerEvent {
  event_gid?: bigint;
  last_shown_time?: number;
  last_read_time?: number;
  clan_account_id?: number;
}

export interface CCommunity_HideAndReportComment_Request {
  gidfeature?: bigint;
  gidfeature2?: bigint;
  gidcomment?: bigint;
  steamid?: bigint;
  commentthreadtype?: string;
  hide?: boolean;
  report_reason?: number;
  report_text?: string;
}

export type CCommunity_HideAndReportComment_Response = Record<string, never>;

export interface CCommunity_MarkPartnerEventsForUser_Request {
  markings?: CCommunity_MarkPartnerEventsForUser_Request_PartnerEventMarking[];
}

export interface CCommunity_MarkPartnerEventsForUser_Request_PartnerEventMarking {
  clanid?: number;
  event_gid?: bigint;
  display_location?: number;
  mark_shown?: boolean;
  mark_read?: boolean;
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
  comment_thread_type?: number;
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
  reason?: number;
  note?: string;
  sanctions?: CCommunity_SanctionComment_Request_Sanction[];
  skip_lock?: boolean;
}

export interface CCommunity_SanctionComment_Request_Sanction {
  sanction?: number;
  days?: number;
  escalate_to?: number;
}

export type CCommunity_SanctionComment_Response = Record<string, never>;

export interface CCommunity_SetRecommendationBotReviewStatus_Request {
  review_labels?: CCommunity_SetRecommendationBotReviewStatus_Request_ReviewLabel[];
}

export interface CCommunity_SetRecommendationBotReviewStatus_Request_ReviewLabel {
  appid?: number;
  recommendationid?: bigint;
  is_bot_review?: boolean;
}

export type CCommunity_SetRecommendationBotReviewStatus_Response = Record<string, never>;

export interface CCommunity_VerifyClanMembership_Request {
  steamid?: bigint;
  steamids_verifymembership?: bigint[];
}

export interface CCommunity_VerifyClanMembership_Response {
  steamids_nonmembers?: bigint[];
  steamids_officers?: bigint[];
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

export interface CContentModeration_ClaimBatch_Request {
  subject_type?: number;
  moderator_level?: number;
  filters?: ReportedContentCoordinates[];
}

export interface CContentModeration_ClaimBatch_Response {
  subjects?: ContentReportSubject[];
}

export interface CContentModeration_EscalateSubjectByID_Request {
  reported_content_id?: bigint;
  new_level?: number;
  reason?: number;
  note?: string;
}

export type CContentModeration_EscalateSubjectByID_Response = Record<string, never>;

export interface CContentModeration_GetAuditLogByID_Request {
  reported_content_id?: bigint;
}

export interface CContentModeration_GetAuditLogByID_Response {
  entries?: CContentModeration_GetAuditLogByID_Response_AuditLogEntry[];
}

export interface CContentModeration_GetAuditLogByID_Response_AuditLogEntry {
  timestamp?: number;
  actor_steamid?: bigint;
  automated_action?: boolean;
  action?: number;
  additional_json_data?: string;
  actor_is_support?: boolean;
  actor_account_status?: ContentModerationAccountStatus;
}

export interface CContentModeration_GetClaimedSubjects_Request {
  steamid?: bigint;
}

export interface CContentModeration_GetClaimedSubjects_Response {
  subjects?: ContentReportSubject[];
}

export interface CContentModeration_GetDailyModerationStatistics_Request {
  rtime_start_date?: number;
  rtime_end_date?: number;
  subject_type?: number;
}

export interface CContentModeration_GetDailyModerationStatistics_Response {
  stats?: CContentModeration_GetDailyModerationStatistics_Response_DayStatistics[];
}

export interface CContentModeration_GetDailyModerationStatistics_Response_DayStatistics {
  rtime_date?: number;
  times_unresolved?: number;
  times_resolved?: number;
}

export interface CContentModeration_GetModeratorActivity_Request {
  steamid?: bigint;
  rt_start?: number;
}

export interface CContentModeration_GetModeratorActivity_Response {
  activities?: CContentModeration_GetModeratorActivity_Response_ModerationActivity[];
}

export interface CContentModeration_GetModeratorActivity_Response_ModerationActivity {
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  timestamp?: number;
  action?: number;
  json_data?: string;
  reported_content_id?: bigint;
}

export interface CContentModeration_GetModeratorPreferences_Request {
  steamid?: bigint;
}

export interface CContentModeration_GetModeratorPreferences_Response {
  preferred_level?: number;
  enabled_subject_types?: number[];
}

export interface CContentModeration_GetOldestUnresolvedSubjects_Request {
  subject_type?: number;
  count?: number;
}

export interface CContentModeration_GetOldestUnresolvedSubjects_Response {
  subjects?: CContentModeration_GetOldestUnresolvedSubjects_Response_Subject[];
}

export interface CContentModeration_GetOldestUnresolvedSubjects_Response_Subject {
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  reported_content_id?: bigint;
}

export interface CContentModeration_GetOneReportSubmittedByUser_Request {
  steamid?: bigint;
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  reported_content_id?: bigint;
}

export interface CContentModeration_GetOneReportSubmittedByUser_Response {
  content_report?: ContentReport;
}

export interface CContentModeration_GetReportedContent_Request {
  coordinates?: ReportedContentCoordinates;
}

export interface CContentModeration_GetReportedContent_Response {
  subjects?: ContentReportSubject[];
}

export interface CContentModeration_GetReportedContentByID_Request {
  reported_content_id?: bigint;
  include_reporter_account_status?: boolean;
}

export interface CContentModeration_GetReportedContentByID_Response {
  subject?: ContentReportSubject;
}

export interface CContentModeration_GetReportedSubjectsByOwner_Request {
  steamid?: bigint;
}

export interface CContentModeration_GetReportedSubjectsByOwner_Response {
  subject?: ContentReportSubject[];
}

export interface CContentModeration_GetReporterCooldown_Request {
  steamid?: bigint;
}

export interface CContentModeration_GetReporterCooldown_Response {
  rtime_cooldown_ends?: number;
}

export interface CContentModeration_GetReporterStats_Request {
  steamid?: bigint;
}

export interface CContentModeration_GetReporterStats_Response {
  total_reports?: number;
  total_acquitted_reports?: number;
  reports_in_last_week?: number;
  acquitted_reports_in_last_week?: number;
}

export interface CContentModeration_GetReportsSubmittedByUser_Request {
  steamid?: bigint;
  start?: number;
  count?: number;
}

export interface CContentModeration_GetReportsSubmittedByUser_Response {
  content_report?: ContentReport[];
  total_count?: number;
}

export type CContentModeration_GetSubjectOverview_Request = Record<string, never>;

export interface CContentModeration_GetSubjectOverview_Response {
  buckets?: CContentModeration_GetSubjectOverview_Response_Bucket[];
  pending_for_any_moderator?: number;
  pending_for_supervisor?: number;
  pending_for_valve?: number;
}

export interface CContentModeration_GetSubjectOverview_Response_Bucket {
  subject_type?: number;
  unresolved_count?: number;
  oldest_unresolved?: number;
  unclaimed_count?: number;
  oldest_disputed?: number;
  disputed_count?: number;
  unclaimed_disputed_count?: number;
  pending_for_any_moderator?: number;
  pending_for_supervisor?: number;
  pending_for_valve?: number;
  oldest_unresolved_for_any_moderator?: number;
  oldest_unresolved_for_supervisor?: number;
  oldest_unresolved_for_valve?: number;
  coordinates?: ReportedContentCoordinates;
  claimable_for_any_moderator?: number;
  claimable_for_supervisor?: number;
  claimable_for_valve?: number;
}

export interface CContentModeration_OwnerDisputeModeration_Request {
  reported_content_id?: bigint;
  details?: string;
}

export type CContentModeration_OwnerDisputeModeration_Response = Record<string, never>;

export interface CContentModeration_ReleaseSubjects_Request {
  subjects_to_release?: ContentReportSubjectKey[];
}

export type CContentModeration_ReleaseSubjects_Response = Record<string, never>;

export interface CContentModeration_ReporterDisputeModeration_Request {
  reported_content_id?: bigint;
  report_id?: bigint;
  dispute_details?: string;
}

export type CContentModeration_ReporterDisputeModeration_Response = Record<string, never>;

export interface CContentModeration_ResolveByID_Request {
  reported_content_id?: bigint;
  reason?: number;
  note?: string;
  resolution?: number;
  resolved_by_automation?: number;
  sanctions_applied?: ContentReportSubjectSanction[];
  skip_lock?: boolean;
}

export type CContentModeration_ResolveByID_Response = Record<string, never>;

export interface CContentModeration_SetModeratorPreferences_Request {
  preferred_level?: number;
  enabled_subject_types?: CContentModeration_SetModeratorPreferences_Request_SubjectTypeList;
}

export interface CContentModeration_SetModeratorPreferences_Request_SubjectTypeList {
  subject_types?: number[];
}

export type CContentModeration_SetModeratorPreferences_Response = Record<string, never>;

export interface CContentModeration_SustainModerationByID_Request {
  reported_content_id?: bigint;
}

export type CContentModeration_SustainModerationByID_Response = Record<string, never>;

export interface CContentModeration_UpdateReporterCooldown_Request {
  steamid?: bigint;
  rtime_cooldown_ends?: number;
  acquit_unresolved_reports?: boolean;
}

export type CContentModeration_UpdateReporterCooldown_Response = Record<string, never>;

export interface CContentModeration_UpdateSubjectByID_Request {
  reported_content_id?: bigint;
  csam_status?: number;
  terrorism_status?: number;
  credible_threat_of_violence_status?: number;
  additional_subject_data?: AdditionalSubjectData;
  owner_dispute_details?: string;
}

export type CContentModeration_UpdateSubjectByID_Response = Record<string, never>;

export interface CContentModeration_WriteToAuditLogByID_Request {
  reported_content_id?: bigint;
  action?: number;
  automated_action?: boolean;
  additional_json_data?: string;
  actor_steamid?: bigint;
}

export type CContentModeration_WriteToAuditLogByID_Response = Record<string, never>;

export interface CContentServerConfig_AllocateOpenCache_Request {
  provider?: string;
  host_name?: string;
  name?: string;
  serve_steampipe?: boolean;
  serve_broadcast?: boolean;
  serve_broadcastchat?: boolean;
}

export interface CContentServerConfig_AllocateOpenCache_Response {
  cache_id?: number;
}

export interface CContentServerConfig_AllocateSteamCache_Request {
  provider?: string;
  host_name?: string;
  name?: string;
}

export interface CContentServerConfig_AllocateSteamCache_Response {
  cache_id?: number;
}

export interface CContentServerConfig_AnonymousDepots_Notification {
  anon_session_allowed_depots?: number[];
}

export interface CContentServerConfig_CDNConfigInfo {
  cdn_name?: string;
  timestamp?: number;
  config?: Buffer;
}

export interface CContentServerConfig_CheckManifestRequestCode_Request {
  depot_id?: number;
  manifest_id?: bigint;
  manifest_request_code?: bigint;
}

export interface CContentServerConfig_CheckManifestRequestCode_Response {
  is_valid?: boolean;
}

export interface CContentServerConfig_CMStats_Notification {
  stats?: CContentServerConfig_CMStats_Notification_Stats[];
}

export interface CContentServerConfig_CMStats_Notification_Stats {
  sysid_cm?: number;
  current_load?: number;
  rtime_last_updated?: number;
}

export interface CContentServerConfig_ContentServerStats_Notification {
  stats?: CContentServerConfig_ContentServerStats_Notification_Stats[];
  cdn_stats?: CContentServerConfig_ContentServerStats_Notification_CDNStats[];
  steamcache_stats?: CContentServerConfig_ContentServerStats_Notification_SteamCacheStats[];
}

export interface CContentServerConfig_ContentServerStats_Notification_CDNStats {
  cdn_name?: string;
  current_load?: number;
  rtime_last_updated?: number;
}

export interface CContentServerConfig_ContentServerStats_Notification_Stats {
  cs_id?: number;
  current_load?: number;
  rtime_last_updated?: number;
}

export interface CContentServerConfig_ContentServerStats_Notification_SteamCacheStats {
  cache_id?: number;
  current_load?: number;
  rtime_last_updated?: number;
  load_adjustment?: number;
}

export interface CContentServerConfig_GetCDNConfigurations_Request {
  requests?: CContentServerConfig_GetCDNConfigurations_Request_CDNInfoRequest[];
}

export interface CContentServerConfig_GetCDNConfigurations_Request_CDNInfoRequest {
  cdn_name?: string;
  timestamp?: number;
}

export interface CContentServerConfig_GetCDNConfigurations_Response {
  responses?: CContentServerConfig_CDNConfigInfo[];
}

export interface CContentServerConfig_GetManifestRequestCode_Request {
  depot_id?: number;
  manifest_id?: bigint;
}

export interface CContentServerConfig_GetManifestRequestCode_Response {
  manifest_request_code?: bigint;
}

export interface CContentServerConfig_GetOpenCacheConfig_Request {
  cache_id?: number;
}

export interface CContentServerConfig_GetOpenCacheConfig_Response {
  config?: CContentServerConfig_OpenCacheConfig;
}

export interface CContentServerConfig_GetOpenCacheConfigHistory_Request {
  cache_id?: number;
  max_results?: number;
}

export interface CContentServerConfig_GetOpenCacheConfigHistory_Response {
  history?: CContentServerConfig_GetOpenCacheConfigHistory_Response_HistoryEntry[];
}

export interface CContentServerConfig_GetOpenCacheConfigHistory_Response_HistoryEntry {
  timestamp?: number;
  steamid_actor?: number;
  change_notes?: string;
}

export type CContentServerConfig_GetOpenCacheNames_Request = Record<string, never>;

export interface CContentServerConfig_GetOpenCacheNames_Response {
  config_names?: CContentServerConfig_GetOpenCacheNames_Response_ConfigNames[];
}

export interface CContentServerConfig_GetOpenCacheNames_Response_ConfigNames {
  cache_id?: number;
  provider?: string;
  host_name?: string;
  is_enabled?: boolean;
  name?: string;
  serve_steampipe?: boolean;
  serve_broadcast?: boolean;
  serve_chat?: boolean;
}

export interface CContentServerConfig_GetSteamCacheConfig_Request {
  cache_id?: number;
}

export interface CContentServerConfig_GetSteamCacheConfig_Response {
  config?: CContentServerConfig_SteamCacheConfig;
}

export interface CContentServerConfig_GetSteamCacheConfigHistory_Request {
  cache_id?: number;
  max_results?: number;
}

export interface CContentServerConfig_GetSteamCacheConfigHistory_Response {
  history?: CContentServerConfig_GetSteamCacheConfigHistory_Response_HistoryEntry[];
}

export interface CContentServerConfig_GetSteamCacheConfigHistory_Response_HistoryEntry {
  timestamp?: number;
  steamid_actor?: number;
  change_notes?: string;
}

export type CContentServerConfig_GetSteamCacheNames_Request = Record<string, never>;

export interface CContentServerConfig_GetSteamCacheNames_Response {
  config_names?: CContentServerConfig_GetSteamCacheNames_Response_ConfigNames[];
}

export interface CContentServerConfig_GetSteamCacheNames_Response_ConfigNames {
  cache_id?: number;
  provider?: string;
  host_name?: string;
  is_enabled?: boolean;
  name?: string;
  cell_id?: number;
  max_mbps?: number;
  serve_steampipe?: boolean;
  serve_broadcast?: boolean;
  serve_chat?: boolean;
  https_support?: string;
  cache_group?: string;
}

export interface CContentServerConfig_GetSteamCacheNodeParams_Request {
  cache_id?: number;
  cache_key?: string;
}

export interface CContentServerConfig_GetSteamCacheNodeParams_Response {
  params_json?: string;
}

export interface CContentServerConfig_GetSteamCSConfig_Request {
  cs_id?: number;
}

export interface CContentServerConfig_GetSteamCSConfig_Response {
  config?: CContentServerConfig_SteamCSConfig;
}

export interface CContentServerConfig_GetSteamCSConfigHistory_Request {
  cs_id?: number;
  max_results?: number;
}

export interface CContentServerConfig_GetSteamCSConfigHistory_Response {
  history?: CContentServerConfig_GetSteamCSConfigHistory_Response_HistoryEntry[];
}

export interface CContentServerConfig_GetSteamCSConfigHistory_Response_HistoryEntry {
  timestamp?: number;
  steamid_actor?: number;
  change_notes?: string;
}

export type CContentServerConfig_GetSteamCSNames_Request = Record<string, never>;

export interface CContentServerConfig_GetSteamCSNames_Response {
  config_names?: CContentServerConfig_GetSteamCSNames_Response_ConfigNames[];
}

export interface CContentServerConfig_GetSteamCSNames_Response_ConfigNames {
  cs_id?: number;
  provider?: string;
  host_name?: string;
  is_enabled?: boolean;
  name?: string;
  cell_id?: number;
  max_mbps?: number;
  serve_steampipe?: boolean;
  serve_broadcast?: boolean;
  serve_chat?: boolean;
}

export interface CContentServerConfig_IsDepotAllowedSteamChina_Request {
  depot_id?: number;
}

export interface CContentServerConfig_IsDepotAllowedSteamChina_Response {
  is_allowed?: boolean;
}

export interface CContentServerConfig_OpenCacheConfig {
  cache_id?: number;
  is_enabled?: boolean;
  host_name?: string;
  provider?: string;
  cell_id?: number;
  config_json?: string;
  name?: string;
  ip_filter_list?: string;
}

export interface CContentServerConfig_OpenCacheConfigUpdate_Notification {
  config?: CContentServerConfig_OpenCacheConfig;
}

export interface CContentServerConfig_RevSteamCacheAPIKey_Request {
  cache_id?: number;
  primary_key?: boolean;
  change_notes?: string;
}

export type CContentServerConfig_RevSteamCacheAPIKey_Response = Record<string, never>;

export interface CContentServerConfig_SetSteamCacheClientFilters_Request {
  cache_id?: number;
  cache_key?: string;
  change_notes?: string;
  allowed_ip_blocks?: string;
}

export type CContentServerConfig_SetSteamCacheClientFilters_Response = Record<string, never>;

export interface CContentServerConfig_SetSteamCachePerformanceStats_Request {
  cache_id?: number;
  cache_key?: string;
  mbps_sent?: number;
  mbps_recv?: number;
  cpu_percent?: number;
  cache_hit_percent?: number;
  num_connected_ips?: number;
  upstream_egress_utilization?: number;
  upstream_peering_utilization?: number;
  upstream_transit_utilization?: number;
}

export interface CContentServerConfig_SetSteamCachePerformanceStats_Response {
  config_json?: string;
  load_calc_percent?: number;
}

export interface CContentServerConfig_SteamCacheConfig {
  cache_id?: number;
  is_enabled?: boolean;
  host_name?: string;
  provider?: string;
  cell_id?: number;
  api_key_primary?: string;
  api_key_secondary?: string;
  config_json?: string;
  name?: string;
  ip_filter_list?: string;
  timestamp?: number;
}

export interface CContentServerConfig_SteamCacheConfigUpdate_Notification {
  config?: CContentServerConfig_SteamCacheConfig;
}

export interface CContentServerConfig_SteamCSConfig {
  cs_id?: number;
  is_enabled?: boolean;
  host_name?: string;
  provider?: string;
  cell_id?: number;
  config_json?: string;
  name?: string;
  ip_filter_list?: string;
}

export interface CContentServerConfig_SteamCSConfigUpdate_Notification {
  config?: CContentServerConfig_SteamCSConfig;
}

export interface CContentServerConfig_UpdateCDNConfig_Request {
  cdn_name?: string;
  config_file?: string;
  change_notes?: string;
}

export type CContentServerConfig_UpdateCDNConfig_Response = Record<string, never>;

export interface CContentServerConfig_UpdateCDNPerformanceStats_Request {
  cdn_name?: string;
  mbps_sent?: number;
  mbps_recv?: number;
  cpu_percent?: number;
  cache_hit_percent?: number;
}

export interface CContentServerConfig_UpdateCDNPerformanceStats_Response {
  message?: string;
}

export interface CContentServerConfig_UpdateCSIPFilterRanges_Request {
  cs_id?: number;
  ip_ranges?: string;
}

export type CContentServerConfig_UpdateCSIPFilterRanges_Response = Record<string, never>;

export interface CContentServerConfig_UpdateOpenCacheConfig_Request {
  cache_id?: number;
  change_notes?: string;
  config?: CContentServerConfig_OpenCacheConfig;
}

export type CContentServerConfig_UpdateOpenCacheConfig_Response = Record<string, never>;

export interface CContentServerConfig_UpdateSteamCacheConfig_Request {
  cache_id?: number;
  change_notes?: string;
  config?: CContentServerConfig_SteamCacheConfig;
  omit_history_entry?: boolean;
}

export type CContentServerConfig_UpdateSteamCacheConfig_Response = Record<string, never>;

export interface CContentServerConfig_UpdateSteamCSConfig_Request {
  cs_id?: number;
  change_notes?: string;
  config?: CContentServerConfig_SteamCSConfig;
}

export type CContentServerConfig_UpdateSteamCSConfig_Response = Record<string, never>;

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

export interface CContentServerDirectory_GetCDNForVideo_Request {
  property_type?: number;
  client_ip?: string;
  client_region?: string;
}

export interface CContentServerDirectory_GetCDNForVideo_Response {
  cdn_hostname?: string;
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

export interface CContentServerDirectory_PickSingleContentServer_Request {
  property_type?: number;
  cell_id?: number;
  client_ip?: string;
}

export interface CContentServerDirectory_PickSingleContentServer_Response {
  hostname?: string;
  caching_proxy_host_and_prefix?: string;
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

export interface CControllerOriginKey {
  controller_type?: number;
  controller_style?: number;
  source?: number;
  input?: number;
}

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

export interface CDailyDeal_CancelDailyDeal_Request {
  gid?: bigint;
}

export type CDailyDeal_CancelDailyDeal_Response = Record<string, never>;

export interface CDailyDeal_CreateDailyDeal_Request {
  daily_deal?: CDailyDealDetails;
  partnerid?: number;
  inviteid?: bigint;
}

export interface CDailyDeal_CreateDailyDeal_Response {
  gid?: bigint;
}

export interface CDailyDeal_DeleteDailyDeal_Request {
  gid?: bigint;
}

export type CDailyDeal_DeleteDailyDeal_Response = Record<string, never>;

export interface CDailyDeal_GetDailyDeals_Request {
  gid?: bigint;
  rtime32_start_date?: number;
  rtime32_end_date?: number;
  appid?: number;
  store_item_type?: number;
  search_term?: string;
  partnerid?: number;
}

export interface CDailyDeal_GetDailyDeals_Response {
  daily_deals?: CDailyDealDetails[];
  blocked_dates?: number[];
  scheduled_slots?: number[];
  blocked?: CDailyDeal_GetDailyDeals_Response_DailyDealBlockedDate[];
  scheduled?: CDailyDeal_GetDailyDeals_Response_DailyDealScheduledSlot[];
}

export interface CDailyDeal_GetDailyDeals_Response_DailyDealBlockedDate {
  date?: number;
  name?: string;
}

export interface CDailyDeal_GetDailyDeals_Response_DailyDealScheduledSlot {
  date?: number;
  descids?: string;
}

export interface CDailyDeal_GetDailyDealsForApps_Request {
  appids?: number[];
}

export interface CDailyDeal_GetDailyDealsForApps_Response {
  daily_deals?: CDailyDealDetails[];
}

export interface CDailyDeal_UpdateDailyDeal_Request {
  daily_deal?: CDailyDealDetails;
  gid?: bigint;
}

export type CDailyDeal_UpdateDailyDeal_Response = Record<string, never>;

export interface CDailyDealDetails {
  gid?: bigint;
  store_item_type?: number;
  store_item_id?: number;
  store_item_name?: string;
  discount_event_id?: number;
  creator_id?: number;
  rtime32_start_time?: number;
  last_update_time?: number;
  template_json?: string;
  partner_jsondata?: string;
  internal_json?: string;
  deleted?: boolean;
  cancelled?: boolean;
  rtime32_cancel_time?: number;
  asset_request_id?: bigint;
  descids?: string;
}

export interface CDepotContentDetection_GetAllDetectedAppContent_Request {
  detection_type?: number;
}

export interface CDepotContentDetection_GetAllDetectedAppContent_Response {
  detected_app_content?: DetectedAppContent[];
}

export interface CDepotContentDetection_GetDetectedContentSingleApp_Request {
  appid?: number;
}

export interface CDepotContentDetection_GetDetectedContentSingleApp_Response {
  detected_anticheat?: number;
  detected_gameengine?: number;
}

export interface CDeveloperPageLink {
  appid?: number;
  clan_steamid?: bigint;
  relation?: number;
  linkname?: string;
  json?: string;
}

export interface CDeveloperPageToApps {
  clan_account_id?: number;
  appid_list?: number[];
}

export interface CDismissPinData {
  state?: number;
  accountid?: number;
  key_json?: string;
  partnerid?: number;
  rtime_create?: number;
  rtime_validity?: number;
  dismiss_id?: bigint;
}

export interface CDisplayMarketingMessage {
  gid?: bigint;
  title?: string;
  type?: number;
  associated_item_id?: StoreItemID;
  associated_item?: StoreItem;
  associated_name?: string;
  template_type?: string;
  template_vars_json?: string;
  recommended_items?: StoreItemID[];
  sale_item_count?: number;
  recommended_items_include_dlc?: boolean;
}

export interface CEcon_AcceptTradeOffer_Request {
  tradeofferid?: bigint;
  webcookie?: string;
  ip?: string;
  machine_authid?: bigint;
}

export interface CEcon_AcceptTradeOffer_Response {
  tradeid?: bigint;
  trade_response?: number;
  appid?: number;
}

export interface CEcon_AcknowledgeTradeUI_Request {
  ack_type?: number;
  acknowledge?: boolean;
}

export type CEcon_AcknowledgeTradeUI_Response = Record<string, never>;

export interface CEcon_ApplyTradeCooldown_Request {
  steamid?: bigint;
  duration_seconds?: number;
  cooldown_type?: number;
}

export type CEcon_ApplyTradeCooldown_Response = Record<string, never>;

export interface CEcon_AppSummary {
  appid?: number;
  name?: string;
  asset_count?: number;
}

export interface CEcon_AppSupportsRefund_Request {
  appid?: number;
  gameitemid?: number[];
}

export interface CEcon_AppSupportsRefund_Response {
  supports_refunds?: boolean;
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

export interface CEcon_BuildItemShopReturnURL_Request {
  overlay_auth_cookie?: string;
  appid?: number;
  url?: string;
  itemshop_auth?: string;
}

export interface CEcon_BuildItemShopReturnURL_Response {
  url?: string;
}

export interface CEcon_CancelAllTradeOffers_Notification {
  steamid?: bigint;
  add_trade_hold?: boolean;
  appid?: number;
  escrow_only?: boolean;
}

export interface CEcon_CancelAllTradeOffers_Request {
  steamid?: bigint;
  add_trade_hold?: boolean;
  appid?: number;
  escrow_only?: boolean;
}

export interface CEcon_CancelAllTradeOffers_Response {
  num_cancelled?: number;
  num_escrow_cancelled?: number;
  num_failures?: number;
  num_escrow_failures?: number;
}

export interface CEcon_CancelTradeOffer_Request {
  tradeofferid?: bigint;
}

export type CEcon_CancelTradeOffer_Response = Record<string, never>;

export type CEcon_CanUserTradeWithAnyone_Request = Record<string, never>;

export interface CEcon_CanUserTradeWithAnyone_Response {
  trade_response?: number;
  allowed_to_trade?: number;
  probation_default_time?: number;
  probation_remaining?: number;
}

export interface CEcon_CanUserTradeWithPartner_Request {
  steamid?: bigint;
}

export interface CEcon_CanUserTradeWithPartner_Response {
  trade_response?: number;
  allowed_to_trade?: number;
  steamguard_required_days?: number;
  new_device_cooldown_days?: number;
  default_password_reset_probation_days?: number;
  password_reset_probation_days?: number;
  default_email_change_probation_days?: number;
  email_change_probation_days?: number;
  time_allowed_to_trade?: number;
}

export interface CEcon_CheckItemShopPartnerHMAC_Request {
  appid?: number;
  data?: string;
  hmac?: string;
}

export interface CEcon_CheckItemShopPartnerHMAC_Response {
  ok?: boolean;
}

export interface CEcon_CheckTradeOfferAccessToken_Request {
  steamid?: bigint;
  trade_offer_access_token?: string;
}

export type CEcon_CheckTradeOfferAccessToken_Response = Record<string, never>;

export interface CEcon_CheckTradePartnerTrustworthiness_Request {
  steamid?: bigint;
}

export interface CEcon_CheckTradePartnerTrustworthiness_Response {
  abuse_score?: number;
  trade_abuse_score?: number;
  keyword_abuse_score?: number;
}

export interface CEcon_ClientGetItemShopOverlayAuthURL_Request {
  return_url?: string;
}

export interface CEcon_ClientGetItemShopOverlayAuthURL_Response {
  url?: string;
}

export interface CEcon_ConfirmTradeOffer_Request {
  steamid?: bigint;
  tradeofferid?: bigint;
  confirmation_code?: bigint;
  mid?: string;
  cancel_offer?: boolean;
  already_authed?: boolean;
}

export interface CEcon_ConfirmTradeOffer_Response {
  tradeid?: bigint;
  trade_response?: number;
  appid?: number;
}

export interface CEcon_CreateTradeOffer_Request {
  steamid_target?: bigint;
  items_to_give?: CEcon_Asset[];
  items_to_receive?: CEcon_Asset[];
  message?: string;
  tradeofferid_countered?: bigint;
  webcookie?: string;
  trading_topic?: CEcon_CreateTradeOffer_Request_ForumTopicIdentifier;
  trade_offer_access_token?: string;
  from_realtime_trade?: boolean;
  ip_sender?: string;
  machine_authid_sender?: bigint;
  ip_target?: string;
  machine_authid_target?: bigint;
}

export interface CEcon_CreateTradeOffer_Request_ForumTopicIdentifier {
  steamid_owner?: bigint;
  forumtype?: string;
  gidfeature?: bigint;
  gidtopic?: bigint;
}

export interface CEcon_CreateTradeOffer_Response {
  tradeofferid?: bigint;
  trade_response?: number;
  appid?: number;
}

export interface CEcon_DeclineTradeOffer_Request {
  tradeofferid?: bigint;
}

export type CEcon_DeclineTradeOffer_Response = Record<string, never>;

export interface CEcon_FinishItemShopTxn_Request {
  overlay_auth_cookie?: string;
  appid?: number;
  sandbox?: boolean;
  orderid?: bigint;
  language?: string;
}

export type CEcon_FinishItemShopTxn_Response = Record<string, never>;

export interface CEcon_FlushAssetAppearanceCache_Request {
  appid?: number;
}

export type CEcon_FlushAssetAppearanceCache_Response = Record<string, never>;

export interface CEcon_FlushContextCache_Request {
  appid?: number;
}

export type CEcon_FlushContextCache_Response = Record<string, never>;

export interface CEcon_FlushInventoryCache_Request {
  steamid?: bigint;
  appid?: number;
  contextid?: bigint;
}

export interface CEcon_FlushInventoryCache_Response {
  success?: boolean;
}

export interface CEcon_FlushInventoryServiceDBOs_Request {
  steamid?: bigint;
}

export type CEcon_FlushInventoryServiceDBOs_Response = Record<string, never>;

export type CEcon_Generic_Response = Record<string, never>;

export interface CEcon_GetAssetClassInfo_Request {
  language?: string;
  appid?: number;
  classes?: CEconItem_ClassIdentifiers[];
  high_pri?: boolean;
}

export interface CEcon_GetAssetClassInfo_Response {
  descriptions?: CEconItem_Description[];
}

export interface CEcon_GetAssetClassProperties_Request {
  classid?: bigint;
  instanceid?: bigint;
}

export interface CEcon_GetAssetClassProperties_Response {
  properties?: CEcon_GetAssetClassProperties_Response_Property[];
}

export interface CEcon_GetAssetClassProperties_Response_Property {
  property?: string;
  value?: string;
  instance?: boolean;
}

export interface CEcon_GetAssetPrices_Request {
  appid?: number;
  currency?: string;
  language?: string;
  asset_class_properties?: CEcon_GetAssetPrices_Request_AssetClassProperty[];
}

export interface CEcon_GetAssetPrices_Request_AssetClassProperty {
  name?: string;
  value?: string;
}

export interface CEcon_GetAssetPrices_Response {
  assets?: CEcon_GetAssetPrices_Response_Asset[];
}

export interface CEcon_GetAssetPrices_Response_Asset {
  name?: string;
  prices?: CEcon_GetAssetPrices_Response_Price[];
  original_prices?: CEcon_GetAssetPrices_Response_Price[];
  classid?: bigint;
  instanceid?: bigint;
  tags?: string[];
}

export interface CEcon_GetAssetPrices_Response_Price {
  currency?: string;
  amount?: bigint;
}

export interface CEcon_GetAssetPropertySchema_Request {
  appid?: number;
  language?: string;
}

export interface CEcon_GetAssetPropertySchema_Response {
  property_schemas?: CEconItem_AssetPropertySchema[];
}

export interface CEcon_GetEconAppSettings_Request {
  appid?: number;
}

export interface CEcon_GetEconAppSettings_Response {
  appid?: number;
  asset_class_version?: number;
  context_version?: bigint;
}

export interface CEcon_GetEconSummary_Request {
  steamid?: bigint;
  show_private?: boolean;
  cached_asset_count_only?: boolean;
}

export interface CEcon_GetEconSummary_Response {
  apps?: CEcon_AppSummary[];
  num_trades?: number;
  time_last_trade?: number;
  steamid_last_trade_partner?: bigint;
  num_market_listings?: number;
  num_market_transactions?: number;
  time_last_market_sale?: number;
  steamid_last_market_sale?: bigint;
  time_last_market_purchase?: number;
  steamid_last_market_purchase?: bigint;
  num_trades_in_escrow?: number;
  time_all_escrow_end?: number;
  cached_data_needs_updating?: boolean;
  num_trade_partners?: number;
}

export interface CEcon_GetEligibleOneOffRefunds_Request {
  steamid?: bigint;
  appid?: number;
  language?: string;
}

export interface CEcon_GetEligibleOneOffRefunds_Response {
  allow_refund?: boolean;
  allow_ticket?: boolean;
  assets?: CEcon_GetEligibleOneOffRefunds_Response_Asset[];
  descriptions?: CEconItem_Description[];
}

export interface CEcon_GetEligibleOneOffRefunds_Response_Asset {
  refundid?: bigint;
  parent_refundid?: bigint;
  allow_refund?: boolean;
  refund_removes_item_from_inventory?: boolean;
  refund_returns_item_to_inventory?: boolean;
  refund_amount?: bigint;
  refund_ecurrencycode?: number;
  related_microtxn_id?: bigint;
  related_market_purchase_id?: bigint;
  related_trade_id?: bigint;
  asset?: CEcon_Asset;
  current_state?: string;
  item_name?: string;
  allow_ticket?: boolean;
  refund_complete?: boolean;
  refund_desired?: boolean;
}

export interface CEcon_GetInventoryItemsWithDescriptions_Request {
  steamid?: bigint;
  appid?: number;
  contextid?: bigint;
  get_descriptions?: boolean;
  language?: string;
  filters?: CEcon_GetInventoryItemsWithDescriptions_Request_FilterOptions;
  start_assetid?: bigint;
  count?: number;
  for_trade_offer_verification?: boolean;
  get_asset_properties?: boolean;
}

export interface CEcon_GetInventoryItemsWithDescriptions_Request_FilterOptions {
  assetids?: bigint[];
  currencyids?: number[];
  tradable_only?: boolean;
  marketable_only?: boolean;
}

export interface CEcon_GetInventoryItemsWithDescriptions_Response {
  assets?: CEcon_Asset[];
  descriptions?: CEconItem_Description[];
  missing_assets?: CEcon_Asset[];
  more_items?: boolean;
  last_assetid?: bigint;
  total_inventory_count?: number;
  asset_properties?: CEconItem_AssetProperties[];
}

export interface CEcon_GetItemShopItems_Request {
  appid?: number;
  language?: string;
  country_code?: string;
  show_featured?: boolean;
  count?: number;
  realm?: number;
}

export interface CEcon_GetItemShopItems_Response {
  items?: CEcon_GetItemShopItems_Response_Item[];
  total_count?: number;
}

export interface CEcon_GetItemShopItems_Response_Item {
  itemdefid?: bigint;
  name?: string;
  formatted_price?: string;
  icon_url?: string;
}

export interface CEcon_GetItemShopPartnerToken_Request {
  appid?: number;
}

export interface CEcon_GetItemShopPartnerToken_Response {
  token?: string;
}

export interface CEcon_GetItemShopTxnState_Request {
  overlay_auth_cookie?: string;
  appid?: number;
  sandbox?: boolean;
  orderid?: bigint;
}

export interface CEcon_GetItemShopTxnState_Response {
  state?: number;
}

export interface CEcon_GetProvisionalTradeHistory_Request {
  language?: string;
}

export interface CEcon_GetTopTradePartners_Request {
  steamid?: bigint;
}

export interface CEcon_GetTopTradePartners_Response {
  partners?: CEcon_TopTradePartner[];
}

export interface CEcon_GetTradeHistory_Request {
  max_trades?: number;
  start_after_time?: number;
  start_after_tradeid?: bigint;
  navigating_back?: boolean;
  get_descriptions?: boolean;
  language?: string;
  include_failed?: boolean;
  include_total?: boolean;
}

export interface CEcon_GetTradeHistory_Response {
  total_trades?: number;
  more?: boolean;
  trades?: CEcon_GetTradeHistory_Response_Trade[];
  descriptions?: CEconItem_Description[];
  devices?: CEcon_GetTradeHistory_Response_DeviceDetails[];
}

export interface CEcon_GetTradeHistory_Response_DeviceDetails {
  token_id?: bigint;
  first_authed?: number;
  current_device?: boolean;
  platform_type?: number;
  guard_type?: number;
  authentication_type?: number;
}

export interface CEcon_GetTradeHistory_Response_Trade {
  tradeid?: bigint;
  steamid_other?: bigint;
  time_init?: number;
  time_escrow_end?: number;
  status?: number;
  assets_received?: CEcon_GetTradeHistory_Response_Trade_TradedAsset[];
  assets_given?: CEcon_GetTradeHistory_Response_Trade_TradedAsset[];
  currency_received?: CEcon_GetTradeHistory_Response_Trade_TradedCurrency[];
  currency_given?: CEcon_GetTradeHistory_Response_Trade_TradedCurrency[];
  time_settlement?: number;
  time_mod?: number;
  rollback_trade?: bigint;
  trade_auth?: CEcon_GetTradeHistory_Response_Trade_Authorization;
}

export interface CEcon_GetTradeHistory_Response_Trade_Authorization {
  is_sender?: boolean;
  confirm_type?: number;
  time_confirmed?: number;
  country?: string;
  state?: string;
  city?: string;
  token_id?: bigint;
}

export interface CEcon_GetTradeHistory_Response_Trade_TradedAsset {
  appid?: number;
  contextid?: bigint;
  assetid?: bigint;
  amount?: bigint;
  classid?: bigint;
  instanceid?: bigint;
  new_assetid?: bigint;
  new_contextid?: bigint;
  rollback_new_assetid?: bigint;
  rollback_new_contextid?: bigint;
}

export interface CEcon_GetTradeHistory_Response_Trade_TradedCurrency {
  appid?: number;
  contextid?: bigint;
  currencyid?: number;
  amount?: bigint;
  fee_amount?: bigint;
  classid?: bigint;
  new_currencyid?: number;
  new_contextid?: bigint;
  rollback_new_currencyid?: number;
  rollback_new_contextid?: bigint;
}

export interface CEcon_GetTradeHoldDurations_Request {
  steamid_target?: bigint;
  trade_offer_access_token?: string;
}

export interface CEcon_GetTradeHoldDurations_Response {
  my_escrow?: CEcon_GetTradeHoldDurations_Response_Scenario;
  their_escrow?: CEcon_GetTradeHoldDurations_Response_Scenario;
  both_escrow?: CEcon_GetTradeHoldDurations_Response_Scenario;
}

export interface CEcon_GetTradeHoldDurations_Response_Scenario {
  escrow_end_duration_seconds?: number;
  escrow_end_date?: number;
  escrow_end_date_rfc3339?: string;
}

export interface CEcon_GetTradeOffer_Request {
  tradeofferid?: bigint;
  language?: string;
  get_descriptions?: boolean;
}

export interface CEcon_GetTradeOffer_Response {
  offer?: CEcon_TradeOffer;
  descriptions?: CEconItem_Description[];
}

export interface CEcon_GetTradeOfferAccessToken_Request {
  generate_new_token?: boolean;
}

export interface CEcon_GetTradeOfferAccessToken_Response {
  trade_offer_access_token?: string;
}

export interface CEcon_GetTradeOfferForAnyUser_Request {
  steamid?: bigint;
  tradeofferid?: bigint;
  language?: string;
}

export interface CEcon_GetTradeOfferForConfirmation_Request {
  steamid?: bigint;
  tradeofferid?: bigint;
  language?: string;
  confirmation_code?: bigint;
}

export interface CEcon_GetTradeOfferForConfirmation_Response {
  offer?: CEcon_TradeOffer;
  descriptions?: CEconItem_Description[];
  asset_properties?: CEconItem_AssetProperties[];
}

export interface CEcon_GetTradeOffers_Request {
  get_sent_offers?: boolean;
  get_received_offers?: boolean;
  get_descriptions?: boolean;
  language?: string;
  active_only?: boolean;
  historical_only?: boolean;
  time_historical_cutoff?: number;
  cursor?: number;
}

export interface CEcon_GetTradeOffers_Response {
  trade_offers_sent?: CEcon_TradeOffer[];
  trade_offers_received?: CEcon_TradeOffer[];
  descriptions?: CEconItem_Description[];
  next_cursor?: number;
}

export interface CEcon_GetTradeOffersSummary_Request {
  time_last_visit?: number;
}

export interface CEcon_GetTradeOffersSummary_Response {
  pending_received_count?: number;
  new_received_count?: number;
  updated_received_count?: number;
  historical_received_count?: number;
  pending_sent_count?: number;
  newly_accepted_sent_count?: number;
  updated_sent_count?: number;
  historical_sent_count?: number;
  escrow_received_count?: number;
  escrow_sent_count?: number;
  provisional?: number;
}

export interface CEcon_GetTradePermissionsForApp_Request {
  appid?: number;
  force_context_list_refresh?: boolean;
  add_app_if_doesnt_exist?: boolean;
  num_new_items?: number;
  num_removed_items?: number;
}

export interface CEcon_GetTradePermissionsForApp_Response {
  can_receive?: boolean;
  can_send?: boolean;
  exceeded_max_asset_count?: boolean;
  app_missing?: boolean;
  disabled_in_region?: boolean;
}

export interface CEcon_GetTradeStatus_Request {
  tradeid?: bigint;
  get_descriptions?: boolean;
  language?: string;
}

export interface CEcon_GetUserTradeEligibility_Request {
  steamid?: bigint;
}

export interface CEcon_IsSafeToCommitTrade_Request {
  steamid_partya?: bigint;
  steamid_partyb?: bigint;
  involved_apps?: number[];
}

export type CEcon_NeedTradeUI_Request = Record<string, never>;

export interface CEcon_NeedTradeUI_Response {
  needed_types?: number[];
}

export interface CEcon_ProcessOneOffRefund_Request {
  steamid?: bigint;
  appid?: number;
  refundid?: bigint;
}

export type CEcon_ProcessOneOffRefund_Response = Record<string, never>;

export interface CEcon_QueryRefundAllowed_Request {
  steamid?: bigint;
  appid?: number;
  transactionid?: bigint;
  language?: string;
}

export interface CEcon_QueryRefundAllowed_Response {
  allow_refund?: boolean;
  assets?: CEcon_QueryRefundAllowed_Response_Asset[];
  descriptions?: CEconItem_Description[];
}

export interface CEcon_QueryRefundAllowed_Response_Asset {
  allow_refund?: boolean;
  in_inventory?: boolean;
  bundle?: boolean;
  gameid?: number;
  asset?: CEcon_Asset;
  current_state?: string;
  item_name?: string;
}

export interface CEcon_RefundPurchase_Request {
  steamid?: bigint;
  appid?: number;
  transactionid?: bigint;
  force?: boolean;
}

export type CEcon_RefundPurchase_Response = Record<string, never>;

export interface CEcon_RevertAllTrades_Request {
  steamid?: bigint;
  force?: boolean;
  account_recovery?: boolean;
  deauth_all_devices?: boolean;
  apply_cooldown?: boolean;
}

export interface CEcon_RevertAllTrades_Response {
  trades?: number;
  errors?: number;
  trade_offers?: number;
  escrowed_trades?: number;
}

export interface CEcon_RevertTrade_Request {
  tradeid?: bigint;
  force?: boolean;
  in_recovery?: boolean;
}

export type CEcon_RevertTrade_Response = Record<string, never>;

export interface CEcon_SendGift_Request {
  steamid_target?: bigint;
  appid?: number;
  item_to_give?: CEcon_Asset;
  webcookie?: string;
}

export interface CEcon_SendGift_Response {
  tradeofferid?: bigint;
  trade_response?: number;
  appid?: number;
}

export interface CEcon_SetForceTradeTrustedTime_Request {
  steamid?: bigint;
  time_force_trusted_until?: number;
}

export interface CEcon_SetTradeBanTime_Request {
  steamid?: bigint;
  time_banned_until?: number;
  time_probation_until?: number;
}

export interface CEcon_StartItemShopTxn_Request {
  overlay_auth_cookie?: string;
  appid?: number;
  cart?: string;
  currency?: string;
  total?: number;
  sandbox?: boolean;
  referrer?: string;
  language?: string;
  itemshop_auth?: string;
}

export interface CEcon_StartItemShopTxn_Response {
  orderid?: bigint;
  url?: string;
  displaytext?: string;
  transid?: bigint;
}

export interface CEcon_TopTradePartner {
  steamid?: bigint;
  num_trades?: number;
  time_first_trade?: number;
  time_last_trade?: number;
}

export interface CEcon_TradeLeftEscrow_Request {
  steamid?: bigint;
  tradeid?: bigint;
  trade_status?: number;
}

export type CEcon_TradeLeftEscrow_Response = Record<string, never>;

export interface CEcon_TradeOffer {
  tradeofferid?: bigint;
  accountid_other?: number;
  message?: string;
  expiration_time?: number;
  trade_offer_state?: number;
  items_to_give?: CEcon_Asset[];
  items_to_receive?: CEcon_Asset[];
  is_our_offer?: boolean;
  time_created?: number;
  time_updated?: number;
  tradeid?: bigint;
  from_real_time_trade?: boolean;
  escrow_end_date?: number;
  confirmation_method?: number;
  partner_confirmation_method?: number;
  eresult?: number;
  delay_settlement?: boolean;
  settlement_date?: number;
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
  type?: number;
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
  contained_item?: CEconItem_Description;
  market_actions?: CEconItem_Action[];
  commodity?: boolean;
  market_tradable_restriction?: number;
  market_marketable_restriction?: number;
  marketable?: boolean;
  tags?: CEconItem_Tag[];
  item_expiration?: string;
  market_fee_app?: number;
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
  changes?: CFamilyGroups_GetChangeLog_Response_Change[];
}

export interface CFamilyGroups_GetChangeLog_Response_Change {
  timestamp?: bigint;
  actor_steamid?: bigint;
  type?: number;
  body?: string;
  by_support?: boolean;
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
  members?: CFamilyGroups_GetPreferredLenders_Response_FamilyMember[];
}

export interface CFamilyGroups_GetPreferredLenders_Response_FamilyMember {
  steamid?: bigint;
  preferred_appids?: number[];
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
  apps?: CFamilyGroups_GetSharedLibraryApps_Response_SharedApp[];
  owner_steamid?: bigint;
}

export interface CFamilyGroups_GetSharedLibraryApps_Response_SharedApp {
  appid?: number;
  owner_steamids?: bigint[];
  name?: string;
  sort_as?: string;
  capsule_filename?: string;
  img_icon_hash?: string;
  exclude_reason?: number;
  rt_time_acquired?: number;
  rt_last_played?: number;
  rt_playtime?: number;
  app_type?: number;
  content_descriptors?: number[];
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
  receiver_role?: number;
}

export interface CFamilyGroups_InviteToFamilyGroup_Response {
  invite_id?: bigint;
  two_factor_method?: number;
}

export interface CFamilyGroups_JoinFamilyGroup_Request {
  family_groupid?: bigint;
  nonce?: bigint;
}

export interface CFamilyGroups_JoinFamilyGroup_Response {
  two_factor_method?: number;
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
  action?: number;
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
  running_apps?: CFamilyGroupsClient_NotifyRunningApps_Notification_RunningApp[];
}

export interface CFamilyGroupsClient_NotifyRunningApps_Notification_PlayingMember {
  member_steamid?: bigint;
  owner_steamid?: bigint;
}

export interface CFamilyGroupsClient_NotifyRunningApps_Notification_RunningApp {
  appid?: number;
  playing_members?: CFamilyGroupsClient_NotifyRunningApps_Notification_PlayingMember[];
}

export interface CForums_GetForumDetails_Response {
  gidforum?: bigint;
  clanidowner?: number;
  gidfeature?: bigint;
  forumtype?: string;
  appid?: number;
  name?: string;
  permission_moderate?: number;
  permission_post?: number;
  permission_reply?: number;
  permission_view?: number;
  permissions?: CForums_UserPermissions;
  user_ban?: CForums_UserBan;
  is_public_forum?: boolean;
  permission_attach_images?: number;
}

export interface CForums_GetTopicDetails_Request {
  steamid?: bigint;
  gidforum?: bigint;
  forumtype?: string;
  gidfeature?: bigint;
  gidtopics?: bigint[];
  include_preview?: boolean;
  include_full_text?: boolean;
}

export interface CForums_GetTopicDetails_Response {
  forum_details?: CForums_GetForumDetails_Response;
  topics?: CForums_Topic[];
}

export interface CForums_ReportPost_Request {
  steamid?: bigint;
  forum_type?: string;
  gidfeature?: bigint;
  gidforum?: bigint;
  gidtopic?: bigint;
  gidcomment?: bigint;
  authorname?: string;
  reportername?: string;
  report?: string;
  report_type?: number;
  report_reason?: number;
}

export interface CForums_ReportPost_Response {
  gidreportforum?: bigint;
  gidreportthread?: bigint;
}

export interface CForums_ResolveReportedPost_Request {
  steamid?: bigint;
  gidforum?: bigint;
  gidtopic?: bigint;
  gidpost?: bigint;
}

export type CForums_ResolveReportedPost_Response = Record<string, never>;

export interface CForums_ResolveReportedPosts_Request {
  steamid?: bigint;
  forumtype?: string;
  gidfeature?: bigint;
  gidtopic?: bigint;
  audit_note?: string;
}

export interface CForums_ResolveReportedPosts_Response {
  resolved_count?: number;
}

export interface CForums_SanctionReportedPost_Request {
  steamid?: bigint;
  gidforum?: bigint;
  gidtopic?: bigint;
  gidpost?: bigint;
  reason?: number;
  sanctions?: CForums_SanctionReportedPost_Request_Sanction[];
  note?: string;
  skip_lock?: boolean;
}

export interface CForums_SanctionReportedPost_Request_Sanction {
  sanction?: number;
  days?: number;
  escalate_to?: number;
}

export type CForums_SanctionReportedPost_Response = Record<string, never>;

export interface CForums_Topic {
  gidforumtopic?: bigint;
  originalpost_accountid?: number;
  originalpost_date?: number;
  lastpost_accountid?: number;
  lastpost_date?: number;
  replies?: number;
  expires_date?: number;
  deleted?: boolean;
  sticky?: boolean;
  locked?: boolean;
  moved?: boolean;
  merged?: boolean;
  expired?: boolean;
  has_attachments?: boolean;
  title?: string;
  textpreview?: string;
  ipaddress?: number;
  answer_comment?: bigint;
  ipaddress_string?: string;
  ban_check_result?: number;
  reactions?: CForums_Topic_Reaction[];
  full_text?: string;
  delete_reason?: number;
  topic_moved?: CForums_Topic_TopicMoved;
}

export interface CForums_Topic_Reaction {
  reactionid?: number;
  count?: number;
}

export interface CForums_Topic_TopicMoved {
  gidtopic?: bigint;
  gidcomment?: bigint;
  forum?: CForums_GetForumDetails_Response;
}

export interface CForums_UserBan {
  accountid_ban_actor?: number;
  time_ban_start?: number;
  time_ban_end?: number;
  ban_reason?: string;
}

export interface CForums_UserPermissions {
  can_view?: boolean;
  can_post?: boolean;
  can_reply?: boolean;
  can_moderate?: boolean;
  can_edit_others_posts?: boolean;
  can_purge_topics?: boolean;
  is_banned?: boolean;
  can_attach_images?: boolean;
}

export interface CFovasVideo_ClientGetOPFSettings_Request {
  app_id?: number;
  client_cellid?: number;
}

export interface CFovasVideo_ClientGetOPFSettings_Response {
  app_id?: number;
  opf_settings?: string;
}

export interface CFriendMessages_AckMessage_Notification {
  steamid_partner?: bigint;
  timestamp?: number;
}

export interface CFriendMessages_DismissSessionNotice_Notification {
  steamid_friend?: bigint;
  notice_type?: number;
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
  messages?: CFriendMessages_GetRecentMessages_Response_FriendMessage[];
  more_available?: boolean;
}

export interface CFriendMessages_GetRecentMessages_Response_FriendMessage {
  accountid?: number;
  timestamp?: number;
  message?: string;
  ordinal?: number;
  reactions?: CFriendMessages_GetRecentMessages_Response_FriendMessage_MessageReaction[];
}

export interface CFriendMessages_GetRecentMessages_Response_FriendMessage_MessageReaction {
  reaction_type?: number;
  reaction?: string;
  reactors?: number[];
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
  reaction_type?: number;
  reaction?: string;
  is_add?: boolean;
}

export interface CFriendMessages_ReportMessage_Request {
  steamid_from?: bigint;
  steamid_to?: bigint;
  timestamp?: number;
  ordinal?: number;
  report_reason?: number;
  report_text?: string;
  language?: string;
}

export type CFriendMessages_ReportMessage_Response = Record<string, never>;

export interface CFriendMessages_ResolveReport_Request {
  steamid_from?: bigint;
  steamid_to?: bigint;
  subject_group_id?: bigint;
  subject_id?: bigint;
  resolution?: number;
  reason?: number;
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
  notice_type?: number;
  active?: boolean;
}

export interface CFriendMessages_UpdateMessageReaction_Request {
  steamid?: bigint;
  server_timestamp?: number;
  ordinal?: number;
  reaction_type?: number;
  reaction?: string;
  is_add?: boolean;
}

export interface CFriendMessages_UpdateMessageReaction_Response {
  reactors?: number[];
}

export interface CFriendSharedYearInView {
  steamid?: bigint;
  privacy_state?: number;
  rt_privacy_updated?: number;
  privacy_override?: boolean;
}

export interface CFriendsList_FavoritesChanged_Notification {
  favorites?: CFriendsListFavoriteEntry[];
}

export type CFriendsList_GetCategories_Request = Record<string, never>;

export interface CFriendsList_GetCategories_Response {
  categories?: CFriendsListCategory[];
}

export type CFriendsList_GetFavorites_Request = Record<string, never>;

export interface CFriendsList_GetFavorites_Response {
  favorites?: CFriendsListFavoriteEntry[];
}

export type CFriendsList_GetFriendsList_Request = Record<string, never>;

export interface CFriendsList_GetFriendsList_Response {
  friendslist?: CMsgClientFriendsList;
}

export interface CFriendsList_SetFavorites_Request {
  favorites?: CFriendsListFavoriteEntry[];
}

export type CFriendsList_SetFavorites_Response = Record<string, never>;

export interface CFriendsListCategory {
  groupid?: number;
  name?: string;
  accountid_members?: number[];
}

export interface CFriendsListFavoriteEntry {
  accountid?: number;
  clanid?: number;
  chat_group_id?: bigint;
}

export interface CFriendsMessages_GetActiveMessageSessions_Request {
  lastmessage_since?: number;
  only_sessions_with_messages?: boolean;
}

export interface CFriendsMessages_GetActiveMessageSessions_Response {
  message_sessions?: CFriendsMessages_GetActiveMessageSessions_Response_FriendMessageSession[];
  timestamp?: number;
}

export interface CFriendsMessages_GetActiveMessageSessions_Response_FriendMessageSession {
  accountid_friend?: number;
  last_message?: number;
  last_view?: number;
  unread_message_count?: number;
  notices?: number[];
}

export interface CGameAchievements {
  appid?: number;
  achievements?: CAchievementDetails[];
  all_time_unlocked_achievements?: number;
  unlocked_more_in_future?: boolean;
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
  sdrpop_local?: string;
  sdrpop_remote?: string;
  ping_ms?: number;
  packet_loss?: number;
  ping_default_internet_route?: number;
  ip_was_shared?: boolean;
  connection_state?: number;
}

export interface CGameNotes_UploadImage_Request {
  file_prefix?: string;
  mime_type?: string;
  data?: Buffer;
}

export interface CGameNotes_UploadImage_Response {
  filename?: string;
}

export interface CGamePerformanceStats_GetGameFrameRateStats_Request {
  appid?: number;
}

export interface CGamePerformanceStats_GetGameFrameRateStats_Response {
  frame_rates?: CGamePerformanceStats_GetGameFrameRateStats_Response_FrameRate[];
}

export interface CGamePerformanceStats_GetGameFrameRateStats_Response_FrameRate {
  clusterid?: bigint;
  report_days?: number;
  report_count?: bigint;
  mean_frame_rate?: number;
  frame_rate_histogram?: number[];
  histogram_report_count?: bigint;
  last_updated?: number;
}

export interface CGamePlaytimeStats {
  appid?: number;
  stats?: CPlaytimeStats;
  playtime_streak?: CPlaytimeStreak;
  playtime_ranks?: CPlaytimeRanks;
  rtime_first_played?: number;
  relative_game_stats?: CPlaytimeStats;
}

export interface CGameRank {
  appid?: number;
  rank?: number;
  relative_playtime_percentagex100?: number;
}

export interface CGameRankings {
  overall_ranking?: CRankingCategory;
  vr_ranking?: CRankingCategory;
  deck_ranking?: CRankingCategory;
  controller_ranking?: CRankingCategory;
  linux_ranking?: CRankingCategory;
  mac_ranking?: CRankingCategory;
  windows_ranking?: CRankingCategory;
  steam_machine_ranking?: CRankingCategory;
}

export interface CGameRecording_AudioSessionsChanged_Notification {
  sessions?: CGameRecording_AudioSessionsChanged_Notification_Session[];
}

export interface CGameRecording_AudioSessionsChanged_Notification_Session {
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
  codec?: number;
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
  apps?: CGameRecording_GetAppsWithBackgroundVideo_Response_App[];
}

export interface CGameRecording_GetAppsWithBackgroundVideo_Response_App {
  game_id?: bigint;
  most_recent_start_time?: number;
  recording_type?: number;
  video_duration_seconds?: number;
  timeline_duration_seconds?: number;
  is_active?: boolean;
  file_size?: bigint;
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
  start_offset_us?: bigint[];
  major_axis?: number;
  time_precision?: number;
  timeline_id?: string;
  format?: number;
}

export interface CGameRecording_GetThumbnails_Response {
  thumbnails?: CGameRecording_GetThumbnails_Response_Thumbnail[];
}

export interface CGameRecording_GetThumbnails_Response_Thumbnail {
  image_data?: Buffer;
  width?: number;
  height?: number;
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
  type?: number;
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
  filter_tags?: CGameRecording_QueryPhases_Request_Tag[];
  filter_phase_id?: string;
}

export interface CGameRecording_QueryPhases_Request_Tag {
  group?: string;
  name?: string;
}

export interface CGameRecording_QueryPhases_Response {
  phases?: CGameRecording_QueryPhases_Response_Phase[];
  total_count?: number;
}

export interface CGameRecording_QueryPhases_Response_Phase {
  game_id?: bigint;
  date_recorded?: number;
  duration_ms?: bigint;
  tags?: CTimelineTag[];
  contained_tags?: CTimelineTag[];
  background_recording?: CGameRecording_QueryPhases_Response_Phase_BackgroundRecording;
  clip_ids?: string[];
  type?: number;
  start_ms?: bigint;
  screenshots?: number[];
  active?: boolean;
  phase_id?: string;
  significant_events?: CTimelineEntry[];
  attributes?: CPhaseAttribute[];
}

export interface CGameRecording_QueryPhases_Response_Phase_BackgroundRecording {
  timeline_id?: string;
  offset?: bigint;
  duration_ms?: bigint;
}

export interface CGameRecording_RecordingSessionChanged_Notification {
  notification_type?: number;
  timeline_id?: string;
  game_id?: bigint;
  session_id?: string;
  start_offset?: bigint;
  duration_ms?: bigint;
  recording_type?: number;
}

export interface CGameRecording_SaveClip_Request {
  game_id?: bigint;
  start?: CGameRecording_SaveClip_Request_Position;
  end?: CGameRecording_SaveClip_Request_Position;
  name?: string;
  src_clip_id?: string;
  temporary?: boolean;
  force_thumbnail?: boolean;
}

export interface CGameRecording_SaveClip_Request_Position {
  timeline_id?: string;
  offset_ms?: bigint;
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
  notification_type?: number;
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

export interface CGameRecordingDebug_AddTimelineHighlightMarker_Request {
  appid?: number;
  icon?: string;
  title?: string;
  desc?: string;
}

export type CGameRecordingDebug_AddTimelineHighlightMarker_Response = Record<string, never>;

export interface CGameRecordingDebug_AddTimelineRangeEnd_Request {
  appid?: number;
  id?: string;
}

export type CGameRecordingDebug_AddTimelineRangeEnd_Response = Record<string, never>;

export interface CGameRecordingDebug_AddTimelineRangeStart_Request {
  appid?: number;
  id?: string;
  title?: string;
}

export type CGameRecordingDebug_AddTimelineRangeStart_Response = Record<string, never>;

export interface CGameRecordingDebug_AddTimelineTimestamp_Request {
  appid?: number;
  title?: string;
}

export type CGameRecordingDebug_AddTimelineTimestamp_Response = Record<string, never>;

export interface CGameRecordingDebug_SetTimelineGameMode_Request {
  appid?: number;
  mode?: number;
}

export type CGameRecordingDebug_SetTimelineGameMode_Response = Record<string, never>;

export interface CGameRecordingPhase {
  phase_id?: string;
  duration_ms?: bigint;
  tags?: CGameRecordingPhase_Tag[];
  contained_tags?: CGameRecordingPhase_Tag[];
  background_timeline_offset?: bigint;
  attributes?: CPhaseAttribute[];
}

export interface CGameRecordingPhase_Tag {
  name?: string;
  group?: string;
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
  recordings?: CGameRecordingTimelineMetadata_Recording[];
  phases?: CGameRecordingPhase[];
  significant_events?: CGameRecordingTimelineEvent[];
}

export interface CGameRecordingTimelineMetadata_Recording {
  recording_id?: string;
  start_offset_ms?: bigint;
  duration_ms?: bigint;
  recording_type?: number;
  delete_on_cleanup?: boolean;
  video_manager_clip_id?: bigint;
  video_manager_video_id?: bigint;
  cdn_manifest_url?: string;
  file_size?: bigint;
  recording_zero_timeline_offset_ms?: bigint;
}

export type CGamescope_GetState_Request = Record<string, never>;

export interface CGamescope_GetState_Response {
  state?: CMsgGamescopeState;
}

export type CGamescope_ReArmMuraCalibration_Request = Record<string, never>;

export type CGamescope_ReArmMuraCalibration_Response = Record<string, never>;

export interface CGamescope_SetBlurParams_Request {
  mode?: number;
  radius?: number;
  fade_duration_ms?: number;
}

export type CGamescope_SetBlurParams_Response = Record<string, never>;

export interface CGamescope_SetDisplayPowerState_Request {
  estate?: number;
}

export type CGamescope_SetDisplayPowerState_Response = Record<string, never>;

export type CGamescope_StateChanged_Notification = Record<string, never>;

export interface CGameSummary {
  appid?: number;
  new_this_year?: boolean;
  rtime_first_played_lifetime?: number;
  demo?: boolean;
  playtest?: boolean;
  played_during_early_access?: boolean;
  played_vr?: boolean;
  played_deck?: boolean;
  played_controller?: boolean;
  played_linux?: boolean;
  played_mac?: boolean;
  played_windows?: boolean;
  total_playtime_percentagex100?: number;
  total_sessions?: number;
  rtime_release_date?: number;
  parent_appid?: number;
  played_steam_machine?: boolean;
}

export interface CGlobalPercentiles {
  median_achievements?: number;
  median_games?: number;
  median_streak?: number;
}

export interface CGlobalPlaytimeDistribution {
  new_releases?: number;
  recent_releases?: number;
  classic_releases?: number;
  recent_cutoff_year?: number;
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

export interface CHardwareTeam_GetRMAUpdates_Request {
  product_names?: string[];
  last_change_number?: bigint;
  max_results?: number;
}

export interface CHardwareTeam_GetRMAUpdates_Response {
  result?: CHardwareTeam_RMAInformation[];
}

export interface CHardwareTeam_RepairDetails {
  close_date?: string;
  part_number?: string;
  old_component?: string;
  new_component?: string;
  old_serial?: string;
  new_serial?: string;
  fault?: string;
  repair?: string;
  warranty_repair?: string;
  cid?: string;
  nff?: string;
  complaint_matches_fault?: string;
}

export interface CHardwareTeam_RMAInformation {
  steam_rma_id?: bigint;
  change_number?: bigint;
  product_name?: string;
  quantity?: number;
  rma_state?: string;
  rma_type?: string;
  distributor?: string;
  time_created?: number;
  time_updated?: number;
  date_received?: number;
  serial_number?: string;
  rma_reason?: string;
  rma_id?: string;
  issue_code?: string;
  help_request_ref_code?: string;
  repair_details?: CHardwareTeam_RepairDetails[];
}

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

export interface ChatRoomClient_NotifyChatGroupUserStateChanged_Notification {
  chat_group_id?: bigint;
  user_chat_group_state?: CUserChatRoomGroupState;
  group_summary?: CChatRoom_GetChatRoomGroupSummary_Response;
  user_action?: number;
}

export interface ChatRoomClient_NotifyChatRoomDisconnect_Notification {
  chat_group_ids?: bigint[];
}

export interface CHelpRequestLogs_GetApplicationLogDemand_Request {
  appid?: number;
}

export interface CHelpRequestLogs_GetApplicationLogDemand_Response {
  request_id?: bigint;
}

export interface CHelpRequestLogs_UploadUserApplicationLog_Request {
  appid?: number;
  log_type?: string;
  version_string?: string;
  log_contents?: string;
  request_id?: bigint;
}

export interface CHelpRequestLogs_UploadUserApplicationLog_Response {
  id?: bigint;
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
  mode?: number;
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
  request_headers?: ClientCloudFileUploadBlockDetails_HTTPHeaders[];
  block_offset?: bigint;
  block_length?: number;
  explicit_body_data?: Buffer;
  may_parallelize?: boolean;
}

export interface ClientCloudFileUploadBlockDetails_HTTPHeaders {
  name?: string;
  value?: string;
}

export interface CLocalizationToken {
  language?: number;
  localized_string?: string;
}

export interface CLocalLLMDebug_ContinueConversation_Request {
  conversation_id?: bigint;
  user_prompt?: string;
  choice_count?: number;
  choice_selected?: number;
}

export interface CLocalLLMDebug_ContinueConversation_Response {
  response?: CLocalLLMDebug_ContinueConversation_Response_Response[];
  think?: string;
}

export interface CLocalLLMDebug_ContinueConversation_Response_Response {
  content?: string;
  think?: string;
}

export interface CLocalLLMDebug_SimpleInference_Request {
  model?: string;
  system_prompt?: string;
  user_prompt?: string;
  json_response_format?: boolean;
}

export interface CLocalLLMDebug_SimpleInference_Response {
  response?: string;
}

export interface CLocalLLMDebug_StartConversation_Request {
  model?: string;
  system_prompt?: string;
  json_response_format?: boolean;
}

export interface CLocalLLMDebug_StartConversation_Response {
  conversation_id?: bigint;
}

export interface CLoyaltyRewards_AddReaction_Request {
  target_type?: number;
  targetid?: bigint;
  reactionid?: number;
}

export type CLoyaltyRewards_AddReaction_Response = Record<string, never>;

export interface CLoyaltyRewards_BatchedQueryRewardItems_Request {
  requests?: CLoyaltyRewards_QueryRewardItems_Request[];
}

export interface CLoyaltyRewards_BatchedQueryRewardItems_Response {
  responses?: CLoyaltyRewards_BatchedQueryRewardItems_Response_Response[];
}

export interface CLoyaltyRewards_BatchedQueryRewardItems_Response_Response {
  eresult?: number;
  response?: CLoyaltyRewards_QueryRewardItems_Response;
}

export type CLoyaltyRewards_GetActivePurchaseBonuses_Request = Record<string, never>;

export interface CLoyaltyRewards_GetActivePurchaseBonuses_Response {
  bonuses?: LoyaltyRewardPurchaseBonus[];
}

export type CLoyaltyRewards_GetEligibleApps_Request = Record<string, never>;

export interface CLoyaltyRewards_GetEligibleApps_Response {
  apps?: CLoyaltyRewards_GetEligibleApps_Response_EligibleApp[];
}

export interface CLoyaltyRewards_GetEligibleApps_Response_EligibleApp {
  appid?: number;
  has_items_anyone_can_purchase?: boolean;
  event_app?: boolean;
  hero_carousel_image?: string;
  owned?: boolean;
}

export interface CLoyaltyRewards_GetEquippedProfileItems_Request {
  steamid?: bigint;
  language?: string;
}

export interface CLoyaltyRewards_GetEquippedProfileItems_Response {
  active_definitions?: LoyaltyRewardDefinition[];
  inactive_definitions?: LoyaltyRewardDefinition[];
  bundle_definitions?: LoyaltyRewardDefinition[];
}

export interface CLoyaltyRewards_GetPointsForSpend_Request {
  amount?: bigint;
  ecurrency?: number;
}

export interface CLoyaltyRewards_GetPointsForSpend_Response {
  points?: bigint;
}

export type CLoyaltyRewards_GetProfileCustomizationsConfig_Request = Record<string, never>;

export interface CLoyaltyRewards_GetProfileCustomizationsConfig_Response {
  points_cost?: number;
  upgrade_points_cost?: number;
  purchasable_customization_types?: number[];
  upgradable_customization_types?: number[];
  max_slots_per_type?: number;
  max_upgradable_level?: number;
}

export interface CLoyaltyRewards_GetReactionConfig_Request {
  elanguage?: number;
}

export interface CLoyaltyRewards_GetReactionConfig_Response {
  reactions?: CLoyaltyRewards_GetReactionConfig_Response_ReactionConfig[];
}

export interface CLoyaltyRewards_GetReactionConfig_Response_ReactionConfig {
  reactionid?: number;
  points_cost?: number;
  points_transferred?: number;
  valid_target_types?: number[];
  valid_ugc_types?: number[];
  purchaseable?: boolean;
  localized_title?: string;
  localized_desc?: string;
  available_until?: number;
}

export interface CLoyaltyRewards_GetReactions_Request {
  target_type?: number;
  targetid?: bigint;
}

export interface CLoyaltyRewards_GetReactions_Response {
  reactionids?: number[];
}

export interface CLoyaltyRewards_GetReactionsSummaryForUser_Request {
  steamid?: bigint;
}

export interface CLoyaltyRewards_GetReactionsSummaryForUser_Response {
  total?: CLoyaltyRewards_GetReactionsSummaryForUser_Response_Breakdown[];
  user_reviews?: CLoyaltyRewards_GetReactionsSummaryForUser_Response_Breakdown[];
  ugc?: CLoyaltyRewards_GetReactionsSummaryForUser_Response_Breakdown[];
  profile?: CLoyaltyRewards_GetReactionsSummaryForUser_Response_Breakdown[];
  forum_topics?: CLoyaltyRewards_GetReactionsSummaryForUser_Response_Breakdown[];
  comments?: CLoyaltyRewards_GetReactionsSummaryForUser_Response_Breakdown[];
  total_given?: number;
  total_received?: number;
  total_points_given?: bigint;
  total_points_received?: bigint;
}

export interface CLoyaltyRewards_GetReactionsSummaryForUser_Response_Breakdown {
  reactionid?: number;
  given?: number;
  received?: number;
  points_given?: bigint;
  points_received?: bigint;
  purchaseable?: boolean;
}

export interface CLoyaltyRewards_GetSummary_Request {
  steamid?: bigint;
}

export interface CLoyaltyRewards_GetSummary_Response {
  summary?: CLoyaltyRewards_GetSummary_Response_Summary;
  timestamp_updated?: number;
  auditid_highwater?: bigint;
}

export interface CLoyaltyRewards_GetSummary_Response_Summary {
  points?: bigint;
  points_earned?: bigint;
  points_spent?: bigint;
}

export interface CLoyaltyRewards_QueryRewardItems_Request {
  appids?: number[];
  time_available?: number;
  community_item_classes?: number[];
  language?: string;
  count?: number;
  cursor?: string;
  sort?: number;
  sort_descending?: boolean;
  reward_types?: number[];
  excluded_community_item_classes?: number[];
  definitionids?: number[];
  filters?: number[];
  filter_match_all_category_tags?: string[];
  filter_match_any_category_tags?: string[];
  contains_definitionids?: number[];
  include_direct_purchase_disabled?: boolean;
  excluded_content_descriptors?: number[];
  excluded_appids?: number[];
  excluded_store_tagids?: number[];
  store_tagids?: number[];
  search_term?: string;
}

export interface CLoyaltyRewards_QueryRewardItems_Response {
  definitions?: LoyaltyRewardDefinition[];
  total_count?: number;
  count?: number;
  next_cursor?: string;
}

export interface CLoyaltyRewards_RedeemPoints_Request {
  defid?: number;
  expected_points_cost?: bigint;
}

export interface CLoyaltyRewards_RedeemPoints_Response {
  communityitemid?: bigint;
  bundle_community_item_ids?: bigint[];
}

export interface CLoyaltyRewards_RedeemPointsForBadgeLevel_Request {
  defid?: number;
  num_levels?: number;
}

export interface CLoyaltyRewards_RedeemPointsForProfileCustomization_Request {
  customization_type?: number;
}

export interface CLoyaltyRewards_RedeemPointsForProfileCustomization_Response {
  purchaseid?: bigint;
}

export interface CLoyaltyRewards_RedeemPointsForProfileCustomizationUpgrade_Request {
  customization_type?: number;
  new_level?: number;
}

export type CLoyaltyRewards_RedeemPointsForProfileCustomizationUpgrade_Response = Record<
  string,
  never
>;

export interface CLoyaltyRewards_RedeemPointsToUpgradeItem_Request {
  defid?: number;
  communityitemid?: bigint;
}

export interface CLoyaltyRewards_RegisterForSteamDeckRewards_Request {
  serial_number?: string;
  controller_code?: string;
}

export interface CLoyaltyRewards_RegisterForSteamDeckRewards_Response {
  granted_profile_modifier?: boolean;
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
  template_type?: number;
  click_location?: number;
}

export interface CMarketingMessageHourlyStats {
  rt_time_hour?: number;
  seen_count?: number;
  template_type?: number;
  display_index?: number;
}

export interface CMarketingMessageProto {
  gid?: bigint;
  title?: string;
  type?: number;
  visibility?: number;
  priority?: number;
  association_type?: number;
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
  lookup_type?: number;
  gid?: bigint;
  message_type?: number;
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
  messages?: CMarketingMessages_GetMarketingMessagesForUser_Response_MarketingMessageForUser[];
}

export interface CMarketingMessages_GetMarketingMessagesForUser_Response_MarketingMessageForUser {
  already_seen?: boolean;
  message?: CDisplayMarketingMessage;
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
  template_type?: number;
  click_location?: number;
}

export interface CMarketingMessages_MarkMessageSeen_Notification {
  gid?: bigint;
  display_index?: number;
  template_type?: number;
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

export interface CMDSAdmin_AppBuildUpdated_Notification {
  appid?: number;
  buildid?: number;
}

export interface CMDSAdmin_AppContentPurge_Request {
  app_id?: number;
}

export type CMDSAdmin_AppContentPurge_Response = Record<string, never>;

export interface CMDSAdmin_AppContentPurgeStatus_Request {
  app_id?: number;
}

export interface CMDSAdmin_AppContentPurgeStatus_Response {
  app_id?: number;
  status?: number;
  accountid_requester?: number;
  accountid_confirmer?: number;
  time_requested?: bigint;
  time_confirmed?: bigint;
  time_ended?: bigint;
}

export interface CMDSAdmin_BeginOriginMigrationJob_Request {
  depot_id?: number;
  allow_creating_new_migration?: boolean;
  restart_migration?: boolean;
}

export type CMDSAdmin_BeginOriginMigrationJob_Response = Record<string, never>;

export interface CMDSAdmin_ChunkStorageLocation {
  location_id?: number;
  host?: string;
  path?: string;
  headers_for_put?: CMsgKeyValueSet;
  virtual_host?: string;
  use_https?: boolean;
  storage_provider?: string;
}

export interface CMDSAdmin_CSFailedToReadChunkFromStorage_Notification {
  depot_id?: number;
  sha?: Buffer;
  origin_id?: number;
  eresult?: number;
}

export interface CMDSAdmin_CSPurgeDepot_Notification {
  depot_id?: number;
}

export interface CMDSAdmin_DepotDownloadBytesInfo {
  depotid?: number;
  parentappid?: number;
  oslist?: string;
}

export interface CMDSAdmin_DepotIngestChunkReceived_Request {
  appid?: number;
  depot_id?: number;
  build_handle?: bigint;
  sha?: Buffer;
  compressed_size?: number;
  need_encryption_key?: boolean;
  compressed_md5?: string;
}

export interface CMDSAdmin_DepotIngestChunkReceived_Response {
  original_size?: number;
  encryption_key?: Buffer;
  storage_locations?: CMDSAdmin_ChunkStorageLocation[];
}

export interface CMDSAdmin_DepotIngestChunkStorageFailure_Notification {
  appid?: number;
  depot_id?: number;
  build_handle?: bigint;
  sha?: Buffer;
}

export interface CMDSAdmin_DepotIngestChunkStored_Request {
  appid?: number;
  depot_id?: number;
  build_handle?: bigint;
  sha?: Buffer;
  compressed_crc?: number;
  storage_locations?: CMDSAdmin_ChunkStorageLocation[];
}

export type CMDSAdmin_DepotIngestChunkStored_Response = Record<string, never>;

export interface CMDSAdmin_GetDepotChunkLocation_Request {
  depot_id?: number;
  sha?: Buffer;
  storage_provider_preference?: string;
}

export interface CMDSAdmin_GetDepotChunkLocation_Response {
  cub_chunk?: number;
  crc_chunk?: number;
  url_host?: string;
  url_path?: string;
  use_https?: boolean;
  origin_id?: number;
  storage_provider?: string;
  request_headers?: CMsgKeyValueSet;
}

export interface CMDSAdmin_GetDepotDownloadBytes_Request {
  depots?: CMDSAdmin_DepotDownloadBytesInfo[];
}

export interface CMDSAdmin_GetDepotDownloadBytes_Response {
  windows?: bigint;
  macos?: bigint;
  linux?: bigint;
}

export interface CMDSAdmin_InvalidateDepotMetadata_Notification {
  depotid?: number;
  sysid_sender?: number;
  manifestid?: bigint;
}

export interface CMDSAdmin_ManifestAppBranchInfo_Request {
  appid?: number;
  depot_id?: number;
  manifest_id?: bigint;
  branch?: string;
}

export interface CMDSAdmin_ManifestAppBranchInfo_Response {
  manifest_part_of_app_branch?: boolean;
  app_was_released_or_is_current_build?: boolean;
  time_most_recent_release?: bigint;
}

export interface CMDSAdmin_MDSFlushDepotCache_Notification {
  depot_id?: number;
}

export interface CMDSAdmin_MDSFlushManifestVersion_Notification {
  depot_id?: number;
  manifestid?: bigint;
}

export interface CMDSAdmin_NewChunkAnnouncement_Notification {
  depot_id?: number;
  sha?: Buffer;
}

export type CMDSAdmin_ReloadOriginStorageInfo_Notification = Record<string, never>;

export interface CMobileApp_GetMobileSummary_Request {
  authenticator_gid?: bigint;
  device_identifier?: string;
}

export interface CMobileApp_GetMobileSummary_Response {
  stale_time_seconds?: number;
  is_authenticator_valid?: boolean;
  owned_games?: number;
  friend_count?: number;
  wallet_balance?: string;
  language?: string;
}

export interface CMobileAuth_MigrateMobileSession_Request {
  steamid?: bigint;
  token?: string;
  signature?: Buffer;
  device_details?: CMobileAuth_MigrateMobileSession_Request_DeviceDetails;
}

export interface CMobileAuth_MigrateMobileSession_Request_DeviceDetails {
  device_friendly_name?: string;
  platform_type?: number;
  os_type?: number;
  gaming_device_type?: number;
}

export interface CMobileAuth_MigrateMobileSession_Response {
  refresh_token?: string;
  access_token?: string;
}

export interface CMobileDevice_DeregisterMobileDevice_Notification {
  deviceid?: string;
}

export interface CMobileDevice_HasMobileDevice_Request {
  app_type?: number;
  push_enabled_only?: boolean;
  minimum_version?: string;
  twofactor_device_identifier?: string;
}

export interface CMobileDevice_HasMobileDevice_Response {
  found_device?: boolean;
  up_to_date?: boolean;
  max_version?: string;
}

export interface CMobileDevice_RegisterMobileDevice_Request {
  deviceid?: string;
  language?: string;
  push_enabled?: boolean;
  app_version?: string;
  os_version?: string;
  device_model?: string;
  twofactor_device_identifier?: string;
  mobile_app?: number;
}

export interface CMobileDevice_RegisterMobileDevice_Response {
  unique_deviceid?: number;
}

export type CMobilePerAccount_GetSettings_Request = Record<string, never>;

export interface CMobilePerAccount_GetSettings_Response {
  allow_sale_push?: boolean;
  allow_wishlist_push?: boolean;
  has_settings?: boolean;
  chat_notification_level?: number;
  notify_direct_chat?: boolean;
  notify_group_chat?: boolean;
  allow_event_push?: boolean;
}

export interface CMobilePerAccount_SetSettings_Request {
  allow_sale_push?: boolean;
  allow_wishlist_push?: boolean;
  chat_notification_level?: number;
  notify_direct_chat?: boolean;
  notify_group_chat?: boolean;
  allow_event_push?: boolean;
}

export type CMobilePerAccount_SetSettings_Response = Record<string, never>;

export interface CMonthlyPlaytimeStats {
  rtime_month?: number;
  stats?: CPlaytimeStats;
  appid?: CGamePlaytimeStats[];
  relative_monthly_stats?: CPlaytimeStats;
  game_summary?: CSimpleGameSummary[];
}

export interface CMsgAchievementChange {
  appid?: number;
}

export interface CMsgAvailableHardwareUpdate {
  etype?: number;
  serial_number?: string;
  current_ts?: bigint;
  update_ts?: bigint;
  priority?: number;
  is_downgrade?: boolean;
}

export interface CMsgBadgeCraftedNotification {
  appid?: number;
  badge_level?: number;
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
  etype?: number;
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
  etype?: number;
  is_connected?: boolean;
  is_paired?: boolean;
  strength_raw?: number;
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

export interface CMsgClientAddFriendToGroup {
  groupid?: number;
  steamiduser?: bigint;
}

export interface CMsgClientAddFriendToGroupResponse {
  eresult?: number;
}

export interface CMsgClientAMGetPersonaNameHistory {
  id_count?: number;
  Ids?: CMsgClientAMGetPersonaNameHistory_IdInstance[];
}

export interface CMsgClientAMGetPersonaNameHistory_IdInstance {
  steamid?: bigint;
}

export interface CMsgClientAMGetPersonaNameHistoryResponse {
  responses?: CMsgClientAMGetPersonaNameHistoryResponse_NameTableInstance[];
}

export interface CMsgClientAMGetPersonaNameHistoryResponse_NameTableInstance {
  eresult?: number;
  steamid?: bigint;
  names?: CMsgClientAMGetPersonaNameHistoryResponse_NameTableInstance_NameInstance[];
}

export interface CMsgClientAMGetPersonaNameHistoryResponse_NameTableInstance_NameInstance {
  name_since?: number;
  name?: string;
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

export interface CMsgClientClanState {
  steamid_clan?: bigint;
  clan_account_flags?: number;
  name_info?: CMsgClientClanState_NameInfo;
  user_counts?: CMsgClientClanState_UserCounts;
  events?: CMsgClientClanState_Event[];
  announcements?: CMsgClientClanState_Event[];
  chat_room_private?: boolean;
}

export interface CMsgClientClanState_Event {
  gid?: bigint;
  event_time?: number;
  headline?: string;
  game_id?: bigint;
  just_posted?: boolean;
}

export interface CMsgClientClanState_NameInfo {
  clan_name?: string;
  sha_avatar?: Buffer;
}

export interface CMsgClientClanState_UserCounts {
  members?: number;
  online?: number;
  chatting?: number;
  in_game?: number;
  chat_room_members?: number;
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

export interface CMsgClientDeleteFriendsGroup {
  steamid?: bigint;
  groupid?: number;
}

export interface CMsgClientDeleteFriendsGroupResponse {
  eresult?: number;
}

export interface CMsgClientEmoticonList {
  emoticons?: CMsgClientEmoticonList_Emoticon[];
  stickers?: CMsgClientEmoticonList_Sticker[];
  effects?: CMsgClientEmoticonList_Effect[];
}

export interface CMsgClientEmoticonList_Effect {
  name?: string;
  count?: number;
  time_received?: number;
  infinite_use?: boolean;
  appid?: number;
}

export interface CMsgClientEmoticonList_Emoticon {
  name?: string;
  count?: number;
  time_last_used?: number;
  use_count?: number;
  time_received?: number;
  appid?: number;
}

export interface CMsgClientEmoticonList_Sticker {
  name?: string;
  count?: number;
  time_received?: number;
  appid?: number;
  time_last_used?: number;
  use_count?: number;
}

export interface CMsgClientFriendsList {
  bincremental?: boolean;
  friends?: CMsgClientFriendsList_Friend[];
  max_friend_count?: number;
  active_friend_count?: number;
  friends_limit_hit?: boolean;
}

export interface CMsgClientFriendsList_Friend {
  ulfriendid?: bigint;
  efriendrelationship?: number;
}

export interface CMsgClientGetClanActivityCounts {
  steamid_clans?: bigint[];
}

export type CMsgClientGetEmoticonList = Record<string, never>;

export interface CMsgClientHeartBeat {
  send_reply?: boolean;
}

export interface CMsgClientInviteToGame {
  steam_id_dest?: bigint;
  steam_id_src?: bigint;
  connect_string?: string;
  remote_play?: string;
}

export interface CMsgClientItemAnnouncements {
  count_new_items?: number;
  unseen_items?: CMsgClientItemAnnouncements_UnseenItem[];
}

export interface CMsgClientItemAnnouncements_UnseenItem {
  appid?: number;
  context_id?: bigint;
  asset_id?: bigint;
  amount?: bigint;
  rtime32_gained?: number;
  source_appid?: number;
}

export interface CMsgClientLoggedOff {
  eresult?: number;
}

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
  cm_connection_type?: number;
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

export interface CMsgClientLogonResponse {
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

export interface CMsgClientMMSInviteToLobby {
  app_id?: number;
  steam_id_lobby?: bigint;
  steam_id_user_invited?: bigint;
}

export interface CMsgClientOfflineMessageNotification {
  offline_messages?: number;
  friends_with_offline_messages?: number[];
}

export interface CMsgClientPersonaState {
  status_flags?: number;
  friends?: CMsgClientPersonaState_Friend[];
}

export interface CMsgClientPersonaState_Friend {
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
  clan_data?: CMsgClientPersonaState_Friend_ClanData;
  clan_tag?: string;
  rich_presence?: CMsgClientPersonaState_Friend_KV[];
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
  other_game_data?: CMsgClientPersonaState_Friend_OtherGameData[];
  gaming_device_type?: number;
}

export interface CMsgClientPersonaState_Friend_ClanData {
  ogg_app_id?: number;
  chat_group_id?: bigint;
}

export interface CMsgClientPersonaState_Friend_KV {
  key?: string;
  value?: string;
}

export interface CMsgClientPersonaState_Friend_OtherGameData {
  gameid?: bigint;
  rich_presence?: CMsgClientPersonaState_Friend_KV[];
}

export interface CMsgClientRemoveFriendFromGroup {
  groupid?: number;
  steamiduser?: bigint;
}

export interface CMsgClientRemoveFriendFromGroupResponse {
  eresult?: number;
}

export interface CMsgClientRequestFriendData {
  persona_state_requested?: number;
  friends?: bigint[];
}

export type CMsgClientRequestOfflineMessageCount = Record<string, never>;

export interface CMsgClientSecret {
  version?: number;
  appid?: number;
  deviceid?: number;
  nonce?: bigint;
  hmac?: Buffer;
}

export interface CMsgClientServersAvailable {
  server_types_available?: CMsgClientServersAvailable_Server_Types_Available[];
  server_type_for_auth_services?: number;
}

export interface CMsgClientServersAvailable_Server_Types_Available {
  server?: number;
  changed?: boolean;
}

export interface CMsgClientServerTimestampRequest {
  client_request_timestamp?: bigint;
}

export interface CMsgClientServerTimestampResponse {
  client_request_timestamp?: bigint;
  server_timestamp_ms?: bigint;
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
  broadcast_permissions?: number;
  broadcast_output_width?: number;
  broadcast_output_height?: number;
  broadcast_bitrate?: number;
  broadcast_encoding_option?: number;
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
  gamerecording_background_mode?: number;
  gamerecording_background_audio?: number;
  gamerecording_max_fps?: number;
  gamerecording_hotkey_ic?: CMsgHotkey;
  gamerecording_ic_seconds?: number;
  gamerecording_export_limit_type?: number;
  gamerecording_export_limit_size_mb?: number;
  gamerecording_export_limit_bitrate?: number;
  gamerecording_export_limit_width?: number;
  gamerecording_export_limit_height?: number;
  gamerecording_export_limit_frame_rate?: number;
  gamerecording_export_directory?: string;
  gamerecording_export_codec?: number;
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
  gamescope_hdr_visualization?: number;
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
  steamos_cec_control?: boolean;
  steamos_cec_suspend_tv?: boolean;
  steamos_cec_suspend_device?: boolean;
  steamos_cec_wake_tv?: boolean;
  steamos_cec_wake_device?: boolean;
  steamos_ec_logging_enabled?: boolean;
  setting_validation_bool?: boolean;
  setting_validation_enum?: number;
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
  steamos_wifi_power_management_enabled?: boolean;
}

export interface CMsgCloudPendingRemoteOperations {
  operations?: CCloud_PendingRemoteOperation[];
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

export interface CMsgControllerActionSetMiscSettings {
  cursor_visible_action_set_key?: string;
  cursor_hidden_action_set_key?: string;
}

export interface CMsgControllerConfiguration {
  binding_handle?: number;
  display_name?: string;
  description?: string;
  creator?: string;
  controller_type?: number;
  controller_style?: number;
  sets?: CMsgGameActionSet[];
  modes?: CMsgControllerMode[];
  error_msg?: string;
  action_block_path?: string;
  misc_action_set_settings?: CMsgControllerActionSetMiscSettings;
  url?: string;
  selection_type?: number;
}

export interface CMsgControllerInput {
  key?: number;
  activators?: CMsgControllerInputActivator[];
  disabled_activators?: CMsgControllerInputActivator[];
  inherited_from_parentset?: boolean;
}

export interface CMsgControllerInputActivator {
  activation?: number;
  bindings?: CMsgControllerInputBinding[];
  settings?: CMsgControllerSetting[];
}

export interface CMsgControllerInputBinding {
  type?: number;
  key_binding_data?: CMsgControllerInputBinding_KeyBindingData;
  keyboard_key?: CMsgControllerInputKeyBinding;
  mouse_button?: CMsgControllerInputMouseButtonBinding;
  gamepad_button?: CMsgControllerInputGamepadButtonBinding;
  mouse_wheel?: CMsgControllerInputMouseWheelBinding;
  mode_shift?: CMsgControllerInputModeShiftBinding;
  game_action?: CMsgControllerInputGameActionBinding;
  controller_action?: CMsgControllerInputControllerActionBinding;
}

export interface CMsgControllerInputBinding_IconBindingData {
  icon_filename?: string;
  color_foreground?: string;
  color_background?: string;
  icon_url?: string;
}

export interface CMsgControllerInputBinding_KeyBindingData {
  keys_bound_utf8?: string;
  friendly_name_utf8?: string;
  icon_data?: CMsgControllerInputBinding_IconBindingData;
}

export interface CMsgControllerInputControllerActionBinding {
  action?: number;
  mouse?: CMsgControllerInputControllerActionMouseBinding;
  camera_horizon_reset?: CMsgControllerInputControllerActionCameraHorizonReset;
  dots_per_360_calibration_spin?: CMsgControllerInputControllerActionDotsPer360CalibrationSpin;
  turn_to_face_direction?: CMsgControllerInputControllerActionTurnToFaceDirection;
  action_set?: CMsgControllerInputControllerActionGameActionSetBinding;
  led_color?: CMsgControllerInputControllerActionLEDColorBinding;
  change_player_number?: CMsgControllerInputControllerActionChangePlayerNumberBinding;
}

export interface CMsgControllerInputControllerActionCameraHorizonReset {
  camera_dip_angle?: number;
  delay_duration?: number;
  camera_horizon_reset_angle?: number;
}

export interface CMsgControllerInputControllerActionChangePlayerNumberBinding {
  player_number?: number;
}

export interface CMsgControllerInputControllerActionDotsPer360CalibrationSpin {
  spin_by_amount?: number;
  spin_duration?: number;
}

export interface CMsgControllerInputControllerActionGameActionSetBinding {
  preset_type?: number;
  action_set_key?: string;
  display?: boolean;
  beep?: boolean;
}

export interface CMsgControllerInputControllerActionLEDColorBinding {
  setting?: number;
  brightness?: number;
  saturation?: number;
  color_r?: number;
  color_g?: number;
  color_b?: number;
}

export interface CMsgControllerInputControllerActionMouseBinding {
  x?: number;
  y?: number;
  restore?: boolean;
}

export interface CMsgControllerInputControllerActionTurnToFaceDirection {
  source_of_direction?: number;
  turn_duration?: number;
  use_last_direction_if_deadzoned?: boolean;
}

export interface CMsgControllerInputGameActionBinding {
  action_set_key?: string;
  action_key?: string;
}

export interface CMsgControllerInputGamepadButtonBinding {
  button?: number;
}

export interface CMsgControllerInputKeyBinding {
  key?: number;
}

export interface CMsgControllerInputModeShiftBinding {
  source?: number;
}

export interface CMsgControllerInputMouseButtonBinding {
  button?: number;
}

export interface CMsgControllerInputMouseWheelBinding {
  button?: number;
}

export interface CMsgControllerMode {
  mode?: number;
  modeid?: number;
  description?: string;
  inputs?: CMsgControllerInput[];
  settings?: CMsgControllerSetting[];
  friendlyname?: string;
  source?: number;
  virtual_menu_info?: CMsgControllerVirtualMenuPreviewInfo;
  mode_shift?: boolean;
  reference_modeid?: number;
  mode_shift_buttons?: number[];
}

export interface CMsgControllerSetting {
  key?: number;
  int_value?: number;
  int_min?: number;
  int_max?: number;
  int_default?: number;
  parentset_setting?: CMsgControllerSetting;
  long_value?: bigint;
}

export interface CMsgControllerSourceGroup {
  mode?: number;
  game_action?: CMsgControllerInputGameActionBinding;
  inputs?: CMsgControllerInput[];
  settings?: CMsgControllerSetting[];
  modeid?: number;
  mode_shift?: boolean;
  mode_shift_source_group?: CMsgControllerSourceGroup;
}

export interface CMsgControllerSources {
  key?: number;
  active_group?: CMsgControllerSourceGroup;
}

export interface CMsgControllerVirtualMenuPreviewInfo {
  source?: number;
  x_pos?: number;
  y_pos?: number;
  opacity?: number;
  scale?: number;
  show_labels?: boolean;
  menu_style?: number;
  force_on?: boolean;
  keys?: CVirtualMenuKey[];
}

export interface CMsgCREGetUserPublishedItemVoteDetails {
  published_file_ids?: CMsgCREGetUserPublishedItemVoteDetails_PublishedFileId[];
}

export interface CMsgCREGetUserPublishedItemVoteDetails_PublishedFileId {
  published_file_id?: bigint;
}

export interface CMsgCREGetUserPublishedItemVoteDetailsResponse {
  eresult?: number;
  user_item_vote_details?: CMsgCREGetUserPublishedItemVoteDetailsResponse_UserItemVoteDetail[];
}

export interface CMsgCREGetUserPublishedItemVoteDetailsResponse_UserItemVoteDetail {
  published_file_id?: bigint;
  vote?: number;
}

export interface CMsgCREUpdateUserPublishedItemVote {
  published_file_id?: bigint;
  vote_up?: boolean;
}

export interface CMsgCREUpdateUserPublishedItemVoteResponse {
  eresult?: number;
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
  display_state?: number;
}

export interface CMsgFactoryResetState {
  is_running?: boolean;
  progress?: number;
  is_restart_pending?: boolean;
  rtime_estimated_completion?: number;
}

export interface CMsgGameAction {
  key?: string;
  display_name?: string;
  modes?: number[];
}

export interface CMsgGameActionBindingType {
  key?: number;
  actions?: CMsgGameAction[];
}

export interface CMsgGameActionSet {
  key?: string;
  display_name?: string;
  legacy_set?: boolean;
  layers?: CMsgGameActionSet[];
  action_binding_types?: CMsgGameActionBindingType[];
  source_bindings?: CMsgControllerSources[];
  has_inactive_mouse_mode?: boolean;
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

export interface CMsgGCRoutingProtoBufHeader {
  dst_gcid_queue?: bigint;
  dst_gc_dir_index?: number;
}

export interface CMsgHotkey {
  key_code?: number;
  alt_key?: boolean;
  shift_key?: boolean;
  ctrl_key?: boolean;
  meta_key?: boolean;
  display_name?: string;
}

export interface CMsgInferenceIterateBeamSearch {
  beam_length?: number;
  beam_width?: number;
  item_decay?: number;
  next_item_count?: number;
  item_scalars?: CMsgInferenceIterateBeamSearch_CustomItemScalar[];
  item_sequence_end?: number;
  item_sequence_end_threshold?: number;
  repeat_multiplier?: number;
}

export interface CMsgInferenceIterateBeamSearch_CustomItemScalar {
  item?: number;
  scale?: number;
}

export interface CMsgIPAddress {
  v4?: number;
  v6?: Buffer;
}

export interface CMsgKeyValuePair {
  name?: string;
  value?: string;
}

export interface CMsgKeyValueSet {
  pairs?: CMsgKeyValuePair[];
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

export interface CMsgMonitorInfo {
  selected_device_name?: string;
  monitors?: CMsgMonitorInfo_MonitorInfo[];
}

export interface CMsgMonitorInfo_MonitorInfo {
  monitor_device_name?: string;
  monitor_display_name?: string;
}

export interface CMsgMulti {
  size_unzipped?: number;
  message_body?: Buffer;
}

export interface CMsgNetworkDeviceConnect {
  device_id?: number;
  ap_known?: CMsgNetworkDeviceConnect_KnownAP;
  ap_custom?: CMsgNetworkDeviceConnect_CustomAP;
  credentials?: CMsgNetworkDeviceConnect_Credentials;
  ip4?: CMsgNetworkDeviceIP4Config;
  ip6?: CMsgNetworkDeviceIP6Config;
  wireless?: CMsgNetworkDeviceConnect_Wireless;
}

export interface CMsgNetworkDeviceConnect_Credentials {
  username?: string;
  password?: string;
}

export interface CMsgNetworkDeviceConnect_CustomAP {
  ssid?: string;
  esecurity?: number;
}

export interface CMsgNetworkDeviceConnect_KnownAP {
  ap_id?: number;
}

export interface CMsgNetworkDeviceConnect_Wireless {
  band_filter?: string;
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
  devices?: CMsgNetworkDevicesData_Device[];
  is_wifi_enabled?: boolean;
  is_wifi_scanning_enabled?: boolean;
}

export interface CMsgNetworkDevicesData_Device {
  id?: number;
  etype?: number;
  estate?: number;
  mac?: string;
  vendor?: string;
  product?: string;
  ip4?: CMsgNetworkDeviceIP4Config;
  ip6?: CMsgNetworkDeviceIP6Config;
  wired?: CMsgNetworkDevicesData_Device_Wired;
  wireless?: CMsgNetworkDevicesData_Device_Wireless;
}

export interface CMsgNetworkDevicesData_Device_Wired {
  is_cable_present?: boolean;
  speed_mbit?: number;
  friendly_name?: string;
}

export interface CMsgNetworkDevicesData_Device_Wireless {
  aps?: CMsgNetworkDevicesData_Device_Wireless_AP[];
  esecurity_supported?: number;
}

export interface CMsgNetworkDevicesData_Device_Wireless_AP {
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

export interface CMsgNetworkDeviceSetOptions {
  wireless?: CMsgNetworkDeviceSetOptions_Wireless;
}

export interface CMsgNetworkDeviceSetOptions_Wireless {
  ap_id?: number;
  is_autoconnect?: boolean;
  band_filter?: string;
}

export interface CMsgProtoBufHeader {
  steamid?: bigint;
  client_sessionid?: number;
  routing_appid?: number;
  jobid_source?: bigint;
  jobid_target?: bigint;
  target_job_name?: string;
  eresult?: number;
  error_message?: string;
  ip?: number;
  auth_account_flags?: number;
  transport_error?: number;
  messageid?: bigint;
  publisher_group_id?: number;
  sysid?: number;
  token_source?: number;
  admin_spoofing_user?: boolean;
  seq_num?: number;
  webapi_key_id?: number;
  is_from_external_source?: boolean;
  forward_to_sysid?: number[];
  cm_sysid?: number;
  ip_v6?: Buffer;
  launcher_type?: number;
  realm?: number;
  timeout_ms?: number;
  debug_source?: string;
  debug_source_string_index?: number;
  token_id?: bigint;
  routing_gc?: CMsgGCRoutingProtoBufHeader;
  session_disposition?: number;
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
}

export interface CMsgSelectOSBranchParams {
  branch?: number;
  custom_branch?: string;
}

export interface CMsgSetControllerActionSet {
  action_set_key?: string;
  action_set_layer_key?: string;
  new_display_name?: string;
  action_set_to_copy_key?: string;
}

export interface CMsgSetControllerInputActivator {
  action_set_key?: string;
  action_set_layer_key?: string;
  source_binding_key?: number;
  mode_shift?: boolean;
  input_key?: number;
  activator_index?: number;
  new_activation?: number;
  new_setting?: CMsgControllerSetting;
  modeid?: number;
}

export interface CMsgSetControllerInputActivatorEnabled {
  action_set_key?: string;
  action_set_layer_key?: string;
  source_binding_key?: number;
  mode_shift?: boolean;
  input_key?: number;
  activator_index?: number;
  enabled?: boolean;
  modeid?: number;
}

export interface CMsgSetControllerInputBinding {
  action_set_key?: string;
  action_set_layer_key?: string;
  source_binding_key?: number;
  mode_shift?: boolean;
  input_key?: number;
  activator_index?: number;
  binding_index?: number;
  new_binding?: CMsgControllerInputBinding;
  source_mode?: number;
  modeid?: number;
}

export interface CMsgSetControllerSourceMode {
  action_set_key?: string;
  action_set_layer_key?: string;
  source_binding_key?: number;
  mode_shift?: boolean;
  new_mode?: number;
  new_game_action?: CMsgControllerInputGameActionBinding;
  new_setting?: CMsgControllerSetting;
  new_name?: string;
  modeid?: number;
  change_mode?: boolean;
  new_virtual_menu?: boolean;
  enable_virtual_menu_support?: boolean;
}

export interface CMsgSetModeShiftButton {
  action_set_key?: string;
  action_set_layer_key?: string;
  modeid?: number;
  source?: number;
  mode_shift_buttons_digital_io?: number[];
}

export interface CMsgSleepManagerState {
  is_low_power_download_supported?: boolean;
  current_state?: number;
}

export interface CMsgSteamDatagramConnectionQuality {
  instantaneous?: CMsgSteamDatagramLinkInstantaneousStats;
  lifetime?: CMsgSteamDatagramLinkLifetimeStats;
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
  packets_recv_duplicate?: bigint;
  packets_recv_lurch?: bigint;
  multipath_packets_recv_sequenced?: bigint[];
  multipath_packets_recv_later?: bigint[];
  multipath_send_enabled?: number;
  packets_recv_out_of_order_corrected?: bigint;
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

export interface CMsgSteamDatagramP2PRoutingSummary {
  ice?: CMsgSteamNetworkingICESessionSummary;
  sdr?: CMsgSteamNetworkingP2PSDRRoutingSummary;
}

export interface CMsgSteamLearn_BatchOperation_Request {
  cache_data_requests?: CMsgSteamLearn_CacheData_Request[];
  snapshot_requests?: CMsgSteamLearn_SnapshotProject_Request[];
  inference_requests?: CMsgSteamLearn_Inference_Request[];
}

export interface CMsgSteamLearn_BatchOperation_Response {
  cache_data_responses?: CMsgSteamLearn_CacheData_Response[];
  snapshot_responses?: CMsgSteamLearn_SnapshotProject_Response[];
  inference_responses?: CMsgSteamLearn_Inference_Response[];
}

export interface CMsgSteamLearn_CacheData_Request {
  access_token?: string;
  data?: CMsgSteamLearnData;
}

export interface CMsgSteamLearn_CacheData_Response {
  cache_data_result?: number;
}

export interface CMsgSteamLearn_CreateProject_Request {
  project_name?: string;
  project_description?: string;
}

export interface CMsgSteamLearn_CreateProject_Response {
  result?: number;
  project?: CMsgSteamLearnProject;
}

export interface CMsgSteamLearn_EditProject_Request {
  project?: CMsgSteamLearnProject;
  published_version?: number;
}

export interface CMsgSteamLearn_EditProject_Response {
  result?: number;
}

export interface CMsgSteamLearn_EditProjectConfig_Request {
  project_config?: CMsgSteamLearnProjectConfig;
}

export interface CMsgSteamLearn_EditProjectConfig_Response {
  result?: number;
}

export interface CMsgSteamLearn_GetAccessTokens_Request {
  appid?: number;
}

export interface CMsgSteamLearn_GetAccessTokens_Response {
  result?: number;
  access_tokens?: CMsgSteamLearnAccessTokens;
}

export interface CMsgSteamLearn_GetBatchedStatus_Request {
  fetch_requests?: CMsgSteamLearn_GetFetchStatus_Request[];
  train_requests?: CMsgSteamLearn_GetTrainStatus_Request[];
}

export interface CMsgSteamLearn_GetBatchedStatus_Response {
  result?: number;
  fetch_responses?: CMsgSteamLearn_GetFetchStatus_Response[];
  train_responses?: CMsgSteamLearn_GetTrainStatus_Response[];
}

export interface CMsgSteamLearn_GetDataSource_Request {
  data_source_id?: number;
}

export interface CMsgSteamLearn_GetDataSource_Response {
  data_source?: CMsgSteamLearnDataSource;
}

export interface CMsgSteamLearn_GetEmbeddingValues_Request {
  project_id?: number;
  published_version?: number;
  train_id?: number;
  export_name?: string;
  numerical_values?: number[];
  fetch_id?: number;
}

export interface CMsgSteamLearn_GetEmbeddingValues_Response {
  result?: number;
  embedding_data?: CMsgSteamLearn_GetEmbeddingValues_Response_EmbeddingData[];
}

export interface CMsgSteamLearn_GetEmbeddingValues_Response_EmbeddingData {
  numerical_value?: number;
  embedding_values?: number[];
  found_value?: boolean;
}

export interface CMsgSteamLearn_GetFetchStatus_Request {
  project_id?: number;
  fetch_id?: number;
}

export interface CMsgSteamLearn_GetFetchStatus_Response {
  result?: number;
  fetch_id?: number;
  status?: number;
  total_rows_written?: number;
  total_rows?: number;
  start_time?: number;
  end_time?: number;
  total_rows_processed?: number;
  error_string?: string;
  project_id?: number;
  cancel_pending?: boolean;
  metadata?: CMsgSteamLearn_GetFetchStatus_Response_Metadata[];
}

export interface CMsgSteamLearn_GetFetchStatus_Response_Metadata {
  metadata_phase?: number;
  metadata_phase_name?: string;
  metadata_phase_value?: number;
}

export interface CMsgSteamLearn_GetFetchStatusVersions_Request {
  project_id?: number;
  published_version?: number;
}

export interface CMsgSteamLearn_GetFetchStatusVersions_Response {
  versions?: number[];
}

export interface CMsgSteamLearn_GetLogEvents_Request {
  start_timestamp?: number;
  end_timestamp?: number;
  project_id?: number;
  published_version?: number;
}

export interface CMsgSteamLearn_GetLogEvents_Response {
  result?: number;
  event_list?: CMsgSteamLearn_LogEvent[];
}

export interface CMsgSteamLearn_GetNearestEmbedding_Request {
  project_id?: number;
  published_version?: number;
  train_id?: number;
  export_name?: string;
  result_count?: number;
  values?: number[];
  fetch_id?: number;
  popularity_weight?: number;
  focus_weight?: number;
  scope_items?: number[];
  scope_range?: number;
  scope_decay_range?: number;
  scope_decay_strength?: number;
}

export interface CMsgSteamLearn_GetNearestEmbedding_Response {
  result?: number;
  near_embeddings?: CMsgSteamLearn_GetNearestEmbedding_Response_NearEmbedding[];
}

export interface CMsgSteamLearn_GetNearestEmbedding_Response_NearEmbedding {
  value?: number;
  distance?: number;
  embedding_values?: number[];
}

export interface CMsgSteamLearn_GetProject_Request {
  project_id?: number;
}

export interface CMsgSteamLearn_GetProject_Response {
  project?: CMsgSteamLearnProject;
}

export interface CMsgSteamLearn_GetProjectConfig_Request {
  project_id?: number;
  published_version?: number;
}

export interface CMsgSteamLearn_GetProjectConfig_Response {
  project_config?: CMsgSteamLearnProjectConfig;
}

export interface CMsgSteamLearn_GetSnapshotStatus_Request {
  project_id?: number;
  published_version?: number;
  snapshot_example_count?: number;
}

export interface CMsgSteamLearn_GetSnapshotStatus_Response {
  result?: number;
  project_id?: number;
  published_version?: number;
  snapshot_count?: number;
  snapshot_object_count?: number;
  snapshot_examples?: CMsgSteamLearnSnapshotStorage[];
  autosnapshot_status?: number;
  autosnapshot_time_started?: number;
  autosnapshot_time_ended?: number;
  autosnapshot_key_current?: bigint;
  autosnapshot_key_max?: bigint;
}

export interface CMsgSteamLearn_GetTrainLogs_Request {
  project_id?: number;
  fetch_id?: number;
  train_id?: number;
}

export interface CMsgSteamLearn_GetTrainLogs_Response {
  result?: number;
  main_log?: string;
  fetch_worker_logs?: string[];
  gpu_log?: string;
}

export interface CMsgSteamLearn_GetTrainStatus_Request {
  project_id?: number;
  train_id?: number;
}

export interface CMsgSteamLearn_GetTrainStatus_Response {
  result?: number;
  train_id?: number;
  fetch_id?: number;
  status?: number;
  epochs?: CMsgSteamLearn_GetTrainStatus_Response_Epoch[];
  total_epochs?: number;
  train_batch_count?: number;
  validate_batch_count?: number;
  test_batch_count?: number;
  test_batches?: CMsgSteamLearn_GetTrainStatus_Response_Batch[];
  test_loss?: number;
  test_accuracy?: number[];
  start_time?: number;
  end_time?: number;
  scheduled_train?: boolean;
  live?: boolean;
  active?: boolean;
  project_id?: number;
  cancel_pending?: boolean;
}

export interface CMsgSteamLearn_GetTrainStatus_Response_Batch {
  loss?: number;
  batch_id?: number;
  f1_score?: number[];
  accuracy?: number[];
}

export interface CMsgSteamLearn_GetTrainStatus_Response_Epoch {
  epoch_number?: number;
  epoch_train_loss?: number;
  epoch_train_accuracy?: number[];
  epoch_validate_loss?: number;
  epoch_validate_accuracy?: number[];
  train_batches?: CMsgSteamLearn_GetTrainStatus_Response_Batch[];
  validate_batches?: CMsgSteamLearn_GetTrainStatus_Response_Batch[];
  start_time?: number;
  end_time?: number;
  epoch_validate_f1_score?: number[];
  epoch_train_f1_score?: number[];
}

export interface CMsgSteamLearn_GetTrainStatusVersions_Request {
  project_id?: number;
  published_version?: number;
}

export interface CMsgSteamLearn_GetTrainStatusVersions_Response {
  versions?: number[];
}

export interface CMsgSteamLearn_Inference_Request {
  access_token?: string;
  project_id?: number;
  published_version?: number;
  override_train_id?: number;
  data?: CMsgSteamLearnDataList;
  additional_data?: number[];
  keys?: bigint[];
  named_inference?: string;
  iterate_beam_search?: CMsgInferenceIterateBeamSearch;
  debug_spew?: number;
}

export interface CMsgSteamLearn_Inference_Response {
  inference_result?: number;
  backend_response?: CMsgSteamLearn_InferenceBackend_Response;
  keys?: bigint[];
}

export interface CMsgSteamLearn_InferenceBackend_Request {
  project_id?: number;
  fetch_id?: number;
  train_id?: number;
  data?: CMsgSteamLearnRawDataElement[];
  keys?: bigint[];
  additional_data?: number[];
  named_inference?: string;
  iterate_beam_search?: CMsgInferenceIterateBeamSearch;
  debug_spew?: number;
}

export interface CMsgSteamLearn_InferenceBackend_Response {
  outputs?: CMsgSteamLearn_InferenceBackend_Response_Output[];
}

export interface CMsgSteamLearn_InferenceBackend_Response_BinaryCrossEntropyOutput {
  value?: number;
}

export interface CMsgSteamLearn_InferenceBackend_Response_CategoricalCrossEntropyOutput {
  weight?: number[];
  value?: number[];
  value_sequence?: CMsgSteamLearn_InferenceBackend_Response_Sequence[];
}

export interface CMsgSteamLearn_InferenceBackend_Response_MutliBinaryCrossEntropyOutput {
  weight?: number[];
  value?: number[];
  value_sequence?: CMsgSteamLearn_InferenceBackend_Response_Sequence[];
}

export interface CMsgSteamLearn_InferenceBackend_Response_NamedInferenceOutput {
  value?: number[];
}

export interface CMsgSteamLearn_InferenceBackend_Response_Output {
  binary_crossentropy?: CMsgSteamLearn_InferenceBackend_Response_BinaryCrossEntropyOutput;
  categorical_crossentropy?: CMsgSteamLearn_InferenceBackend_Response_CategoricalCrossEntropyOutput;
  multi_binary_crossentropy?: CMsgSteamLearn_InferenceBackend_Response_MutliBinaryCrossEntropyOutput;
  regression?: CMsgSteamLearn_InferenceBackend_Response_RegressionOutput;
  named_inference?: CMsgSteamLearn_InferenceBackend_Response_NamedInferenceOutput;
}

export interface CMsgSteamLearn_InferenceBackend_Response_RegressionOutput {
  value?: number[];
}

export interface CMsgSteamLearn_InferenceBackend_Response_Sequence {
  value?: number[];
}

export interface CMsgSteamLearn_InferenceMetadata_Request {
  access_token?: string;
  project_id?: number;
  published_version?: number;
  override_train_id?: number;
}

export interface CMsgSteamLearn_InferenceMetadata_Response {
  inference_metadata_result?: number;
  row_range?: CMsgSteamLearn_InferenceMetadata_Response_RowRange;
  ranges?: CMsgSteamLearn_InferenceMetadata_Response_Range[];
  std_devs?: CMsgSteamLearn_InferenceMetadata_Response_StdDev[];
  compact_tables?: CMsgSteamLearn_InferenceMetadata_Response_CompactTable[];
  kmeans?: CMsgSteamLearn_InferenceMetadata_Response_KMeans[];
  snapshot_histogram?: CMsgSteamLearn_InferenceMetadata_Response_SnapshotHistogram;
  app_info?: CMsgSteamLearn_InferenceMetadata_Response_AppInfoEntry[];
  optimal_f1_score?: number;
}

export interface CMsgSteamLearn_InferenceMetadata_Response_AppInfo {
  country_allow?: string;
  country_deny?: string;
  platform_win?: boolean;
  platform_mac?: boolean;
  platform_linux?: boolean;
  adult_violence?: boolean;
  adult_sex?: boolean;
}

export interface CMsgSteamLearn_InferenceMetadata_Response_AppInfoEntry {
  key?: number;
  value?: CMsgSteamLearn_InferenceMetadata_Response_AppInfo;
}

export interface CMsgSteamLearn_InferenceMetadata_Response_CompactTable {
  name?: string;
  map_values?: CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapValuesEntry[];
  map_mappings?: CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapMappingsEntry[];
  total_count?: bigint;
  map_string_values?: CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapStringValuesEntry[];
}

export interface CMsgSteamLearn_InferenceMetadata_Response_CompactTable_Entry {
  value?: number;
  mapping?: number;
  count?: bigint;
  value_string?: string;
}

export interface CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapMappingsEntry {
  key?: number;
  value?: CMsgSteamLearn_InferenceMetadata_Response_CompactTable_Entry;
}

export interface CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapStringValuesEntry {
  key?: string;
  value?: CMsgSteamLearn_InferenceMetadata_Response_CompactTable_Entry;
}

export interface CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapValuesEntry {
  key?: number;
  value?: CMsgSteamLearn_InferenceMetadata_Response_CompactTable_Entry;
}

export interface CMsgSteamLearn_InferenceMetadata_Response_KMeans {
  name?: string;
  clusters?: CMsgSteamLearn_InferenceMetadata_Response_KMeans_Cluster[];
}

export interface CMsgSteamLearn_InferenceMetadata_Response_KMeans_Cluster {
  x?: number;
  y?: number;
  radius?: number;
  radius_75pct?: number;
  radius_50pct?: number;
  radius_25pct?: number;
}

export interface CMsgSteamLearn_InferenceMetadata_Response_Range {
  data_element_path?: string;
  min_value?: number;
  max_value?: number;
}

export interface CMsgSteamLearn_InferenceMetadata_Response_RowRange {
  min_row?: bigint;
  max_row?: bigint;
}

export interface CMsgSteamLearn_InferenceMetadata_Response_SnapshotHistogram {
  min_value?: number;
  max_value?: number;
  num_buckets?: number;
  bucket_counts?: number[];
}

export interface CMsgSteamLearn_InferenceMetadata_Response_StdDev {
  data_element_path?: string;
  mean?: number;
  std_dev?: number;
}

export type CMsgSteamLearn_ListDataSources_Request = Record<string, never>;

export interface CMsgSteamLearn_ListDataSources_Response {
  data_sources?: CMsgSteamLearnDataSource[];
}

export type CMsgSteamLearn_ListProjectConfigs_Request = Record<string, never>;

export interface CMsgSteamLearn_ListProjectConfigs_Response {
  project_config_infos?: CMsgSteamLearn_ListProjectConfigs_Response_ProjectConfigInfo[];
}

export interface CMsgSteamLearn_ListProjectConfigs_Response_ProjectConfigInfo {
  project_id?: number;
  project_name?: string;
  project_description?: string;
  published_versions?: number[];
}

export interface CMsgSteamLearn_ListProjects_Request {
  appid?: number;
}

export interface CMsgSteamLearn_ListProjects_Response {
  projects?: CMsgSteamLearnProject[];
}

export interface CMsgSteamLearn_LogEvent {
  event_type?: number;
  timestamp?: number;
  project_id?: number;
  published_version?: number;
  train_started?: CMsgSteamLearn_LogEvent_TrainStarted;
  train_ended?: CMsgSteamLearn_LogEvent_TrainEnded;
  train_set_live?: CMsgSteamLearn_LogEvent_TrainSetLive;
  auto_snapshot?: CMsgSteamLearn_LogEvent_Autosnapshot;
}

export interface CMsgSteamLearn_LogEvent_Autosnapshot {
  status?: number;
  key_completed?: bigint;
  key_end?: bigint;
  num_snapshot_requests?: bigint;
}

export interface CMsgSteamLearn_LogEvent_TrainEnded {
  fetch_id?: number;
  train_id?: number;
  loss?: number;
  accuracy?: number;
  f1_score?: number;
}

export interface CMsgSteamLearn_LogEvent_TrainSetLive {
  fetch_id?: number;
  train_id?: number;
  manual_set_live?: boolean;
  accuracy_difference?: number;
  accuracy_threshold?: number;
}

export interface CMsgSteamLearn_LogEvent_TrainStarted {
  fetch_id?: number;
  train_id?: number;
}

export interface CMsgSteamLearn_ProjectStatus_Request {
  request_all?: CMsgSteamLearn_ProjectStatus_Request_RequestAll;
  request_specific?: CMsgSteamLearn_ProjectStatus_Request_RequestSpecific;
  request_train?: CMsgSteamLearn_ProjectStatus_Request_RequestTrain;
}

export interface CMsgSteamLearn_ProjectStatus_Request_RequestAll {
  timestamp_start?: number;
  timestamp_end?: number;
}

export interface CMsgSteamLearn_ProjectStatus_Request_RequestSpecific {
  project_id?: number;
  published_version?: number;
  timestamp_start?: number;
  timestamp_end?: number;
}

export interface CMsgSteamLearn_ProjectStatus_Request_RequestTrain {
  project_id?: number;
  published_version?: number;
  fetch_id?: number;
  train_id?: number;
}

export interface CMsgSteamLearn_ProjectStatus_Response {
  result?: number;
  project_status?: CMsgSteamLearn_ProjectStatus_Response_ProjectStatus[];
}

export interface CMsgSteamLearn_ProjectStatus_Response_Autosnapshot {
  autosnapshot_status?: number;
  autosnapshot_time_started?: number;
  autosnapshot_time_ended?: number;
  autosnapshot_key_current?: bigint;
  autosnapshot_key_max?: bigint;
}

export interface CMsgSteamLearn_ProjectStatus_Response_BatchDetails {
  loss?: number;
  batch_id?: number;
  f1_score?: number[];
  accuracy?: number[];
}

export interface CMsgSteamLearn_ProjectStatus_Response_Epoch {
  epoch_number?: number;
  train_batch_completed?: number;
  val_batch_completed?: number;
  train_loss?: number;
  train_accuracy?: number;
  train_f1?: number;
  val_loss?: number;
  val_accuracy?: number;
  val_f1?: number;
  epoch_timestamp_start?: number;
  epoch_timestamp_end?: number;
}

export interface CMsgSteamLearn_ProjectStatus_Response_EpochDetails {
  epoch_number?: number;
  train_loss?: number;
  train_accuracy?: number[];
  val_loss?: number;
  val_accuracy?: number[];
  train_batches?: CMsgSteamLearn_ProjectStatus_Response_BatchDetails[];
  val_batches?: CMsgSteamLearn_ProjectStatus_Response_BatchDetails[];
  epoch_timestamp_start?: number;
  epoch_timestamp_end?: number;
  val_f1_score?: number[];
  train_f1_score?: number[];
}

export interface CMsgSteamLearn_ProjectStatus_Response_Metadata {
  phase?: number;
  phase_name?: string;
  completion_pct?: number;
}

export interface CMsgSteamLearn_ProjectStatus_Response_ProjectStatus {
  project_id?: number;
  published_version?: number;
  live_train_id?: number;
  live_fetch_id?: number;
  trains?: CMsgSteamLearn_ProjectStatus_Response_Train[];
  autosnapshots?: CMsgSteamLearn_ProjectStatus_Response_Autosnapshot[];
  scheduled_train_timestamps?: number[];
  scheduled_autosnapshot_timestamps?: number[];
}

export interface CMsgSteamLearn_ProjectStatus_Response_Train {
  fetch_id?: number;
  train_id?: number;
  fetch_status?: number;
  train_status?: number;
  metadata_status?: CMsgSteamLearn_ProjectStatus_Response_Metadata[];
  timestamp_start?: number;
  timestamp_end?: number;
  timestamp_fetch_start?: number;
  timestamp_fetch_data_start?: number;
  timestamp_fetch_end?: number;
  timestamp_train_start?: number;
  timestamp_train_end?: number;
  fetch_rows_processed?: number;
  fetch_rows_written?: number;
  fetch_rows_total?: number;
  epochs?: CMsgSteamLearn_ProjectStatus_Response_Epoch[];
  epoch_details?: CMsgSteamLearn_ProjectStatus_Response_EpochDetails[];
  total_epochs?: number;
  train_batches?: number;
  val_batches?: number;
  best_loss?: number;
  best_accuracy?: number;
  best_f1?: number;
}

export interface CMsgSteamLearn_PublishProject_Request {
  project_id?: number;
}

export interface CMsgSteamLearn_PublishProject_Response {
  result?: number;
  new_published_version?: number;
}

export interface CMsgSteamLearn_RegisterDataSource_Request {
  access_token?: string;
  data_source?: CMsgSteamLearnDataSource;
}

export interface CMsgSteamLearn_RegisterDataSource_Response {
  result?: number;
  data_source?: CMsgSteamLearnDataSource;
}

export interface CMsgSteamLearn_SetTrainLive_Request {
  project_id?: number;
  published_version?: number;
  train_id?: number;
  from_scheduled?: boolean;
  deactivate?: boolean;
}

export interface CMsgSteamLearn_SetTrainLive_Response {
  result?: number;
}

export interface CMsgSteamLearn_SnapshotProject_Request {
  access_token?: string;
  project_id?: number;
  keys?: bigint[];
  data?: CMsgSteamLearnData[];
  pending_data_limit_seconds?: number;
  published_version?: number;
}

export interface CMsgSteamLearn_SnapshotProject_Response {
  snapshot_result?: number;
}

export interface CMsgSteamLearn_Train_Request {
  project_config?: CMsgSteamLearnProjectConfig;
  fetch?: CMsgSteamLearn_Train_Request_Fetch;
  train?: CMsgSteamLearn_Train_Request_Train;
}

export interface CMsgSteamLearn_Train_Request_Fetch {
  fetch_id?: number;
  request_cancel?: boolean;
}

export interface CMsgSteamLearn_Train_Request_Train {
  train_id?: number;
  request_cancel?: boolean;
  scheduled_train?: boolean;
}

export interface CMsgSteamLearn_Train_Response {
  result?: number;
}

export interface CMsgSteamLearnAccessTokens {
  register_data_source_access_token?: string;
  cache_data_access_tokens?: CMsgSteamLearnAccessTokens_CacheDataAccessToken[];
  snapshot_project_access_tokens?: CMsgSteamLearnAccessTokens_SnapshotProjectAccessToken[];
  inference_access_tokens?: CMsgSteamLearnAccessTokens_InferenceAccessToken[];
}

export interface CMsgSteamLearnAccessTokens_CacheDataAccessToken {
  data_source_id?: number;
  access_token?: string;
}

export interface CMsgSteamLearnAccessTokens_InferenceAccessToken {
  project_id?: number;
  access_token?: string;
}

export interface CMsgSteamLearnAccessTokens_SnapshotProjectAccessToken {
  project_id?: number;
  access_token?: string;
}

export interface CMsgSteamLearnData {
  data_source_id?: number;
  keys?: bigint[];
  data_object?: CMsgSteamLearnDataObject;
}

export interface CMsgSteamLearnDataElement {
  name?: string;
  data_int32s?: number[];
  data_floats?: number[];
  data_bools?: boolean[];
  data_strings?: string[];
  data_objects?: CMsgSteamLearnDataObject[];
}

export interface CMsgSteamLearnDataList {
  data?: CMsgSteamLearnData[];
}

export interface CMsgSteamLearnDataObject {
  elements?: CMsgSteamLearnDataElement[];
}

export interface CMsgSteamLearnDataRetentionConfig {
  snapshot_keep_duration_days?: number;
  fetch_keep_count?: number;
}

export interface CMsgSteamLearnDataSource {
  id?: number;
  name?: string;
  version?: number;
  source_description?: string;
  structure?: CMsgSteamLearnDataSourceDescObject;
  structure_crc?: number;
  cache_duration_seconds?: number;
  key_type?: number;
  supports_auto_snapshots?: boolean;
}

export interface CMsgSteamLearnDataSourceDescElement {
  name?: string;
  data_type?: number;
  object?: CMsgSteamLearnDataSourceDescObject;
  count?: number;
}

export interface CMsgSteamLearnDataSourceDescObject {
  elements?: CMsgSteamLearnDataSourceDescElement[];
}

export interface CMsgSteamLearnDataSourceElementUsage {
  data_source_id?: number;
  data_element_path?: string;
  is_string?: boolean;
  input?: number;
  sql_column?: number;
  preprocessing_type?: number;
  min_range?: number;
  max_range?: number;
  std_dev?: number;
  compact_table?: string;
  compact_table_count?: number;
  table_full_sample?: boolean;
  other_project_id?: number;
  other_fetch_id?: number;
  dropout_pct?: number;
  quantize_size?: number;
  quantize_min?: number;
  quantize_max?: number;
}

export interface CMsgSteamLearnFetchInfo {
  fetch_id?: number;
}

export type CMsgSteamLearnModelNodeBatchNormalization = Record<string, never>;

export interface CMsgSteamLearnModelNodeBert {
  bert_model?: number;
  sequence_length?: number;
}

export interface CMsgSteamLearnModelNodeBertFinetune {
  bert_model?: number;
  unfrozen_layers?: number;
}

export interface CMsgSteamLearnModelNodeBertTokenizer {
  bert_model?: number;
  sequence_length?: number;
}

export type CMsgSteamLearnModelNodeCombine = Record<string, never>;

export interface CMsgSteamLearnModelNodeConcatenate {
  axis?: number;
}

export type CMsgSteamLearnModelNodeConditionalSwap = Record<string, never>;

export interface CMsgSteamLearnModelNodeConv1D {
  filters?: number;
  kernel_size?: number;
  strides?: number;
  activation?: number;
}

export interface CMsgSteamLearnModelNodeDense {
  activation?: number;
  width?: number;
  regularization?: number;
}

export interface CMsgSteamLearnModelNodeDenseStack {
  activation?: number;
  width?: number[];
  dropout_pct?: number;
  regularization?: number;
}

export interface CMsgSteamLearnModelNodeDot {
  normalize?: boolean;
}

export interface CMsgSteamLearnModelNodeDropout {
  dropout_pct?: number;
}

export interface CMsgSteamLearnModelNodeEmbedding {
  max_value?: number;
  compact_table?: string;
  embedding_width?: number;
  flatten?: boolean;
  export_name?: string;
  embed_name?: string;
}

export type CMsgSteamLearnModelNodeExplode = Record<string, never>;

export interface CMsgSteamLearnModelNodeExternalEmbedding {
  project_id?: number;
  train_id?: number;
  embedding_name?: string;
  compact_table?: string;
  fetch_id?: number;
  exclude_missing?: boolean;
}

export interface CMsgSteamLearnModelNodeExternalModel {
  project_id?: number;
  train_id?: number;
  named_inference_name?: string;
  freeze_weights?: boolean;
  unfrozen_layers?: number;
}

export interface CMsgSteamLearnModelNodeExtract {
  input_type?: number;
  mode?: number;
  exclusion?: number;
  selection?: number;
  bias_start?: number;
  bias_end?: number;
  input_bias_input_number?: number;
  input_bias_strength?: number;
  positive_sample_percent?: number;
  compact_table?: string;
  extracted_compact_table?: string;
  recency_months?: number;
  fest_name?: string;
  use_input_min?: boolean;
  input_min_input_number?: number;
  input_min_value?: number;
  use_renormalize?: boolean;
  renormalize_input_number?: number;
}

export type CMsgSteamLearnModelNodeFlatten = Record<string, never>;

export type CMsgSteamLearnModelNodeGlobalAvgPooling1D = Record<string, never>;

export type CMsgSteamLearnModelNodeGlobalMaxPooling1D = Record<string, never>;

export interface CMsgSteamLearnModelNodeInput {
  input_num?: number;
  inference_iterate?: boolean;
}

export interface CMsgSteamLearnModelNodeKMeansCluster {
  num_clusters?: number;
  name?: string;
  generate_clusters?: boolean;
}

export interface CMsgSteamLearnModelNodeLogic {
  logic_operator?: number;
}

export type CMsgSteamLearnModelNodeMaskedHead = Record<string, never>;

export interface CMsgSteamLearnModelNodeNamedInference {
  name?: string;
  only_inference?: boolean;
}

export type CMsgSteamLearnModelNodeNormalize = Record<string, never>;

export interface CMsgSteamLearnModelNodeOnehot {
  width?: number;
  compact_table?: string;
  multi_hot?: boolean;
}

export interface CMsgSteamLearnModelNodeReshape2D {
  dimension?: number;
}

export interface CMsgSteamLearnModelNodeRowExtract {
  row?: number;
}

export interface CMsgSteamLearnModelNodeScaledCosineSimilarity {
  initial_scale?: number;
  initial_bias?: number;
  freeze_scale?: boolean;
  freeze_bias?: boolean;
}

export interface CMsgSteamLearnModelNodeShuffle {
  exclude_zeroes?: boolean;
}

export interface CMsgSteamLearnModelNodeSyncedShuffle {
  exclude_zeroes?: boolean;
}

export interface CMsgSteamLearnModelNodeTextVectorization {
  vocabulary_size?: number;
  standardize?: number;
  output?: number;
  sequence_length?: number;
  split?: number;
  ngrams?: number;
  other_project_id?: number;
  other_fetch_id?: number;
}

export interface CMsgSteamLearnModelNodeThreshold {
  threshold_value?: number;
  comparison?: number;
}

export interface CMsgSteamLearnModelNodeTimeDistributedDense {
  activation?: number;
  width?: number;
}

export interface CMsgSteamLearnModelNodeTokenMask {
  mask_pct?: number;
  mask_count_limit?: number;
  random_pct?: number;
  keep_pct?: number;
}

export interface CMsgSteamLearnModelNodeTokenTransformer {
  vocabulary_size?: number;
  sequence_length?: number;
  embedding_width?: number;
  transformer_layers?: number;
  transformer_dim?: number;
  transformer_heads?: number;
  transformer_dropout_pct?: number;
  compact_table?: string;
  is_causal?: boolean;
  is_set?: boolean;
}

export interface CMsgSteamLearnModelNodeTrain {
  input_count?: number;
  activation?: number;
  width?: number;
  compact_table?: string;
  loss?: number;
  learning_rate?: number;
  uses_weight_mask?: boolean;
  label_smoothing?: number;
}

export interface CMsgSteamLearnProject {
  project_id?: number;
  project_name?: string;
  project_description?: string;
  creator_account_id?: number;
  create_time?: number;
  unpublished_config?: CMsgSteamLearnProjectConfig;
  published_configs?: CMsgSteamLearnProjectConfig[];
  hidden?: boolean;
}

export interface CMsgSteamLearnProjectConfig {
  project_id?: number;
  publish_time?: number;
  published_version?: number;
  data_source_ids?: number[];
  data_source_element_usages?: CMsgSteamLearnDataSourceElementUsage[];
  project_nodes?: CMsgSteamLearnProjectNode[];
  snapshot_config?: CMsgSteamLearnProjectSnapshotConfig;
  train_config?: CMsgSteamLearnTrainConfig;
  snapshot_filter?: CMsgSteamLearnProjectSnapshotFilter;
  map_data_element_sql_column?: CMsgSteamLearnProjectConfig_MapDataElementSqlColumnEntry[];
  total_sql_columns?: number;
  data_retention_config?: CMsgSteamLearnDataRetentionConfig;
  scheduled_train_config?: CMsgSteamLearnScheduledTrainConfig;
  fetch_infos?: CMsgSteamLearnFetchInfo[];
  train_infos?: CMsgSteamLearnTrainInfo[];
  hidden?: boolean;
  last_edit_time?: number;
}

export interface CMsgSteamLearnProjectConfig_MapDataElementSqlColumnEntry {
  key?: string;
  value?: number;
}

export interface CMsgSteamLearnProjectNode {
  node_id?: number;
  location_x?: number;
  location_y?: number;
  comment?: string;
  type?: number;
  connectors?: CMsgSteamLearnProjectNodeConnector[];
  input?: CMsgSteamLearnModelNodeInput;
  dense?: CMsgSteamLearnModelNodeDense;
  dense_stack?: CMsgSteamLearnModelNodeDenseStack;
  dropout?: CMsgSteamLearnModelNodeDropout;
  embedding?: CMsgSteamLearnModelNodeEmbedding;
  train?: CMsgSteamLearnModelNodeTrain;
  concatenate?: CMsgSteamLearnModelNodeConcatenate;
  shuffle?: CMsgSteamLearnModelNodeShuffle;
  synced_shuffle?: CMsgSteamLearnModelNodeSyncedShuffle;
  onehot?: CMsgSteamLearnModelNodeOnehot;
  explode?: CMsgSteamLearnModelNodeExplode;
  conditional_swap?: CMsgSteamLearnModelNodeConditionalSwap;
  kmeans?: CMsgSteamLearnModelNodeKMeansCluster;
  combine?: CMsgSteamLearnModelNodeCombine;
  text_vectorization?: CMsgSteamLearnModelNodeTextVectorization;
  batch_normalization?: CMsgSteamLearnModelNodeBatchNormalization;
  normalize?: CMsgSteamLearnModelNodeNormalize;
  named_inference?: CMsgSteamLearnModelNodeNamedInference;
  dot?: CMsgSteamLearnModelNodeDot;
  extract?: CMsgSteamLearnModelNodeExtract;
  conv_1d?: CMsgSteamLearnModelNodeConv1D;
  flatten?: CMsgSteamLearnModelNodeFlatten;
  global_max_pooling?: CMsgSteamLearnModelNodeGlobalMaxPooling1D;
  external_embedding?: CMsgSteamLearnModelNodeExternalEmbedding;
  time_distributed_dense?: CMsgSteamLearnModelNodeTimeDistributedDense;
  global_avg_pooling_1d?: CMsgSteamLearnModelNodeGlobalAvgPooling1D;
  token_mask?: CMsgSteamLearnModelNodeTokenMask;
  masked_head?: CMsgSteamLearnModelNodeMaskedHead;
  token_transformer?: CMsgSteamLearnModelNodeTokenTransformer;
  external_model?: CMsgSteamLearnModelNodeExternalModel;
  reshape_2d?: CMsgSteamLearnModelNodeReshape2D;
  row_extract?: CMsgSteamLearnModelNodeRowExtract;
  bert?: CMsgSteamLearnModelNodeBert;
  bert_tokenizer?: CMsgSteamLearnModelNodeBertTokenizer;
  bert_finetune?: CMsgSteamLearnModelNodeBertFinetune;
  threshold?: CMsgSteamLearnModelNodeThreshold;
  logic?: CMsgSteamLearnModelNodeLogic;
  scaled_cosine_similarity?: CMsgSteamLearnModelNodeScaledCosineSimilarity;
}

export interface CMsgSteamLearnProjectNodeConnector {
  connector_id?: number;
  linked_connector_ids?: number[];
  is_input_connector?: boolean;
}

export interface CMsgSteamLearnProjectSnapshotConfig {
  snapshot_type?: number;
  config_account_ids?: CMsgSteamLearnProjectSnapshotConfigAccountIDs;
  config_app_ids?: CMsgSteamLearnProjectSnapshotConfigAppIDs;
  config_other_project?: CMsgSteamLearnProjectSnapshotConfigOtherProject;
  snapshot_schedule_type?: number;
  snapshot_schedule_day_of_week?: number;
  snapshot_schedule_day_of_month?: number;
  compress?: boolean;
  job_count?: number;
  snapshot_schedule_hour_of_day?: number;
  config_data_source?: CMsgSteamLearnProjectSnapshotConfigDataSource;
}

export interface CMsgSteamLearnProjectSnapshotConfigAccountIDs {
  percent?: number;
  activity_recency_days?: number;
  filter?: number;
}

export interface CMsgSteamLearnProjectSnapshotConfigAppIDs {
  percent?: number;
  release_recency_days?: number;
}

export interface CMsgSteamLearnProjectSnapshotConfigDataSource {
  data_source_id?: number;
}

export interface CMsgSteamLearnProjectSnapshotConfigOtherProject {
  project_id?: number;
  published_version?: number;
}

export interface CMsgSteamLearnProjectSnapshotFilter {
  sample_reduce_percent?: number;
  histogram?: CMsgSteamLearnProjectSnapshotFilterHistogram;
  filter_range?: CMsgSteamLearnProjectSnapshotFilterRange;
}

export interface CMsgSteamLearnProjectSnapshotFilterHistogram {
  data_element_path?: string;
  min_value?: number;
  max_value?: number;
  num_buckets?: number;
}

export interface CMsgSteamLearnProjectSnapshotFilterRange {
  data_element_path?: string;
  min_value?: number;
  max_value?: number;
}

export interface CMsgSteamLearnRawDataElement {
  float_value?: number;
  string_value?: string;
}

export interface CMsgSteamLearnScheduledTrainConfig {
  scheduled_type?: number;
  scheduled_minute?: number;
  scheduled_hour?: number;
  scheduled_day_of_week?: number;
  scheduled_day_of_month?: number;
  auto_activate_accuracy_threshold?: number;
  failed_auto_activate_emails?: string;
}

export interface CMsgSteamLearnSnapshotStorage {
  map_storage_elements?: CMsgSteamLearnSnapshotStorage_MapStorageElementsEntry[];
}

export interface CMsgSteamLearnSnapshotStorage_MapStorageElementsEntry {
  key?: number;
  value?: CMsgSteamLearnSnapshotStorage_StorageElement;
}

export interface CMsgSteamLearnSnapshotStorage_StorageElement {
  float_value?: number;
  string_value?: string;
}

export interface CMsgSteamLearnTrainConfig {
  fetch_workers?: number;
  fetch_chunk_size?: number;
  train_batch_size?: number;
  train_epoch_count?: number;
  train_loss_improvement_threshold?: number;
  train_no_loss_improvement_epoch_limit?: number;
  train_optimizer?: number;
  train_learning_rate?: number;
  train_gpu?: number;
  gpu_count?: number;
  mixed_precision?: boolean;
  train_weight_decay?: number;
  train_clip_norm?: number;
  use_class_weights?: boolean;
  train_warmup_steps?: number;
  train_warmup_start?: number;
  train_decay_steps?: number;
  train_decay_rate?: number;
  profile_epoch?: number;
  profile_start_batch?: number;
  profile_end_batch?: number;
}

export interface CMsgSteamLearnTrainInfo {
  fetch_id?: number;
  train_id?: number;
  scheduled_train?: boolean;
  auto_snapshot_pending?: boolean;
}

export interface CMsgSteamNetworkingICESessionSummary {
  local_candidate_types?: number;
  remote_candidate_types?: number;
  initial_route_kind?: number;
  initial_ping?: number;
  negotiation_ms?: number;
  initial_score?: number;
  failure_reason_code?: number;
  selected_seconds?: number;
  user_settings?: number;
  ice_enable_var?: number;
  local_candidate_types_allowed?: number;
  best_route_kind?: number;
  best_ping?: number;
  best_score?: number;
  best_time?: number;
}

export interface CMsgSteamNetworkingP2PSDRRoutingSummary {
  initial_ping?: number;
  initial_ping_front_local?: number;
  initial_ping_front_remote?: number;
  initial_score?: number;
  initial_pop_local?: number;
  initial_pop_remote?: number;
  negotiation_ms?: number;
  selected_seconds?: number;
  best_ping?: number;
  best_ping_front_local?: number;
  best_ping_front_remote?: number;
  best_score?: number;
  best_pop_local?: number;
  best_pop_remote?: number;
  best_time?: number;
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

export interface CMsgSwapControllerSourceModes {
  action_set_key_a?: string;
  action_set_layer_key_a?: string;
  source_a?: number;
  action_set_key_b?: string;
  action_set_layer_key_b?: string;
  source_b?: number;
}

export interface CMsgSwapModeInputBindings {
  action_set_key?: string;
  action_set_layer_key?: string;
  source_binding_key?: number;
  mode_shift?: boolean;
  modeid?: number;
  swaps?: CMsgSwapModeInputBindings_CModeInputSwap[];
}

export interface CMsgSwapModeInputBindings_CModeInputSwap {
  old_key?: number;
  new_key?: number;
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
  edirection?: number;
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
  etype?: number;
  edirection?: number;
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
  entries?: CMsgSystemAudioVolume_ChannelEntry[];
  is_muted?: boolean;
}

export interface CMsgSystemAudioVolume_ChannelEntry {
  echannel?: number;
  volume?: number;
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
  rgb_range?: number;
}

export interface CMsgSystemDisplayManagerGameResolution {
  width?: number;
  height?: number;
}

export interface CMsgSystemDisplayManagerSetMode {
  display_id?: number;
  mode_id?: number;
  rgb_range?: number;
}

export interface CMsgSystemDisplayManagerState {
  displays?: CMsgSystemDisplay[];
  is_mode_switching_supported?: boolean;
  compatibility_mode?: number;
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
  state?: number;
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
  fan_control_mode?: number;
  is_display_brightness_available?: boolean;
  is_display_colormanagement_available?: boolean;
  display_colorgamut?: number;
  als_lux_alternate?: number;
  is_display_colortemp_available?: boolean;
  display_colortemp?: number;
  display_colortemp_default?: number;
  display_colortemp_enabled?: boolean;
  display_colorgamut_labelset?: number;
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
  split_scaling_filters_available?: number[];
  split_scaling_scalers_available?: number[];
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
  graphics_profiling_service_state?: number;
  perf_overlay_service_state?: number;
  perf_overlay_level?: number;
  is_show_perf_overlay_over_steam_enabled?: boolean;
  is_advanced_settings_enabled?: boolean;
  allow_external_display_refresh_control?: boolean;
  hdr_on_sdr_tonemap_operator?: number;
  is_hdr_debug_heatmap_enabled?: boolean;
  force_hdr_wide_gammut_for_sdr?: boolean;
  is_color_management_enabled?: boolean;
  sdr_to_hdr_brightness?: number;
}

export interface CMsgSystemPerfSettingsPerApp {
  fps_limit?: number;
  is_variable_resolution_enabled?: boolean;
  is_dynamic_refresh_rate_enabled?: boolean;
  tdp_limit?: number;
  cpu_governor?: number;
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
  split_scaling_filter?: number;
  split_scaling_scaler?: number;
}

export interface CMsgSystemPerfState {
  limits?: CMsgSystemPerfLimits;
  settings?: CMsgSystemPerfSettings;
  current_game_id?: bigint;
  active_profile_game_id?: bigint;
}

export interface CMsgSystemPerfUpdateSettings {
  gameid?: bigint;
  reset_to_default?: boolean;
  settings_delta?: CMsgSystemPerfSettings;
  skip_storage_update?: boolean;
}

export interface CMsgSystemUpdateApplyParams {
  apply_types?: number[];
  recheck_types?: number[];
}

export interface CMsgSystemUpdateApplyResult {
  type?: number;
  eresult?: number;
  requires_client_restart?: boolean;
  requires_system_restart?: boolean;
}

export interface CMsgSystemUpdateCheckResult {
  type?: number;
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
  state?: number;
  progress?: CMsgSystemUpdateProgress;
  update_check_results?: CMsgSystemUpdateCheckResult[];
  update_apply_results?: CMsgSystemUpdateApplyResult[];
  supports_os_updates?: boolean;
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

export interface CMsgWebUITransportFailure {
  connect_count?: number;
}

export interface CNews_ConvertHTMLToBBCode_Request {
  content?: string;
  preserve_newlines?: boolean;
}

export interface CNews_ConvertHTMLToBBCode_Response {
  converted_content?: string;
  found_html?: boolean;
}

export interface CNews_GetBatchPublishedPartnerEvent_Request {
  news_feed_gid?: bigint;
  start_index?: number;
  amount?: number;
}

export interface CNews_GetBatchPublishedPartnerEvent_Response {
  clan_account_id?: number;
  news_feed_gid?: bigint;
  clan_event_gid?: bigint[];
  news_post_gid?: bigint[];
  news_url?: string[];
}

export interface CNews_GetNewsFeedByRepublishClan_Request {
  clan_account_id?: number;
}

export interface CNews_GetNewsFeedByRepublishClan_Response {
  feeds?: CNewsFeedDef[];
}

export interface CNews_PreviewPartnerEvents_Request {
  rss_url?: string;
  lang?: number;
  clan_account_id?: number;
}

export interface CNews_PreviewPartnerEvents_Response {
  rss_url?: string;
  results?: CNewsPartnerEventPreview[];
  error_msg?: string;
}

export interface CNews_PublishPartnerEvent_Request {
  post?: CNewsFeedPostDef;
  draft?: boolean;
}

export interface CNews_PublishPartnerEvent_Response {
  clan_event_gid?: bigint;
  news_post_gid?: bigint;
}

export interface CNewsFeedDef {
  gid?: bigint;
  name?: string;
  type?: number;
  url?: string;
  associated_apps?: number[];
  poll_interval?: number;
  kv_description?: string;
  kv_filter?: string;
  publish_to_clan_account_id?: number;
  language?: number;
  last_error?: number;
  last_update?: number;
  last_checked?: number;
}

export interface CNewsFeedPostDef {
  gid?: bigint;
  news_feed_gid?: bigint;
  title?: string;
  url?: string;
  author?: string;
  rtime_date?: number;
  contents?: string;
  commited?: boolean;
  deleted?: boolean;
  tags?: string;
  appids?: number[];
  recommendation_state?: number;
  received_compensation?: boolean;
  received_for_free?: boolean;
  blurb?: string;
  event_subtitle?: string;
  event_summary?: string;
}

export interface CNewsPartnerEventPreview {
  rss_message?: string;
  unique_id?: string;
  title?: string;
  desc?: string;
  jsondata?: string;
  post?: CNewsFeedPostDef;
  valid_post?: boolean;
  post_error_msg?: string;
}

export interface CommentClassification {
  explicit?: boolean;
  adult?: boolean;
  toxic?: boolean;
  spam?: boolean;
  malicious?: boolean;
  commercial?: boolean;
}

export interface CommunityItemDefinition {
  item_type?: number;
  appid?: number;
  item_name?: string;
  item_title?: string;
  item_description?: string;
  item_image_small?: string;
  item_image_large?: string;
  item_key_values?: string;
  item_series?: number;
  item_class?: number;
  editor_accountid?: number;
  active?: boolean;
  item_image_composed?: string;
  item_image_composed_foil?: string;
  deleted?: boolean;
  item_last_changed?: number;
  broadcast_channel_id?: bigint;
  item_movie_webm?: string;
  item_movie_mp4?: string;
  item_movie_webm_small?: string;
  item_movie_mp4_small?: string;
  item_internal_name?: string;
}

export interface ContentDescriptor {
  id?: number;
}

export interface ContentDescriptorSurvey {
  surveyid?: bigint;
  state?: number;
  descriptors?: ContentDescriptor[];
  timestamp_started?: number;
  timestamp_updated?: number;
  timestamp_finished?: number;
  accountid?: number;
  developer_notes?: string;
  keyvalues?: string;
  ratings?: GeneratedGameRatings;
  categories?: number[];
  ai_survey?: AIContentSurvey;
  internal_notes?: string;
  all_ratings?: AppRating[];
  sections_reviewed?: SurveySectionReviewed[];
  disclosure?: ContentSurveyDisclosure;
  inherited_surveyid?: bigint;
  started_from_scratch?: boolean;
  survey_aux_data?: ContentSurveyAuxData;
  source?: number;
  flags?: bigint;
}

export interface ContentModerationAccountStatus {
  is_support?: boolean;
  is_developer?: boolean;
  trust_bucket?: number;
}

export interface ContentReport {
  report_id?: bigint;
  reporter_steamid?: bigint;
  time_reported?: number;
  report_reason?: number;
  report_text?: string;
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  resolved?: number;
  time_resolved?: number;
  resolver_steamid?: bigint;
  time_notified?: number;
  additional_subject_data?: AdditionalSubjectData;
  time_disputed?: number;
  dispute_details?: string;
  dispute_resolver_steamid?: bigint;
  dispute_resolved?: number;
  time_dispute_resolved?: number;
  detected_by_automation?: boolean;
  resolved_by_automation?: number;
  content_moderated_reason?: number;
  dispute_resolved_reason?: number;
  sanctions_applied?: ContentReportSubjectSanction[];
  sanctions_applied_on_dispute?: ContentReportSubjectSanction[];
  reported_content_id?: bigint;
  coordinates?: ReportedContentCoordinates;
  reporter_is_support?: boolean;
  reporter_account_status?: ContentModerationAccountStatus;
}

export interface ContentReportSubject {
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  owner_steam_id?: bigint;
  language?: number;
  resolved?: number;
  time_resolved?: number;
  unresolved_report_count?: number;
  oldest_unresolved_report_time?: number;
  resolver_steamid?: bigint;
  assigned_moderator_steamid?: bigint;
  time_claimed_by_moderator?: bigint;
  reports?: ContentReport[];
  additional_subject_data?: AdditionalSubjectData;
  csam_status?: number;
  terrorism_status?: number;
  content_moderated_reason?: number;
  unresolved_dispute_count?: number;
  oldest_unresolved_dispute_time?: number;
  owner_dispute_time?: number;
  owner_dispute_resolved_time?: number;
  owner_dispute_details?: string;
  required_moderator_level?: number;
  resolved_by_automation?: number;
  detected_by_automation?: boolean;
  credible_threat_of_violence_status?: number;
  sanctions_applied?: ContentReportSubjectSanction[];
  sanctions_applied_after_dispute?: ContentReportSubjectSanction[];
  decision_reversed?: boolean;
  reported_content_id?: bigint;
  coordinates?: ReportedContentCoordinates;
}

export interface ContentReportSubjectKey {
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  reported_content_id?: bigint;
}

export interface ContentReportSubjectSanction {
  sanction?: number;
  days?: number;
  escalate_to?: number;
}

export interface ContentSurveyAuxData {
  disclosure?: ContentSurveyDisclosure;
  interactive_elements?: number[];
}

export interface ContentSurveyDisclosure {
  customer_notes?: ContentSurveyLocalizedText[];
  customer_notes_ai?: ContentSurveyLocalizedText[];
  mature_tags?: number[];
  has_mature_content?: boolean;
  ai_external_service_name?: string;
  ai_external_service_url?: string;
}

export interface ContentSurveyLocalizedText {
  elanguage?: number;
  text?: string;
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

export interface COptInDef {
  opt_in_name?: string;
  type?: number;
  active?: boolean;
  start_date?: number;
  end_date?: number;
  jsondata?: string;
  opt_in_id?: number;
  last_modified_time?: number;
  last_modifier_accountid?: number;
  is_next_fest?: boolean;
  next_fest_out_of_sync?: boolean;
}

export interface CPackageQuantity {
  packageid?: number;
  quantity?: number;
  ordinal?: number;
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

export interface CParterMeetSteam_TestFireEmails_Request {
  clan_event_gid?: bigint;
  steamid?: bigint;
}

export interface CParterMeetSteam_TestFireEmails_Response {
  sessionids?: number[];
}

export interface CPartnerAppNotes_CreateNotes_Request {
  appid?: number;
  partner_notes?: string;
  admin_notes?: string;
  partner_readonly_notes?: string;
}

export type CPartnerAppNotes_CreateNotes_Response = Record<string, never>;

export interface CPartnerAppNotes_GetMultipleNotes_Request {
  appids?: number[];
}

export interface CPartnerAppNotes_GetMultipleNotes_Response {
  notes?: CPartnerAppNotes_GetMultipleNotes_Response_Container[];
}

export interface CPartnerAppNotes_GetMultipleNotes_Response_Container {
  appid?: number;
  partner_notes?: string;
  admin_notes?: string;
  partner_readonly_notes?: string;
}

export interface CPartnerAppNotes_GetNotes_Request {
  appid?: number;
}

export interface CPartnerAppNotes_GetNotes_Response {
  partner_notes?: string;
  admin_notes?: string;
  partner_readonly_notes?: string;
}

export interface CPartnerAppNotes_UpdateNotes_Request {
  appid?: number;
  partner_notes?: string;
  admin_notes?: string;
  partner_readonly_notes?: string;
}

export type CPartnerAppNotes_UpdateNotes_Response = Record<string, never>;

export interface CPartnerAppOptInData {
  appid?: number;
  opt_in?: boolean;
  opt_in_name?: string;
  jsondata?: string;
  type?: number;
  accountid_add?: number;
  time_opted_in?: number;
  time_updated?: number;
  accountid_lastmod?: number;
  invited?: boolean;
  accountid_remove?: number;
  time_opted_out?: number;
  pruned?: boolean;
  accountid_prune?: number;
  time_pruned?: number;
  additional_featuring?: boolean;
  feature_day?: number;
  accountid_invited?: number;
  no_planned_discount?: boolean;
  pending_review?: number;
  appeal_state?: number;
  accountid_appeal?: number;
  time_appeal_decision?: number;
}

export interface CPartnerAppOptInEmailDef {
  opt_in_name?: string;
  targeting_flag?: bigint;
  settings_flag?: bigint;
  email_templates?: string;
  start_rtime?: number;
  end_rtime?: number;
  stats?: CPartnerAppOptInEmailStats;
  creator_accountid?: number;
  create_time?: number;
  last_update_time?: number;
  email_def_id?: bigint;
  completed?: boolean;
  aborted?: boolean;
  deleted?: boolean;
  reviewed?: boolean;
}

export interface CPartnerAppOptInEmailStats {
  accounts_examined?: number;
  accounts_emailed?: number;
  accounts_not_emailed_opted_out?: number;
  accounts_email_failed?: number;
  completed?: boolean;
  rt_last_updated?: number;
}

export interface CPartnerDeadline {
  partnerid?: number;
  type?: number;
  status?: number;
  due_date?: number;
  email_days_before_due?: number[];
  gid?: bigint;
  store_item_type?: number;
  store_item_id?: number;
  discount_event_id?: number;
  description_jsondata?: string;
  required_rights?: bigint;
  send_email_on_creation?: boolean;
  accountid?: number;
}

export interface CPartnerDeadline_GetDeadlineByTimeRange_Request {
  type?: number;
  start_date?: number;
  end_date?: number;
  include_complete?: boolean;
  store_item_type?: number;
  store_item_id?: number;
}

export interface CPartnerDeadline_GetDeadlineByTimeRange_Response {
  deadlines?: CPartnerDeadline_GetDeadlineByTimeRange_Response_Result[];
}

export interface CPartnerDeadline_GetDeadlineByTimeRange_Response_Result {
  deadlineid?: bigint;
  data?: CPartnerDeadline;
}

export interface CPartnerDeadline_GetDeadlinesForPartner_Request {
  partnerid?: number;
  start_date?: number;
  end_date?: number;
  include_complete?: boolean;
  lookup_key?: CPartnerDeadlineLookUpKey[];
  accountid?: number;
}

export interface CPartnerDeadline_GetDeadlinesForPartner_Response {
  deadlines?: CPartnerDeadline_GetDeadlinesForPartner_Response_Result[];
}

export interface CPartnerDeadline_GetDeadlinesForPartner_Response_Result {
  deadlineid?: bigint;
  data?: CPartnerDeadline;
}

export interface CPartnerDeadlineLookUpKey {
  deadlineid?: bigint;
  partnerid?: number;
  type?: number;
  gid?: bigint;
  store_item_type?: number;
  store_item_id?: number;
  discount_event_id?: number;
  accountid?: number;
}

export interface CPartnerDismiss_CreateDismiss_Request {
  dismiss_list?: CDismissPinData[];
}

export interface CPartnerDismiss_CreateDismiss_Response {
  dismiss_list?: CDismissPinData[];
}

export interface CPartnerDismiss_DeleteDismiss_Request {
  dismiss_id?: bigint;
}

export type CPartnerDismiss_DeleteDismiss_Response = Record<string, never>;

export interface CPartnerDismiss_GetDismissTimeRange_Request {
  partnerid?: number;
  accountid?: number;
  rtime_after?: number;
}

export interface CPartnerDismiss_GetDismissTimeRange_Response {
  dismiss_list?: CDismissPinData[];
}

export interface CPartnerEmailAndName {
  accountid?: number;
  partnerid?: number;
  realname?: string;
  email?: string;
}

export interface CPartnerEventSummary {
  clan_accountid?: number;
  clan_event_gid?: bigint;
  announcement_gid?: bigint;
  appid?: number;
  event_type?: number;
  tags?: string[];
  rtime32_start_time?: number;
  rtime32_end_time?: number;
  rtime32_visibility_start?: number;
  rtime32_visibility_end?: number;
  event_name?: string;
  subtitle?: string;
  summary?: string;
  capsule_image?: CPartnerEventSummary_Image;
  store_path?: string;
  rtime32_post_time?: number;
  cross_promo?: CPartnerEventSummary_CrossPromo;
  adult_only_content?: boolean;
}

export interface CPartnerEventSummary_CrossPromo {
  background_image?: string;
  scrim_color?: string;
  desktop_layout?: string;
  logo?: CPartnerEventSummary_Image;
}

export interface CPartnerEventSummary_Image {
  image?: string;
  language?: number;
  from_body?: boolean;
}

export interface CPartnerMeetSteam_EmailInvitees_Request {
  clan_event_gid?: bigint;
  steamid?: bigint;
  accountids?: number[];
}

export interface CPartnerMeetSteam_EmailInvitees_Response {
  num_emailed?: number;
  num_skipped?: number;
}

export interface CPartnerMeetSteam_GetAvailability_Request {
  clan_event_gid?: bigint;
}

export interface CPartnerMeetSteam_GetAvailability_Response {
  availability?: CPartnerMeetSteam_GetAvailability_Response_Session[];
}

export interface CPartnerMeetSteam_GetAvailability_Response_Session {
  group_id?: number;
  session_id?: number;
  guest_count?: number;
}

export interface CPartnerMeetSteam_GetBatchPartnerEmailAndName_Request {
  accountids?: number[];
  partnerids?: number[];
}

export interface CPartnerMeetSteam_GetBatchPartnerEmailAndName_Response {
  info?: CPartnerEmailAndName[];
}

export interface CPartnerMeetSteam_GetRegistrations_Request {
  clan_event_gid?: bigint;
  steamid?: bigint;
}

export interface CPartnerMeetSteam_GetRegistrations_Response {
  registrations?: CPartnerMeetSteam_GetRegistrations_Response_Registration[];
}

export interface CPartnerMeetSteam_GetRegistrations_Response_Registration {
  group_id?: number;
  session_id?: number;
  steamid?: bigint;
  guests_registered?: number;
  jsondata?: string;
  rt_attendance_marked?: number;
  attendance_count?: number;
  guests_attendance?: string;
}

export interface CPartnerMeetSteam_GetSaleEventOrganizers_Request {
  rt_oldest_date?: number;
}

export interface CPartnerMeetSteam_GetSaleEventOrganizers_Response {
  info?: CSaleEventOrganizerInfo[];
}

export interface CPartnerMeetSteam_UpdateRegistration_Request {
  clan_event_gid?: bigint;
  steamid?: bigint;
  registration_group_id?: number;
  registration_session_id?: number;
  guest_count?: number;
  jsondata?: string;
  skip_email?: boolean;
}

export type CPartnerMeetSteam_UpdateRegistration_Response = Record<string, never>;

export interface CPartnerMembershipInvite_GetInvites_Request {
  partnerid?: number;
  filter_states?: number[];
}

export interface CPartnerMembershipInvite_GetInvites_Response {
  invites?: MembershipInvite[];
}

export interface CPartnerOptInEmailTracking {
  accountid?: number;
  appid?: number;
  partnerid?: number;
  rtime_notified?: number;
  ignored_unverified_email?: boolean;
  ignored_email_optout?: boolean;
  status?: number;
  send_rtime?: number;
}

export interface CPartnerStoreBrowse_GetCountryRestrictions_Request {
  ids?: StoreItemID[];
}

export interface CPartnerStoreBrowse_GetCountryRestrictions_Response {
  results?: CPartnerStoreBrowse_GetCountryRestrictions_Response_CCountryRestrictions[];
  no_info?: StoreItemID[];
}

export interface CPartnerStoreBrowse_GetCountryRestrictions_Response_CCountryRestrictions {
  id?: StoreItemID;
  no_restrictions?: boolean;
  allowed_countries?: string[];
  restricted_countries?: string[];
}

export interface CPartnerStoreBrowse_GetItems_Request {
  getitems_request?: CStoreBrowse_GetItems_Request;
  include_unpublished?: boolean;
}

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

export interface CPhone_AddPhoneToAccount_Response {
  success?: boolean;
  phone_number_type?: number;
}

export interface CPhone_ConfirmAddPhoneToAccount_Request {
  steamid?: bigint;
  stoken?: string;
}

export type CPhone_IsAccountWaitingForEmailConfirmation_Request = Record<string, never>;

export interface CPhone_IsAccountWaitingForEmailConfirmation_Response {
  awaiting_email_confirmation?: boolean;
  seconds_to_wait?: number;
}

export interface CPhone_SendPhoneVerificationCode_Request {
  language?: number;
}

export type CPhone_SendPhoneVerificationCode_Response = Record<string, never>;

export interface CPhone_SetAccountPhoneNumber_Request {
  phone_number?: string;
  phone_country_code?: string;
}

export interface CPhone_SetAccountPhoneNumber_Response {
  confirmation_email_address?: string;
  phone_number_formatted?: string;
}

export interface CPhone_VerifyAccountPhoneWithCode_Request {
  code?: string;
}

export type CPhone_VerifyAccountPhoneWithCode_Response = Record<string, never>;

export interface CPhysicalGoods_CheckInventoryAvailableByPackage_Request {
  packageid?: number;
  country_code?: string;
}

export interface CPhysicalGoods_CheckInventoryAvailableByPackage_Response {
  inventory_available?: boolean;
  high_pending_orders?: boolean;
}

export interface CPlayer_AcceptSSA_Request {
  agreement_type?: number;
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
  timestamp_updated?: number;
  parenthesize_nicknames?: boolean;
  text_filter_setting?: number;
  text_filter_ignore_friends?: boolean;
  text_filter_words_revision?: number;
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
  achievement_progress?: CPlayer_GetAchievementsProgress_Response_AchievementProgress[];
}

export interface CPlayer_GetAchievementsProgress_Response_AchievementProgress {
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
  quests?: CPlayer_GetCommunityBadgeProgress_Response_Quest[];
}

export interface CPlayer_GetCommunityBadgeProgress_Response_Quest {
  questid?: number;
  completed?: boolean;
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
  emoticons?: CPlayer_GetEmoticonList_Response_Emoticon[];
}

export interface CPlayer_GetEmoticonList_Response_Emoticon {
  name?: string;
  count?: number;
  time_last_used?: number;
  use_count?: number;
  time_received?: number;
  appid?: number;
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
  your_info?: CPlayer_GetFriendsGameplayInfo_Response_OwnGameplayInfo;
  in_game?: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo[];
  played_recently?: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo[];
  played_ever?: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo[];
  owns?: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo[];
  in_wishlist?: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo[];
}

export interface CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo {
  steamid?: bigint;
  minutes_played?: number;
  minutes_played_forever?: number;
}

export interface CPlayer_GetFriendsGameplayInfo_Response_OwnGameplayInfo {
  steamid?: bigint;
  minutes_played?: number;
  minutes_played_forever?: number;
  in_wishlist?: boolean;
  owned?: boolean;
}

export interface CPlayer_GetGameAchievements_Request {
  appid?: number;
  language?: string;
  hash_only?: boolean;
}

export interface CPlayer_GetGameAchievements_Response {
  achievements?: CPlayer_GetGameAchievements_Response_Achievement[];
  schema_version?: number;
  groups?: CPlayer_GetGameAchievements_Response_Group[];
  schema_hash?: number;
}

export interface CPlayer_GetGameAchievements_Response_Achievement {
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
  progress_type?: number;
  min_progress_float?: number;
  max_progress_float?: number;
}

export interface CPlayer_GetGameAchievements_Response_Group {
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

export interface CPlayer_GetGameBadgeLevels_Request {
  appid?: number;
}

export interface CPlayer_GetGameBadgeLevels_Response {
  player_level?: number;
  badges?: CPlayer_GetGameBadgeLevels_Response_Badge[];
}

export interface CPlayer_GetGameBadgeLevels_Response_Badge {
  level?: number;
  series?: number;
  border_color?: number;
}

export interface CPlayer_GetGamesWithAchievementProgress_Request {
  steamid?: bigint;
  skip_unvetted_apps?: boolean;
  language?: string;
  include_groups_without_progress?: boolean;
  appids?: number[];
}

export interface CPlayer_GetGamesWithAchievementProgress_Response {
  groups?: CPlayer_GetGamesWithAchievementProgress_Response_GroupProgress[];
}

export interface CPlayer_GetGamesWithAchievementProgress_Response_GroupProgress {
  appid?: number;
  groupid?: number;
  dlcappid?: number;
  localized_name?: string;
  completion_achievements?: number;
  completed_achievements?: number;
  is_achievable?: boolean;
  is_completed?: boolean;
  time_completed?: number;
}

export interface CPlayer_GetGlobalAchievementPercentages_Request {
  appid?: number;
}

export interface CPlayer_GetGlobalAchievementPercentages_Response {
  achievements?: CPlayer_GetGlobalAchievementPercentages_Response_Achievement[];
  groups?: CPlayer_GetGlobalAchievementPercentages_Response_Group[];
}

export interface CPlayer_GetGlobalAchievementPercentages_Response_Achievement {
  internal_key?: number;
  player_percent_unlocked?: number;
}

export interface CPlayer_GetGlobalAchievementPercentages_Response_Group {
  groupid?: number;
  player_percent_completed?: number;
}

export interface CPlayer_GetLastPlayedTimes_Request {
  min_last_played?: number;
}

export interface CPlayer_GetLastPlayedTimes_Response {
  games?: CPlayer_GetLastPlayedTimes_Response_Game[];
}

export interface CPlayer_GetLastPlayedTimes_Response_Game {
  appid?: number;
  last_playtime?: number;
  playtime_2weeks?: number;
  playtime_forever?: number;
  first_playtime?: number;
  playtime_windows_forever?: number;
  playtime_mac_forever?: number;
  playtime_linux_forever?: number;
  first_windows_playtime?: number;
  first_mac_playtime?: number;
  first_linux_playtime?: number;
  last_windows_playtime?: number;
  last_mac_playtime?: number;
  last_linux_playtime?: number;
  playtime_disconnected?: number;
  playtime_deck_forever?: number;
  first_deck_playtime?: number;
  last_deck_playtime?: number;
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
  favorite_badge?: CPlayer_GetMiniprofileData_Response_FavoriteBadge;
  playtime?: CPlayer_GetMiniprofileData_Response_Playtime;
  in_game?: CPlayer_GetMiniprofileData_Response_InGame;
  mini_profile_background?: ProfileItem;
  avatar_frame?: ProfileItem;
  animated_avatar?: ProfileItem;
  golden_profile_appid?: number;
}

export interface CPlayer_GetMiniprofileData_Response_FavoriteBadge {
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

export interface CPlayer_GetMiniprofileData_Response_InGame {
  is_non_steam?: boolean;
  name?: string;
  appid?: number;
  rich_presence?: CPlayer_GetMiniprofileData_Response_RichPresenceKey[];
  os_type?: number;
  gaming_device_type?: number;
  device_name?: string;
}

export interface CPlayer_GetMiniprofileData_Response_Playtime {
  playtime_2weeks?: number;
  playtime_forever?: number;
}

export interface CPlayer_GetMiniprofileData_Response_RichPresenceKey {
  key?: string;
  value?: string;
}

export type CPlayer_GetMutualFriendsForIncomingInvites_Request = Record<string, never>;

export interface CPlayer_GetMutualFriendsForIncomingInvites_Response {
  incoming_invite_mutual_friends_lists?: CPlayer_IncomingInviteMutualFriendList[];
}

export interface CPlayer_GetNewSteamAnnouncementState_Request {
  language?: number;
}

export interface CPlayer_GetNewSteamAnnouncementState_Response {
  state?: number;
  announcement_headline?: string;
  announcement_url?: string;
  time_posted?: number;
  announcement_gid?: bigint;
}

export type CPlayer_GetNicknameList_Request = Record<string, never>;

export interface CPlayer_GetNicknameList_Response {
  nicknames?: CPlayer_GetNicknameList_Response_PlayerNickname[];
}

export interface CPlayer_GetNicknameList_Response_PlayerNickname {
  accountid?: number;
  nickname?: string;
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
  games?: CPlayer_GetOwnedGames_Response_Game[];
}

export interface CPlayer_GetOwnedGames_Response_Game {
  appid?: number;
  name?: string;
  playtime_2weeks?: number;
  playtime_forever?: number;
  img_icon_url?: string;
  has_community_visible_stats?: boolean;
  playtime_windows_forever?: number;
  playtime_mac_forever?: number;
  playtime_linux_forever?: number;
  rtime_last_played?: number;
  capsule_filename?: string;
  sort_as?: string;
  has_workshop?: boolean;
  has_market?: boolean;
  has_dlc?: boolean;
  has_leaderboards?: boolean;
  content_descriptorids?: number[];
  playtime_disconnected?: number;
  playtime_deck_forever?: number;
  family_shared?: boolean;
}

export type CPlayer_GetPerFriendPreferences_Request = Record<string, never>;

export interface CPlayer_GetPerFriendPreferences_Response {
  preferences?: PerFriendPreferences[];
}

export interface CPlayer_GetPlayerLinkDetails_Request {
  steamids?: bigint[];
}

export interface CPlayer_GetPlayerLinkDetails_Response {
  accounts?: CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails[];
}

export interface CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails {
  public_data?: CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPublicData;
  private_data?: CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPrivateData;
}

export interface CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPrivateData {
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

export interface CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPublicData {
  steamid?: bigint;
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
  purchased_customizations?: CPlayer_GetProfileCustomization_Response_PurchasedCustomization[];
  profile_preferences?: ProfilePreferences;
}

export interface CPlayer_GetProfileCustomization_Response_PurchasedCustomization {
  purchaseid?: bigint;
  customization_type?: number;
  level?: number;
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
  filters?: number[];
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
  purchased_customizations?: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_PurchasedCustomization[];
  upgraded_customizations?: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_UpgradedCustomization[];
}

export interface CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_PurchasedCustomization {
  customization_type?: number;
  count?: number;
}

export interface CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_UpgradedCustomization {
  customization_type?: number;
  level?: number;
}

export interface CPlayer_GetPurchasedProfileCustomizations_Request {
  steamid?: bigint;
}

export interface CPlayer_GetPurchasedProfileCustomizations_Response {
  purchased_customizations?: CPlayer_GetPurchasedProfileCustomizations_Response_PurchasedCustomization[];
}

export interface CPlayer_GetPurchasedProfileCustomizations_Response_PurchasedCustomization {
  purchaseid?: bigint;
  customization_type?: number;
}

export interface CPlayer_GetRecentPlaytimeSessionsForChild_Request {
  steamid?: bigint;
}

export interface CPlayer_GetRecentPlaytimeSessionsForChild_Response {
  sessions?: CPlayer_GetRecentPlaytimeSessionsForChild_Response_PlaytimeSession[];
}

export interface CPlayer_GetRecentPlaytimeSessionsForChild_Response_PlaytimeSession {
  time_start?: number;
  time_end?: number;
  appid?: number;
  device_type?: number;
  disconnected?: boolean;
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
  games?: CPlayer_GetTopAchievementsForGames_Response_Game[];
}

export interface CPlayer_GetTopAchievementsForGames_Response_Achievement {
  statid?: number;
  bit?: number;
  name?: string;
  desc?: string;
  icon?: string;
  icon_gray?: string;
  hidden?: boolean;
  player_percent_unlocked?: string;
}

export interface CPlayer_GetTopAchievementsForGames_Response_Game {
  appid?: number;
  total_achievements?: number;
  achievements?: CPlayer_GetTopAchievementsForGames_Response_Achievement[];
}

export interface CPlayer_GetUserAchievements_Request {
  steamid?: bigint;
  appid?: number;
}

export interface CPlayer_GetUserAchievements_Response {
  achievements?: CPlayer_GetUserAchievements_Response_Achievement[];
  schema_version?: number;
  schema_hash?: number;
  groups?: CPlayer_GetUserAchievements_Response_Group[];
}

export interface CPlayer_GetUserAchievements_Response_Achievement {
  internal_key?: number;
  unlocked?: boolean;
  unlock_time?: number;
  progress_int?: number;
  progress_float?: number;
}

export interface CPlayer_GetUserAchievements_Response_Group {
  groupid?: number;
  is_achievable?: boolean;
  completed_achievements?: number;
  is_completed?: boolean;
  time_completed?: number;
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
  stats?: CPlayer_GetUserStats_Response_Stats[];
  crc_schema?: number;
}

export interface CPlayer_GetUserStats_Response_Stats {
  stat_id?: number;
  stat_value?: number;
  unlock_times?: CPlayer_GetUserStats_Response_Unlock_Time[];
}

export interface CPlayer_GetUserStats_Response_Unlock_Time {
  achievement_bit?: number;
  unlock_time?: number;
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
  games?: CPlayer_GetLastPlayedTimes_Response_Game[];
}

export interface CPlayer_NewSteamAnnouncementState_Notification {
  state?: number;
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
  play_sessions?: CPlayer_RecordDisconnectedPlaytime_Request_PlayHistory[];
}

export interface CPlayer_RecordDisconnectedPlaytime_Request_PlayHistory {
  appid?: number;
  session_time_start?: number;
  seconds?: number;
  offline?: boolean;
  owner?: number;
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

export interface CPlaytest_GetInviteHistory_Request {
  limit?: number;
  time_before?: number;
}

export interface CPlaytest_GetInviteHistory_Response {
  invites?: CPlaytest_GetInviteHistory_Response_Invite[];
}

export interface CPlaytest_GetInviteHistory_Response_Invite {
  appid?: number;
  steamid_invited?: bigint;
  time_created?: number;
  app_name?: string;
}

export interface CPlaytest_GetInviteOptions_Request {
  appid?: number;
}

export interface CPlaytest_GetInviteOptions_Response {
  ineligible_friends?: number[];
}

export interface CPlaytest_GetInvites_Request {
  invite_id?: bigint;
}

export interface CPlaytest_GetInvites_Response {
  invites?: CPlaytest_GetInvites_Response_Invite[];
}

export interface CPlaytest_GetInvites_Response_Invite {
  invite_id?: bigint;
  appid?: number;
  steamid_inviter?: bigint;
  status?: number;
  time_created?: number;
  app_name?: string;
}

export interface CPlaytest_GetUserStatus_Request {
  appid?: number;
}

export interface CPlaytest_GetUserStatus_Response {
  results?: CPlaytest_GetUserStatus_Response_AppStatus[];
}

export interface CPlaytest_GetUserStatus_Response_AppStatus {
  appid?: number;
  status?: number;
  invites_remaining?: number;
  time_joined?: number;
  packageid?: number;
  invites_sent?: number;
}

export interface CPlaytest_RequestInvite_Request {
  appid?: number;
  steamid?: bigint;
}

export interface CPlaytest_RequestInvite_Response {
  invites_remaining?: number;
  status?: number;
}

export interface CPlaytest_UpdateInvites_Request {
  invite_ids?: bigint[];
  status?: number;
}

export interface CPlaytest_UpdateInvites_Response {
  invites_updated?: number;
}

export interface CPlaytimeByNumbers {
  screenshots_shared?: number;
  gifts_sent?: number;
  loyalty_reactions?: number;
  written_reviews?: number;
  guides_submitted?: number;
  workshop_contributions?: number;
  badges_earned?: number;
  friends_added?: number;
  forum_posts?: number;
  workshop_subscriptions?: number;
  guide_subscribers?: number;
  workshop_subscribers?: number;
  games_played_pct?: number;
  achievements_pct?: number;
  game_streak_pct?: number;
  games_played_avg?: number;
  achievements_avg?: number;
  game_streak_avg?: number;
}

export interface CPlaytimeRanks {
  overall_rank?: number;
  vr_rank?: number;
  deck_rank?: number;
  controller_rank?: number;
  linux_rank?: number;
  mac_rank?: number;
  windows_rank?: number;
  steam_machine_rank?: number;
}

export interface CPlaytimeStats {
  total_playtime_seconds?: number;
  total_sessions?: number;
  vr_sessions?: number;
  deck_sessions?: number;
  controller_sessions?: number;
  linux_sessions?: number;
  macos_sessions?: number;
  windows_sessions?: number;
  total_playtime_percentagex100?: number;
  vr_playtime_percentagex100?: number;
  deck_playtime_percentagex100?: number;
  controller_playtime_percentagex100?: number;
  linux_playtime_percentagex100?: number;
  macos_playtime_percentagex100?: number;
  windows_playtime_percentagex100?: number;
  steam_machine_sessions?: number;
  steam_machine_playtime_percentagex100?: number;
}

export interface CPlaytimeStreak {
  longest_consecutive_days?: number;
  rtime_start?: number;
  streak_games?: CPlaytimeStreakGame[];
}

export interface CPlaytimeStreakGame {
  appid?: number;
}

export interface CPreviousYIRSummaryData {
  games_played?: number;
  unlocked_achievements?: number;
  longest_streak?: number;
}

export interface CPrivacySettings {
  privacy_state?: number;
  privacy_state_inventory?: number;
  privacy_state_gifts?: number;
  privacy_state_ownedgames?: number;
  privacy_state_playtime?: number;
  privacy_state_friendslist?: number;
}

export interface CProductImpressionsFromClient_Notification {
  impressions?: CProductImpressionsFromClient_Notification_Impression[];
}

export interface CProductImpressionsFromClient_Notification_Impression {
  type?: number;
  appid?: number;
  num_impressions?: number;
}

export interface CProductInfo_AddToMasterDiscount_Request {
  master_discountid?: number;
  packageid?: number;
}

export type CProductInfo_AddToMasterDiscount_Response = Record<string, never>;

export interface CProductInfo_AdminPackage {
  partners?: CProductInfo_AdminPackage_Partner[];
}

export interface CProductInfo_AdminPackage_Partner {
  name?: string;
  id?: number;
}

export interface CProductInfo_AdminPackage_Query {
  query_partner_names?: boolean;
  query_partnerids?: boolean;
}

export interface CProductInfo_AllPackagePriceProposal {
  packageid?: number;
  time?: number;
  state?: number;
}

export interface CProductInfo_Amount {
  currency_code?: number;
  amount?: bigint;
}

export interface CProductInfo_AppInfoSection_ClearCache_Request {
  appid?: number;
}

export type CProductInfo_AppInfoSection_ClearCache_Response = Record<string, never>;

export interface CProductInfo_AppInfoSection_Commit_Request {
  appid?: number;
  sectionid?: number;
  change_notes?: string;
}

export type CProductInfo_AppInfoSection_Commit_Response = Record<string, never>;

export interface CProductInfo_AppInfoSection_Get_Request {
  appid?: number;
  sectionid?: number;
  revision?: number;
}

export interface CProductInfo_AppInfoSection_Get_Response {
  appid?: number;
  sectionid?: number;
  revision?: number;
  section?: string;
  timestamp?: number;
  accountid?: number;
  is_committed?: boolean;
  change_notes?: string;
}

export interface CProductInfo_AppInfoSection_GetCommittedSections_Request {
  appid?: number;
}

export interface CProductInfo_AppInfoSection_GetCommittedSections_Response {
  appid?: number;
  sections?: CProductInfo_AppInfoSection_GetCommittedSections_Response_CommittedSections[];
}

export interface CProductInfo_AppInfoSection_GetCommittedSections_Response_CommittedSections {
  sectionid?: number;
  revision?: number;
  accountid?: number;
  timestamp?: number;
  change_notes?: string;
}

export interface CProductInfo_AppInfoSection_GetHasUncommittedChanges_Request {
  appid?: number;
  sectionid?: number;
}

export interface CProductInfo_AppInfoSection_GetHasUncommittedChanges_Response {
  has_uncommitted_changes?: boolean;
}

export interface CProductInfo_AppInfoSection_GetHistory_Request {
  appid?: number;
  sectionid?: number;
}

export interface CProductInfo_AppInfoSection_GetHistory_Response {
  appid?: number;
  history?: CProductInfo_AppInfoSection_GetHistory_Response_HistoryEntry[];
}

export interface CProductInfo_AppInfoSection_GetHistory_Response_HistoryEntry {
  sectionid?: number;
  revision?: number;
  accountid?: number;
  timestamp?: number;
  change_notes?: string;
}

export interface CProductInfo_AppInfoSection_GetUncommittedSections_Request {
  appid?: number;
}

export interface CProductInfo_AppInfoSection_GetUncommittedSections_Response {
  appid?: number;
  sections?: CProductInfo_AppInfoSection_GetUncommittedSections_Response_UncommittedSections[];
}

export interface CProductInfo_AppInfoSection_GetUncommittedSections_Response_UncommittedSections {
  sectionid?: number;
  revision?: number;
  accountid?: number;
  timestamp?: number;
}

export interface CProductInfo_AppInfoSection_Revert_Request {
  appid?: number;
  sectionid?: number;
}

export type CProductInfo_AppInfoSection_Revert_Response = Record<string, never>;

export interface CProductInfo_AppInfoSection_RevertUnchanged_Request {
  appid?: number;
}

export type CProductInfo_AppInfoSection_RevertUnchanged_Response = Record<string, never>;

export interface CProductInfo_AppInfoSection_Save_Request {
  appid?: number;
  sectionid?: number;
  section?: string;
}

export interface CProductInfo_AppInfoSection_Save_Response {
  revision?: number;
}

export interface CProductInfo_AppLaunchOptionUpdated_Notification {
  appid?: number;
}

export interface CProductInfo_ApplyApprovedPrices_Request {
  approved_proposals?: CProductInfo_ApplyApprovedPrices_Request_ApprovedProposal[];
}

export interface CProductInfo_ApplyApprovedPrices_Request_ApprovedProposal {
  packageid?: number;
  proposal_key?: bigint;
}

export interface CProductInfo_ApplyApprovedPrices_Response {
  error_msg?: string;
}

export interface CProductInfo_AppRetirementUpdated_Notification {
  appid?: number;
  retired?: boolean;
  time_retired?: number;
}

export interface CProductInfo_ApproveProposedPrices_Request {
  approved_proposals?: CProductInfo_ApproveProposedPrices_Request_ApprovedProposal[];
  approval_note?: string;
  apply_now?: boolean;
}

export interface CProductInfo_ApproveProposedPrices_Request_ApprovedProposal {
  packageid?: number;
  proposal_key?: bigint;
}

export interface CProductInfo_ApproveProposedPrices_Response {
  error_msg?: string;
}

export interface CProductInfo_CancelPackageDiscount_Request {
  packageid?: number;
  discountid?: number;
}

export type CProductInfo_CancelPackageDiscount_Response = Record<string, never>;

export interface CProductInfo_CancelProposedPrices_Request {
  packageid?: number[];
  reason_code?: string;
  email_message?: string;
}

export type CProductInfo_CancelProposedPrices_Response = Record<string, never>;

export interface CProductInfo_CddbPackage {
  packageid?: number;
  name?: string;
  appids?: number[];
  depotids?: number[];
  billing_type?: number;
  activation_code?: number;
  game_code?: number;
  game_code_description?: string;
  territory_code?: number;
  is_available?: boolean;
  is_overridden_by_sql?: boolean;
  extended_info?: string;
  current_revision?: number;
  last_revision?: number;
  last_modification_steamid?: bigint;
  last_modification_time?: number;
  appitems?: CProductInfo_CddbPackage_AppItemID[];
}

export interface CProductInfo_CddbPackage_AppItemID {
  appid?: number;
  itemid?: number;
  desc?: string;
}

export interface CProductInfo_CddbPackage_Query {
  query_package_name?: boolean;
  query_package_appids?: boolean;
  query_package_depotids?: boolean;
  query_info?: boolean;
  query_extended_info?: boolean;
}

export interface CProductInfo_CloneCommercialPackageFromRetail_Request {
  packageid?: number;
  name?: string;
}

export interface CProductInfo_CloneCommercialPackageFromRetail_Response {
  packageid?: number;
  error_msg?: string;
}

export interface CProductInfo_CommitAppInfoSectionValues_Request {
  appid?: number;
  sectionid?: number;
  values?: string;
  change_notes?: string;
}

export interface CProductInfo_CommitAppInfoSectionValues_Response {
  revision?: number;
}

export interface CProductInfo_CostInfo {
  base_amounts?: CProductInfo_Amount[];
  region_amounts?: CProductInfo_CostInfo_AmountByRegion[];
  country_amounts?: CProductInfo_CostInfo_AmountByCountryCode[];
}

export interface CProductInfo_CostInfo_AmountByCountryCode {
  country_code?: string;
  amount?: CProductInfo_Amount;
}

export interface CProductInfo_CostInfo_AmountByRegion {
  region?: string;
  amount?: CProductInfo_Amount;
}

export interface CProductInfo_CreateBundle_Request {
  details?: CBundleDetails;
}

export interface CProductInfo_CreateBundle_Response {
  bundleid?: number;
}

export interface CProductInfo_CreateOrUpdateMasterDiscount_Request {
  master_discountid?: number;
  percentage?: number;
  name?: string;
  discount_description?: string;
  packageids?: number[];
  required_packageids?: number[];
  mastersub_appid?: number;
}

export interface CProductInfo_CreateOrUpdateMasterDiscount_Response {
  master_discountid?: bigint;
}

export interface CProductInfo_CreatePackage_Request {
  package?: CProductInfo_CddbPackage;
}

export interface CProductInfo_CreatePackage_Response {
  packageid?: number;
  changenumber?: number;
}

export interface CProductInfo_CreatePackageDiscount_Request {
  packageid?: number;
}

export interface CProductInfo_CreatePackageDiscount_Response {
  discountid?: number;
}

export interface CProductInfo_CreateProposedPrices_Request {
  packages?: CProductInfo_PackagePriceProposal[];
}

export interface CProductInfo_CreateProposedPrices_Response {
  error_msg?: string;
}

export interface CProductInfo_CurrencyPrice {
  currency_code?: number;
  price?: bigint;
}

export interface CProductInfo_DiscountInfo {
  discountid?: number;
  packageid?: number;
  required_packageids?: number[];
  discount_name?: string;
  discount_description?: string;
  start_time?: number;
  end_time?: number;
  revision?: number;
  percentage?: number;
  discount_group?: string;
  discount_amounts?: CProductInfo_CostInfo;
  quantity?: number;
  master_discountid?: bigint;
  mastersub_appid?: number;
  flags?: number;
}

export interface CProductInfo_FindBundles_Request {
  packageids?: number[];
  appsids?: number[];
  all?: boolean;
}

export interface CProductInfo_FindBundles_Response {
  bundles?: CBundleDetails[];
}

export interface CProductInfo_GenerateAlternativePackagePricing_Request {
  pricing_method?: number;
  rt_date?: number;
}

export interface CProductInfo_GenerateAlternativePackagePricing_Response {
  alternative_package_pricing_id?: number;
}

export interface CProductInfo_GenerateAppId_Request {
  name?: string;
  range_size?: number;
}

export interface CProductInfo_GenerateAppId_Response {
  appid?: number;
}

export interface CProductInfo_GeneratePricingGuidelines_Request {
  recommended_pricing_id?: number;
}

export interface CProductInfo_GeneratePricingGuidelines_Response {
  result_recommended_pricing_id?: number;
}

export type CProductInfo_GetAllProposedPrices_Request = Record<string, never>;

export interface CProductInfo_GetAllProposedPrices_Response {
  packages?: CProductInfo_AllPackagePriceProposal[];
}

export interface CProductInfo_GetAppsInCollection_Request {
  collection_appid?: number;
  filters?: CProductInfo_GetAppsInCollection_Request_CollectionFilters[];
}

export interface CProductInfo_GetAppsInCollection_Request_CollectionFilters {
  filter_key?: string;
  filter_value?: string;
}

export interface CProductInfo_GetAppsInCollection_Response {
  appids?: number[];
}

export interface CProductInfo_GetBatchPackageLastPriceRaise_Request {
  packageid?: number[];
}

export interface CProductInfo_GetBatchPackageLastPriceRaise_Response {
  package_time_pairs?: CProductInfo_GetBatchPackageLastPriceRaise_Response_CPackageAndTime[];
}

export interface CProductInfo_GetBatchPackageLastPriceRaise_Response_CPackageAndTime {
  packageid?: number;
  time?: number;
}

export interface CProductInfo_GetBundleDetails_Request {
  bundleids?: number[];
}

export interface CProductInfo_GetBundleDetails_Response {
  bundles?: CBundleDetails[];
}

export interface CProductInfo_GetCddbPackages_Request {
  packageids?: number[];
  revisions?: number[];
}

export interface CProductInfo_GetCddbPackages_Response {
  packages?: CProductInfo_CddbPackage[];
  unknown_packageids?: number[];
  unretrieved_packages?: CProductInfo_GetCddbPackages_Response_UnretrievedPackage[];
}

export interface CProductInfo_GetCddbPackages_Response_UnretrievedPackage {
  packageid?: number;
  error?: string;
}

export interface CProductInfo_GetCostSetFromPriceGuideline_Request {
  price_category?: string;
}

export interface CProductInfo_GetCostSetFromPriceGuideline_Response {
  usd_price?: bigint;
  cost_set_id?: number;
}

export interface CProductInfo_GetCouponDefinition_Request {
  couponid?: number;
}

export interface CProductInfo_GetCouponDefinition_Response {
  couponid?: number;
  coupon_name?: string;
  archived?: boolean;
  has_unpublished_changes?: boolean;
  active?: CProductInfo_GetCouponDefinition_Response_CouponDefinition;
  in_progress?: CProductInfo_GetCouponDefinition_Response_CouponDefinition;
}

export interface CProductInfo_GetCouponDefinition_Response_CouponDefinition {
  keyvalues?: string;
  last_modified?: number;
  accountid?: number;
}

export interface CProductInfo_GetCouponDefinitionList_Request {
  archived_coupons?: boolean;
}

export interface CProductInfo_GetCouponDefinitionList_Response {
  coupons?: CProductInfo_GetCouponDefinition_Response[];
}

export interface CProductInfo_GetCurrencyCodeForCountry_Request {
  country_code?: string;
}

export interface CProductInfo_GetCurrencyCodeForCountry_Response {
  currency_code?: string;
}

export type CProductInfo_GetCurrentRecommendedPricingID_Request = Record<string, never>;

export interface CProductInfo_GetCurrentRecommendedPricingID_Response {
  recommended_pricing_id?: number;
}

export interface CProductInfo_GetMasterDiscountDetails_Request {
  master_discountid?: bigint;
}

export interface CProductInfo_GetMasterDiscountDetails_Response {
  discounts?: CProductInfo_DiscountInfo[];
  percentage?: number;
  name?: string;
  discount_description?: string;
  mastersub_appid?: number;
}

export interface CProductInfo_GetMaxCouponDiscount_Request {
  appid?: number;
}

export interface CProductInfo_GetMaxCouponDiscount_Response {
  max_discount?: number;
}

export interface CProductInfo_GetPackageDiscountsByIds_Request {
  discountids?: number[];
}

export interface CProductInfo_GetPackageDiscountsByIds_Response {
  discounts?: CProductInfo_DiscountInfo[];
}

export interface CProductInfo_GetPackageLastPriceRaise_Request {
  packageid?: number;
}

export interface CProductInfo_GetPackageLastPriceRaise_Response {
  time?: number;
}

export interface CProductInfo_GetPackagePrice_Request {
  packageid?: number;
}

export interface CProductInfo_GetPackagePrice_Response {
  current_prices?: CProductInfo_CostInfo;
}

export interface CProductInfo_GetPackagesAndUSDPriceForApps_Request {
  appids?: number[];
  partnerid?: number;
}

export interface CProductInfo_GetPackagesAndUSDPriceForApps_Response {
  apps_to_packages?: CProductInfo_GetPackagesAndUSDPriceForApps_Response_CAppToPackages[];
  packages_with_usd_price?: CProductInfo_GetPackagesAndUSDPriceForApps_Response_CPackageWithUSCents[];
}

export interface CProductInfo_GetPackagesAndUSDPriceForApps_Response_CAppToPackages {
  appid?: number;
  packageid?: number[];
}

export interface CProductInfo_GetPackagesAndUSDPriceForApps_Response_CPackageWithUSCents {
  packageid?: number;
  usd_cents?: bigint;
}

export interface CProductInfo_GetPackagesDiscounts_Request {
  packageids?: number[];
  exclude_expired?: boolean;
  include_costs?: boolean;
}

export interface CProductInfo_GetPackagesDiscounts_Response {
  discounts?: CProductInfo_DiscountInfo[];
}

export interface CProductInfo_GetPackagesDiscountsByTimeRange_Request {
  packageids?: number[];
  start_rtime?: number;
  end_rtime?: number;
}

export interface CProductInfo_GetPackagesDiscountsByTimeRange_Response {
  discounts?: CProductInfo_DiscountInfo[];
}

export type CProductInfo_GetPhysicalItemList_Request = Record<string, never>;

export interface CProductInfo_GetPhysicalItemList_Response {
  physical_items?: CProductInfo_GetPhysicalItemList_Response_PhysicalItem[];
}

export interface CProductInfo_GetPhysicalItemList_Response_PhysicalItem {
  physical_itemid?: number;
  item_description?: string;
}

export interface CProductInfo_GetPhysicalItems_Request {
  physical_itemids?: number[];
}

export interface CProductInfo_GetPhysicalItems_Response {
  physical_items?: CProductInfo_PhysicalItem[];
  unknown_physical_itemids?: number[];
}

export interface CProductInfo_GetPriceProposalHistory_Request {
  proposal_key?: bigint;
}

export interface CProductInfo_GetPriceProposalHistory_Response {
  prices?: CProductInfo_PackagePriceProposal[];
}

export interface CProductInfo_GetPricesForMultiplePackages_Request {
  packageids?: number[];
}

export interface CProductInfo_GetPricesForMultiplePackages_Response {
  package_prices?: CProductInfo_GetPricesForMultiplePackages_Response_PackagePrices[];
}

export interface CProductInfo_GetPricesForMultiplePackages_Response_PackagePrices {
  packageid?: number;
  current_costs?: CProductInfo_CostInfo;
}

export type CProductInfo_GetPricingGuidelinesFromDatabase_Request = Record<string, never>;

export interface CProductInfo_GetPricingGuidelinesFromDatabase_Response {
  price_points?: CProductInfo_PricePoint[];
}

export type CProductInfo_GetPricingGuidelinesSubmissionFloor_Request = Record<string, never>;

export interface CProductInfo_GetPricingGuidelinesSubmissionFloor_Response {
  lowest_base_price_points?: CProductInfo_PricePoint[];
  lowest_discount_price_points?: CProductInfo_PricePoint[];
}

export type CProductInfo_GetPricingGuidelinesVisibilityFloor_Request = Record<string, never>;

export interface CProductInfo_GetPricingGuidelinesVisibilityFloor_Response {
  lowest_base_price_points?: CProductInfo_PricePoint[];
  lowest_discount_price_points?: CProductInfo_PricePoint[];
}

export interface CProductInfo_GetPricingHistory_Request {
  packageid?: number[];
}

export interface CProductInfo_GetPricingHistory_Response {
  prices?: CProductInfo_PackagePriceProposal[];
}

export interface CProductInfo_GetPricingToolData_Request {
  publisherid?: number;
}

export interface CProductInfo_GetPricingToolData_Response {
  packages?: CProductInfo_GetPricingToolData_Response_Package[];
}

export interface CProductInfo_GetPricingToolData_Response_Package {
  packageid?: number;
  package_name?: string;
  appids?: number[];
  grouped_app_name?: string;
  contains_game?: boolean;
  contains_dlc?: boolean;
  released?: boolean;
}

export interface CProductInfo_GetProposedPrices_Request {
  filter?: CProductInfo_SearchForPackages_Filter;
  page?: number;
  count?: number;
  include_approved?: boolean;
}

export interface CProductInfo_GetProposedPrices_Response {
  packages?: CProductInfo_PackagePriceProposal[];
  total?: number;
}

export interface CProductInfo_ModifyBundle_Request {
  details?: CBundleDetails;
  commit_collaborative_change?: boolean;
}

export type CProductInfo_ModifyBundle_Response = Record<string, never>;

export interface CProductInfo_NotifyForceReloadAppsInSolr_Notification {
  appids?: number[];
}

export interface CProductInfo_Package {
  packageid?: number;
  cddb?: CProductInfo_CddbPackage;
  admin?: CProductInfo_AdminPackage;
  policies?: CProductInfo_PackagePolicies;
}

export interface CProductInfo_PackagePolicies {
  can_be_granted_from_third_party?: boolean;
  steamguard_restricted?: boolean;
  always_count_as_owned?: boolean;
  gifts_are_tradable?: boolean;
  requires_pre_approval?: number;
  allow_cross_region_trading_and_gifting?: boolean;
  ip_login_restrictions?: CProductInfo_PackagePolicies_IpLoginRestriction[];
  coupons_to_grant?: CProductInfo_PackagePolicies_CouponToGrant[];
  always_count_as_unowned?: boolean;
}

export interface CProductInfo_PackagePolicies_CouponToGrant {
  couponid?: number;
  count?: number;
  imported_from_coupon?: boolean;
}

export interface CProductInfo_PackagePolicies_IpLoginRestriction {
  ip_block_cidr?: string;
}

export interface CProductInfo_PackagePolicies_Query {
  query_simple_policies?: boolean;
  query_ip_login_restrictions?: boolean;
  query_coupon_grants?: boolean;
}

export interface CProductInfo_PackagePriceProposal {
  packageid?: number;
  proposed_prices?: CProductInfo_PriceProposal;
  notes?: string;
  account?: number;
  time?: number;
  state?: number;
  proposal_key?: bigint;
  partner_will_publish?: boolean;
  account_proposer?: number;
}

export interface CProductInfo_PhysicalItem {
  physical_itemid?: number;
  item_description?: string;
  value?: bigint;
  ecurrency_code?: number;
  retail_packageid?: number;
  weight_in_hundredths_of_pound?: number;
  ship_rmas_back_to_valve?: boolean;
  subsidized_bundled_shipping?: boolean;
  restrict_customer_rmas?: boolean;
  country_skus?: CProductInfo_PhysicalItem_CountrySKU[];
}

export interface CProductInfo_PhysicalItem_CountrySKU {
  country?: string;
  edistributor?: number;
  product_identifier?: string;
  release_state?: number;
  release_state_time?: number;
  order_process_time?: number;
  edistributor_bstock?: number;
  product_identifier_bstock?: string;
  shipping_costs?: CProductInfo_PhysicalItem_ShippingCost[];
  value?: bigint;
  value_ecurrency_code?: number;
}

export interface CProductInfo_PhysicalItem_ShippingCost {
  eshipping_method?: number;
  cost?: bigint;
  ecurrency_code?: number;
}

export interface CProductInfo_PricePoint {
  usd_price?: bigint;
  currency_prices?: CProductInfo_CurrencyPrice[];
  region_prices?: CProductInfo_RegionPrice[];
  convert_method?: number;
  rtime_convert_start?: number;
}

export interface CProductInfo_PriceProposal {
  base_amounts?: CProductInfo_PriceProposal_ProposedAmount[];
  region_amounts?: CProductInfo_PriceProposal_ProposedAmount[];
  country_amounts?: CProductInfo_PriceProposal_ProposedAmount[];
}

export interface CProductInfo_PriceProposal_ProposedAmount {
  name?: string;
  amount?: CProductInfo_Amount;
  approved?: boolean;
  account?: number;
  time?: number;
}

export interface CProductInfo_PublishCouponDefinition_Request {
  couponid?: number;
}

export type CProductInfo_PublishCouponDefinition_Response = Record<string, never>;

export interface CProductInfo_RegionPrice {
  region_code?: number;
  currency_code?: number;
  price?: bigint;
}

export interface CProductInfo_SaveCouponDefinition_Request {
  couponid?: number;
  keyvalues?: string;
  create_new_coupon?: boolean;
}

export interface CProductInfo_SaveCouponDefinition_Response {
  couponid?: number;
}

export interface CProductInfo_SearchForPackages_Filter {
  packageids?: number[];
  name_filters?: string[];
  partner_filters?: number[];
  start_index?: number;
  max_count?: number;
  contain_appordepotids?: number[];
}

export interface CProductInfo_SearchForPackages_Request {
  filter?: CProductInfo_SearchForPackages_Filter;
  cddb?: CProductInfo_CddbPackage_Query;
  admin?: CProductInfo_AdminPackage_Query;
  policies?: CProductInfo_PackagePolicies_Query;
}

export interface CProductInfo_SearchForPackages_Response {
  packages?: CProductInfo_Package[];
  unknown_packageids?: number[];
}

export interface CProductInfo_SetCddbPackages_Request {
  packages?: CProductInfo_CddbPackage[];
  create_packages_only?: boolean;
}

export interface CProductInfo_SetCddbPackages_Response {
  packages_set?: CProductInfo_SetCddbPackages_Response_PackageSet[];
  packages_not_set?: CProductInfo_SetCddbPackages_Response_PackageNotSet[];
  changenumber?: number;
}

export interface CProductInfo_SetCddbPackages_Response_PackageNotSet {
  packageid?: number;
  error?: string;
}

export interface CProductInfo_SetCddbPackages_Response_PackageSet {
  packageid?: number;
  revision?: number;
  last_modification_steamid?: bigint;
  last_modification_time?: number;
}

export interface CProductInfo_SetPackagePrice_Request {
  packageid?: number;
  current_prices?: CProductInfo_CostInfo;
  update_discounts?: boolean;
}

export interface CProductInfo_SetPackagePrice_Response {
  error_msg?: string;
}

export interface CProductInfo_SetPhysicalItem_Request {
  physical_item?: CProductInfo_PhysicalItem;
}

export interface CProductInfo_SetPhysicalItem_Response {
  physical_itemid?: number;
}

export interface CProductInfo_SetRichPresenceLocalization_Request {
  appid?: number;
  languages?: CProductInfo_SetRichPresenceLocalization_Request_LanguageSection[];
  steamid?: bigint;
}

export interface CProductInfo_SetRichPresenceLocalization_Request_LanguageSection {
  language?: string;
  tokens?: CProductInfo_SetRichPresenceLocalization_Request_Token[];
}

export interface CProductInfo_SetRichPresenceLocalization_Request_Token {
  token?: string;
  value?: string;
}

export type CProductInfo_SetRichPresenceLocalization_Response = Record<string, never>;

export interface CProductInfo_SetSteamChinaPartnerSiteToolsEnabled_Request {
  appid?: number;
  enable?: boolean;
}

export interface CProductInfo_SetSteamChinaPartnerSiteToolsEnabled_Response {
  clear_depot_cache?: boolean;
  china_dev_package_id?: number;
}

export type CProductInfo_UpdateAdditionalRevenueShareAppDetails_Notification = Record<
  string,
  never
>;

export type CProductInfo_UpdateAppsWithSpecialDLCCache_Notification = Record<string, never>;

export interface CProductInfo_UpdateCddbPackages_Request {
  packages?: CProductInfo_UpdateCddbPackages_Request_PackageData[];
  is_admin?: boolean;
}

export interface CProductInfo_UpdateCddbPackages_Request_PackageData {
  packageid?: number;
  name?: string;
  appids_to_add?: number[];
  appids_to_remove?: number[];
  depotids_to_add?: number[];
  depotids_to_remove?: number[];
  billing_type?: number;
  activation_code?: number;
  game_code?: number;
  game_code_description?: string;
  territory_code?: number;
  is_available?: boolean;
  extended_info?: string;
}

export type CProductInfo_UpdateCddbPackages_Response = Record<string, never>;

export interface CProductInfo_UpdateMultipleDiscounts_Request {
  discounts?: CProductInfo_DiscountInfo[];
}

export interface CProductInfo_UpdateMultipleDiscounts_Response {
  results?: CProductInfo_UpdateMultipleDiscounts_Response_UpdatedDiscountResult[];
}

export interface CProductInfo_UpdateMultipleDiscounts_Response_UpdatedDiscountResult {
  packageid?: number;
  discountid?: number;
  revision?: number;
  eresult?: number;
}

export interface CProductInfo_UpdatePackageDiscount_Request {
  discount?: CProductInfo_DiscountInfo;
}

export interface CProductInfo_UpdatePackageDiscount_Response {
  revision?: number;
  discountid?: number;
}

export interface CProductInfo_UpdateProposedPrices_Request {
  packages?: CProductInfo_PackagePriceProposal[];
}

export interface CProductInfo_UpdateProposedPrices_Response {
  error_msg?: string;
}

export type CProductInfo_UpdateStandaloneDLCCache_Notification = Record<string, never>;

export interface CProductInfo_WaitForEditsToGoLive_Request {
  changenumber_to_wait_for?: number;
  max_time_ms_to_wait?: number;
}

export interface CProductInfo_WaitForEditsToGoLive_Response {
  wait_successful?: boolean;
  changenumber_waited_on?: number;
}

export interface CPromoAssociation {
  type?: number;
  gid?: bigint;
  promotion_planid?: bigint;
}

export interface CPromotionEventInvitation {
  inviteid?: bigint;
  appid?: number;
  invite_account?: number;
  rtinvitetime?: number;
  rtexpiretime?: number;
  type?: number;
  accept_account?: number;
  rtaccepttime?: number;
  rtdatechosen?: number;
  discount_eventid?: number;
  packageid?: number;
  bundleid?: number;
  primary_partnerid?: number;
  deadlines?: CPromotionRequirements;
  notify_partner?: boolean;
  additional_email?: string[];
  promotion_id?: string;
  cancelled?: boolean;
  rtime32_cancel_time?: number;
  require_sale_page?: boolean;
  require_sale_page_type?: number;
  admin_notes?: string;
  partner_notes?: string;
}

export interface CPromotionEventInviteReceive {
  accountid?: number;
  partnerid?: number;
  email_address?: string;
}

export interface CPromotionEventInvites_AcceptInvite_Request {
  inviteid?: bigint;
  rtdatechosen?: number;
  discount_days?: number;
  discount_info?: string;
  skip_discount_event?: boolean;
}

export interface CPromotionEventInvites_AcceptInvite_Response {
  gid?: bigint;
}

export interface CPromotionEventInvites_CancelInvite_Request {
  inviteid?: bigint;
}

export type CPromotionEventInvites_CancelInvite_Response = Record<string, never>;

export interface CPromotionEventInvites_GetEmailTargets_Request {
  inviteid?: bigint;
}

export interface CPromotionEventInvites_GetEmailTargets_Response {
  targets?: CPromotionEventInviteReceive[];
  additional_email_address?: string[];
  valve_account_ids?: number[];
  operation_email?: string;
}

export interface CPromotionEventInvites_GetInvite_Request {
  inviteid?: bigint;
  appid?: number;
  packageid?: number;
  bundleid?: number;
  partnerid?: number;
  promotion_id?: string;
}

export interface CPromotionEventInvites_GetInvite_Response {
  invites?: CPromotionEventInvitation[];
}

export interface CPromotionEventInvites_ResendEmailInvite_Request {
  inviteid?: bigint;
  only_notify_additional_email?: boolean;
}

export type CPromotionEventInvites_ResendEmailInvite_Response = Record<string, never>;

export interface CPromotionEventInvites_SetInvite_Request {
  invite?: CPromotionEventInvitation;
  queue_email_to_send?: boolean;
}

export interface CPromotionEventInvites_SetInvite_Response {
  inviteid?: bigint;
}

export interface CPromotionNotificationResults {
  notification_id?: bigint;
  tracking_id?: bigint;
  email_address?: string;
  accountid?: number;
  status?: number;
  type?: number;
  rt_send_time?: number;
}

export interface CPromotionPlan {
  promotion_id?: bigint;
  admin_jsondata?: string;
  partner_jsondata?: string;
  input_jsondata?: string;
  rtime32_start_time?: number;
  rtime32_end_time?: number;
  partner_id?: number;
  input_access_key?: string;
  last_update_time?: number;
  partner_readonly_jsondata?: string;
  partner_writable_jsondata?: string;
  assets_readonly_jsondata?: string;
  assets_writable_jsondata?: string;
}

export interface CPromotionPlan_CreateSalePageForPromo_Request {
  clan_account_id?: number;
  clan_event_gid?: bigint;
  rtime_sale_start?: number;
  rtime_sale_end?: number;
  daily_deal_gid?: bigint;
  promotion_gid?: bigint;
  create_asset_request?: boolean;
  partner_id?: number;
  advertising_appid?: number;
}

export interface CPromotionPlan_CreateSalePageForPromo_Response {
  clan_account_id?: number;
  clan_event_gid?: bigint;
  daily_deal_gid?: bigint;
  promotion_gid?: bigint;
  asset_request_gid?: bigint;
  advertising_appid?: number;
}

export interface CPromotionPlan_GetPromotionPlanSalesDaily_Request {
  promotionids?: bigint[];
  partnerid?: number;
}

export interface CPromotionPlan_GetPromotionPlanSalesDaily_Response {
  sales?: CPromotionPlan_GetPromotionPlanSalesDaily_Response_PromotionSaleData[];
  partial_access?: boolean;
}

export interface CPromotionPlan_GetPromotionPlanSalesDaily_Response_DailyPromotionSales {
  rtime_date?: number;
  date?: string;
  summary_sales?: CPromotionPlan_SummarySaleResult;
}

export interface CPromotionPlan_GetPromotionPlanSalesDaily_Response_Product {
  appid?: number;
  packageid?: number;
  secondary_product_id?: number;
  summary_sales?: CPromotionPlan_SummarySaleResult;
  daily_promo_sales?: CPromotionPlan_GetPromotionPlanSalesDaily_Response_DailyPromotionSales[];
  package_billing_type?: number;
}

export interface CPromotionPlan_GetPromotionPlanSalesDaily_Response_PromotionSaleData {
  promotionid?: bigint;
  daily_promo_sales?: CPromotionPlan_GetPromotionPlanSalesDaily_Response_DailyPromotionSales[];
  summary_sales?: CPromotionPlan_SummarySaleResult;
  products?: CPromotionPlan_GetPromotionPlanSalesDaily_Response_Product[];
  products_missing_user_rights?: number;
}

export interface CPromotionPlan_SummarySaleResult {
  total_gross_sales_usdx100?: bigint;
  total_gross_returns_usdx100?: bigint;
  total_net_tax_usdx100?: bigint;
  steam_gross_sales_usdx100?: bigint;
  steam_gross_returns_usdx100?: bigint;
  steam_net_tax_usdx100?: bigint;
  in_game_gross_sales_usdx100?: bigint;
  in_game_gross_returns_usdx100?: bigint;
  in_game_net_tax_usdx100?: bigint;
  total_net_sales_usdx100?: bigint;
  steam_net_sales_usdx100?: bigint;
  in_game_net_sales_usdx100?: bigint;
  steam_gross_units_sold?: bigint;
  steam_gross_units_returned?: bigint;
  gross_units_activated?: bigint;
}

export interface CPromotionPlanning_CreatePlan_Request {
  plan?: CPromotionPlan;
}

export interface CPromotionPlanning_CreatePlan_Response {
  promotion_id?: bigint;
  input_access_key?: string;
}

export interface CPromotionPlanning_DeletePlan_Request {
  promotion_id?: bigint;
}

export type CPromotionPlanning_DeletePlan_Response = Record<string, never>;

export interface CPromotionPlanning_GetAdvertisingAppsForPartner_Request {
  partner_id?: number;
}

export interface CPromotionPlanning_GetAdvertisingAppsForPartner_Response {
  advertising_apps?: CPromotionPlanning_GetAdvertisingAppsForPartner_Response_advertising_app[];
}

export interface CPromotionPlanning_GetAdvertisingAppsForPartner_Response_advertising_app {
  appid?: number;
  app_name?: string;
  itemid?: number;
}

export type CPromotionPlanning_GetAllActivePlan_Request = Record<string, never>;

export interface CPromotionPlanning_GetAllActivePlan_Response {
  plan?: CPromotionPlan[];
}

export interface CPromotionPlanning_GetAllPlansForApps_Request {
  appids?: number[];
  exclude_sales?: boolean;
  exclude_direct_featuring?: boolean;
}

export interface CPromotionPlanning_GetAllPlansForApps_Response {
  plans?: CPromotionPlan[];
  apps_included_in_sales?: CPromotionPlanning_GetAllPlansForApps_Response_CAppIncludedInSales[];
}

export interface CPromotionPlanning_GetAllPlansForApps_Response_CAppIncludedInSales {
  appids?: number[];
  clan_event_gid?: bigint;
}

export interface CPromotionPlanning_GetPlan_Request {
  promotion_id?: bigint;
}

export interface CPromotionPlanning_GetPlan_Response {
  plan?: CPromotionPlan;
}

export interface CPromotionPlanning_GetPlanByAssociationID_Request {
  requested?: CPromoAssociation[];
}

export interface CPromotionPlanning_GetPlanByAssociationID_Response {
  matching?: CPromoAssociation[];
  plans?: CPromotionPlan[];
}

export interface CPromotionPlanning_GetPlanByInputAccessKey_Request {
  input_access_key?: string;
}

export interface CPromotionPlanning_GetPlanByInputAccessKey_Response {
  plan?: CPromotionPlan;
}

export interface CPromotionPlanning_GetPlanCompletedInDateRange_Request {
  oldest_rtime?: number;
  newest_rtime?: number;
  promotion_types?: string[];
}

export interface CPromotionPlanning_GetPlanCompletedInDateRange_Response {
  plans?: CPromotionPlan[];
}

export interface CPromotionPlanning_GetPlansUpdatedSince_Request {
  rtime?: number;
  upto_rtime?: number;
}

export interface CPromotionPlanning_GetPlansUpdatedSince_Response {
  plans?: CPromotionPlan[];
  deleted_plan_ids?: bigint[];
}

export interface CPromotionPlanning_GetPromotionPlanForSalePages_Request {
  request_list?: CPromotionPlanning_GetPromotionPlanForSalePages_Request_CSalePage[];
}

export interface CPromotionPlanning_GetPromotionPlanForSalePages_Request_CSalePage {
  clan_account_id?: number;
  gid_clan_event?: bigint;
}

export interface CPromotionPlanning_GetPromotionPlanForSalePages_Response {
  plans?: CPromotionPlan[];
}

export interface CPromotionPlanning_GetSalePageCandidatesForPromo_Request {
  account_id?: number;
  include_published?: boolean;
}

export interface CPromotionPlanning_GetSalePageCandidatesForPromo_Response {
  clans?: CPromotionPlanning_GetSalePageCandidatesForPromo_Response_clan[];
}

export interface CPromotionPlanning_GetSalePageCandidatesForPromo_Response_clan {
  clan_account_id?: number;
  clan_name?: string;
  is_creator_home?: boolean;
  sale_pages?: CPromotionPlanning_GetSalePageCandidatesForPromo_Response_salepage[];
}

export interface CPromotionPlanning_GetSalePageCandidatesForPromo_Response_salepage {
  clan_account_id?: number;
  gid_clan_event?: bigint;
  name?: string;
  published?: boolean;
  start_time?: number;
  end_time?: number;
  external_sale_event_type?: number;
}

export interface CPromotionPlanning_GetSentNotification_Request {
  promotion_id?: bigint;
  notification_id?: bigint;
}

export interface CPromotionPlanning_GetSentNotification_Response {
  results?: CPromotionNotificationResults[];
}

export interface CPromotionPlanning_GetUpcomingScheduledDiscounts_Request {
  rtstart?: number;
  rtend?: number;
  include_packages?: boolean;
  filter_modified_sales_rank?: boolean;
}

export interface CPromotionPlanning_GetUpcomingScheduledDiscounts_Response {
  package_details?: CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingPackageDiscountInfo[];
  app_details?: CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingAppDiscountInfo[];
}

export interface CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingAppDiscountInfo {
  appid?: number;
  cheapest_package_id?: number;
  cheapest_discount_id?: number;
  cheapest_discount_name?: string;
  package_original_price_usd?: number;
  discounted_price_usd?: number;
  discount_percentage?: number;
  rtime_discount_start?: number;
  rtime_discount_end?: number;
  num_discounted_packages?: number;
  modified_sales_rank?: number;
}

export interface CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingPackageDiscountInfo {
  package_id?: number;
  discount_id?: number;
  discount_name?: string;
  discount_percentage?: number;
  original_price_usd?: number;
  discount_price_usd?: number;
  rtime_discount_start?: number;
  rtime_discount_end?: number;
}

export interface CPromotionPlanning_MarkLocalizationAssetComplete_Request {
  promotion_id?: bigint;
  value?: boolean;
}

export type CPromotionPlanning_MarkLocalizationAssetComplete_Response = Record<string, never>;

export interface CPromotionPlanning_ResendNotification_Request {
  promotion_id?: bigint;
  notification_id?: bigint;
}

export type CPromotionPlanning_ResendNotification_Response = Record<string, never>;

export interface CPromotionPlanning_SearchPlan_Request {
  token?: string;
}

export interface CPromotionPlanning_SearchPlan_Response {
  plan?: CPromotionPlan[];
}

export interface CPromotionPlanning_SendNotification_Request {
  promotion_id?: bigint;
  notification_type?: number;
  only_explicit_email_addresses?: boolean;
}

export type CPromotionPlanning_SendNotification_Response = Record<string, never>;

export interface CPromotionPlanning_SetPromotionEmailTarget_Request {
  promotion_id?: bigint;
  add?: boolean;
  email_address?: string;
}

export type CPromotionPlanning_SetPromotionEmailTarget_Response = Record<string, never>;

export interface CPromotionPlanning_UpdatePlan_Request {
  plan?: CPromotionPlan;
  promotion_id?: bigint;
}

export type CPromotionPlanning_UpdatePlan_Response = Record<string, never>;

export interface CPromotionRequirements {
  spotlight_due_date?: number;
  marketing_message_due_date?: number;
  discount_event_due_date?: number;
}

export interface CPromotionStats_GetOptInDemoStats_Request {
  opt_in_name?: string;
  partner_id?: number;
}

export interface CPromotionStats_GetOptInDemoStats_Response {
  stats?: CPromotionStats_GetOptInDemoStats_Response_PerAppStats[];
  appid_without_permissions?: number[];
}

export interface CPromotionStats_GetOptInDemoStats_Response_PerAppStats {
  appid?: number;
  demo_appid?: number;
  rt_start_time?: number;
  rt_end_time?: number;
  demo_player_count?: number;
  wishlist_count?: number;
  player_wishlist_count?: number;
  rt_last_update_time?: number;
  fest_page_views?: number;
  fest_period_page_views?: number;
}

export interface CPublishedFile_AcquitPublishedFile_Request {
  publishedfileid?: bigint;
  resolved_by_automation?: number;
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
  files?: CPublishedFile_AreFilesInSubscriptionList_Response_InList[];
}

export interface CPublishedFile_AreFilesInSubscriptionList_Response_InList {
  publishedfileid?: bigint;
  inlist?: boolean;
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
  revisions?: CPublishedFile_FileSubscribed_Notification_RevisionData[];
  revision?: number;
}

export interface CPublishedFile_FileSubscribed_Notification_RevisionData {
  revision?: number;
  file_hcontent?: bigint;
  rtime_updated?: number;
  game_branch_min?: string;
  game_branch_max?: string;
}

export interface CPublishedFile_FileUnsubscribed_Notification {
  published_file_id?: bigint;
  app_id?: number;
}

export interface CPublishedFile_GetAppRelationships_Request {
  publishedfileid?: bigint;
}

export interface CPublishedFile_GetAppRelationships_Response {
  app_relationships?: CPublishedFile_GetAppRelationships_Response_AppRelationship[];
}

export interface CPublishedFile_GetAppRelationships_Response_AppRelationship {
  appid?: number;
  relationship?: number;
}

export interface CPublishedFile_GetAppRelationshipsBatched_Request {
  publishedfileids?: bigint[];
  filter_relationship?: number;
}

export interface CPublishedFile_GetAppRelationshipsBatched_Response {
  relationships?: CPublishedFile_GetAppRelationshipsBatched_Response_PublishedFileAppRelationship[];
}

export interface CPublishedFile_GetAppRelationshipsBatched_Response_AppRelationship {
  appid?: number;
  relationship?: number;
}

export interface CPublishedFile_GetAppRelationshipsBatched_Response_PublishedFileAppRelationship {
  publishedfileid?: bigint;
  result?: number;
  app_relationships?: CPublishedFile_GetAppRelationshipsBatched_Response_AppRelationship[];
}

export interface CPublishedFile_GetChangeHistory_Request {
  publishedfileid?: bigint;
  total_only?: boolean;
  startindex?: number;
  count?: number;
  language?: number;
}

export interface CPublishedFile_GetChangeHistory_Response {
  changes?: CPublishedFile_GetChangeHistory_Response_ChangeLog[];
  total?: number;
}

export interface CPublishedFile_GetChangeHistory_Response_ChangeLog {
  timestamp?: number;
  change_description?: string;
  language?: number;
  saved_snapshot?: boolean;
  snapshot_game_branch_min?: string;
  snapshot_game_branch_max?: string;
  manifest_id?: bigint;
  accountid?: number;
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
  content_descriptors?: CPublishedFile_GetContentDescriptors_Response_ContentDescriptor[];
}

export interface CPublishedFile_GetContentDescriptors_Response_ContentDescriptor {
  descriptorid?: number;
  accountid?: number;
  timestamp?: number;
  moderator_set?: boolean;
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
  desired_revision?: number;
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
  desired_revision?: number;
  include_legacy_items?: boolean;
}

export interface CPublishedFile_GetItemChanges_Response {
  update_time?: number;
  workshop_items?: CPublishedFile_GetItemChanges_Response_WorkshopItemInfo[];
  banned_items?: bigint[];
}

export interface CPublishedFile_GetItemChanges_Response_WorkshopItemInfo {
  published_file_id?: bigint;
  time_updated?: number;
  manifest_id?: bigint;
  author_snapshots?: PublishedFileAuthorSnapshot[];
  flags?: number;
}

export interface CPublishedFile_GetItemInfo_Request {
  appid?: number;
  last_time_updated?: number;
  workshop_items?: CPublishedFile_GetItemInfo_Request_WorkshopItem[];
  desired_revision?: number;
  full_reconcile?: boolean;
}

export interface CPublishedFile_GetItemInfo_Request_WorkshopItem {
  published_file_id?: bigint;
  time_updated?: number;
  desired_revision?: number;
}

export interface CPublishedFile_GetItemInfo_Response {
  update_time?: number;
  workshop_items?: CPublishedFile_GetItemInfo_Response_WorkshopItemInfo[];
  private_items?: bigint[];
  banned_items?: bigint[];
}

export interface CPublishedFile_GetItemInfo_Response_WorkshopItemInfo {
  published_file_id?: bigint;
  time_updated?: number;
  manifest_id?: bigint;
  flags?: number;
  revision?: number;
  author_snapshots?: PublishedFileAuthorSnapshot[];
}

export interface CPublishedFile_GetSubSectionData_Request {
  publishedfileid?: bigint;
  for_table_of_contents?: boolean;
  specific_sectionid?: bigint;
  desired_revision?: number;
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
  filetype?: number;
  creator_appid?: number;
  match_cloud_filename?: string;
  totalonly?: boolean;
  ids_only?: boolean;
  return_vote_data?: boolean;
  return_tags?: boolean;
  return_kv_tags?: boolean;
  return_previews?: boolean;
  return_children?: boolean;
  return_short_description?: boolean;
  startindex_override?: number;
  return_for_sale_data?: boolean;
  cache_max_age_seconds?: number;
  return_metadata?: boolean;
  language?: number;
  required_kv_tags?: CPublishedFile_GetUserFiles_Request_KVTag[];
  return_playtime_stats?: number;
  strip_description_bbcode?: boolean;
  desired_revision?: number;
  taggroups?: CPublishedFile_GetUserFiles_Request_TagGroup[];
  return_reactions?: boolean;
  return_apps?: boolean;
  excluded_content_descriptors?: number[];
  admin_query?: boolean;
  date_range_created?: CPublishedFile_GetUserFiles_Request_DateRange;
  date_range_updated?: CPublishedFile_GetUserFiles_Request_DateRange;
  excluded_apps_with_content_descriptors?: number[];
}

export interface CPublishedFile_GetUserFiles_Request_DateRange {
  timestamp_start?: number;
  timestamp_end?: number;
}

export interface CPublishedFile_GetUserFiles_Request_KVTag {
  key?: string;
  value?: string;
}

export interface CPublishedFile_GetUserFiles_Request_TagGroup {
  tags?: string[];
}

export interface CPublishedFile_GetUserFiles_Response {
  total?: number;
  startindex?: number;
  publishedfiledetails?: PublishedFileDetails[];
  apps?: CPublishedFile_GetUserFiles_Response_App[];
}

export interface CPublishedFile_GetUserFiles_Response_App {
  appid?: number;
  name?: string;
  shortcutid?: number;
  private?: boolean;
}

export interface CPublishedFile_GetUserVoteSummary_Request {
  publishedfileids?: bigint[];
}

export interface CPublishedFile_GetUserVoteSummary_Response {
  summaries?: CPublishedFile_GetUserVoteSummary_Response_VoteSummary[];
}

export interface CPublishedFile_GetUserVoteSummary_Response_VoteSummary {
  publishedfileid?: bigint;
  vote_for?: boolean;
  vote_against?: boolean;
  reported?: boolean;
  vote_later?: boolean;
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
  totalonly?: boolean;
  return_vote_data?: boolean;
  return_tags?: boolean;
  return_kv_tags?: boolean;
  return_previews?: boolean;
  return_children?: boolean;
  return_short_description?: boolean;
  return_for_sale_data?: boolean;
  cache_max_age_seconds?: number;
  return_metadata?: boolean;
  language?: number;
  required_kv_tags?: CPublishedFile_QueryFiles_Request_KVTag[];
  ids_only?: boolean;
  return_playtime_stats?: number;
  return_details?: boolean;
  strip_description_bbcode?: boolean;
  cursor?: string;
  desired_revision?: number;
  taggroups?: CPublishedFile_QueryFiles_Request_TagGroup[];
  return_reactions?: boolean;
  date_range_created?: CPublishedFile_QueryFiles_Request_DateRange;
  date_range_updated?: CPublishedFile_QueryFiles_Request_DateRange;
  excluded_content_descriptors?: number[];
  admin_query?: boolean;
  special_filter?: number;
  appids_required_for_use?: number[];
  search_text_target?: number;
  excluded_appids_required_for_use?: number[];
}

export interface CPublishedFile_QueryFiles_Request_DateRange {
  timestamp_start?: number;
  timestamp_end?: number;
}

export interface CPublishedFile_QueryFiles_Request_KVTag {
  key?: string;
  value?: string;
}

export interface CPublishedFile_QueryFiles_Request_TagGroup {
  tags?: string[];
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
  desired_revision?: number;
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
  reason?: number;
  note?: string;
  resolved_by_automation?: number;
  sanctions?: CPublishedFile_SanctionPublishedFile_Request_Sanction[];
}

export interface CPublishedFile_SanctionPublishedFile_Request_Sanction {
  sanction?: number;
  days?: number;
  escalate_to?: number;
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
  controller_config_usage?: CPublishedFile_SetPlaytimeForControllerConfigs_Request_ControllerConfigUsage[];
}

export interface CPublishedFile_SetPlaytimeForControllerConfigs_Request_ControllerConfigUsage {
  publishedfileid?: bigint;
  seconds_active?: number;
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
  descriptors_to_add?: number[];
  descriptors_to_remove?: number[];
}

export interface CPublishedFile_UpdateContentDescriptors_Response {
  timestamp_updated?: number;
}

export interface CPublishedFile_Vote_Request {
  publishedfileid?: bigint;
  vote_up?: boolean;
}

export type CPublishedFile_Vote_Response = Record<string, never>;

export interface CPublishedFileCommerce_ChangeForSaleStatus_Request {
  publishedfileid?: bigint;
  estatus?: number;
  from_periodic_job?: boolean;
}

export interface CPublishedFileCommerce_ChangeForSaleStatus_Response {
  publishedfileid?: bigint;
}

export interface CPublishedFileCommerce_GetForSaleData_Request {
  publishedfileid?: bigint;
}

export interface CPublishedFileCommerce_GetForSaleData_Response {
  is_for_sale?: boolean;
  price_category?: number;
  itemid?: number;
  inventory_desc?: string;
  estatus?: number;
  time_submitted?: number;
  time_approved?: number;
  time_price_changed?: number;
  num_purchases?: number;
  num_refunds?: number;
  price_category_floor?: number;
  price_is_pay_what_you_want?: boolean;
  discount_percentage?: number;
}

export interface CPublishedFileCommerce_NotifyPurchaseActivity_Request {
  publishedfileid?: bigint;
  steamid?: bigint;
  was_purchased?: boolean;
  refund_reason?: number;
  transactionid?: bigint;
}

export type CPublishedFileCommerce_NotifyPurchaseActivity_Response = Record<string, never>;

export interface CPublishedFileCommerce_SetBundleForSaleData_Request {
  publishedfileid?: bigint;
  discount_percentage?: number;
  inventory_desc?: string;
  estatus?: number;
}

export type CPublishedFileCommerce_SetBundleForSaleData_Response = Record<string, never>;

export interface CPublishedFileCommerce_SetForSaleData_Request {
  publishedfileid?: bigint;
  price_category?: number;
  inventory_desc?: string;
  price_category_floor?: number;
  price_is_pay_what_you_want?: boolean;
  inventory_name?: string;
}

export type CPublishedFileCommerce_SetForSaleData_Response = Record<string, never>;

export interface CPublishing_CreatePartnerAppOptInEmail_Request {
  opt_in_name?: string;
  targeting_flag?: bigint;
  settings_flag?: bigint;
  email_templates?: string;
  start_rtime?: number;
  end_rtime?: number;
}

export interface CPublishing_CreatePartnerAppOptInEmail_Response {
  email_def_id?: bigint;
}

export interface CPublishing_GetEstimatePartnerAppOptInEmail_Request {
  email_def_id?: bigint;
}

export interface CPublishing_GetEstimatePartnerAppOptInEmail_Response {
  stats?: CPartnerAppOptInEmailStats;
}

export interface CPublishing_GetOptInAppealsSummaryStats_Request {
  opt_in_names?: string[];
}

export interface CPublishing_GetOptInAppealsSummaryStats_Response {
  summary?: CPublishing_GetOptInAppealsSummaryStats_Response_CSummary[];
}

export interface CPublishing_GetOptInAppealsSummaryStats_Response_CSummary {
  opt_in_name?: string;
  open_appeals?: number;
  reject_appeals?: number;
  accepted_appeals?: number;
  appeal_account_id?: number;
}

export interface CPublishing_GetOptInEmailTracking_Request {
  email_def_id?: bigint;
}

export interface CPublishing_GetOptInEmailTracking_Response {
  email_def_id?: bigint;
  results?: CPartnerOptInEmailTracking[];
}

export interface CPublishing_GetOptInHistoryInternal_Request {
  opt_in_name?: string;
  start?: number;
  count?: number;
  include_json?: boolean;
}

export interface CPublishing_GetOptInHistoryInternal_Response {
  opt_ins?: COptInDef[];
}

export interface CPublishing_GetPartnerAppOptInEmailDefAndStats_Request {
  opt_in_name?: string;
}

export interface CPublishing_GetPartnerAppOptInEmailDefAndStats_Response {
  defs?: CPartnerAppOptInEmailDef[];
}

export interface CPublishing_GetPartnerAppOptInsIDs_Request {
  opt_in_name?: string;
}

export interface CPublishing_GetPartnerAppOptInsIDs_Response {
  opted_in_appids?: number[];
}

export interface CPublishing_GetPartnerPaidGivenPackageList_Request {
  packageids?: number[];
}

export interface CPublishing_GetPartnerPaidGivenPackageList_Response {
  paid?: CPublishing_GetPartnerPaidGivenPackageList_Response_CPackageAndPartnerPair[];
}

export interface CPublishing_GetPartnerPaidGivenPackageList_Response_CPackageAndPartnerPair {
  partnerid?: number;
  packageid?: number;
}

export interface CPublishing_GetSinglePartnerAppOptIns_Request {
  appid?: number;
  opt_in_name?: string;
}

export interface CPublishing_GetSinglePartnerAppOptIns_Response {
  data?: CPartnerAppOptInData[];
}

export interface CPublishing_SendPartnerAppOptInEmailAndWait_Request {
  email_def_id?: bigint;
  force_resend?: boolean;
}

export interface CPublishing_SendPartnerAppOptInEmailAndWait_Response {
  results?: CPartnerAppOptInEmailStats;
}

export interface CPublishing_SetFeaturingOnPartnerAppOptIn_Request {
  appids?: number[];
  additional_featuring?: boolean;
  opt_in_name?: string;
}

export interface CPublishing_SetFeaturingOnPartnerAppOptIn_Response {
  appids?: number[];
}

export interface CPublishing_TestFirePartnerAppOptInEmail_Request {
  email_def_id?: bigint;
  appid?: number;
  partnerid?: number;
  language_override?: number;
}

export type CPublishing_TestFirePartnerAppOptInEmail_Response = Record<string, never>;

export interface CPublishing_UpdatePartnerAppOptInEmail_Request {
  email_def_id?: bigint;
  targeting_flag?: bigint;
  settings_flag?: bigint;
  email_templates?: string;
  start_rtime?: number;
  end_rtime?: number;
  reviewed?: boolean;
}

export type CPublishing_UpdatePartnerAppOptInEmail_Response = Record<string, never>;

export interface CQueryCache_GetDocument_Request {
  cache?: number;
  key_parts?: string[];
  max_age_seconds?: number;
}

export interface CQueryCache_GetDocument_Response {
  data?: Buffer;
}

export interface CQueryCache_SetDocument_Notification {
  cache?: number;
  key_parts?: string[];
  data?: Buffer;
}

export interface CQuest_ActivateProfileModifierItem_Request {
  appid?: number;
  communityitemid?: bigint;
  activate?: boolean;
}

export type CQuest_ActivateProfileModifierItem_Response = Record<string, never>;

export interface CQuest_CommunityItem {
  communityitemid?: bigint;
  item_type?: number;
  appid?: number;
  owner?: number;
  attributes?: CQuest_CommunityItem_Attribute[];
  used?: boolean;
  owner_origin?: number;
  amount?: bigint;
}

export interface CQuest_CommunityItem_Attribute {
  attributeid?: number;
  value?: bigint;
}

export interface CQuest_GetCommunityInventory_Request {
  filter_appids?: number[];
}

export interface CQuest_GetCommunityInventory_Response {
  items?: CQuest_CommunityItem[];
}

export interface CQuest_GetCommunityItemDefinitions_Request {
  appid?: number;
  item_type?: number;
  language?: string;
  broadcast_channel_id?: bigint;
  keyvalues_as_json?: boolean;
}

export interface CQuest_GetCommunityItemDefinitions_Response {
  item_definitions?: CQuest_GetCommunityItemDefinitions_Response_ItemDefinition[];
}

export interface CQuest_GetCommunityItemDefinitions_Response_ItemDefinition {
  item_type?: number;
  appid?: number;
  item_name?: string;
  item_title?: string;
  item_description?: string;
  item_image_small?: string;
  item_image_large?: string;
  item_key_values?: string;
  item_series?: number;
  item_class?: number;
  editor_accountid?: number;
  active?: boolean;
  item_image_composed?: string;
  item_image_composed_foil?: string;
  deleted?: boolean;
  item_last_changed?: number;
  broadcast_channel_id?: bigint;
  item_movie_webm?: string;
  item_movie_mp4?: string;
  item_movie_webm_small?: string;
  item_movie_mp4_small?: string;
  item_internal_name?: string;
}

export interface CQuest_GetNumTradingCardsEarned_Request {
  timestamp_start?: number;
  timestamp_end?: number;
}

export interface CQuest_GetNumTradingCardsEarned_Response {
  num_trading_cards?: number;
}

export interface CQuest_SetVirtualItemRewardDefinition_Request {
  eventid?: number;
  itemsdefs?: CVirtualItemRewardDefinition[];
  action?: number;
}

export type CQuest_SetVirtualItemRewardDefinition_Response = Record<string, never>;

export interface CQuest_VirtualItemRewardDefinition_Request {
  eventid?: number;
  include_inactive?: boolean;
}

export interface CQuest_VirtualItemRewardDefinition_Response {
  rewards?: CVirtualItemRewardDefinition[];
}

export interface CRankingCategory {
  category?: string;
  rankings?: CGameRank[];
}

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

export interface CRemoteClient_ClientDetails {
  remote_client_id?: bigint;
  device_details?: CRemoteClient_DeviceDetails;
  last_seen?: bigint;
  city?: string;
  state?: string;
  country?: string;
  is_online?: boolean;
}

export interface CRemoteClient_CreateRemotePlayTogetherInvitation_Request {
  appid?: number;
  launch_parameters?: string;
}

export interface CRemoteClient_CreateRemotePlayTogetherInvitation_Response {
  invitation_code?: string;
}

export interface CRemoteClient_DeleteRemotePlayTogetherInvitation_Request {
  invitation_code?: string;
}

export type CRemoteClient_DeleteRemotePlayTogetherInvitation_Response = Record<string, never>;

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

export interface CRemoteClient_MarkTaskComplete_Request {
  remote_client_id?: bigint;
  task_id?: bigint;
  content_id?: string;
}

export type CRemoteClient_MarkTaskComplete_Response = Record<string, never>;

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
  group_updated?: CRemotePlayTogether_Notification_GroupUpdated;
}

export interface CRemotePlayTogether_Notification_ControllerSlot {
  slotid?: number;
  player?: CRemotePlayTogether_Notification_Player;
  controller_type?: number;
}

export interface CRemotePlayTogether_Notification_ControllerSlot_obsolete {
  slotid?: number;
  steamid?: bigint;
}

export interface CRemotePlayTogether_Notification_GroupUpdated {
  host_steamid?: bigint;
  host_clientid?: bigint;
  players_obsolete?: bigint[];
  host_gameid?: bigint;
  controller_slots_obsolete?: CRemotePlayTogether_Notification_ControllerSlot_obsolete[];
  has_new_players?: boolean;
  player_slots?: CRemotePlayTogether_Notification_Player[];
  controller_slots?: CRemotePlayTogether_Notification_ControllerSlot[];
}

export interface CRemotePlayTogether_Notification_Player {
  steamid?: bigint;
  guestid?: number;
  avatar_hash?: Buffer;
  keyboard_enabled?: boolean;
  mouse_enabled?: boolean;
  controller_enabled?: boolean;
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

export interface CSaleEventOrganizerInfo {
  accountid?: number;
  clan_event_gids?: bigint[];
}

export interface CSaleFeature_GetAllUserActionDataForType_Request {
  gid?: bigint;
  type?: number;
  count?: number;
  last_account_index?: number;
}

export interface CSaleFeature_GetAllUserActionDataForType_Response {
  entries?: CSaleFeature_GetAllUserActionDataForType_Response_Entry[];
  last_account_index?: number;
}

export interface CSaleFeature_GetAllUserActionDataForType_Response_Entry {
  gid?: bigint;
  jsondata?: string;
  steamid?: bigint;
}

export interface CSaleFeature_GetFriendsSharedYearInReview_Request {
  steamid?: bigint;
  year?: number;
  return_private?: boolean;
}

export interface CSaleFeature_GetFriendsSharedYearInReview_Response {
  friend_shares?: CFriendSharedYearInView[];
  year?: number;
}

export interface CSaleFeature_GetMultipleUserActionData_Request {
  steamid?: bigint;
  gids?: bigint[];
  type?: number;
}

export interface CSaleFeature_GetMultipleUserActionData_Response {
  entries?: CSaleFeature_GetMultipleUserActionData_Response_Entry[];
}

export interface CSaleFeature_GetMultipleUserActionData_Response_Entry {
  gid?: bigint;
  jsondata?: string;
  steamid?: bigint;
}

export interface CSaleFeature_GetUserActionData_Request {
  steamid?: bigint;
  gid?: bigint;
  type?: number;
}

export interface CSaleFeature_GetUserActionData_Response {
  jsondata?: string;
}

export interface CSaleFeature_GetUserSharingPermissions_Request {
  steamid?: bigint;
  year?: number;
}

export interface CSaleFeature_GetUserSharingPermissions_Response {
  privacy_state?: number;
  generated_value?: boolean;
  steamid?: bigint;
  rt_privacy_updated?: number;
}

export interface CSaleFeature_GetUserYearAchievements_Request {
  steamid?: bigint;
  year?: number;
  appids?: number[];
  total_only?: boolean;
}

export interface CSaleFeature_GetUserYearAchievements_Response {
  game_achievements?: CGameAchievements[];
  total_achievements?: number;
  total_rare_achievements?: number;
  total_games_with_achievements?: number;
}

export interface CSaleFeature_GetUserYearAchievementSets_Request {
  steamid?: bigint;
  year?: number;
}

export interface CSaleFeature_GetUserYearAchievementSets_Response {
  games?: CSaleFeature_GetUserYearAchievementSets_Response_Game[];
  total_sets?: number;
  total_base_game_sets?: number;
  total_dlc_sets?: number;
  total_games?: number;
}

export interface CSaleFeature_GetUserYearAchievementSets_Response_CompletedSet {
  groupid?: number;
  rtime_completed?: number;
}

export interface CSaleFeature_GetUserYearAchievementSets_Response_Game {
  appid?: number;
  base_sets_completed?: number;
  dlc_sets_completed?: number;
  rtime_last_completed?: number;
  completed_sets?: CSaleFeature_GetUserYearAchievementSets_Response_CompletedSet[];
}

export interface CSaleFeature_GetUserYearInReview_Request {
  steamid?: bigint;
  year?: number;
  force_regenerate?: boolean;
  access_source?: number;
  fetch_previous_year_summary?: boolean;
}

export interface CSaleFeature_GetUserYearInReview_Response {
  stats?: CUserYearInReviewStats;
  performance_stats?: CYearInReviewPerformanceStats;
  percentiles?: CGlobalPercentiles;
  distribution?: CGlobalPlaytimeDistribution;
  previous_year_summary?: CPreviousYIRSummaryData;
}

export interface CSaleFeature_GetUserYearInReviewShareImage_Request {
  steamid?: bigint;
  year?: number;
  language?: string;
}

export interface CSaleFeature_GetUserYearInReviewShareImage_Response {
  images?: CSaleFeature_GetUserYearInReviewShareImage_Response_Image[];
}

export interface CSaleFeature_GetUserYearInReviewShareImage_Response_Image {
  name?: string;
  url_path?: string;
}

export interface CSaleFeature_GetUserYearScreenshots_Request {
  steamid?: bigint;
  year?: number;
  appids?: number[];
}

export interface CSaleFeature_GetUserYearScreenshots_Response {
  apps?: CSaleFeature_GetUserYearScreenshots_Response_ScreenshotsByApp[];
}

export interface CSaleFeature_GetUserYearScreenshots_Response_Screenshot {
  image_url?: string;
  preview_url?: string;
  image_width?: number;
  image_height?: number;
  maybe_inappropriate_sex?: boolean;
  maybe_inappropriate_violence?: boolean;
  visibility?: number;
  spoiler_tag?: boolean;
}

export interface CSaleFeature_GetUserYearScreenshots_Response_ScreenshotsByApp {
  appid?: number;
  screenshots?: CSaleFeature_GetUserYearScreenshots_Response_Screenshot[];
}

export interface CSaleFeature_GetYIRCurrentMonthlySummary_Request {
  steamid?: bigint;
}

export interface CSaleFeature_GetYIRCurrentMonthlySummary_Response {
  year?: number;
  month?: number;
  games_played?: number;
  top_played_appid?: number;
  longest_streak_days?: number;
  rt_streak_start?: number;
  achievements?: number;
  screenshots?: number;
}

export interface CSaleFeature_SetUserSharingPermissions_Request {
  steamid?: bigint;
  year?: number;
  privacy_state?: number;
}

export interface CSaleFeature_SetUserSharingPermissions_Response {
  privacy_state?: number;
}

export interface CSaleItemRewards_CanClaimItem_Request {
  language?: string;
}

export interface CSaleItemRewards_CanClaimItem_Response {
  can_claim?: boolean;
  next_claim_time?: number;
  reward_item?: LoyaltyRewardDefinition;
}

export interface CSaleItemRewards_ClaimItem_Request {
  language?: string;
}

export interface CSaleItemRewards_ClaimItem_Response {
  communityitemid?: bigint;
  next_claim_time?: number;
  reward_item?: LoyaltyRewardDefinition;
}

export interface CSaleItemRewards_GetClaimedSaleRewards_Request {
  sale_def_type?: number;
  language?: string;
  include_community_item_def?: boolean;
}

export interface CSaleItemRewards_GetClaimedSaleRewards_Response {
  num_items_granted?: number;
  num_items_earned?: number;
  current_def?: CSteamItemRewardDefinition;
  reward_items?: SaleItemRewardGrant[];
}

export interface CSaleItemRewards_GetCurrentDefinition_Request {
  sale_def_type?: number;
  language?: string;
  include_community_item_def?: boolean;
}

export interface CSaleItemRewards_GetCurrentDefinition_Response {
  definition?: CSteamItemRewardDefinition;
  reward_items?: SaleReward_ItemDefinition[];
}

export interface CSaleItemRewards_GetRewardDefinitions_Request {
  virtual_item_reward_event_id?: number;
}

export interface CSaleItemRewards_GetRewardDefinitions_Response {
  definitions?: CSteamItemRewardDefinition[];
}

export interface CSaleItemRewards_SetRewardDefinitions_Request {
  definitions?: CSteamItemRewardDefinition[];
  action?: number;
}

export interface CSaleItemRewards_SetRewardDefinitions_Response {
  definitions?: CSteamItemRewardDefinition[];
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
  screensavers?: CScreensaver_GetLocalScreensavers_Response_Screensaver[];
}

export interface CScreensaver_GetLocalScreensavers_Response_Screensaver {
  id?: string;
  path?: string;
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

export type CSharedJSContext_GetDesiredSteamUIWindows_Request = Record<string, never>;

export interface CSharedJSContext_GetDesiredSteamUIWindows_Response {
  windows?: CMsgSteamUIBrowserWindow[];
}

export interface CShoppingCart_AddBundle_Request {
  gidshoppingcart?: bigint;
  bundleid?: number;
  browserid?: bigint;
  store_country?: string;
  quantity?: number;
  beta_mode?: boolean;
  gift_info?: CartGiftInfo;
}

export interface CShoppingCart_AddBundle_Response {
  contents?: CShoppingCart_Contents;
  result_details?: number[];
}

export interface CShoppingCart_AddPackages_Request {
  gidshoppingcart?: bigint;
  browserid?: bigint;
  cart_items?: CShoppingCart_PackageItem[];
  store_country_code?: string;
  beta_mode?: boolean;
}

export interface CShoppingCart_AddPackages_Response {
  gidshoppingcart?: bigint;
  contents?: CShoppingCart_Contents;
  result_details?: number[];
}

export interface CShoppingCart_Amount {
  amount?: bigint;
  currencycode?: number;
}

export interface CShoppingCart_AvailableCoupon {
  couponid?: number;
  gidcoupon?: bigint;
  gidlineitem?: bigint;
}

export interface CShoppingCart_BundleItem {
  bundleid?: number;
  quantity?: number;
  is_gift?: boolean;
  gift_info?: CartGiftInfo;
}

export interface CShoppingCart_Contents {
  lineitems?: CShoppingCart_Item[];
  treeview?: CShoppingCart_RelationShip[];
  potentials?: CShoppingCart_Potentials;
}

export interface CShoppingCart_CouponItem {
  couponid?: number;
  gidcoupontarget?: bigint;
  packageid?: number;
  gidcoupon?: bigint;
}

export interface CShoppingCart_CreateNew_Request {
  steamid_requester?: bigint;
  purchase_request_id?: bigint;
}

export interface CShoppingCart_CreateNew_Response {
  gidshoppingcart?: bigint;
}

export interface CShoppingCart_GetContents_Request {
  gidshoppingcart?: bigint;
}

export interface CShoppingCart_GetContents_Response {
  gidshoppingcart?: bigint;
  contents?: CShoppingCart_Contents;
  time_created?: number;
  merged_into_account_cart?: boolean;
  steamid_requester?: bigint;
  purchase_request_id?: bigint;
}

export interface CShoppingCart_Item {
  gidlineitem?: bigint;
  package_item?: CShoppingCart_PackageItem;
  wallet_credit_item?: CShoppingCart_WalletCreditItem;
  coupon_item?: CShoppingCart_CouponItem;
  micro_item?: CShoppingCart_MicroTxnAsset;
  bundle_item?: CShoppingCart_BundleItem;
  loyalty_item?: CShoppingCart_LoyaltyRewardItem;
}

export interface CShoppingCart_LoyaltyRewardItem {
  reward_id?: number;
}

export interface CShoppingCart_MicroTxnAsset {
  microtxnappid?: number;
  microtxnassetclassid?: bigint;
}

export interface CShoppingCart_ModifyLineItem_Request {
  gidshoppingcart?: bigint;
  gidlineitem?: bigint;
  gift_info?: CartGiftInfo;
}

export interface CShoppingCart_ModifyLineItem_Response {
  contents?: CShoppingCart_Contents;
}

export interface CShoppingCart_PackageItem {
  packageid?: number;
  costwhenadded?: CShoppingCart_Amount;
  is_gift?: boolean;
  gidbundle?: bigint;
  quantity?: number;
  gift_info?: CartGiftInfo;
}

export interface CShoppingCart_Potentials {
  coupons?: CShoppingCart_AvailableCoupon[];
}

export interface CShoppingCart_RelationShip {
  gidparent?: bigint;
  children?: CShoppingCart_RelationShip[];
}

export interface CShoppingCart_RemoveLineItems_Request {
  gidshoppingcart?: bigint;
  gidlineitems?: bigint[];
  browserid?: bigint;
}

export interface CShoppingCart_RemoveLineItems_Response {
  contents?: CShoppingCart_Contents;
  result_details?: number[];
}

export interface CShoppingCart_UpdatePackageQuantity_Request {
  gidshoppingcart?: bigint;
  gidlineitem?: bigint;
  quantity?: number;
}

export interface CShoppingCart_UpdatePackageQuantity_Response {
  gidshoppingcart?: bigint;
  contents?: CShoppingCart_Contents;
  result_details?: number[];
}

export interface CShoppingCart_WalletCreditItem {
  walletcredit?: CShoppingCart_Amount;
}

export interface CSimpleGameSummary {
  appid?: number;
  total_playtime_percentagex100?: number;
  relative_playtime_percentagex100?: number;
}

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
  state?: number;
  reason?: string;
}

export type CSleepManager_SwitchToPowerState_Response = Record<string, never>;

export interface CSteamAwards_GetNominationRecommendations_Request {
  category_id?: number;
}

export interface CSteamAwards_GetNominationRecommendations_Response {
  played_app?: CSteamAwards_GetNominationRecommendations_Response_PlayedApps[];
  suggested_events?: CSteamAwards_GetNominationRecommendations_Response_SuggestedEvent[];
  suggested_apps?: CSteamAwards_GetNominationRecommendations_Response_SuggestedApp[];
  debug_query?: string;
}

export interface CSteamAwards_GetNominationRecommendations_Response_PlayedApps {
  appid?: number;
  playtime?: number;
}

export interface CSteamAwards_GetNominationRecommendations_Response_SuggestedApp {
  appid?: number;
}

export interface CSteamAwards_GetNominationRecommendations_Response_SuggestedEvent {
  clanid?: number;
  event_gid?: bigint;
  appid?: number;
}

export interface CSteamAwards_GetNominationShareLink_Request {
  generate_new?: boolean;
}

export interface CSteamAwards_GetNominationShareLink_Response {
  code?: bigint;
}

export interface CSteamAwards_GetOtherUserNominations_Request {
  steamid?: bigint;
  code?: bigint;
}

export type CSteamAwards_GetUserNominations_Request = Record<string, never>;

export interface CSteamAwards_GetUserNominations_Response {
  nominations?: CSteamAwardsNomination[];
}

export interface CSteamAwards_Nominate_Request {
  category_id?: number;
  nominated_id?: number;
  source?: number;
}

export interface CSteamAwards_Nominate_Response {
  nominations?: CSteamAwardsNomination[];
}

export interface CSteamAwardsNomination {
  category_id?: number;
  appid?: number;
  last_updated?: number;
}

export type CSteamCharts_GetBestOfYearPages_Request = Record<string, never>;

export interface CSteamCharts_GetBestOfYearPages_Response {
  pages?: CSteamCharts_GetBestOfYearPages_Response_BestOfYearPage[];
}

export interface CSteamCharts_GetBestOfYearPages_Response_BestOfYearPage {
  name?: string;
  url_path?: string;
  banner_url?: string[];
  banner_url_mobile?: string[];
  start_date?: number;
}

export interface CSteamCharts_GetGamesByConcurrentPlayers_Request {
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
}

export interface CSteamCharts_GetGamesByConcurrentPlayers_Response {
  last_update?: number;
  ranks?: CSteamCharts_GetGamesByConcurrentPlayers_Response_MostPlayedRank[];
}

export interface CSteamCharts_GetGamesByConcurrentPlayers_Response_MostPlayedRank {
  rank?: number;
  appid?: number;
  item?: StoreItem;
  concurrent_in_game?: number;
  peak_in_game?: number;
}

export interface CSteamCharts_GetMonthTopAppReleases_Request {
  rtime_month?: number;
  include_dlc?: boolean;
  top_results_limit?: number;
}

export interface CSteamCharts_GetMonthTopAppReleases_Response {
  top_dlc_releases?: CTopAppNewRelease[];
  top_combined_app_and_dlc_releases?: CTopAppNewRelease[];
}

export interface CSteamCharts_GetMostPlayedGames_Request {
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
}

export interface CSteamCharts_GetMostPlayedGames_Response {
  rollup_date?: number;
  ranks?: CSteamCharts_GetMostPlayedGames_Response_MostPlayedRank[];
}

export interface CSteamCharts_GetMostPlayedGames_Response_MostPlayedRank {
  rank?: number;
  appid?: number;
  item?: StoreItem;
  last_week_rank?: number;
  peak_in_game?: number;
  daily_active_players?: number;
}

export interface CSteamCharts_GetMostPlayedSteamDeckGames_Request {
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
  top_played_period?: number;
  count?: number;
}

export interface CSteamCharts_GetMostPlayedSteamDeckGames_Response {
  ranks?: CSteamCharts_GetMostPlayedSteamDeckGames_Response_MostPlayedRank[];
  top_played_period?: number;
}

export interface CSteamCharts_GetMostPlayedSteamDeckGames_Response_MostPlayedRank {
  rank?: number;
  appid?: number;
  item?: StoreItem;
  last_period_rank?: number;
}

export type CSteamCharts_GetTopReleasesPages_Request = Record<string, never>;

export interface CSteamCharts_GetTopReleasesPages_Response {
  pages?: CSteamCharts_GetTopReleasesPages_Response_TopReleasesPage[];
}

export interface CSteamCharts_GetTopReleasesPages_Response_TopReleasesPage {
  name?: string;
  start_of_month?: number;
  url_path?: string;
  item_ids?: StoreItemID[];
}

export interface CSteamCharts_GetYearTopAppReleases_Request {
  rtime_year?: number;
  include_dlc?: boolean;
}

export interface CSteamCharts_GetYearTopAppReleases_Response {
  top_dlc_releases?: CTopAppNewRelease[];
  top_combined_app_and_dlc_releases?: CTopAppNewRelease[];
  top_app_list?: CSteamCharts_GetYearTopAppReleases_Response_TopApps[];
}

export interface CSteamCharts_GetYearTopAppReleases_Response_TopApps {
  appid?: number;
  app_release_rank?: number;
  type?: number;
}

export interface CSteamDeckCompatibility_SetFeedback_Request {
  appid?: number;
  feedback?: number;
  feedback_details?: number;
}

export type CSteamDeckCompatibility_SetFeedback_Response = Record<string, never>;

export interface CSteamDeckCompatibility_ShouldPrompt_Request {
  appid?: number;
}

export interface CSteamDeckCompatibility_ShouldPrompt_Response {
  prompt?: boolean;
  feedback_eligible?: boolean;
  existing_feedback?: number;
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
  ibex_internal?: CSteamInputService_GetDongles_Response_Dongle[];
  ibex_external?: CSteamInputService_GetDongles_Response_Dongle[];
}

export interface CSteamInputService_GetDongles_Response_Dongle {
  index?: number;
  dongle_serial_number?: string;
  paired_serial_number?: string;
  paired?: boolean;
  docked?: boolean;
}

export interface CSteamInputService_GetTritonPairingInfo_Request {
  controller_index?: number;
}

export interface CSteamInputService_GetTritonPairingInfo_Response {
  slot?: CSteamInputService_GetTritonPairingInfo_Response_Slot[];
  connection_type?: number;
}

export interface CSteamInputService_GetTritonPairingInfo_Response_Slot {
  serial_number?: string;
  active?: boolean;
  type?: number;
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
  pair_type?: number;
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

export interface CSteamItemRewardDefinition {
  sale_reward_def_id?: number;
  appid?: number;
  virtual_item_reward_event_id?: number;
  rtime_start_time?: number;
  rtime_end_time?: number;
  num_items_per_def?: number;
  reward_def_type?: number;
}

export interface CSteamML_Debug_Response {
  inference_response?: CSteamML_Inference_Response;
  model_table?: CSteamML_Debug_Response_CModelTable[];
}

export interface CSteamML_Debug_Response_CModelTable {
  modelid?: bigint;
  pipeline_stage?: string;
  schema_table?: CSteamML_Debug_Response_CModelTable_CSchemaTable[];
}

export interface CSteamML_Debug_Response_CModelTable_CSchemaTable {
  schemaid?: bigint;
  entry?: CSteamML_Debug_Response_CModelTable_CSchemaTable_CTableEntry[];
}

export interface CSteamML_Debug_Response_CModelTable_CSchemaTable_CTableEntry {
  header?: string;
  float_val?: number;
  int_val?: number;
}

export interface CSteamML_GetLogContents_Request {
  steamid?: bigint;
  appid?: number;
  channel?: string;
  subchannel?: string;
  line_limit?: number;
  reverse_order?: boolean;
  version?: number;
}

export interface CSteamML_GetLogContents_Response {
  log?: CSteamMLLog;
}

export interface CSteamML_Inference_Response {
  trust?: CSteamML_Inference_Response_CTrustPrediction;
}

export interface CSteamML_Inference_Response_CTrustPrediction {
  prediction?: CSteamML_Inference_Response_CTrustPrediction_Prediction[];
}

export interface CSteamML_Inference_Response_CTrustPrediction_Prediction {
  modelid?: bigint;
  score_times_1e9?: number;
}

export interface CSteamMLAdmin_CreateProblem_Request {
  problem?: CSteamMLProblemMsg;
}

export interface CSteamMLAdmin_CreateProblem_Response {
  problem?: CSteamMLProblemMsg;
}

export interface CSteamMLAdmin_DeleteProblem_Request {
  problemid?: bigint;
}

export type CSteamMLAdmin_DeleteProblem_Response = Record<string, never>;

export type CSteamMLAdmin_GetProblemList_Request = Record<string, never>;

export interface CSteamMLAdmin_GetProblemList_Response {
  problems?: CSteamMLProblemMsg[];
}

export interface CSteamMLAdmin_GetSchemaDetails_Request {
  appid?: number;
  schemaid?: bigint;
}

export interface CSteamMLAdmin_GetSchemaDetails_Response {
  schema_description_json?: string;
}

export interface CSteamMLAdmin_GetSchemaList_Request {
  appid?: number;
  include_steamml_app?: boolean;
}

export interface CSteamMLAdmin_GetSchemaList_Response {
  schemas?: CSteamMLSchemaDetailsMsg[];
}

export interface CSteamMLAdmin_ReadProblem_Request {
  problemid?: bigint;
}

export interface CSteamMLAdmin_ReadProblem_Response {
  problem?: CSteamMLProblemMsg;
}

export interface CSteamMLAdmin_ReloadSchemaStatus_Request {
  appid?: number;
  problem?: number;
}

export type CSteamMLAdmin_ReloadSchemaStatus_Response = Record<string, never>;

export interface CSteamMLAdmin_UpdateProblem_Request {
  problem?: CSteamMLProblemMsg;
}

export interface CSteamMLAdmin_UpdateProblem_Response {
  problem?: CSteamMLProblemMsg;
}

export interface CSteamMLLog {
  key?: string;
  lines?: CSteamMLLogLine[];
}

export interface CSteamMLLogLine {
  contents?: Buffer;
  time_created?: number;
  contents_is_compressed?: boolean;
  version?: number;
}

export interface CSteamMLProblemMsg {
  name?: string;
  problemid?: bigint;
  problem_description?: string;
  accountid?: number;
  create_time?: number;
  update_time?: number;
  active?: boolean;
  use_steam_data?: boolean;
  use_app_specific_data?: boolean;
  schemaid?: bigint[];
  label_provider_type?: number;
  label_provider_python_function?: string;
  label_provider_schemaid?: bigint;
}

export interface CSteamMLSchemaDetailsMsg {
  name?: string;
  appid?: number;
  schemaid?: bigint;
  keep_count?: number;
  row_count?: number;
}

export type CSteamNotification_GetPreferences_Request = Record<string, never>;

export interface CSteamNotification_GetPreferences_Response {
  preferences?: SteamNotificationPreference[];
}

export interface CSteamNotification_GetSteamNotifications_Request {
  include_hidden?: boolean;
  language?: number;
  include_confirmation_count?: boolean;
  include_pinned_counts?: boolean;
  include_read?: boolean;
  count_only?: boolean;
}

export interface CSteamNotification_GetSteamNotifications_Response {
  notifications?: SteamNotificationData[];
  confirmation_count?: number;
  pending_gift_count?: number;
  pending_friend_count?: number;
  unread_count?: number;
  pending_family_invite_count?: number;
}

export interface CSteamNotification_HideNotification_Notification {
  notification_ids?: bigint[];
}

export interface CSteamNotification_MarkNotificationsRead_Notification {
  timestamp?: number;
  notification_type?: number;
  notification_ids?: bigint[];
  mark_all_read?: boolean;
}

export interface CSteamNotification_MarkNotificationsViewed_Notification {
  remote_client_id?: bigint;
  target_client_type?: number;
}

export interface CSteamNotification_NotificationsReceived_Notification {
  notifications?: SteamNotificationData[];
  pending_gift_count?: number;
  pending_friend_count?: number;
  pending_family_invite_count?: number;
}

export interface CSteamNotification_PreferencesUpdated_Notification {
  preferences?: SteamNotificationPreference[];
}

export interface CSteamNotification_SetPreferences_Request {
  preferences?: SteamNotificationPreference[];
}

export type CSteamNotification_SetPreferences_Response = Record<string, never>;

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
  etype?: number;
  enabled?: boolean;
}

export type CSteamOSSLS_SetPluginEnabled_Response = Record<string, never>;

export type CSteamOSSLS_StateChanged_Notification = Record<string, never>;

export interface CSteamOSSLSPlugin {
  etype?: number;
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
  broadcasters?: CSteamTV_GetBroadcastChannelBroadcasters_Response_Broadcaster[];
}

export interface CSteamTV_GetBroadcastChannelBroadcasters_Response_Broadcaster {
  steamid?: bigint;
  name?: string;
  rtmp_token?: string;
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
  image_types?: number[];
}

export interface CSteamTV_GetBroadcastChannelImages_Response {
  images?: CSteamTV_GetBroadcastChannelImages_Response_Images[];
}

export interface CSteamTV_GetBroadcastChannelImages_Response_Images {
  image_type?: number;
  image_path?: string;
  image_index?: number;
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
  links?: CSteamTV_GetBroadcastChannelLinks_Response_Links[];
}

export interface CSteamTV_GetBroadcastChannelLinks_Response_Links {
  link_index?: number;
  url?: string;
  link_description?: string;
  left?: number;
  top?: number;
  width?: number;
  height?: number;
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
  algorithm?: number;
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
  algorithm?: number;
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
  template_type?: number;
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
  image_type?: number;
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
  links?: CSteamTV_SetBroadcastChannelLinkRegions_Request_Links[];
}

export interface CSteamTV_SetBroadcastChannelLinkRegions_Request_Links {
  link_index?: number;
  url?: string;
  link_description?: string;
  left?: number;
  top?: number;
  width?: number;
  height?: number;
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

export interface CSteamVR_AudioSettings_ChangeSettings_Request {
  settings?: CSteamVR_AudioSettings_Settings;
}

export type CSteamVR_AudioSettings_RegisterForSettings_Request = Record<string, never>;

export interface CSteamVR_AudioSettings_Settings {
  main?: CSteamVR_AudioSettings_Settings_Channel;
  audio_mirror?: CSteamVR_AudioSettings_Settings_Channel;
  microphone?: CSteamVR_AudioSettings_Settings_Channel;
}

export interface CSteamVR_AudioSettings_Settings_Channel {
  available?: boolean;
  muted?: boolean;
  volume?: number;
}

export interface CSteamVR_AudioSettings_SettingsChanged_Notification {
  settings?: CSteamVR_AudioSettings_Settings;
}

export interface CSteamVR_ControllerPairing_Controller {
  serial_number?: string;
  role?: number;
}

export interface CSteamVR_ControllerPairing_Request {
  update?: CSteamVR_ControllerPairing_Request_Update;
  start_pairing?: CSteamVR_ControllerPairing_Request_StartPairing;
  stop_pairing?: CSteamVR_ControllerPairing_Request_StopPairing;
  identify_controller?: CSteamVR_ControllerPairing_Request_IdentifyController;
  disconnect_controller?: CSteamVR_ControllerPairing_Request_DisconnectController;
  disconnect_all_controllers?: CSteamVR_ControllerPairing_Request_DisconnectAllControllers;
  unpair_controller?: CSteamVR_ControllerPairing_Request_UnpairController;
  unpair_all_controllers?: CSteamVR_ControllerPairing_Request_UnpairAllControllers;
  unpair_disconnected_controllers?: CSteamVR_ControllerPairing_Request_UnpairDisconnectedControllers;
}

export type CSteamVR_ControllerPairing_Request_DisconnectAllControllers = Record<string, never>;

export interface CSteamVR_ControllerPairing_Request_DisconnectController {
  serial_number?: string;
}

export interface CSteamVR_ControllerPairing_Request_IdentifyController {
  serial_number?: string;
}

export interface CSteamVR_ControllerPairing_Request_StartPairing {
  timeout_seconds?: number;
}

export type CSteamVR_ControllerPairing_Request_StopPairing = Record<string, never>;

export type CSteamVR_ControllerPairing_Request_UnpairAllControllers = Record<string, never>;

export interface CSteamVR_ControllerPairing_Request_UnpairController {
  serial_number?: string;
}

export type CSteamVR_ControllerPairing_Request_UnpairDisconnectedControllers = Record<
  string,
  never
>;

export type CSteamVR_ControllerPairing_Request_Update = Record<string, never>;

export interface CSteamVR_ControllerPairing_State_Message {
  total_connection_slots?: number;
  is_pairing?: boolean;
  connected_controller?: CSteamVR_ControllerPairing_Controller[];
  paired_controller?: CSteamVR_ControllerPairing_Controller[];
}

export interface CSteamVR_ControllerUpdate_Controller {
  serial_number?: string;
  role?: number;
  progress_pct?: number;
  has_started?: boolean;
  phase?: number;
}

export interface CSteamVR_ControllerUpdate_Request {
  update_state?: CSteamVR_ControllerUpdate_Request_UpdateState;
  start_update?: CSteamVR_ControllerUpdate_Request_StartUpdate;
  identify_controller?: CSteamVR_ControllerUpdate_Request_IdentifyController;
}

export interface CSteamVR_ControllerUpdate_Request_IdentifyController {
  serial_number?: string;
}

export interface CSteamVR_ControllerUpdate_Request_StartUpdate {
  serial_number?: string;
}

export type CSteamVR_ControllerUpdate_Request_UpdateState = Record<string, never>;

export interface CSteamVR_ControllerUpdate_State_Message {
  controller?: CSteamVR_ControllerUpdate_Controller[];
}

export type CSteamVR_GuidedTour_StartPlayspaceSetup = Record<string, never>;

export interface CSteamVR_Header {
  type?: number;
  id?: number;
}

export interface CSteamVR_LinkInfo {
  type?: number;
  quality?: number;
  p100?: number;
  loss_ratio?: number;
}

export interface CSteamVR_MultiLinkStatusUpdate_Message {
  links?: CSteamVR_LinkInfo[];
}

export interface CSteamVR_OverlayInputFocusChanged_Message {
  overlay_key?: string;
  flags?: number;
  system_panel_interaction_mode?: number;
}

export interface CSteamVR_PushOverlayInputFocus_Message {
  steam_overlay_key?: string;
}

export interface CSteamVR_Settings_SetValue_Request {
  section?: string;
  settings_key?: string;
  bool?: boolean;
  int?: number;
  float?: number;
  string?: string;
}

export type CSteamVR_VoiceChat_Active_Notification = Record<string, never>;

export interface CSteamVR_VoiceChat_ConfigureVideo_Request {
  send?: boolean;
  receive?: boolean;
}

export type CSteamVR_VoiceChat_ConfigureVideo_Response = Record<string, never>;

export interface CSteamVR_VoiceChat_ExitRoomChat_Request {
  chat_group_id?: bigint;
  chat_room_id?: bigint;
}

export type CSteamVR_VoiceChat_ExitRoomChat_Response = Record<string, never>;

export interface CSteamVR_VoiceChat_GetAvatarUrl_Request {
  profile_steamid?: bigint;
  avatar_type?: number;
}

export interface CSteamVR_VoiceChat_GetAvatarUrl_Response {
  profile_avatar_url?: string;
}

export interface CSteamVR_VoiceChat_GroupName_Notification {
  name?: string;
}

export type CSteamVR_VoiceChat_Inactive_Notification = Record<string, never>;

export interface CSteamVR_VoiceChat_InitiateRoomChat_Request {
  chat_group_id?: bigint;
  chat_room_id?: bigint;
}

export type CSteamVR_VoiceChat_InitiateRoomChat_Response = Record<string, never>;

export interface CSteamVR_VoiceChat_NewGroupChatMsgAdded_Notification {
  chat_group_id?: bigint;
  chat_room_id?: bigint;
  sender_accountid?: number;
  timestamp?: number;
  ordinal?: number;
  message?: string;
}

export interface CSteamVR_VoiceChat_PerUserGainValue_Notification {
  accountid?: number;
  muted?: boolean;
  gain?: number;
}

export interface CSteamVR_VoiceChat_PerUserVoiceStatus_Notification {
  accountid?: number;
  mic_muted_locally?: boolean;
  output_muted_locally?: boolean;
}

export type CSteamVR_VoiceChat_Ready_Notification = Record<string, never>;

export interface CSteamVR_VoiceChat_SendGroupChatMessage_Request {
  message_with_bbcode?: string;
}

export type CSteamVR_VoiceChat_SendGroupChatMessage_Response = Record<string, never>;

export interface CSteamVR_VoiceChat_SetDefaultSession_Notification {
  chat_group_id?: bigint;
  chat_room_id?: bigint;
}

export interface CSteamVR_VoiceChat_SetPerUserMuting_Request {
  accountid?: number;
  muted?: boolean;
}

export type CSteamVR_VoiceChat_SetPerUserMuting_Response = Record<string, never>;

export interface CSteamVR_VoiceChat_SetPerUserVideo_Request {
  accountid?: number;
  receive?: boolean;
}

export type CSteamVR_VoiceChat_SetPerUserVideo_Response = Record<string, never>;

export interface CSteamVR_VRGamepadUI_Message {
  header?: Buffer;
  payload?: Buffer;
}

export type CSteamVR_WebRTC_Active_Notification = Record<string, never>;

export interface CSteamVR_WebRTC_CloseDataChannel_Request {
  channel_id?: number;
}

export type CSteamVR_WebRTC_CloseDataChannel_Response = Record<string, never>;

export interface CSteamVR_WebRTC_CreateDataChannel_Request {
  label?: string;
  ordered?: boolean;
  max_retransmits?: number;
  max_packet_life_time?: number;
}

export interface CSteamVR_WebRTC_CreateDataChannel_Response {
  channel_id?: number;
}

export interface CSteamVR_WebRTC_DataChannel_Close_Notification {
  channel_id?: number;
}

export interface CSteamVR_WebRTC_DataChannel_Error_Notification {
  channel_id?: number;
  reason?: string;
}

export interface CSteamVR_WebRTC_DataChannel_Message_Notification {
  channel_id?: number;
  data?: Buffer;
}

export interface CSteamVR_WebRTC_DataChannel_Open_Notification {
  channel_id?: number;
}

export type CSteamVR_WebRTC_Inactive_Notification = Record<string, never>;

export interface CSteamVR_WebRTC_OnDataChannel_Notification {
  source_steamid?: bigint;
  channel_id?: number;
  label?: string;
}

export interface CSteamVRPathRecord {
  path?: string;
  version?: string;
}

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
  content_type?: number;
  filesystem_type?: number;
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
  media_type?: number;
  is_unformatted?: boolean;
  adopt_stage?: number;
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
  queue_type?: number;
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
  queue_type?: number;
  store_page_filter?: CStorePageFilter;
}

export interface CStore_GetDiscoveryQueueSettings_Response {
  country_code?: string;
  settings?: CStoreDiscoveryQueueSettings;
}

export interface CStore_GetDiscoveryQueueSkippedApps_Request {
  steamid?: bigint;
  queue_type?: number;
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
  tags?: CStore_GetLocalizedNameForTags_Response_Tag[];
}

export interface CStore_GetLocalizedNameForTags_Response_Tag {
  tagid?: number;
  english_name?: string;
  name?: string;
  normalized_name?: string;
}

export interface CStore_GetMostPopularTags_Request {
  language?: string;
}

export interface CStore_GetMostPopularTags_Response {
  tags?: CStore_GetMostPopularTags_Response_Tag[];
}

export interface CStore_GetMostPopularTags_Response_Tag {
  tagid?: number;
  name?: string;
}

export interface CStore_GetRecommendedTagsForUser_Request {
  language?: string;
  country_code?: string;
  favor_rarer_tags?: boolean;
}

export interface CStore_GetRecommendedTagsForUser_Response {
  tags?: CStore_GetRecommendedTagsForUser_Response_Tag[];
}

export interface CStore_GetRecommendedTagsForUser_Response_Tag {
  tagid?: number;
  name?: string;
  weight?: number;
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
  tags?: CStore_GetTagList_Response_Tag[];
}

export interface CStore_GetTagList_Response_Tag {
  tagid?: number;
  name?: string;
}

export interface CStore_GetTrendingAppsAmongFriends_Request {
  num_apps?: number;
  num_top_friends?: number;
}

export interface CStore_GetTrendingAppsAmongFriends_Response {
  trending_apps?: CStore_GetTrendingAppsAmongFriends_Response_TrendingAppData[];
}

export interface CStore_GetTrendingAppsAmongFriends_Response_TrendingAppData {
  appid?: number;
  steamids_top_friends?: bigint[];
  total_friends?: number;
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
  in_queues?: number[];
  queues_with_skip?: number[];
  queue_items_remaining?: number[];
  queue_items_next_appid?: number[];
  temporarily_owned?: boolean;
  queues?: CStore_GetUserGameInterestState_Response_InQueue[];
  ignored_reason?: number;
  beta_status?: number;
}

export interface CStore_GetUserGameInterestState_Response_InQueue {
  type?: number;
  skipped?: boolean;
  items_remaining?: number;
  next_appid?: number;
  experimental_cohort?: number;
}

export interface CStore_GetUserVotes_Request {
  sale_appid?: number;
}

export interface CStore_GetUserVotes_Response {
  user_votes?: SteamAwardsUserVote[];
}

export interface CStore_GetVoteDefinitions_Request {
  language?: string;
  sale_appid?: number;
}

export interface CStore_GetVoteDefinitions_Response {
  votes?: CStore_VoteDefinition[];
  labor_of_love_winners?: number[];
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
  backfill_source?: number;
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
  line_items?: CStore_PurchaseReceiptInfo_LineItem[];
}

export interface CStore_PurchaseReceiptInfo_LineItem {
  packageid?: number;
  appid?: number;
  line_item_description?: string;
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
  report_type?: number;
  report?: string;
}

export type CStore_ReportApp_Response = Record<string, never>;

export interface CStore_SetReservationPositionMessage_Request {
  settings?: CReservationPositionMessage[];
}

export type CStore_SetReservationPositionMessage_Response = Record<string, never>;

export interface CStore_SetVote_Request {
  voteid?: number;
  appid?: number;
  sale_appid?: number;
}

export interface CStore_SetVote_Response {
  user_votes?: SteamAwardsUserVote[];
}

export interface CStore_SkipDiscoveryQueueItem_Request {
  queue_type?: number;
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
  review_score_preference?: number;
  timestamp_content_descriptor_preferences_updated?: number;
  provide_deck_feedback?: number;
  additional_languages?: string;
  game_frame_rate_reporting?: number;
  disable_microtrailers?: boolean;
  disable_animated_marketing?: boolean;
}

export interface CStore_UserTagPreferences {
  tags_to_exclude?: CStore_UserTagPreferences_Tag[];
}

export interface CStore_UserTagPreferences_Tag {
  tagid?: number;
  name?: string;
  timestamp_added?: number;
}

export interface CStore_VoteDefinition {
  voteid?: number;
  active?: boolean;
  start_time?: number;
  end_time?: number;
  app_discounts?: CStore_VoteDefinition_AppDefinition[];
  grouped_vote_options?: number;
  groups?: CStore_VoteDefinition_GroupDefinition[];
  internal_name?: string;
  localization?: CStore_VoteDefinition_Localization;
  reveal_time?: number;
  release_date_min?: number;
  winner_appid?: number;
  flag?: number;
  release_date_max?: number;
  item_type?: number;
}

export interface CStore_VoteDefinition_AppDefinition {
  appid?: number;
  discount?: number;
}

export interface CStore_VoteDefinition_GroupDefinition {
  groupid?: number;
  group_name?: string;
  app_discounts?: CStore_VoteDefinition_AppDefinition[];
}

export interface CStore_VoteDefinition_Localization {
  title?: string;
  title_linebreak?: string;
  title_award?: string;
  award_description?: string;
}

export interface CStoreAppSimilarity_IdentifyClustersFromPlaytime_Request {
  steamid?: bigint;
  sort?: number;
  clusters_to_return?: number;
  cluster_index?: number;
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
}

export interface CStoreAppSimilarity_IdentifyClustersFromPlaytime_Response {
  clusters?: CStoreAppSimilarity_IdentifyClustersFromPlaytime_Response_Cluster[];
}

export interface CStoreAppSimilarity_IdentifyClustersFromPlaytime_Response_Cluster {
  cluster_id?: number;
  playtime_forever?: number;
  playtime_2weeks?: number;
  last_played?: number;
  played_appids?: number[];
  similar_items_appids?: number[];
  similar_items?: StoreItem[];
  similar_item_popularity_score?: number;
}

export interface CStoreAppSimilarity_PrioritizeAppsForUser_Request {
  steamid?: bigint;
  country_code?: string;
  ids?: StoreItemID[];
  options?: StoreAppSimilarityPriorityOptions;
  debug?: boolean;
  include_owned_games?: boolean;
}

export interface CStoreAppSimilarity_PrioritizeAppsForUser_Response {
  items?: CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem[];
}

export interface CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem {
  id?: StoreItemID;
  already_owned?: boolean;
  weight?: number;
  weight_before_dedupe?: number;
  debug_matches?: CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem_MatchDebugInfo[];
  debug_popularity?: CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem_PopularityDebugInfo;
}

export interface CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem_MatchDebugInfo {
  source_app?: number;
  weight?: number;
  similarity?: number;
}

export interface CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem_PopularityDebugInfo {
  rank?: number;
  popularity_factor?: number;
  weight_before_popularity?: number;
}

export interface CStoreBrowse_GetContentHubConfig_Request {
  context?: StoreBrowseContext;
  excluded_content_descriptorids?: number[];
}

export interface CStoreBrowse_GetContentHubConfig_Response {
  hubconfigs?: CStoreBrowse_GetContentHubConfig_Response_ContentHubConfig[];
}

export interface CStoreBrowse_GetContentHubConfig_Response_ContentHubConfig {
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

export interface CStoreBrowse_GetDLCForApps_Request {
  context?: StoreBrowseContext;
  store_page_filter?: CStorePageFilter;
  appids?: StoreItemID[];
  steamid?: bigint;
}

export interface CStoreBrowse_GetDLCForApps_Response {
  dlc_data?: CStoreBrowse_GetDLCForApps_Response_DLCData[];
  playtime?: CStoreBrowse_GetDLCForApps_Response_PlaytimeForApp[];
}

export interface CStoreBrowse_GetDLCForApps_Response_DLCData {
  appid?: number;
  parentappid?: number;
  release_date?: number;
  coming_soon?: boolean;
  price?: bigint;
  discount?: number;
  free?: boolean;
}

export interface CStoreBrowse_GetDLCForApps_Response_PlaytimeForApp {
  appid?: number;
  playtime?: number;
  last_played?: number;
}

export interface CStoreBrowse_GetDLCForAppsSolr_Request {
  context?: StoreBrowseContext;
  appids?: number[];
  flavor?: string;
  count?: number;
  store_page_filter?: CStorePageFilter;
}

export interface CStoreBrowse_GetDLCForAppsSolr_Response {
  dlc_lists?: CStoreBrowse_GetDLCForAppsSolr_Response_DLCList[];
}

export interface CStoreBrowse_GetDLCForAppsSolr_Response_DLCList {
  parent_appid?: number;
  dlc_appids?: number[];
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
  price_stops?: CStoreBrowse_GetPriceStops_Response_PriceStop[];
  currency_code?: string;
}

export interface CStoreBrowse_GetPriceStops_Response_PriceStop {
  formatted_amount?: string;
  amount_in_cents?: bigint;
}

export interface CStoreBrowse_GetStoreCategories_Request {
  language?: string;
  elanguage?: number;
}

export interface CStoreBrowse_GetStoreCategories_Response {
  categories?: CStoreBrowse_GetStoreCategories_Response_Category[];
}

export interface CStoreBrowse_GetStoreCategories_Response_Category {
  categoryid?: number;
  type?: number;
  internal_name?: string;
  display_name?: string;
  image_url?: string;
  show_in_search?: boolean;
  computed?: boolean;
  edit_url?: string;
  edit_sort_order?: number;
}

export interface CStoreCatalog_GetDevPageAllAppsLinked_Request {
  clan_account_ids?: number[];
  ignore_dlc?: boolean;
}

export interface CStoreCatalog_GetDevPageAllAppsLinked_Response {
  results?: CDeveloperPageToApps[];
}

export interface CStoreCatalog_GetDevPageLinks_Request {
  appid?: number;
}

export interface CStoreCatalog_GetDevPageLinks_Response {
  links?: CDeveloperPageLink[];
}

export interface CStoreCatalog_GetDevPageListApps_Request {
  clan_account_id?: number;
  listid?: bigint;
  ignore_dlc?: boolean;
}

export interface CStoreCatalog_GetDevPageListApps_Response {
  apps?: CStoreCatalog_GetDevPageListApps_Response_ListApp[];
}

export interface CStoreCatalog_GetDevPageListApps_Response_ListApp {
  appid?: number;
  sort_order?: number;
}

export interface CStoreCatalog_GetDevPagesForPartner_Request {
  partnerid?: number;
}

export interface CStoreCatalog_GetDevPagesForPartner_Response {
  results?: CStoreCatalog_GetDevPagesForPartner_Response_CDevPageInfo[];
}

export interface CStoreCatalog_GetDevPagesForPartner_Response_CDevPageInfo {
  clan_accountid?: number;
  linknames?: string[];
}

export interface CStoreCatalog_SetDevPageLink_Request {
  appid?: number;
  link?: CDeveloperPageLink;
  remove?: boolean;
  update_json_only?: boolean;
  skip_clan_permissions?: boolean;
  partner_id?: number;
}

export type CStoreCatalog_SetDevPageLink_Response = Record<string, never>;

export interface CStoreCuration_GetListDetails_Request {
  steamid?: bigint;
  listid?: bigint;
}

export interface CStoreCuration_GetListDetails_Response {
  list_details?: CStoreCuration_ListDetails;
}

export interface CStoreCuration_GetLists_Request {
  steamid?: bigint;
  list_state?: number;
  start?: number;
  count?: number;
  return_total_only?: boolean;
  return_metadata_only?: boolean;
  max_apps?: number;
  sale_clan_event_gid?: bigint;
}

export interface CStoreCuration_GetLists_Response {
  list_details?: CStoreCuration_ListDetails[];
  total?: number;
}

export interface CStoreCuration_ListDetails {
  listid?: bigint;
  title?: string;
  blurb?: string;
  link?: string;
  list_state?: number;
  sort_order?: number;
  time_created?: number;
  time_updated?: number;
  accountid?: number;
  apps?: CStoreCuration_ListDetails_ListItem[];
  list_type?: number;
  title_localization?: CLocalizationToken[];
  blurb_localization?: CLocalizationToken[];
  link_localization?: CLocalizationToken[];
  sale_clan_steamid?: bigint;
  sale_clan_event_gid?: bigint;
  list_jsondata?: string;
  clan_account_id?: number;
}

export interface CStoreCuration_ListDetails_ListItem {
  recommended_app?: CStoreCuration_RecommendedApp;
  blurb?: string;
  sort_order?: number;
}

export interface CStoreCuration_RecommendedApp {
  appid?: number;
  clanid?: number;
  link_url?: string;
  link_text?: string;
  blurb?: string;
  time_recommended?: number;
  comment_count?: number;
  upvote_count?: number;
  accountid_creator?: number;
  recommendation_state?: number;
  received_compensation?: boolean;
  received_for_free?: boolean;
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

export interface CStoreMarketing_GetFrontPageConfig_Request {
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
  user_platform?: string;
}

export interface CStoreMarketing_GetFrontPageConfig_Response {
  cluster?: CStorePageCluster;
}

export interface CStoreMarketing_GetItemsToFeature_Request {
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
  include_spotlights?: CStoreMarketing_GetItemsToFeature_Request_SpotlightFilter;
  include_dailydeals?: boolean;
  include_top_specials_count?: number;
  include_purchase_recommendations?: boolean;
  additional_purchase_item_ids?: StoreItemID[];
}

export interface CStoreMarketing_GetItemsToFeature_Request_SpotlightFilter {
  location?: string;
  category?: string;
  genre_id?: number;
}

export interface CStoreMarketing_GetItemsToFeature_Response {
  spotlights?: CStoreMarketing_GetItemsToFeature_Response_Spotlight[];
  daily_deals?: StoreCapsule[];
  specials?: StoreCapsule[];
  purchase_recommendations?: StoreCapsule[];
}

export interface CStoreMarketing_GetItemsToFeature_Response_Spotlight {
  item_id?: StoreItemID;
  associated_item?: StoreItem;
  spotlight_template?: string;
  spotlight_title?: string;
  spotlight_body?: string;
  asset_url?: string;
  spotlight_link_url?: string;
  start_date?: number;
  end_date?: number;
}

export interface CStorePageCluster {
  capsule_lists?: CStorePageCluster_CapsuleList[];
  takeover?: StoreCapsule;
  assets?: CStorePageCluster_Asset[];
  custom_assets?: CStorePageCluster_Asset[];
  layout?: string;
  fields?: CStorePageCluster_Field[];
}

export interface CStorePageCluster_Asset {
  asset_name?: string;
  asset_path?: string;
}

export interface CStorePageCluster_CapsuleList {
  name?: string;
  capsules?: StoreCapsule[];
  max_visible?: number;
  max_unreleased?: number;
}

export interface CStorePageCluster_Field {
  name?: string;
  value?: string;
}

export interface CStorePageFilter {
  sale_filter?: CStorePageFilter_SalePageFilter;
  content_hub_filter?: CStorePageFilter_ContentHubFilter;
  store_filters?: CStorePageFilter_StoreFilter[];
}

export interface CStorePageFilter_ContentHubFilter {
  hub_type?: string;
  hub_category?: string;
  hub_tagid?: number;
  discount_filter?: number;
  optin?: CStorePageFilter_ContentHubFilter_OptInInfo;
}

export interface CStorePageFilter_ContentHubFilter_OptInInfo {
  name?: string;
  optin_tagid?: number;
  prune_tagid?: number;
  optin_only?: boolean;
}

export interface CStorePageFilter_SalePageFilter {
  sale_tagid?: number;
  creator_clan_account_id?: number;
}

export interface CStorePageFilter_StoreFilter {
  filter_json?: string;
  cache_key?: string;
}

export type CStorePreferences_GetIgnoreList_Request = Record<string, never>;

export interface CStorePreferences_GetIgnoreList_Response {
  ignore_list?: CStorePreferences_GetIgnoreList_Response_IgnoreListEntry[];
}

export interface CStorePreferences_GetIgnoreList_Response_IgnoreListEntry {
  appid?: number;
  packageid?: number;
  reason?: number;
}

export interface CStoreQuery_GetItemByUserCombinedTagsPriority_Request {
  sort?: number;
  max_items?: number;
  randomize?: boolean;
  include_packages?: boolean;
  include_bundles?: boolean;
  filters?: CStorePageFilter;
  context?: StoreBrowseContext;
}

export interface CStoreQuery_GetItemByUserCombinedTagsPriority_Response {
  tagid?: number[];
  store_item_ids?: StoreItemID[];
  tag_name?: string[];
}

export interface CStoreQuery_GetItemsByUserRecommendedTags_Request {
  filters?: CStorePageFilter;
  context?: StoreBrowseContext;
  sections?: CStoreQuery_GetItemsByUserRecommendedTags_Request_Section[];
  recommended_tags?: CStoreQuery_GetItemsByUserRecommendedTags_Request_RecommendedTag[];
}

export interface CStoreQuery_GetItemsByUserRecommendedTags_Request_RecommendedTag {
  tagid?: number;
  name?: string;
}

export interface CStoreQuery_GetItemsByUserRecommendedTags_Request_Section {
  sort?: number;
  min_items?: number;
  randomize?: boolean;
  include_packages?: boolean;
  include_bundles?: boolean;
  include_dlc?: boolean;
  min_discount_percent?: number;
}

export interface CStoreQuery_GetItemsByUserRecommendedTags_Response {
  sections?: CStoreQuery_GetItemsByUserRecommendedTags_Response_Section[];
}

export interface CStoreQuery_GetItemsByUserRecommendedTags_Response_Section {
  tagid?: number;
  store_item_ids?: StoreItemID[];
  tag_name?: string;
}

export interface CStoreQuery_GetSaleBrowserItems_Request {
  context?: StoreBrowseContext;
  flavor?: number;
  store_page_filter?: CStorePageFilter;
  excluded_content_descriptors?: number[];
  start?: number;
  count?: number;
  prioritize_discounts?: boolean;
  allow_demos?: boolean;
  request_facet_counts?: boolean;
  search_term?: string;
}

export interface CStoreQuery_GetSaleBrowserItems_Response {
  ids?: StoreItemID[];
  total_matching?: number;
  more_results_remaining?: boolean;
  facet_fields?: CStoreQuery_GetSaleBrowserItems_Response_FacetField[];
}

export interface CStoreQuery_GetSaleBrowserItems_Response_FacetField {
  field?: string;
  values?: CStoreQuery_GetSaleBrowserItems_Response_FacetValue[];
}

export interface CStoreQuery_GetSaleBrowserItems_Response_FacetValue {
  value?: string;
  count?: number;
}

export interface CStoreQuery_MoreLikeThis_Request {
  query_name?: string;
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
  item_id?: StoreItemID;
  count?: number;
  filters?: CStoreQueryFilters;
  options?: CStoreQuery_MoreLikeThis_Request_MoreLikeThisOptions;
}

export interface CStoreQuery_MoreLikeThis_Request_MoreLikeThisOptions {
  tag_weight?: number;
  exclude_featured_creator_homes?: boolean;
  apply_user_preferences?: boolean;
}

export interface CStoreQuery_MoreLikeThis_Response {
  metadata?: CStoreQueryResultMetadata;
  ids?: StoreItemID[];
  store_items?: StoreItem[];
}

export interface CStoreQuery_Query_Request {
  query_name?: string;
  query?: CStoreQueryParams;
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
  override_country_code?: string;
  apply_user_preferences?: boolean;
}

export interface CStoreQuery_Query_Response {
  metadata?: CStoreQueryResultMetadata;
  ids?: StoreItemID[];
  store_items?: StoreItem[];
}

export interface CStoreQuery_SearchSuggestions_Request {
  query_name?: string;
  context?: StoreBrowseContext;
  search_term?: string;
  max_results?: number;
  filters?: CStoreQueryFilters;
  data_request?: StoreBrowseItemDataRequest;
  use_spellcheck?: boolean;
  search_tags?: boolean;
  search_creators?: boolean;
  use_name_match_scoring?: boolean;
}

export interface CStoreQuery_SearchSuggestions_Response {
  metadata?: CStoreQueryResultMetadata;
  ids?: StoreItemID[];
  store_items?: StoreItem[];
}

export interface CStoreQueryFilters {
  released_only?: boolean;
  coming_soon_only?: boolean;
  type_filters?: CStoreQueryFilters_TypeFilters;
  exclude_from?: number[];
  predefined_filter?: CStoreQueryFilters_PredefinedFilter;
  tagids_must_match?: CStoreQueryFilters_TagFilter[];
  tagids_exclude?: number[];
  price_filters?: CStoreQueryFilters_PriceFilters;
  release_date_filter?: CStoreQueryFilters_ReleaseDateFilter;
  content_descriptors_must_match?: number[];
  content_descriptors_excluded?: number[];
  discounted_dates_filter?: CStoreQueryFilters_DiscountedDatesFilter;
  compatibility_filter?: CStoreQueryFilters_CompatibilityFilter;
  review_score_filter?: CStoreQueryFilters_ReviewScoreFilter;
  discount_ends_within_hours?: number;
  regional_top_n_sellers?: number;
  global_top_n_sellers?: number;
  regional_long_term_top_n_sellers?: number;
  global_long_term_top_n_sellers?: number;
  store_page_filter?: CStorePageFilter;
  parent_appids?: number[];
  creator_clan_account_ids_exclude?: number[];
  platform_filter?: CStoreQueryFilters_PlatformFilter;
  mod_for_engine_appids?: number[];
  categoryids_must_match?: CStoreQueryFilters_CategoryFilter[];
}

export interface CStoreQueryFilters_CategoryFilter {
  categoryids?: number[];
}

export interface CStoreQueryFilters_CompatibilityFilter {
  device?: number;
  categories?: number[];
}

export interface CStoreQueryFilters_DiscountedDatesFilter {
  start_date?: number;
  end_date?: number;
  allow_partial_overlap?: boolean;
}

export interface CStoreQueryFilters_PlatformFilter {
  include_windows?: boolean;
  include_mac?: boolean;
  include_linux?: boolean;
}

export interface CStoreQueryFilters_PredefinedFilter {
  filter_type?: number;
  language_preferences?: number[];
}

export interface CStoreQueryFilters_PriceFilters {
  only_free_items?: boolean;
  exclude_free_items?: boolean;
  min_discount_percent?: number;
}

export interface CStoreQueryFilters_ReleaseDateFilter {
  release_date_type?: number;
  start_date?: number;
  end_date?: number;
}

export interface CStoreQueryFilters_ReviewScoreFilter {
  min_score?: number;
  allow_unreviewed?: boolean;
}

export interface CStoreQueryFilters_TagFilter {
  tagids?: number[];
}

export interface CStoreQueryFilters_TypeFilters {
  include_apps?: boolean;
  include_packages?: boolean;
  include_bundles?: boolean;
  include_games?: boolean;
  include_demos?: boolean;
  include_mods?: boolean;
  include_dlc?: boolean;
  include_software?: boolean;
  include_video?: boolean;
  include_hardware?: boolean;
  include_series?: boolean;
  include_music?: boolean;
  dlc_for_appid?: number;
}

export interface CStoreQueryParams {
  start?: number;
  count?: number;
  sort?: number;
  filters?: CStoreQueryFilters;
}

export interface CStoreQueryPerResultMetadata {
  id?: StoreItemID;
  score?: number;
  spellcheck_generated_result?: boolean;
}

export interface CStoreQueryResultMetadata {
  total_matching_records?: number;
  start?: number;
  count?: number;
  per_result_metadata?: CStoreQueryPerResultMetadata[];
  spellcheck_suggestions?: string[];
}

export interface CStoreRecommendations_GetLiveSales_Request {
  start?: number;
  count?: number;
}

export interface CStoreRecommendations_GetLiveSales_Response {
  sales?: CStoreRecommendations_GetLiveSales_Response_Sale[];
  total_count?: number;
}

export interface CStoreRecommendations_GetLiveSales_Response_Sale {
  clan_account_id?: number;
  clan_event_gid?: bigint;
}

export interface CStoreRecommendations_GetPackagePurchaseRecommendations_Request {
  count?: number;
  additional_source_items?: StoreItemID[];
  short_term?: boolean;
  on_sale_only?: boolean;
  context?: StoreBrowseContext;
}

export interface CStoreRecommendations_GetPackagePurchaseRecommendations_Response {
  recommendations?: CStoreRecommendations_GetPackagePurchaseRecommendations_Response_Recommendation[];
}

export interface CStoreRecommendations_GetPackagePurchaseRecommendations_Response_Recommendation {
  item_id?: StoreItemID;
  weight?: number;
}

export interface CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Request {
  count?: number;
  item_ids?: StoreItemID[];
  short_term?: boolean;
  on_sale_only?: boolean;
  context?: StoreBrowseContext;
}

export interface CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response {
  recommendations?: CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response_Recommendation[];
}

export interface CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response_Recommendation {
  item_id?: StoreItemID;
  weight?: number;
}

export interface CStoreTopSellers_GetCountryList_Request {
  language?: string;
}

export interface CStoreTopSellers_GetCountryList_Response {
  countries?: CStoreTopSellers_GetCountryList_Response_Country[];
}

export interface CStoreTopSellers_GetCountryList_Response_Country {
  country_code?: string;
  name?: string;
}

export interface CStoreTopSellers_GetWeeklyTopSellers_Request {
  country_code?: string;
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
  start_date?: number;
  page_start?: number;
  page_count?: number;
}

export interface CStoreTopSellers_GetWeeklyTopSellers_Response {
  start_date?: number;
  ranks?: CStoreTopSellers_GetWeeklyTopSellers_Response_TopSellersRank[];
  next_page_start?: number;
}

export interface CStoreTopSellers_GetWeeklyTopSellers_Response_TopSellersRank {
  rank?: number;
  appid?: number;
  item?: StoreItem;
  last_week_rank?: number;
  consecutive_weeks?: number;
  first_top100?: boolean;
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
  supported_colorspaces?: number[];
  supported_audio_codecs?: number[];
  supported_video_codecs?: number[];
  can_toggle_fullscreen?: boolean;
  supports_video_frame_header?: boolean;
}

export interface CStreamingClientConfig {
  quality?: number;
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
  p2p_scope?: number;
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
  display_style?: number;
  hdr_mode?: number;
}

export interface CStreamingServerConfig {
  host_play_audio?: number;
  custom_display_device?: string;
  display_resolution_setting?: number;
  custom_display_resolution_x?: number;
  custom_display_resolution_y?: number;
  display_refresh_rate_setting?: number;
  custom_display_refresh_rate?: string;
  display_hdr_setting?: number;
  custom_display_hdr?: boolean;
  enable_capture_nvfbc?: boolean;
  enable_hardware_encoding?: boolean;
  software_encoding_threads?: number;
  enable_traffic_priority?: boolean;
}

export interface CStreamVideoLimit {
  codec?: number;
  mode?: CStreamVideoMode;
  bitrate_kbps?: number;
  burst_bitrate_kbps?: number;
}

export interface CStreamVideoMode {
  width?: number;
  height?: number;
  refresh_rate?: number;
  refresh_rate_numerator?: number;
  refresh_rate_denominator?: number;
}

export interface CSupportAgents_GetQuickText_Request {
  quicktext_id?: number;
  language?: string;
  from_sql?: boolean;
}

export interface CSupportAgents_GetQuickText_Response {
  quicktext?: CSupportData_QuickText;
  english_reference?: CSupportData_QuickTextContent;
  localization_url?: string;
}

export interface CSupportData_QuickText {
  quicktext_id?: number;
  requires_update?: boolean;
  title?: string;
  hidden?: boolean;
  approved?: boolean;
  help_request_types?: number[];
  content?: CSupportData_QuickTextContent;
  button_text?: string;
  replacement?: boolean;
  payment_methods?: number[];
  appids?: number[];
  escalation_level?: number;
  partner_only?: boolean;
}

export interface CSupportData_QuickTextContent {
  content?: string;
  major_revision?: number;
  minor_revision?: number;
  author?: number;
  last_update?: number;
  language?: number;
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
  platform_type?: number;
  token_state?: number;
  owner_steamid?: bigint;
  os_platform?: number;
  os_type?: number;
  auth_type?: number;
  gaming_device_type?: number;
  first_seen?: CSupportRefreshTokenDescription_TokenUsageEvent;
  last_seen?: CSupportRefreshTokenDescription_TokenUsageEvent;
}

export interface CSupportRefreshTokenDescription_TokenUsageEvent {
  time?: number;
  ip?: CMsgIPAddress;
  country?: string;
  state?: string;
  city?: string;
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

export interface CTimelineEntry {
  timeline_id?: string;
  entry_id?: bigint;
  time?: bigint;
  type?: number;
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

export interface CTopAppNewRelease {
  appid?: number;
  rtime_release?: number;
  app_release_rank?: number;
}

export interface CTransportAuth_Authenticate_Request {
  auth_key?: string;
}

export type CTransportAuth_Authenticate_Response = Record<string, never>;

export type CTransportAuth_StartShutdown_Notification = Record<string, never>;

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
  next_step?: number;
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
  next_step?: number;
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
  device_identifier?: string;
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
  include?: number;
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
  usage_type?: number;
  confirmation_type?: number;
  confirmation_action?: number;
}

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
  promotions?: CUserAccount_GetAvailableValveDiscountPromotions_Response_ValveDiscountPromotionDetails[];
}

export interface CUserAccount_GetAvailableValveDiscountPromotions_Response_ValveDiscountPromotionDetails {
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
  desktop_notification_level?: number;
  mobile_notification_level?: number;
  time_last_group_ack?: number;
  unread_indicator_muted?: boolean;
  direct_messages_allowed?: boolean;
}

export interface CUserChatRoomState {
  chat_id?: bigint;
  time_joined?: number;
  time_last_ack?: number;
  desktop_notification_level?: number;
  mobile_notification_level?: number;
  time_last_mention?: number;
  unread_indicator_muted?: boolean;
  time_first_unread?: number;
}

export interface CUserGameActivity_Event {
  timestamp?: number;
  event_type?: number;
  event_sub_type?: number;
  data1?: bigint;
  data2?: bigint;
  data3?: bigint;
  data4?: bigint;
  item_appid?: number;
  item_contextid?: bigint;
  item_assetid?: bigint;
  proto_data?: Buffer;
}

export interface CUserGameActivity_GetActivity_Request {
  steamid?: bigint;
  appid?: number;
  count?: number;
  starttime?: number;
  endtime?: number;
}

export interface CUserGameActivity_GetActivity_Response {
  steamid?: bigint;
  appid?: number;
  events?: CUserGameActivity_Event[];
}

export interface CUserGameNote {
  id?: string;
  appid?: number;
  shortcut_name?: string;
  shortcutid?: number;
  ordinal?: number;
  time_created?: number;
  time_modified?: number;
  title?: string;
  content?: string;
}

export interface CUserGameNotes_DeleteNote_Request {
  appid?: number;
  shortcut_name?: string;
  shortcutid?: number;
  note_id?: string;
}

export type CUserGameNotes_DeleteNote_Response = Record<string, never>;

export type CUserGameNotes_GetGamesWithNotes_Request = Record<string, never>;

export interface CUserGameNotes_GetGamesWithNotes_Response {
  games_with_notes?: CUserGameNotes_GetGamesWithNotes_Response_GameWithNotes[];
}

export interface CUserGameNotes_GetGamesWithNotes_Response_GameWithNotes {
  appid?: number;
  shortcutid?: number;
  shortcut_name?: string;
  last_modified?: number;
  note_count?: number;
}

export interface CUserGameNotes_GetNotesForGame_Request {
  appid?: number;
  shortcut_name?: string;
  shortcutid?: number;
  include_content?: boolean;
}

export interface CUserGameNotes_GetNotesForGame_Response {
  notes?: CUserGameNote[];
}

export interface CUserGameNotes_SaveNote_Request {
  appid?: number;
  shortcut_name?: string;
  shortcutid?: number;
  note_id?: string;
  create_new?: boolean;
  title?: string;
  content?: string;
}

export interface CUserGameNotes_SaveNote_Response {
  note_id?: string;
}

export interface CUserInterface_CuratorData {
  clanid?: number;
  listid?: bigint;
}

export interface CUserInterface_NavData {
  domain?: string;
  controller?: string;
  method?: string;
  submethod?: string;
  feature?: string;
  depth?: number;
  countrycode?: string;
  webkey?: bigint;
  is_client?: boolean;
  curator_data?: CUserInterface_CuratorData;
  is_likely_bot?: boolean;
  is_utm?: boolean;
}

export interface CUserNews_Event {
  eventtype?: number;
  eventtime?: number;
  steamid_actor?: bigint;
  steamid_target?: bigint;
  gameid?: bigint;
  packageid?: number;
  shortcutid?: number;
  achievement_names?: string[];
  clan_eventid?: bigint;
  clan_announcementid?: bigint;
  publishedfileid?: bigint;
  event_last_mod_time?: number;
  appids?: number[];
  event_post_time?: number;
}

export interface CUserNews_GetAppDetailsSpotlight_Request {
  appid?: number;
  include_already_seen?: boolean;
}

export interface CUserNews_GetAppDetailsSpotlight_Response {
  events?: CUserNews_GetAppDetailsSpotlight_Response_FeaturedEvent[];
}

export interface CUserNews_GetAppDetailsSpotlight_Response_FeaturedEvent {
  event_type?: number;
  event_time?: number;
  clan_id?: bigint;
  clan_announcementid?: bigint;
  appid?: number;
  rtime32_last_modified?: number;
}

export interface CUserNews_GetUserNews_Request {
  count?: number;
  starttime?: number;
  endtime?: number;
  language?: string;
  filterflags?: number;
  filterappid?: number;
}

export interface CUserNews_GetUserNews_Response {
  news?: CUserNews_Event[];
  achievement_display_data?: CUserNewsAchievementDisplayData[];
}

export interface CUserNewsAchievementDisplayData {
  appid?: number;
  achievements?: CUserNewsAchievementDisplayData_CAchievement[];
}

export interface CUserNewsAchievementDisplayData_CAchievement {
  name?: string;
  display_name?: string;
  display_description?: string;
  icon?: string;
  unlocked_pct?: number;
  hidden?: boolean;
}

export interface CUserPlaytimeStats {
  total_stats?: CPlaytimeStats;
  games?: CGamePlaytimeStats[];
  playtime_streak?: CPlaytimeStreak;
  months?: CMonthlyPlaytimeStats[];
  game_summary?: CGameSummary[];
  demos_played?: number;
  game_rankings?: CGameRankings;
  playtests_played?: number;
  summary_stats?: CUserPlaytimeSummaryStats;
  substantial?: boolean;
  tag_stats?: CUserTagStats;
  by_numbers?: CPlaytimeByNumbers;
}

export interface CUserPlaytimeSummaryStats {
  total_achievements?: number;
  total_games_with_achievements?: number;
  total_rare_achievements?: number;
}

export interface CUserReviews_BackfillSavedHardware_Request {
  saved_hardware_id?: bigint;
}

export interface CUserReviews_BackfillSavedHardware_Response {
  num_backfilled?: number;
}

export interface CUserReviews_CheckCanUserWriteReview_Request {
  appid?: number;
  country_code?: string;
}

export interface CUserReviews_CheckCanUserWriteReview_Response {
  eligibility?: number;
  playtime_minutes?: number;
}

export interface CUserReviews_GetFriendsRecommendedApp_Request {
  appid?: number;
}

export interface CUserReviews_GetFriendsRecommendedApp_Response {
  accountids_recommended?: number[];
  accountids_not_recommended?: number[];
}

export interface CUserReviews_GetIndividualRecommendations_Request {
  requests?: CUserReviews_GetIndividualRecommendations_Request_RecommendationRequest[];
}

export interface CUserReviews_GetIndividualRecommendations_Request_RecommendationRequest {
  steamid?: bigint;
  appid?: number;
}

export interface CUserReviews_GetIndividualRecommendations_Response {
  recommendations?: RecommendationDetails[];
}

export interface CUserReviews_Recommendation_LoyaltyReaction {
  reaction_type?: number;
  count?: number;
}

export interface CUserReviews_Recommendation_Tag {
  id?: number;
  ranges?: CUserReviews_Recommendation_Tag_Range[];
}

export interface CUserReviews_Recommendation_Tag_Range {
  start?: number;
  end?: number;
}

export interface CUserReviews_Update_Request {
  recommendationid?: bigint;
  review_text?: string;
  voted_up?: boolean;
  is_public?: boolean;
  language?: string;
  is_in_early_access?: boolean;
  received_compensation?: boolean;
  comments_disabled?: boolean;
  hide_in_steam_china?: boolean;
  saved_hardware_id?: bigint;
}

export type CUserReviews_Update_Response = Record<string, never>;

export type CUserStoreVisit_GetFrequentlyVisitedPages_Request = Record<string, never>;

export interface CUserStoreVisit_GetFrequentlyVisitedPages_Response {
  visit_data?: CUserStoreVisitData;
  frequent_hubs?: CUserStoreVisit_GetFrequentlyVisitedPages_Response_FrequentHubs[];
}

export interface CUserStoreVisit_GetFrequentlyVisitedPages_Response_FrequentHubs {
  item_id?: StoreItemID;
  time_visit?: number;
  visit_count?: number;
}

export interface CUserStoreVisit_GetMostVisitedItemsOnStore_Request {
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
  count?: number;
}

export interface CUserStoreVisit_GetMostVisitedItemsOnStore_Response {
  item_ids?: StoreItemID[];
  items?: StoreItem[];
}

export interface CUserStoreVisitData {
  recent_apps?: CUserStoreVisitData_RecentApps[];
}

export interface CUserStoreVisitData_RecentApps {
  item_id?: StoreItemID;
  time_visit?: number;
}

export interface CUserTagStats {
  stats?: CUserTagStats_Tag[];
}

export interface CUserTagStats_Tag {
  tag_id?: number;
  tag_weight?: number;
  tag_weight_pre_selection?: number;
}

export interface CUserYearInReviewStats {
  account_id?: number;
  year?: number;
  playtime_stats?: CUserPlaytimeStats;
  privacy_state?: number;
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
  request_headers?: CVideo_GameRecordingSegmentUploadInfo_HTTPHeaders[];
}

export interface CVideo_GameRecordingSegmentUploadInfo_HTTPHeaders {
  name?: string;
  value?: string;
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

export interface CVideoManagerClipID {
  video_manager_clip_id?: bigint;
  video_manager_video_id?: bigint;
  server_timeline_id?: bigint;
  manifest_url?: string;
  duration_ms?: number;
  start_offset_ms?: number;
}

export interface CVirtualItemRewardDefinition {
  eventid?: number;
  item_bucket?: number;
  appid?: number;
  active?: boolean;
  rarity?: number;
  package_to_grant?: number;
  game_item_id?: bigint;
  community_item_class?: number;
  community_item_type?: number;
  loyalty_point_type?: number;
  amount?: bigint;
  rtime_time_active?: number;
  loyalty_reward_defid?: number;
  user_badge_to_grant?: number;
  user_badge_level?: number;
  virtual_item_def_id?: number;
}

export interface CVirtualMenuCreateDestroy {
  created?: boolean;
  controller_idx?: number;
  menu_idx?: number;
  source?: number;
  x_position?: number;
  y_position?: number;
  opacity?: number;
  scale?: number;
  show_labels?: boolean;
  force_on?: boolean;
  appID?: number;
  menu_style?: number;
  popup_keys?: CVirtualMenuCreateDestroy_TouchMenuKey[];
}

export interface CVirtualMenuCreateDestroy_TouchMenuKey {
  key_idx?: number;
  bound?: boolean;
  placeholder?: boolean;
  binding_type?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  description?: string;
  label?: string;
  glyph_path?: string;
  icon_filename?: string;
  color_foreground?: string;
  color_background?: string;
  quandrants?: number;
}

export interface CVirtualMenuKey {
  key_index?: number;
  bound?: boolean;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  description?: string;
  label?: string;
  glyph_path?: string;
  icon_filename?: string;
  color_foreground?: string;
  color_background?: string;
  quadrants?: number;
  binding_type?: number;
}

export interface CVoiceChat_AllMembersStatus_Notification {
  voice_chatid?: bigint;
  users?: CVoiceChat_UserVoiceStatus_Notification[];
}

export interface CVoiceChat_AnswerOneOnOneChat_Request {
  voice_chatid?: bigint;
  steamid_partner?: bigint;
  accepted_request?: boolean;
}

export type CVoiceChat_AnswerOneOnOneChat_Response = Record<string, never>;

export interface CVoiceChat_EndOneOnOneChat_Request {
  steamid_partner?: bigint;
}

export type CVoiceChat_EndOneOnOneChat_Response = Record<string, never>;

export interface CVoiceChat_LeaveOneOnOneChat_Request {
  steamid_partner?: bigint;
  voice_chatid?: bigint;
}

export type CVoiceChat_LeaveOneOnOneChat_Response = Record<string, never>;

export interface CVoiceChat_LeaveVoiceChat_Request {
  voice_chatid?: bigint;
}

export type CVoiceChat_LeaveVoiceChat_Response = Record<string, never>;

export interface CVoiceChat_OneOnOneChatRequested_Notification {
  voice_chatid?: bigint;
  steamid_partner?: bigint;
}

export interface CVoiceChat_OneOnOneChatRequestResponse_Notification {
  voicechat_id?: bigint;
  steamid_partner?: bigint;
  accepted_request?: boolean;
}

export interface CVoiceChat_RequestOneOnOneChat_Request {
  steamid_partner?: bigint;
}

export interface CVoiceChat_RequestOneOnOneChat_Response {
  voice_chatid?: bigint;
}

export interface CVoiceChat_UpdateUserVideoStatus_Request {
  voice_chatid?: bigint;
  user_steamid?: bigint;
  accept_webrtc_video?: boolean;
}

export type CVoiceChat_UpdateUserVideoStatus_Response = Record<string, never>;

export interface CVoiceChat_UpdateVoiceChatWebRTCData_Request {
  voice_chatid?: bigint;
  ip_webrtc_server?: number;
  port_webrtc_server?: number;
  ip_webrtc_client?: number;
  port_webrtc_client?: number;
  ssrc_my_sending_stream?: number;
  user_agent?: string;
  has_audio_worklets_support?: boolean;
  has_webrtc_data_channel?: boolean;
  accepts_webrtc_video?: boolean;
  sends_webrtc_video?: boolean;
}

export interface CVoiceChat_UpdateVoiceChatWebRTCData_Response {
  send_client_voice_logs?: boolean;
}

export interface CVoiceChat_UploadClientVoiceChatLogs_Request {
  voice_chatid?: bigint;
  client_voice_logs_new_lines?: string;
}

export type CVoiceChat_UploadClientVoiceChatLogs_Response = Record<string, never>;

export interface CVoiceChat_UserJoinedVoiceChat_Notification {
  voice_chatid?: bigint;
  user_steamid?: bigint;
  chatid?: bigint;
  one_on_one_steamid_lower?: bigint;
  one_on_one_steamid_higher?: bigint;
  chat_group_id?: bigint;
  user_sessionid?: number;
}

export interface CVoiceChat_UserLeftVoiceChat_Notification {
  voice_chatid?: bigint;
  user_steamid?: bigint;
  chatid?: bigint;
  one_on_one_steamid_lower?: bigint;
  one_on_one_steamid_higher?: bigint;
  chat_group_id?: bigint;
  user_sessionid?: number;
}

export interface CVoiceChat_UserVoiceStatus_Notification {
  voice_chatid?: bigint;
  user_steamid?: bigint;
  user_muted_mic_locally?: boolean;
  user_muted_output_locally?: boolean;
  user_has_no_mic_for_session?: boolean;
  user_webaudio_sample_rate?: number;
  user_sends_video?: boolean;
}

export interface CVoiceChat_VoiceChatEnded_Notification {
  voice_chatid?: bigint;
  one_on_one_steamid_lower?: bigint;
  one_on_one_steamid_higher?: bigint;
  chatid?: bigint;
  chat_group_id?: bigint;
}

export interface CVRGamepadUI_Frame {
  frame_id?: number;
  menu?: CVRGamepadUI_Frame_FrameMenu;
  action_definitions?: CVRGamepadUIShared_Action[];
  controls?: CVRGamepadUI_Frame_FrameControls;
  is_vrlink_remote?: boolean;
  frame_actions?: CVRGamepadUI_Frame_FrameActions;
  steamui_page_overlay_keys?: string[];
  is_streaming_client?: boolean;
  dock_location?: number;
  game_app_id?: number;
}

export interface CVRGamepadUI_Frame_FrameActions {
  focus_main_panel_action?: number;
  focus_left_frame_menu_action?: number;
}

export interface CVRGamepadUI_Frame_FrameControls {
  items_for_bottom_frame_controls?: CVRGamepadUI_Frame_FrameControls_Item[];
  items_for_tab_hover_menu?: CVRGamepadUI_Frame_FrameControls_Item[];
}

export interface CVRGamepadUI_Frame_FrameControls_Item {
  type?: number;
  action_id?: number;
}

export interface CVRGamepadUI_Frame_FrameMenu {
  items_for_left_frame_menu?: CVRGamepadUI_Frame_FrameMenu_Item[];
  items_for_tab_hover_menu?: CVRGamepadUI_Frame_FrameMenu_Item[];
}

export interface CVRGamepadUI_Frame_FrameMenu_Item {
  type?: number;
  action_id?: number;
  steam_main_menu_options?: CVRGamepadUI_Frame_FrameMenu_Item_SteamMainMenuOptions;
  steam_game_info?: CVRGamepadUI_Frame_FrameMenu_Item_SteamGameInfo;
  steam_game_window_item_options?: CVRGamepadUI_Frame_FrameMenu_Item_SteamGameWindowItemsOptions;
}

export interface CVRGamepadUI_Frame_FrameMenu_Item_SteamGameInfo {
  app_id?: number;
}

export interface CVRGamepadUI_Frame_FrameMenu_Item_SteamGameWindowItemsOptions {
  show_for_single_window?: boolean;
}

export interface CVRGamepadUI_Frame_FrameMenu_Item_SteamMainMenuOptions {
  allow_show_as_active?: boolean;
}

export interface CVRGamepadUI_Message_CycleDashboardFocus_Request {
  target_frame_id?: number;
}

export type CVRGamepadUI_Message_CycleDashboardFocus_Response = Record<string, never>;

export interface CVRGamepadUI_Message_DashboardActionInvoked_Request {
  action_id?: number;
  toggle_value?: boolean;
}

export type CVRGamepadUI_Message_DashboardActionInvoked_Response = Record<string, never>;

export interface CVRGamepadUI_Message_DashboardDesktopWindowClicked_Request {
  window_id?: number;
}

export type CVRGamepadUI_Message_DashboardDesktopWindowClicked_Response = Record<string, never>;

export interface CVRGamepadUI_Message_DashboardTabClicked_Request {
  tab_id?: number;
}

export type CVRGamepadUI_Message_DashboardTabClicked_Response = Record<string, never>;

export interface CVRGamepadUI_Message_Error_Response {
  error_code?: number;
  error_description?: string;
  origin?: number;
  was_transmitted?: boolean;
}

export interface CVRGamepadUI_Message_ExecuteSteamURL_Request {
  url?: string;
}

export type CVRGamepadUI_Message_ExecuteSteamURL_Response = Record<string, never>;

export type CVRGamepadUI_Message_FocusDashboardBar_Request = Record<string, never>;

export type CVRGamepadUI_Message_FocusDashboardBar_Response = Record<string, never>;

export interface CVRGamepadUI_Message_GamepadButtonAction_Request {
  button?: number;
  button_down?: boolean;
  repeat?: boolean;
}

export type CVRGamepadUI_Message_GamepadButtonAction_Response = Record<string, never>;

export interface CVRGamepadUI_Message_GetAppIcon_Request {
  app_id?: number;
}

export interface CVRGamepadUI_Message_GetAppIcon_Response {
  icon_url?: string;
}

export interface CVRGamepadUI_Message_Header {
  name?: string;
  message_id?: number;
  response_to_message_id?: number;
  is_error_response?: boolean;
}

export interface CVRGamepadUI_Message_HideDashboardPopup_Request {
  dashboard_popup_id?: number;
}

export type CVRGamepadUI_Message_HideDashboardPopup_Response = Record<string, never>;

export type CVRGamepadUI_Message_InitFrameSystem_Request = Record<string, never>;

export type CVRGamepadUI_Message_InitFrameSystem_Response = Record<string, never>;

export interface CVRGamepadUI_Message_NavigateInstance_Request {
  navigate_overlay_for_app_id?: number;
  location?: number;
}

export type CVRGamepadUI_Message_NavigateInstance_Response = Record<string, never>;

export interface CVRGamepadUI_Message_RemoteVideoStream_Request {
  source_accountid?: number;
  video_uniqueid?: string;
}

export type CVRGamepadUI_Message_RemoteVideoStream_Response = Record<string, never>;

export interface CVRGamepadUI_Message_ReportVRPanelErrorBoundaryError_Request {
  error_name?: string;
  error_message_with_stack?: string;
}

export type CVRGamepadUI_Message_ReportVRPanelErrorBoundaryError_Response = Record<string, never>;

export interface CVRGamepadUI_Message_RequestAppQuit_Request {
  app_id?: number;
}

export interface CVRGamepadUI_Message_RequestAppQuit_Response {
  result?: number;
}

export type CVRGamepadUI_Message_ResetHMDPerfSettings_Request = Record<string, never>;

export type CVRGamepadUI_Message_ResetHMDPerfSettings_Response = Record<string, never>;

export type CVRGamepadUI_Message_ResetHMDSettings_Request = Record<string, never>;

export type CVRGamepadUI_Message_ResetHMDSettings_Response = Record<string, never>;

export interface CVRGamepadUI_Message_SetAppVRInputPreference_Request {
  app_id?: number;
  prefers_steam_input?: boolean;
}

export type CVRGamepadUI_Message_SetAppVRInputPreference_Response = Record<string, never>;

export interface CVRGamepadUI_Message_SetCurrentLanguage_Request {
  language?: string;
}

export type CVRGamepadUI_Message_SetCurrentLanguage_Response = Record<string, never>;

export interface CVRGamepadUI_Message_SetDisplayBrightness_Request {
  user_brightness_value?: number;
}

export type CVRGamepadUI_Message_SetDisplayBrightness_Response = Record<string, never>;

export interface CVRGamepadUI_Message_SetHMDSettings_Request {
  user_brightness_value?: number;
  refresh_rate_value?: number;
  supersample_manual_override?: boolean;
  supersample_scale_value?: number;
  frames_to_throttle?: number;
  motion_smoothing?: boolean;
  performance_profile_value?: string;
  perf_graph_in_hmd?: boolean;
  record_vr_stats?: boolean;
  record_tracking?: boolean;
  env_brightness_construct_theater?: number;
  env_brightness_construct_nominal?: number;
}

export type CVRGamepadUI_Message_SetHMDSettings_Response = Record<string, never>;

export interface CVRGamepadUI_Message_SetPeripheralIndicatorSuppressed_Request {
  indicator?: number;
  suppressed?: boolean;
}

export type CVRGamepadUI_Message_SetPeripheralIndicatorSuppressed_Response = Record<string, never>;

export interface CVRGamepadUI_Message_SetSpatializeEnabled_Request {
  enabled?: boolean;
}

export type CVRGamepadUI_Message_SetSpatializeEnabled_Response = Record<string, never>;

export interface CVRGamepadUI_Message_SetSpatializeSurroundEnabled_Request {
  enabled?: boolean;
}

export type CVRGamepadUI_Message_SetSpatializeSurroundEnabled_Response = Record<string, never>;

export interface CVRGamepadUI_Message_ShowDashboardPopup_Request {
  dashboard_popup_id?: number;
  popup_overlay_key?: string;
  parent_overlay_key?: string;
  origin_on_parent?: CVRGamepadUI_Message_ShowDashboardPopup_Request_NormalizedPosition;
  origin_on_popup?: CVRGamepadUI_Message_ShowDashboardPopup_Request_NormalizedPosition;
  offset?: CVRGamepadUI_Message_ShowDashboardPopup_Request_Position;
  rotation?: CVRGamepadUI_Message_ShowDashboardPopup_Request_Rotation;
  inherit_parent_pitch?: boolean;
  inherit_parent_curvature?: boolean;
  clip_rect?: CVRGamepadUI_Message_ShowDashboardPopup_Request_Rect;
  interactive?: boolean;
  only_visible_with_laser?: boolean;
  parent_device_path?: string;
  special_sort_behavior?: number;
  parent_enum?: number;
  special_identifier?: number;
  scale?: CVRGamepadUI_Message_ShowDashboardPopup_Request_Scale;
}

export interface CVRGamepadUI_Message_ShowDashboardPopup_Request_NormalizedPosition {
  x?: number;
  y?: number;
}

export interface CVRGamepadUI_Message_ShowDashboardPopup_Request_Position {
  x_pixels?: number;
  y_pixels?: number;
  z_pixels?: number;
  x_meters?: number;
  y_meters?: number;
  z_meters?: number;
}

export interface CVRGamepadUI_Message_ShowDashboardPopup_Request_Rect {
  u_min?: number;
  v_min?: number;
  u_max?: number;
  v_max?: number;
}

export interface CVRGamepadUI_Message_ShowDashboardPopup_Request_Rotation {
  pitch_degrees?: number;
  yaw_degrees?: number;
}

export interface CVRGamepadUI_Message_ShowDashboardPopup_Request_Scale {
  scaler_value?: number;
}

export type CVRGamepadUI_Message_ShowDashboardPopup_Response = Record<string, never>;

export interface CVRGamepadUI_Message_ShowGame_Request {
  overlay_key?: string;
}

export type CVRGamepadUI_Message_ShowGame_Response = Record<string, never>;

export interface CVRGamepadUI_Message_ShowOverlay_Request {
  overlay_key?: string;
}

export type CVRGamepadUI_Message_ShowOverlay_Response = Record<string, never>;

export type CVRGamepadUI_Message_ShowPowerMenu_Request = Record<string, never>;

export type CVRGamepadUI_Message_ShowPowerMenu_Response = Record<string, never>;

export interface CVRGamepadUI_Message_UpdateFrameUIs_Request {
  updated_frames?: CVRGamepadUI_Frame[];
  deleted_frames?: number[];
  shown_frames?: number[];
  hidden_frames?: number[];
}

export interface CVRGamepadUI_Message_UpdateFrameUIs_Response {
  results?: CVRGamepadUI_Message_UpdateFrameUIs_Response_FrameUpdateResult[];
}

export interface CVRGamepadUI_Message_UpdateFrameUIs_Response_FrameUpdateResult {
  frame_id?: number;
  frame_menu_dashboard_popup_id?: number;
}

export interface CVRGamepadUIShared_Action {
  action_id?: number;
  display_name?: string;
  invocation?: number;
  icon?: CVRGamepadUIShared_Icon;
  icon_active?: CVRGamepadUIShared_Icon;
  enabled?: boolean;
  active?: boolean;
}

export interface CVRGamepadUIShared_DEPRECATED_DashboardActionIcon {
  enum?: number;
}

export interface CVRGamepadUIShared_DEPRECATED_DashboardBarAction {
  action_id?: number;
  visible_in_dashboard_bar?: boolean;
  enabled?: boolean;
  display_name?: string;
  deprecated_icon?: CVRGamepadUIShared_DEPRECATED_DashboardActionIcon;
  deprecated_icon_active?: CVRGamepadUIShared_DEPRECATED_DashboardActionIcon;
  invocation?: number;
  active?: boolean;
  special_invocation?: number;
  visible_in_menu?: boolean;
  is_menu?: boolean;
  parent_menu_action_id?: number;
  icon?: CVRGamepadUIShared_Icon;
  icon_active?: CVRGamepadUIShared_Icon;
}

export interface CVRGamepadUIShared_DEPRECATED_DashboardTabIcon {
  enum?: number;
  appid?: number;
  overlay?: string;
  hwnd?: number;
}

export interface CVRGamepadUIShared_Icon {
  enum?: number;
  appid?: number;
  overlay?: string;
  hwnd?: number;
}

export interface CVRGamepadUIShared_PathProperty_ClientSettings {
  enable_ui_sounds?: boolean;
}

export interface CVRGamepadUIShared_PathProperty_ClientUserInfo {
  logged_in?: boolean;
  valve_email?: boolean;
  developer_mode_enabled?: boolean;
}

export interface CVRGamepadUIShared_PathProperty_Controllers {
  controllers?: CVRGamepadUIShared_PathProperty_Controllers_Controller[];
  current_controller_index?: number;
}

export interface CVRGamepadUIShared_PathProperty_Controllers_Controller {
  controller_index?: number;
  name?: string;
  controller_type?: number;
  xinput_index?: number;
  serial_number?: string;
  vendor_id?: number;
  product_id?: number;
}

export interface CVRGamepadUIShared_PathProperty_DashboardBarActions {
  deprecated_actions?: CVRGamepadUIShared_DEPRECATED_DashboardBarAction[];
  defined_actions?: CVRGamepadUIShared_Action[];
  bar_buttons?: CVRGamepadUIShared_PathProperty_DashboardBarActions_BarButton[];
  bar_menu_items?: CVRGamepadUIShared_PathProperty_DashboardBarActions_BarMenuItem[];
  playspace_actions?: number[];
}

export interface CVRGamepadUIShared_PathProperty_DashboardBarActions_BarButton {
  type?: number;
  action_id?: number;
  is_main_hamburger_menu?: boolean;
}

export interface CVRGamepadUIShared_PathProperty_DashboardBarActions_BarMenuItem {
  type?: number;
  parent_menu_action_id?: number;
  action_id?: number;
}

export interface CVRGamepadUIShared_PathProperty_DashboardState {
  dashboard_bar_visible?: boolean;
  dashboard_bar_or_child_popup_focused?: boolean;
  vrlink_role?: number;
  vrlink_unified_dashboard?: boolean;
  cycle_dashboard_focus_label?: string;
}

export interface CVRGamepadUIShared_PathProperty_DashboardTabs {
  tabs?: CVRGamepadUIShared_PathProperty_DashboardTabs_Tab[];
  selected_tab_id?: number;
  deprecated_vr_settings_tab_id?: number;
  vr_steam_tab_id?: number;
}

export interface CVRGamepadUIShared_PathProperty_DashboardTabs_Tab {
  tab_id?: number;
  visible_in_dashboard_bar?: boolean;
  display_name?: string;
  deprecated_icon?: CVRGamepadUIShared_DEPRECATED_DashboardTabIcon;
  visible_in_dashboard_bar_hamburger_menu?: boolean;
  icon?: CVRGamepadUIShared_Icon;
  associated_frame_id?: number;
}

export interface CVRGamepadUIShared_PathProperty_DesktopWindows {
  windows?: CVRGamepadUIShared_PathProperty_DesktopWindows_Window[];
}

export interface CVRGamepadUIShared_PathProperty_DesktopWindows_Window {
  window_id?: number;
  hwnd?: number;
  title?: string;
  tab_id?: number;
}

export interface CVRGamepadUIShared_PathProperty_HMDSettings {
  display_brightness_user_value?: number;
  display_brightness_min?: number;
  display_brightness_max?: number;
  display_refresh_rate_value?: number;
  display_refresh_rates_available?: number[];
  supersample_manual_override?: boolean;
  supersample_scale_value?: number;
  supersample_scale_min?: number;
  supersample_scale_max?: number;
  supersample_scale_step?: number;
  supersample_effective_resolution?: number[];
  frames_to_throttle_value?: number;
  motion_smoothing_value?: boolean;
  gamescope_framerate_limit?: number;
  env_theater_active?: boolean;
  env_brightness_construct_theater?: CVRGamepadUIShared_RichFloat;
  env_brightness_construct_nominal?: CVRGamepadUIShared_RichFloat;
  performance_profile_value?: string;
  perf_graph_in_hmd_value?: boolean;
  record_vr_stats_value?: boolean;
  record_tracking_value?: boolean;
  performance_profile_name?: string;
  playtime_profile_name?: string;
}

export interface CVRGamepadUIShared_PathProperty_PeripheralIndicators {
  indicators?: CVRGamepadUIShared_PathProperty_PeripheralIndicators_Indicator[];
}

export interface CVRGamepadUIShared_PathProperty_PeripheralIndicators_Indicator {
  type?: number;
  is_suppressed?: boolean;
}

export interface CVRGamepadUIShared_PathProperty_PowerOptions {
  can_sleep?: boolean;
  can_shutdown?: boolean;
  can_restart_system?: boolean;
  can_exitvr?: boolean;
}

export interface CVRGamepadUIShared_PathProperty_RunningApps {
  apps?: CVRGamepadUIShared_PathProperty_RunningApps_App[];
}

export interface CVRGamepadUIShared_PathProperty_RunningApps_App {
  app_id?: number;
  game_id?: bigint;
  display_name?: string;
  composition_state?: number;
  app_overlay_overlay_key?: string;
}

export interface CVRGamepadUIShared_PathProperty_VRVersionInfo {
  version?: string;
  webpack_build_timestamp?: number;
  hmd_tracking_info?: string;
}

export interface CVRGamepadUIShared_RichFloat {
  value?: number;
  default?: number;
  min?: number;
  max?: number;
}

export interface CWebRTC_WebRTCSessionConnected_Notification {
  ssrc?: number;
  client_ip?: number;
  client_port?: number;
  server_ip?: number;
  server_port?: number;
}

export interface CWebRTC_WebRTCUpdateRemoteDescription_Notification {
  remote_description?: string;
  remote_description_version?: bigint;
  ssrcs_to_accountids?: CWebRTC_WebRTCUpdateRemoteDescription_Notification_CSSRCToAccountIDMapping[];
}

export interface CWebRTC_WebRTCUpdateRemoteDescription_Notification_CSSRCToAccountIDMapping {
  ssrc?: number;
  accountid?: number;
}

export interface CWebRTCClient_AcknowledgeUpdatedRemoteDescription_Request {
  ip_webrtc_server?: number;
  port_webrtc_server?: number;
  ip_webrtc_session_client?: number;
  port_webrtc_session_client?: number;
  remote_description_version?: bigint;
}

export type CWebRTCClient_AcknowledgeUpdatedRemoteDescription_Response = Record<string, never>;

export interface CWebRTCClient_InitiateWebRTCConnection_Request {
  sdp?: string;
  browser_name?: string;
  browser_version?: string;
}

export interface CWebRTCClient_InitiateWebRTCConnection_Response {
  remote_description?: string;
}

export interface CWebRTCClient_UpdateWebRTCConnection_Request {
  ip_webrtc_server?: number;
  port_webrtc_server?: number;
  ip_webrtc_session_client?: number;
  port_webrtc_session_client?: number;
  sdp?: string;
}

export interface CWebRTCClient_UpdateWebRTCConnection_Response {
  remote_description?: string;
}

export interface CWishlist_AddToWishlist_Request {
  appid?: number;
  navdata?: CUserInterface_NavData;
}

export interface CWishlist_AddToWishlist_Response {
  wishlist_count?: number;
}

export interface CWishlist_AddWishlistItemCategory_Request {
  appid?: number;
  categoryid?: bigint;
  category_name?: string;
}

export interface CWishlist_AddWishlistItemCategory_Response {
  categoryid?: bigint;
  name?: string;
  item_count?: number;
  notification_opt_in?: boolean;
}

export interface CWishlist_GetItemCategories_Request {
  appid?: number;
}

export interface CWishlist_GetItemCategories_Response {
  categories?: CWishlistCategory[];
}

export interface CWishlist_GetSharedWishlistCategories_Request {
  steamid?: bigint;
  share_token?: string;
}

export interface CWishlist_GetSharedWishlistCategories_Response {
  categories?: CWishlistCategory[];
}

export interface CWishlist_GetWishlist_Request {
  steamid?: bigint;
}

export interface CWishlist_GetWishlist_Response {
  items?: CWishlist_GetWishlist_Response_WishlistItem[];
}

export interface CWishlist_GetWishlist_Response_WishlistItem {
  appid?: number;
  priority?: number;
  date_added?: number;
}

export type CWishlist_GetWishlistCategories_Request = Record<string, never>;

export interface CWishlist_GetWishlistCategories_Response {
  categories?: CWishlistCategory[];
}

export interface CWishlist_GetWishlistItemCount_Request {
  steamid?: bigint;
}

export interface CWishlist_GetWishlistItemCount_Response {
  count?: number;
}

export interface CWishlist_GetWishlistItemsOnSale_Request {
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
}

export interface CWishlist_GetWishlistItemsOnSale_Response {
  items?: CWishlist_GetWishlistItemsOnSale_Response_WishlistItem[];
  total_items_on_sale?: number;
}

export interface CWishlist_GetWishlistItemsOnSale_Response_WishlistItem {
  appid?: number;
  store_item?: StoreItem;
}

export interface CWishlist_GetWishlistSortedFiltered_Request {
  steamid?: bigint;
  context?: StoreBrowseContext;
  data_request?: StoreBrowseItemDataRequest;
  sort_order?: number;
  filters?: CWishlistFilters;
  start_index?: number;
  page_size?: number;
  share_token?: string;
}

export interface CWishlist_GetWishlistSortedFiltered_Response {
  items?: CWishlist_GetWishlistSortedFiltered_Response_WishlistItem[];
}

export interface CWishlist_GetWishlistSortedFiltered_Response_WishlistItem {
  appid?: number;
  priority?: number;
  date_added?: number;
  store_item?: StoreItem;
  category_ids?: bigint[];
}

export interface CWishlist_RemoveFromWishlist_Request {
  appid?: number;
}

export interface CWishlist_RemoveFromWishlist_Response {
  wishlist_count?: number;
}

export interface CWishlist_RemoveWishlistItemCategory_Request {
  appid?: number;
  categoryid?: bigint;
}

export type CWishlist_RemoveWishlistItemCategory_Response = Record<string, never>;

export interface CWishlist_RenameWishlistCategory_Request {
  categoryid?: bigint;
  name?: string;
}

export type CWishlist_RenameWishlistCategory_Response = Record<string, never>;

export interface CWishlist_SetWishlistCategoryNotifications_Request {
  categories?: CWishlist_SetWishlistCategoryNotifications_Request_CategorySettings[];
}

export interface CWishlist_SetWishlistCategoryNotifications_Request_CategorySettings {
  categoryid?: bigint;
  notification_opt_in?: boolean;
}

export type CWishlist_SetWishlistCategoryNotifications_Response = Record<string, never>;

export interface CWishlist_SetWishlistItemCategoryBulk_Request {
  appids?: number[];
  categoryid?: bigint;
  category_name?: string;
  remove?: boolean;
}

export interface CWishlist_SetWishlistItemCategoryBulk_Response {
  category?: CWishlistCategory;
  appids_updated?: number[];
  appids_failed?: number[];
}

export interface CWishlistCategory {
  categoryid?: bigint;
  name?: string;
  item_count?: number;
  notification_opt_in?: boolean;
}

export interface CWishlistFilters {
  macos_only?: boolean;
  steamos_linux_only?: boolean;
  only_games?: boolean;
  only_software?: boolean;
  only_dlc?: boolean;
  only_free?: boolean;
  max_price_in_cents?: bigint;
  min_discount_percent?: number;
  exclude_types?: CWishlistFilters_ExcludeTypeFilters;
  steam_deck_filters?: CWishlistFilters_SteamDeckFilters;
  tagids_must_match?: number[];
  excluded_content_descriptors?: number[];
  category_ids?: bigint[];
  has_demo?: boolean;
}

export interface CWishlistFilters_ExcludeTypeFilters {
  exclude_early_access?: boolean;
  exclude_coming_soon?: boolean;
  exclude_vr_only?: boolean;
}

export interface CWishlistFilters_SteamDeckFilters {
  include_verified?: boolean;
  include_playable?: boolean;
}

export interface CYearInReviewPerformanceStats {
  from_dbo?: boolean;
  overall_time_ms?: bigint;
  dbo_load_ms?: bigint;
  query_execution_ms?: bigint;
  message_population_ms?: bigint;
  dbo_lock_load_ms?: bigint;
}

export interface DetectedAppContent {
  app_id?: number;
  depot_id?: number;
  detected_content?: number;
}

export interface FamilyGroupFormerMember {
  steamid?: bigint;
}

export interface FamilyGroupMember {
  steamid?: bigint;
  role?: number;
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
  role?: number;
}

export interface FamilyGroupPendingInviteForUser {
  family_groupid?: bigint;
  role?: number;
  inviter_steamid?: bigint;
  awaiting_2fa?: boolean;
  invite_id?: bigint;
}

export interface GameListEntry {
  appid?: number;
  game_name?: string;
  broadcast?: GetBroadcastChannelEntry;
}

export interface GamePerformanceSettings {
  setting?: number;
  game_resolution_width?: number;
  game_resolution_height?: number;
}

export interface GeneratedGameContent {
  content_category?: number;
  questionaire_categories?: number[];
}

export interface GeneratedGameRating {
  rating_agency?: string;
  rating?: string;
  required_age?: number;
  descriptors?: string[];
  banned?: boolean;
}

export interface GeneratedGameRatings {
  timestamp_generated?: number;
  generated_version?: number;
  ratings?: GeneratedGameRating[];
  content_categories?: GeneratedGameContent[];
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

export interface LoyaltyRewardDefinition {
  appid?: number;
  defid?: number;
  type?: number;
  community_item_class?: number;
  community_item_type?: number;
  point_cost?: bigint;
  timestamp_created?: number;
  timestamp_updated?: number;
  timestamp_available?: number;
  quantity?: bigint;
  internal_description?: string;
  active?: boolean;
  community_item_data?: LoyaltyRewardDefinition_CommunityItemData;
  timestamp_available_end?: number;
  bundle_defids?: number[];
  usable_duration?: number;
  bundle_discount?: number;
  timestamp_free_until?: number;
}

export interface LoyaltyRewardDefinition_BadgeData {
  level?: number;
  image?: string;
}

export interface LoyaltyRewardDefinition_CommunityItemData {
  item_name?: string;
  item_title?: string;
  item_description?: string;
  item_image_small?: string;
  item_image_large?: string;
  item_movie_webm?: string;
  item_movie_mp4?: string;
  animated?: boolean;
  badge_data?: LoyaltyRewardDefinition_BadgeData[];
  item_movie_webm_small?: string;
  item_movie_mp4_small?: string;
  profile_theme_id?: string;
  tiled?: boolean;
}

export interface LoyaltyRewardPurchaseBonus {
  bonusid?: bigint;
  appid?: number;
  active?: boolean;
  points?: number;
  timestamp_start?: number;
  timestamp_end?: number;
  internal_description?: string;
}

export interface MembershipInvite {
  inviteid?: bigint;
  accountid_sender?: number;
  email?: string;
  real_name?: string;
  note?: string;
  time_sent?: number;
  current_state?: number;
  pub_rights?: bigint;
  app_rights?: bigint;
  time_receiver_responded?: number;
  accountid?: number;
  time_partner_responded?: number;
  accountid_partner?: number;
  partnerid?: number;
  time_last_updated?: number;
  sender_ip?: string;
}

export type NoResponse = Record<string, never>;

export type NotImplemented = Record<string, never>;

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
  notifications_showingame?: number;
  notifications_showonline?: number;
  notifications_showmessages?: number;
  sounds_showingame?: number;
  sounds_showonline?: number;
  sounds_showmessages?: number;
  notifications_sendmobile?: number;
}

export interface ProfileCustomization {
  customization_type?: number;
  large?: boolean;
  slots?: ProfileCustomizationSlot[];
  active?: boolean;
  customization_style?: number;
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
  ban_check_result?: number;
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
  equipped_flags?: number;
  movie_webm_small?: string;
  movie_mp4_small?: string;
  profile_colors?: ProfileItem_ProfileColor[];
  tiled?: boolean;
}

export interface ProfileItem_ProfileColor {
  style_name?: string;
  color?: string;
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
  views?: number;
  image_width?: number;
  image_height?: number;
  image_url?: string;
  spoiler_tag?: boolean;
  shortcutid?: number;
  shortcutname?: string;
  num_children?: number;
  num_reports?: number;
  previews?: PublishedFileDetails_Preview[];
  tags?: PublishedFileDetails_Tag[];
  children?: PublishedFileDetails_Child[];
  kvtags?: PublishedFileDetails_KVTag[];
  vote_data?: PublishedFileDetails_VoteData;
  time_subscribed?: number;
  for_sale_data?: PublishedFileDetails_ForSaleData;
  metadata?: string;
  language?: number;
  lifetime_playtime?: bigint;
  lifetime_playtime_sessions?: bigint;
  playtime_stats?: PublishedFileDetails_PlaytimeStats;
  maybe_inappropriate_sex?: boolean;
  maybe_inappropriate_violence?: boolean;
  revision_change_number?: bigint;
  revision?: number;
  available_revisions?: number[];
  reactions?: PublishedFileDetails_Reaction[];
  ban_text_check_result?: number;
  content_descriptorids?: number[];
  search_score?: number;
  external_asset_id?: bigint;
  author_snapshots?: PublishedFileAuthorSnapshot[];
}

export interface PublishedFileDetails_Child {
  publishedfileid?: bigint;
  sortorder?: number;
  file_type?: number;
}

export interface PublishedFileDetails_ForSaleData {
  is_for_sale?: boolean;
  price_category?: number;
  estatus?: number;
  price_category_floor?: number;
  price_is_pay_what_you_want?: boolean;
  discount_percentage?: number;
}

export interface PublishedFileDetails_KVTag {
  key?: string;
  value?: string;
}

export interface PublishedFileDetails_PlaytimeStats {
  playtime_seconds?: bigint;
  num_sessions?: bigint;
}

export interface PublishedFileDetails_Preview {
  previewid?: bigint;
  sortorder?: number;
  url?: string;
  size?: number;
  filename?: string;
  youtubevideoid?: string;
  preview_type?: number;
  external_reference?: string;
}

export interface PublishedFileDetails_Reaction {
  reactionid?: number;
  count?: number;
}

export interface PublishedFileDetails_Tag {
  tag?: string;
  adminonly?: boolean;
  display_name?: string;
}

export interface PublishedFileDetails_VoteData {
  score?: number;
  votes_up?: number;
  votes_down?: number;
  trusted_score?: number;
  trusted_votes_up?: number;
  trusted_votes_down?: number;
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
  response_action?: number;
  is_completed?: boolean;
  request_id?: bigint;
  requested_packageids?: number[];
  purchased_packageids?: number[];
  requested_bundleids?: number[];
  purchased_bundleids?: number[];
}

export interface RecommendationDetails {
  recommendationid?: bigint;
  steamid?: bigint;
  appid?: number;
  review?: string;
  time_created?: number;
  time_updated?: number;
  votes_up?: number;
  votes_down?: number;
  vote_score?: number;
  language?: string;
  comment_count?: number;
  voted_up?: boolean;
  is_public?: boolean;
  moderator_hidden?: boolean;
  flagged_by_developer?: number;
  report_score?: number;
  steamid_moderator?: bigint;
  steamid_developer?: bigint;
  steamid_dev_responder?: bigint;
  developer_response?: string;
  time_developer_responded?: number;
  developer_flag_cleared?: boolean;
  written_during_early_access?: boolean;
  votes_funny?: number;
  received_compensation?: boolean;
  unverified_purchase?: boolean;
  review_qualities?: number[];
  weighted_vote_score?: number;
  moderation_note?: string;
  payment_method?: number;
  playtime_2weeks?: number;
  playtime_forever?: number;
  last_playtime?: number;
  comments_disabled?: boolean;
  playtime_at_review?: number;
  approved_for_china?: boolean;
  ban_check_result?: number;
  refunded?: boolean;
  account_score_spend?: number;
  reactions?: CUserReviews_Recommendation_LoyaltyReaction[];
  ipaddress?: string;
  hidden_in_steam_china?: boolean;
  steam_china_location?: string;
  category_ascii_pct?: number;
  category_meme_pct?: number;
  category_offtopic_pct?: number;
  category_uninformative_pct?: number;
  category_votefarming_pct?: number;
  deck_playtime_at_review?: number;
  is_bot_review_pct?: number;
  positivity_pct?: number;
  tags_with_ranges?: CUserReviews_Recommendation_Tag[];
  saved_hardware_id?: bigint;
  hardware_cluster_id?: bigint;
}

export interface ReportedContentCoordinates {
  subject_type?: number;
  steamid?: bigint;
  forum?: bigint;
  topic?: bigint;
  comment?: bigint;
  comment_thread_id?: bigint;
  sender_account_id?: number;
  chat_message_rtime?: number;
  chat_message_ordinal?: number;
  chat_group_id?: bigint;
  chat_room_id?: bigint;
  receiver_account_id?: number;
  published_file_id?: bigint;
  ugc_content_type?: number;
  appid?: number;
  quarantine_id?: bigint;
}

export interface SaleItemRewardGrant {
  communityitemid?: bigint;
  time_granted?: number;
  item_definition?: SaleReward_ItemDefinition;
}

export interface SaleReward_ItemDefinition {
  appid?: number;
  community_item_type?: number;
  community_item_class?: number;
  community_definition?: CommunityItemDefinition;
}

export interface ServerMessage {
  message?: number;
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
  clients?: SiteServerUI_ClientStatus_Response_ClientInfo[];
  payments?: SiteServerUI_ClientStatus_Response_Payment[];
}

export interface SiteServerUI_ClientStatus_Response_ClientInfo {
  ip?: number;
  hostname?: string;
  connected?: boolean;
  instance_id?: bigint;
}

export interface SiteServerUI_ClientStatus_Response_Payment {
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
  current_size_gb?: number;
  current_bw?: bigint;
  total_bytes_served?: bigint;
  explicit_ip_address?: string;
  external_process?: boolean;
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

export interface SteamAwardsUserVote {
  voteid?: number;
  appid?: number;
  communityitemid?: bigint;
}

export interface SteamML_FullAccountUpdate_Request {
  steamids?: bigint[];
  appids?: number[];
  problem?: number;
}

export type SteamML_FullAccountUpdate_Response = Record<string, never>;

export interface SteamML_GetLogContentsForTraining_Request {
  name?: string;
  lane?: number;
  stride?: number;
  salt?: number;
  goal_examples?: number;
  train_pcg?: number;
  train_accept?: boolean;
  appid?: number;
  channel?: string;
  restart?: boolean;
  count_lines_as_examples?: boolean;
  retry?: boolean;
  version?: number;
}

export interface SteamML_GetLogContentsForTraining_Response {
  logs?: CSteamMLLog[];
}

export interface SteamML_PartialAccountUpdate_Request {
  steamids?: bigint[];
  appids?: number[];
  schema_updates?: number[];
}

export type SteamML_PartialAccountUpdate_Response = Record<string, never>;

export interface SteamML_SetModelStatus_Request {
  modelid?: bigint;
  appid?: number;
  calculate?: boolean;
  report?: boolean;
  evaluate?: boolean;
  problem?: number;
  threshold_record?: number;
  threshold_ban?: number;
  count_required?: number;
}

export type SteamML_SetModelStatus_Response = Record<string, never>;

export interface SteamNotificationData {
  notification_id?: bigint;
  notification_targets?: number;
  notification_type?: number;
  body_data?: string;
  read?: boolean;
  timestamp?: number;
  hidden?: boolean;
  expiry?: number;
  viewed?: number;
}

export interface SteamNotificationPreference {
  notification_type?: number;
  notification_targets?: number;
}

export interface StoreAppSimilarityPriorityOptions {
  tag_score_factor?: number;
  playtime_max_seconds?: number;
  playtime_max_games?: number;
  playtime_score_factor?: number;
  popularity_factor?: number;
  popularity_reciprocal?: number;
  popularity_base_score?: bigint;
  played_since?: number;
}

export interface StoreBrowseContext {
  language?: string;
  elanguage?: number;
  country_code?: string;
  steam_realm?: number;
}

export interface StoreBrowseFilterFailure {
  filter_failure?: number;
  already_owned?: boolean;
  on_wishlist?: boolean;
  ignored?: boolean;
  ignored_creator?: boolean;
  not_in_users_language?: boolean;
  not_on_users_platform?: boolean;
  demo_for_owned_game?: boolean;
  dlc_for_unowned_game?: boolean;
  nonpreferred_product_type?: boolean;
  excluded_tagids?: number[];
  nonpreferred_product_early_access?: boolean;
  nonpreferred_product_prepurchase?: boolean;
  nonpreferred_product_software?: boolean;
  nonpreferred_product_vr?: boolean;
  excluded_content_descriptorids?: number[];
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

export interface StoreCapsule {
  item_id?: StoreItemID;
  item?: StoreItem;
}

export interface StoreGameRating {
  type?: string;
  rating?: string;
  descriptors?: string[];
  interactive_elements?: string;
  agency?: number;
  banned?: boolean;
  esrb_online_music_not_rated?: boolean;
  esrb_online_interactions_not_rated?: boolean;
  survey_interactive_elements?: number[];
  required_age?: number;
  use_age_gate?: boolean;
  descriptor_images?: number[];
  content_survey_notes?: string;
  agency_rating?: number;
  image_url?: string;
  image_target?: string;
}

export interface StoreItem {
  item_type?: number;
  id?: number;
  success?: number;
  visible?: boolean;
  unvailable_for_country_restriction?: boolean;
  name?: string;
  store_url_path?: string;
  store_url_slug?: string;
  appid?: number;
  type?: number;
  included_types?: number[];
  included_appids?: number[];
  is_free?: boolean;
  is_early_access?: boolean;
  related_items?: StoreItem_RelatedItems;
  included_items?: StoreItem_IncludedItems;
  content_descriptorids?: number[];
  tagids?: number[];
  categories?: StoreItem_Categories;
  reviews?: StoreItem_Reviews;
  basic_info?: StoreItem_BasicInfo;
  tags?: StoreItem_Tag[];
  assets?: StoreItem_Assets;
  release?: StoreItem_ReleaseInfo;
  platforms?: StoreItem_Platforms;
  game_rating?: StoreGameRating;
  is_coming_soon?: boolean;
  best_purchase_option?: StoreItem_PurchaseOption;
  purchase_options?: StoreItem_PurchaseOption[];
  accessories?: StoreItem_PurchaseOption[];
  self_purchase_option?: StoreItem_PurchaseOption;
  screenshots?: StoreItem_Screenshots;
  trailers?: StoreItem_Trailers;
  supported_languages?: StoreItem_SupportedLanguage[];
  store_url_path_override?: string;
  free_weekend?: StoreItem_FreeWeekend;
  unlisted?: boolean;
  game_count?: number;
  internal_name?: string;
  full_description_bbcode?: string;
  is_free_temporarily?: boolean;
  assets_without_overrides?: StoreItem_Assets;
  user_filter_failure?: StoreBrowseFilterFailure;
  links?: StoreItem_Link[];
  purchase_description_bbcode?: string;
  package_groups?: StoreItem_PackageGroup[];
  extra_details?: StoreItem_ExtraDetails;
  gid?: bigint;
  optin_registration_tags?: StoreItem_OptInRegistrationTags[];
  purchase_notes?: StoreItem_PurchaseNote[];
}

export interface StoreItem_Assets {
  asset_url_format?: string;
  main_capsule?: string;
  small_capsule?: string;
  header?: string;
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
  main_capsule_2x?: string;
  small_capsule_2x?: string;
  header_2x?: string;
  last_modified?: number;
  creator_home_background?: string;
}

export interface StoreItem_BasicInfo {
  short_description?: string;
  publishers?: StoreItem_BasicInfo_CreatorHomeLink[];
  developers?: StoreItem_BasicInfo_CreatorHomeLink[];
  franchises?: StoreItem_BasicInfo_CreatorHomeLink[];
  capsule_headline?: string;
  featured_creator_home_clan_account_ids?: number[];
  first_franchise_clan_account_id?: number;
  featured_creator_home_apps?: StoreItem_BasicInfo_FeaturedCreatorHomeApp[];
  featured_creator_home_sort?: number;
  featured_creator_home_first_app_reason?: number;
}

export interface StoreItem_BasicInfo_CreatorHomeLink {
  name?: string;
  creator_clan_account_id?: number;
}

export interface StoreItem_BasicInfo_FeaturedCreatorHomeApp {
  appid?: number;
  creator_clan_account_id?: number;
}

export interface StoreItem_Categories {
  supported_player_categoryids?: number[];
  feature_categoryids?: number[];
  controller_categoryids?: number[];
}

export interface StoreItem_Demo {
  appid?: number;
  label?: string;
  show_above_purchase?: boolean;
}

export interface StoreItem_ExtraDetails {
  steam_award?: SteamAward[];
  vetted?: boolean;
  no_mouse_keyboard_support?: boolean;
  controller_wizard_complete?: boolean;
  drm_third_party_type?: string;
  drm_activation_limit?: string;
  user_account_third_party?: string;
  user_account_third_party_link_to_steam?: boolean;
  anticheat?: StoreItem_ExtraDetails_Anticheat;
  eula?: StoreItem_ExtraDetails_Eula[];
  ai_generation_service?: StoreItem_ExtraDetails_AIGeneratedContentService;
  refund_checks_ea_playtime?: boolean;
  section?: StoreItem_ExtraDetails_PageSection[];
  legal_notice_bbcode?: string;
  interactive_elements?: number[];
  content_survey_notes?: string;
  content_survey_ai_notes?: string;
  press_review?: StoreItem_ExtraDetails_PressReview[];
  partner_awards_bbcode?: string;
  early_access?: StoreItem_ExtraDetails_EarlyAccess;
  season_pass?: CSeasonPass;
  links_and_info?: StoreItem_ExtraDetails_LinksAndInfo;
  item_store_eligible?: boolean;
  points_shop_eligible?: boolean;
  metacritic?: StoreItem_ExtraDetails_Metacritic;
  cast_and_crew?: StoreItem_ExtraDetails_CastAndCrew;
  system_requirements?: StoreItem_ExtraDetails_SystemRequirements;
  running_time_minutes?: number;
  episode?: StoreItem_ExtraDetails_Episode;
  seasons?: StoreItem_ExtraDetails_Season[];
  video_extras_note?: number;
  has_community_hub?: boolean;
  event_spotlight?: StoreItem_ExtraDetails_EventSpotlight;
  music_album?: StoreItem_ExtraDetails_MusicAlbum;
  sale_pages?: StoreItem_ExtraDetails_SalePage[];
  item_store_show_featured?: boolean;
  hardware_compatibility?: StoreItem_ExtraDetails_HardwareCompatibility;
  dlc_for_purchase?: StoreItem_ExtraDetails_DLCForPurchase;
  public_branch_time_updated?: number;
  master_sub?: StoreItem_ExtraDetails_MasterSub;
}

export interface StoreItem_ExtraDetails_AIGeneratedContentService {
  name?: string;
  url?: string;
}

export interface StoreItem_ExtraDetails_Anticheat {
  kernel_mode?: boolean;
  uninstall_completely?: boolean;
  boot_protection?: boolean;
  boot_protection_name?: string;
  name?: string;
  name_loc?: string;
}

export interface StoreItem_ExtraDetails_CastAndCrew {
  directors?: string[];
  producers?: string[];
  writers?: string[];
  music?: string[];
  actors?: string[];
}

export interface StoreItem_ExtraDetails_DLCForPurchase {
  dlc?: StoreItem_ExtraDetails_DLCForPurchase_DLC[];
  dlc_count?: number;
  dependencies?: StoreItem_ExtraDetails_DLCForPurchase_Dependency[];
  packageid?: number;
  formatted_total_price?: string;
}

export interface StoreItem_ExtraDetails_DLCForPurchase_Dependency {
  appid?: number;
  packageid?: number;
  required?: boolean;
}

export interface StoreItem_ExtraDetails_DLCForPurchase_DLC {
  appid?: number;
  packageid?: number;
  content_descriptorids?: number[];
  highlight_reason?: number;
}

export interface StoreItem_ExtraDetails_EarlyAccess {
  why_bbcode?: string;
  how_long_bbcode?: string;
  full_version_bbcode?: string;
  current_state_bbcode?: string;
  pricing_bbcode?: string;
  community_bbcode?: string;
  description_bbcode?: string;
}

export interface StoreItem_ExtraDetails_Episode {
  number?: string;
  type?: number;
  hide_details?: boolean;
}

export interface StoreItem_ExtraDetails_Eula {
  name?: string;
  url?: string;
}

export interface StoreItem_ExtraDetails_EventSpotlight {
  clan_account_id?: number;
  event_gid?: bigint;
  announcement_gid?: bigint;
}

export interface StoreItem_ExtraDetails_HardwareCompatibility {
  steam_deck_tests?: StoreItem_ExtraDetails_HardwareCompatibility_TestResult[];
  steam_os_tests?: StoreItem_ExtraDetails_HardwareCompatibility_SteamOSTestResult[];
  steam_machine_tests?: StoreItem_ExtraDetails_HardwareCompatibility_TestResult[];
  steam_frame_tests?: StoreItem_ExtraDetails_HardwareCompatibility_TestResult[];
  steam_deck_blog_url?: string;
}

export interface StoreItem_ExtraDetails_HardwareCompatibility_SteamOSTestResult {
  display_type?: number;
  loc_token?: string;
}

export interface StoreItem_ExtraDetails_HardwareCompatibility_TestResult {
  display_type?: number;
  loc_token?: string;
}

export interface StoreItem_ExtraDetails_LinksAndInfo {
  website?: string;
  stats_url?: string;
  online_manual_url?: string;
  health_warning_url?: string;
  privacy_policy_url?: string;
  available_documents?: number[];
  genreids?: number[];
  manufacturers?: string[];
  achievements_visible?: boolean;
  achievement_count?: number;
}

export interface StoreItem_ExtraDetails_MasterSub {
  has_purchase_option?: boolean;
  more_info_page?: string;
  badge_image?: string;
}

export interface StoreItem_ExtraDetails_Metacritic {
  score?: number;
  url?: string;
  always_show?: boolean;
}

export interface StoreItem_ExtraDetails_MusicAlbum {
  tracks?: StoreItem_ExtraDetails_MusicAlbum_Track[];
  artist?: string;
  composer?: string;
  label?: string;
  other_credits?: string;
}

export interface StoreItem_ExtraDetails_MusicAlbum_Track {
  disc_number?: number;
  track_number?: number;
  name?: string;
  other_name?: string;
  duration_seconds?: number;
}

export interface StoreItem_ExtraDetails_PageSection {
  label?: string;
  content_bbcode?: string;
  banner?: number;
}

export interface StoreItem_ExtraDetails_PressReview {
  quote?: string;
  score?: string;
  site?: string;
  url?: string;
}

export interface StoreItem_ExtraDetails_SalePage {
  clan_account_id?: number;
  event_gid?: bigint;
}

export interface StoreItem_ExtraDetails_Season {
  index?: number;
  name?: string;
  episode_appids?: number[];
}

export interface StoreItem_ExtraDetails_SystemRequirements {
  platforms?: StoreItem_ExtraDetails_SystemRequirements_PlatformRequirements[];
}

export interface StoreItem_ExtraDetails_SystemRequirements_PlatformRequirements {
  platform?: number;
  minimum?: StoreItem_ExtraDetails_SystemRequirements_Requirements;
  recommended?: StoreItem_ExtraDetails_SystemRequirements_Requirements;
  requires_64bit?: boolean;
  requires_apple_silicon?: boolean;
  unsupported_os_note?: number;
}

export interface StoreItem_ExtraDetails_SystemRequirements_Requirements {
  os_version?: string;
  os_version_unsupported?: boolean;
  processor?: string;
  memory?: StoreItem_ExtraDetails_SystemRequirements_Size;
  graphics?: string;
  directx?: string;
  broadband?: boolean;
  storage?: StoreItem_ExtraDetails_SystemRequirements_Size;
  storage_hq?: StoreItem_ExtraDetails_SystemRequirements_Size;
  sound_card?: string;
  vr_support?: string;
  notes?: string;
  legacy_bbcode?: string;
}

export interface StoreItem_ExtraDetails_SystemRequirements_Size {
  amount?: string;
  units?: string;
}

export interface StoreItem_FreeWeekend {
  start_time?: number;
  end_time?: number;
  text?: string;
  appid?: number;
}

export interface StoreItem_IncludedItems {
  included_apps?: StoreItem[];
  included_packages?: StoreItem[];
  included_bundles?: StoreItem[];
  included_creators?: StoreItem[];
}

export interface StoreItem_Link {
  link_type?: number;
  url?: string;
  text?: string;
}

export interface StoreItem_OptInRegistrationTags {
  optin_name?: string;
  values?: string[];
}

export interface StoreItem_PackageGroup {
  name?: string;
  heading?: string;
  display_type?: number;
  dropdown_title?: string;
  dropdown_description_bbcode?: string;
}

export interface StoreItem_Platforms {
  windows?: boolean;
  mac?: boolean;
  steamos_linux?: boolean;
  vr_support?: StoreItem_Platforms_VRSupport;
  steam_deck_compat_category?: number;
  steam_os_compat_category?: number;
  steam_frame_compat_category?: number;
  steam_machine_compat_category?: number;
}

export interface StoreItem_Platforms_VRSupport {
  vrhmd?: boolean;
  vrhmd_only?: boolean;
  show_optional_vr_mode_notice?: boolean;
  htc_vive?: boolean;
  oculus_rift?: boolean;
  windows_mr?: boolean;
  valve_index?: boolean;
}

export interface StoreItem_Playtest {
  appid?: number;
  is_open?: boolean;
}

export interface StoreItem_PurchaseNote {
  type?: number;
  highlighted?: boolean;
  text_bbcode?: string;
}

export interface StoreItem_PurchaseOption {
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
  active_discounts?: StoreItem_PurchaseOption_Discount[];
  user_can_purchase_as_gift?: boolean;
  is_commercial_license?: boolean;
  should_suppress_discount_pct?: boolean;
  hide_discount_pct_for_compliance?: boolean;
  included_game_count?: number;
  lowest_recent_price_in_cents?: bigint;
  requires_shipping?: boolean;
  recurrence_info?: StoreItem_PurchaseOption_RecurrenceInfo;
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

export interface StoreItem_PurchaseOption_Discount {
  discount_amount?: bigint;
  discount_description?: string;
  discount_end_date?: number;
  master_sub_appid?: number;
}

export interface StoreItem_PurchaseOption_RecurrenceInfo {
  packageid?: number;
  billing_agreement_type?: number;
  renewal_time_unit?: number;
  renewal_time_period?: number;
  renewal_price_in_cents?: bigint;
  formatted_renewal_price?: string;
}

export interface StoreItem_RelatedF2P {
  appid?: number;
  header_text?: string;
  description_text?: string;
}

export interface StoreItem_RelatedItems {
  parent_appid?: number;
  demo_appid?: number[];
  standalone_demo_appid?: number[];
  demos?: StoreItem_Demo[];
  standalone_demos?: StoreItem_Demo[];
  playtests?: StoreItem_Playtest[];
  related_f2p?: StoreItem_RelatedF2P;
  dlc_parent_appids?: number[];
  provides_engine_appid?: number[];
}

export interface StoreItem_ReleaseInfo {
  steam_release_date?: number;
  original_release_date?: number;
  original_steam_release_date?: number;
  is_coming_soon?: boolean;
  is_preload?: boolean;
  custom_release_date_message?: string;
  is_abridged_release_date?: boolean;
  coming_soon_display?: string;
  is_early_access?: boolean;
  release_from_early_access_date?: number;
  release_from_early_access_style?: number;
  mac_release_date?: number;
  linux_release_date?: number;
  limited_launch_active?: boolean;
  advance_access_date?: number;
}

export interface StoreItem_Reviews {
  summary_filtered?: StoreItem_Reviews_StoreReviewSummary;
  summary_unfiltered?: StoreItem_Reviews_StoreReviewSummary;
  summary_language_specific?: StoreItem_Reviews_StoreReviewSummary;
  counts_all_purchases?: boolean;
}

export interface StoreItem_Reviews_StoreReviewSummary {
  review_count?: number;
  percent_positive?: number;
  review_score?: number;
  review_score_label?: string;
}

export interface StoreItem_Screenshots {
  all_ages_screenshots?: StoreItem_Screenshots_Screenshot[];
  mature_content_screenshots?: StoreItem_Screenshots_Screenshot[];
}

export interface StoreItem_Screenshots_Screenshot {
  filename?: string;
  ordinal?: number;
  alt_text?: string;
  category?: number;
}

export interface StoreItem_SupportedLanguage {
  elanguage?: number;
  supported?: boolean;
  full_audio?: boolean;
  subtitles?: boolean;
  eadditionallanguage?: number;
}

export interface StoreItem_Tag {
  tagid?: number;
  weight?: number;
}

export interface StoreItem_Trailers {
  highlights?: StoreItem_Trailers_Trailer[];
  other_trailers?: StoreItem_Trailers_Trailer[];
}

export interface StoreItem_Trailers_AdaptiveTrailer {
  cdn_path?: string;
  encoding?: string;
}

export interface StoreItem_Trailers_Trailer {
  trailer_name?: string;
  trailer_url_format?: string;
  trailer_480p?: StoreItem_Trailers_VideoSource[];
  trailer_max?: StoreItem_Trailers_VideoSource[];
  microtrailer?: StoreItem_Trailers_VideoSource[];
  adaptive_trailers?: StoreItem_Trailers_AdaptiveTrailer[];
  captions_manifest?: string;
  screenshot_medium?: string;
  screenshot_full?: string;
  trailer_base_id?: number;
  trailer_category?: number;
  all_ages?: boolean;
  screenshot_small?: string;
  trailer_id?: number;
}

export interface StoreItem_Trailers_VideoSource {
  filename?: string;
  type?: string;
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

export interface SurveySectionReviewed {
  survey_section?: number;
  time_reviewed?: number;
  accountid_reviewer?: number;
}

export interface Trust_GetTrustHistory_Request {
  steamid?: bigint;
  appid?: number;
}

export interface Trust_GetTrustHistory_Response {
  trust_values?: Trust_GetTrustHistory_Response_CTrustValue[];
  modelid_active?: bigint;
}

export interface Trust_GetTrustHistory_Response_CTrustValue {
  appid?: number;
  calc_time?: number;
  value?: number;
  modelid?: bigint;
}

export interface Trust_GetTrustScore_Request {
  steamid?: bigint;
  appid?: number;
}

export interface Trust_GetTrustScore_Response {
  trust_score?: number;
  precision?: number;
  account_age?: number;
  account_bucket?: number;
  related_account?: number;
  related_account_confidence?: number;
  related_account_confidence_score?: number;
  inference_eresult?: number;
}

export interface Trust_GetTrustScoreInternal_Request {
  steamid?: bigint;
  appid?: number;
  ignore_future_bans?: boolean;
  force_bucket_write?: boolean;
}

export interface Trust_GetTrustScoreInternal_Response {
  trust_score?: number;
  precision?: number;
  account_age?: number;
  account_bucket?: number;
  related_account?: number;
  inference_eresult?: number;
}

export interface Trust_GetTrustValueDebug_Request {
  steamid?: bigint;
  appid?: number;
}

export interface Trust_GetTrustValueDebug_Response {
  backend_response?: CSteamML_Debug_Response;
}

export interface Trust_GetTrustValueExplained_Request {
  steamid?: bigint;
  appid?: number;
}

export interface Trust_GetTrustValueExplained_Response {
  partialvalues?: Trust_GetTrustValueExplained_Response_Partialvalue[];
}

export interface Trust_GetTrustValueExplained_Response_Partialvalue {
  score_times_1e9?: number;
  schemaid_skipped?: bigint;
}

export interface UserContentDescriptorPreferences {
  content_descriptors_to_exclude?: UserContentDescriptorPreferences_ContentDescriptor[];
}

export interface UserContentDescriptorPreferences_ContentDescriptor {
  content_descriptorid?: number;
  timestamp_added?: number;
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

export interface WebuiProtos {
  AccountCartContents: AccountCartContents;
  AccountCartLineItem: AccountCartLineItem;
  AccountCartLineItemFlags: AccountCartLineItemFlags;
  AccountCartValidationDetails: AccountCartValidationDetails;
  AdditionalSubjectData: AdditionalSubjectData;
  AdditionalSubjectData_DataEntry: AdditionalSubjectData_DataEntry;
  AIContentSurvey: AIContentSurvey;
  AppRating: AppRating;
  AppRatingAuxData: AppRatingAuxData;
  AssetPropertyFilter: AssetPropertyFilter;
  CAccountCart_AddItemsToCart_Request: CAccountCart_AddItemsToCart_Request;
  CAccountCart_AddItemsToCart_Request_ItemToAdd: CAccountCart_AddItemsToCart_Request_ItemToAdd;
  CAccountCart_AddItemsToCart_Response: CAccountCart_AddItemsToCart_Response;
  CAccountCart_DeleteCart_Request: CAccountCart_DeleteCart_Request;
  CAccountCart_DeleteCart_Response: CAccountCart_DeleteCart_Response;
  CAccountCart_GetCart_Request: CAccountCart_GetCart_Request;
  CAccountCart_GetCart_Response: CAccountCart_GetCart_Response;
  CAccountCart_GetRelevantCoupons_Request: CAccountCart_GetRelevantCoupons_Request;
  CAccountCart_GetRelevantCoupons_Response: CAccountCart_GetRelevantCoupons_Response;
  CAccountCart_GetRelevantCoupons_Response_LineItemCoupons: CAccountCart_GetRelevantCoupons_Response_LineItemCoupons;
  CAccountCart_MergeShoppingCartContents_Request: CAccountCart_MergeShoppingCartContents_Request;
  CAccountCart_MergeShoppingCartContents_Response: CAccountCart_MergeShoppingCartContents_Response;
  CAccountCart_ModifyLineItem_Request: CAccountCart_ModifyLineItem_Request;
  CAccountCart_ModifyLineItem_Response: CAccountCart_ModifyLineItem_Response;
  CAccountCart_RemoveItemFromCart_Request: CAccountCart_RemoveItemFromCart_Request;
  CAccountCart_RemoveItemFromCart_Response: CAccountCart_RemoveItemFromCart_Response;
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
  CAccountHardware_UpdateControllerUsageReport_Request_Controller: CAccountHardware_UpdateControllerUsageReport_Request_Controller;
  CAccountHardware_UpdateControllerUsageReport_Response: CAccountHardware_UpdateControllerUsageReport_Response;
  CAccountHardware_VRCompatibilityCheck_Request: CAccountHardware_VRCompatibilityCheck_Request;
  CAccountHardware_VRCompatibilityCheck_Request_Pair: CAccountHardware_VRCompatibilityCheck_Request_Pair;
  CAccountHardware_VRCompatibilityCheck_Response: CAccountHardware_VRCompatibilityCheck_Response;
  CAccountHardware_VRCompatibilityCheck_Response_ComponentDisplay: CAccountHardware_VRCompatibilityCheck_Response_ComponentDisplay;
  CAccountHardware_VRCompatibilityCheck_Response_Pair: CAccountHardware_VRCompatibilityCheck_Response_Pair;
  CAccountHardwarePromotions_RedeemFramePromoPackage_Request: CAccountHardwarePromotions_RedeemFramePromoPackage_Request;
  CAccountHardwarePromotions_RedeemFramePromoPackage_Response: CAccountHardwarePromotions_RedeemFramePromoPackage_Response;
  CAccountLinking_GetLinkedAccountInfo_Request: CAccountLinking_GetLinkedAccountInfo_Request;
  CAccountLinking_GetLinkedAccountInfo_Response: CAccountLinking_GetLinkedAccountInfo_Response;
  CAccountLinking_GetLinkedAccountInfo_Response_CExternalAccountTuple_Response: CAccountLinking_GetLinkedAccountInfo_Response_CExternalAccountTuple_Response;
  CAccountPrivacy_GetCookiePreferences_Request: CAccountPrivacy_GetCookiePreferences_Request;
  CAccountPrivacy_GetCookiePreferences_Response: CAccountPrivacy_GetCookiePreferences_Response;
  CAccountPrivacyCookiePreferences: CAccountPrivacyCookiePreferences;
  CAccountPrivacyCookiePreferences_ContentCustomization: CAccountPrivacyCookiePreferences_ContentCustomization;
  CAccountPrivacyCookiePreferences_ThirdPartyAnalytics: CAccountPrivacyCookiePreferences_ThirdPartyAnalytics;
  CAccountPrivacyCookiePreferences_ThirdPartyContent: CAccountPrivacyCookiePreferences_ThirdPartyContent;
  CAccountPrivacyCookiePreferences_ValveAnalytics: CAccountPrivacyCookiePreferences_ValveAnalytics;
  CAccountPrivateAppList: CAccountPrivateAppList;
  CAccountPrivateApps_GetPrivateAppList_Request: CAccountPrivateApps_GetPrivateAppList_Request;
  CAccountPrivateApps_GetPrivateAppList_Response: CAccountPrivateApps_GetPrivateAppList_Response;
  CAccountPrivateApps_ToggleAppPrivacy_Request: CAccountPrivateApps_ToggleAppPrivacy_Request;
  CAccountPrivateApps_ToggleAppPrivacy_Response: CAccountPrivateApps_ToggleAppPrivacy_Response;
  CAccountPrivateApsClient_NotifyPrivateAppListChanged_Notification: CAccountPrivateApsClient_NotifyPrivateAppListChanged_Notification;
  CAchievementDetails: CAchievementDetails;
  CAchievements_GetGameAchievements_Request: CAchievements_GetGameAchievements_Request;
  CAchievements_GetGameAchievements_Response: CAchievements_GetGameAchievements_Response;
  CAchievements_GetGameAchievements_Response_Achievement: CAchievements_GetGameAchievements_Response_Achievement;
  CAchievements_GetGameAchievements_Response_Group: CAchievements_GetGameAchievements_Response_Group;
  CAchievements_GetInfo_Request: CAchievements_GetInfo_Request;
  CAchievements_GetInfo_Response: CAchievements_GetInfo_Response;
  CAchievements_GetInfo_Response_Info: CAchievements_GetInfo_Response_Info;
  CAchievements_GetUserAchievements_Request: CAchievements_GetUserAchievements_Request;
  CAchievements_GetUserAchievements_Response: CAchievements_GetUserAchievements_Response;
  CAchievements_GetUserAchievements_Response_Achievement: CAchievements_GetUserAchievements_Response_Achievement;
  CAchievements_GetUserAchievements_Response_Group: CAchievements_GetUserAchievements_Response_Group;
  CApp_GetCachedDetails_Request: CApp_GetCachedDetails_Request;
  CApp_GetCachedDetails_Response: CApp_GetCachedDetails_Response;
  CApp_SetCachedDetails_Request: CApp_SetCachedDetails_Request;
  CApp_SetCachedDetails_Response: CApp_SetCachedDetails_Response;
  CAppContentDescriptors_GetActiveSurvey_Request: CAppContentDescriptors_GetActiveSurvey_Request;
  CAppContentDescriptors_GetSurvey_Response: CAppContentDescriptors_GetSurvey_Response;
  CAppContentDescriptors_GetWorkingSurvey_Request: CAppContentDescriptors_GetWorkingSurvey_Request;
  CAppOverview: CAppOverview;
  CAppOverview_Change: CAppOverview_Change;
  CAppOverview_PerClientData: CAppOverview_PerClientData;
  CAppPriority: CAppPriority;
  CartAmount: CartAmount;
  CartCoupon: CartCoupon;
  CartGiftInfo: CartGiftInfo;
  CartGiftMessage: CartGiftMessage;
  CAssetSet: CAssetSet;
  CAssetSetPublishing_AddBranchToAssetSet_Request: CAssetSetPublishing_AddBranchToAssetSet_Request;
  CAssetSetPublishing_AddBranchToAssetSet_Response: CAssetSetPublishing_AddBranchToAssetSet_Response;
  CAssetSetPublishing_CreateAssetSet_Request: CAssetSetPublishing_CreateAssetSet_Request;
  CAssetSetPublishing_CreateAssetSet_Response: CAssetSetPublishing_CreateAssetSet_Response;
  CAssetSetPublishing_DeleteAssetSet_Request: CAssetSetPublishing_DeleteAssetSet_Request;
  CAssetSetPublishing_DeleteAssetSet_Response: CAssetSetPublishing_DeleteAssetSet_Response;
  CAssetSetPublishing_GetAllAssetSets_Request: CAssetSetPublishing_GetAllAssetSets_Request;
  CAssetSetPublishing_GetAllAssetSets_Response: CAssetSetPublishing_GetAllAssetSets_Response;
  CAssetSetPublishing_RemoseBranchFromAssetSet_Response: CAssetSetPublishing_RemoseBranchFromAssetSet_Response;
  CAssetSetPublishing_RemoveBranchFromAssetSet_Request: CAssetSetPublishing_RemoveBranchFromAssetSet_Request;
  CAssetSetPublishing_SwapAssetSetPriority_Request: CAssetSetPublishing_SwapAssetSetPriority_Request;
  CAssetSetPublishing_SwapAssetSetPriority_Response: CAssetSetPublishing_SwapAssetSetPriority_Response;
  CAssetSetPublishing_UpdateAssetSet_Request: CAssetSetPublishing_UpdateAssetSet_Request;
  CAssetSetPublishing_UpdateAssetSet_Response: CAssetSetPublishing_UpdateAssetSet_Response;
  CAssetSetPublishing_UpdatePublishTime_Request: CAssetSetPublishing_UpdatePublishTime_Request;
  CAssetSetPublishing_UpdatePublishTime_Response: CAssetSetPublishing_UpdatePublishTime_Response;
  CAuction_Bid: CAuction_Bid;
  CAuction_CancelBid_Request: CAuction_CancelBid_Request;
  CAuction_CancelBid_Response: CAuction_CancelBid_Response;
  CAuction_GetAllItems_Request: CAuction_GetAllItems_Request;
  CAuction_GetAllItems_Response: CAuction_GetAllItems_Response;
  CAuction_GetBidsForItem_Request: CAuction_GetBidsForItem_Request;
  CAuction_GetBidsForItem_Response: CAuction_GetBidsForItem_Response;
  CAuction_GetBidsForUser_Request: CAuction_GetBidsForUser_Request;
  CAuction_GetBidsForUser_Response: CAuction_GetBidsForUser_Response;
  CAuction_GetItemDetails_Request: CAuction_GetItemDetails_Request;
  CAuction_GetItemDetails_Response: CAuction_GetItemDetails_Response;
  CAuction_GetUserBidForItem_Request: CAuction_GetUserBidForItem_Request;
  CAuction_GetUserBidForItem_Response: CAuction_GetUserBidForItem_Response;
  CAuction_Item: CAuction_Item;
  CAuction_PlaceBid_Request: CAuction_PlaceBid_Request;
  CAuction_PlaceBid_Response: CAuction_PlaceBid_Response;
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
  CAuthentication_MigrateMobileSession_Request: CAuthentication_MigrateMobileSession_Request;
  CAuthentication_MigrateMobileSession_Response: CAuthentication_MigrateMobileSession_Response;
  CAuthentication_NotifyRiskQuizResults_Notification: CAuthentication_NotifyRiskQuizResults_Notification;
  CAuthentication_NotifyRiskQuizResults_Notification_RiskQuizResults: CAuthentication_NotifyRiskQuizResults_Notification_RiskQuizResults;
  CAuthentication_PollAuthSessionStatus_Request: CAuthentication_PollAuthSessionStatus_Request;
  CAuthentication_PollAuthSessionStatus_Response: CAuthentication_PollAuthSessionStatus_Response;
  CAuthentication_RefreshToken_Enumerate_Request: CAuthentication_RefreshToken_Enumerate_Request;
  CAuthentication_RefreshToken_Enumerate_Response: CAuthentication_RefreshToken_Enumerate_Response;
  CAuthentication_RefreshToken_Enumerate_Response_RefreshTokenDescription: CAuthentication_RefreshToken_Enumerate_Response_RefreshTokenDescription;
  CAuthentication_RefreshToken_Enumerate_Response_TokenUsageEvent: CAuthentication_RefreshToken_Enumerate_Response_TokenUsageEvent;
  CAuthentication_RefreshToken_Revoke_Request: CAuthentication_RefreshToken_Revoke_Request;
  CAuthentication_RefreshToken_Revoke_Response: CAuthentication_RefreshToken_Revoke_Response;
  CAuthentication_Token_Revoke_Request: CAuthentication_Token_Revoke_Request;
  CAuthentication_Token_Revoke_Response: CAuthentication_Token_Revoke_Response;
  CAuthentication_UpdateAuthSessionWithMobileConfirmation_Request: CAuthentication_UpdateAuthSessionWithMobileConfirmation_Request;
  CAuthentication_UpdateAuthSessionWithMobileConfirmation_Response: CAuthentication_UpdateAuthSessionWithMobileConfirmation_Response;
  CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request: CAuthentication_UpdateAuthSessionWithSteamGuardCode_Request;
  CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response: CAuthentication_UpdateAuthSessionWithSteamGuardCode_Response;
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
  CBilling_GetRecurringSubscriptionsCount_Request: CBilling_GetRecurringSubscriptionsCount_Request;
  CBilling_GetRecurringSubscriptionsCount_Response: CBilling_GetRecurringSubscriptionsCount_Response;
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
  CBroadcast_GetBroadcastChatUserNames_Response_PersonaName: CBroadcast_GetBroadcastChatUserNames_Response_PersonaName;
  CBroadcast_GetBroadcastStatus_Request: CBroadcast_GetBroadcastStatus_Request;
  CBroadcast_GetBroadcastStatus_Response: CBroadcast_GetBroadcastStatus_Response;
  CBroadcast_GetBroadcastThumbnail_Request: CBroadcast_GetBroadcastThumbnail_Request;
  CBroadcast_GetBroadcastThumbnail_Response: CBroadcast_GetBroadcastThumbnail_Response;
  CBroadcast_GetBroadcastUploadStats_Request: CBroadcast_GetBroadcastUploadStats_Request;
  CBroadcast_GetBroadcastUploadStats_Response: CBroadcast_GetBroadcastUploadStats_Response;
  CBroadcast_GetBroadcastUploadStats_Response_UploadStats: CBroadcast_GetBroadcastUploadStats_Response_UploadStats;
  CBroadcast_GetBroadcastViewerStats_Request: CBroadcast_GetBroadcastViewerStats_Request;
  CBroadcast_GetBroadcastViewerStats_Response: CBroadcast_GetBroadcastViewerStats_Response;
  CBroadcast_GetBroadcastViewerStats_Response_CountryStats: CBroadcast_GetBroadcastViewerStats_Response_CountryStats;
  CBroadcast_GetBroadcastViewerStats_Response_ViewerStats: CBroadcast_GetBroadcastViewerStats_Response_ViewerStats;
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
  CBuildManagement_SetAppBuildLiveConfirmed_Request: CBuildManagement_SetAppBuildLiveConfirmed_Request;
  CBuildManagement_SetAppBuildLiveConfirmed_Response: CBuildManagement_SetAppBuildLiveConfirmed_Response;
  CBuildManagement_SetAppBuildSortOrder_Request: CBuildManagement_SetAppBuildSortOrder_Request;
  CBuildManagement_SetAppBuildSortOrder_Response: CBuildManagement_SetAppBuildSortOrder_Response;
  CBundleDetails: CBundleDetails;
  CBundleDetails_LocalizedName: CBundleDetails_LocalizedName;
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
  CChatRoom_ChatMessageModified_Notification_ChatMessage: CChatRoom_ChatMessageModified_Notification_ChatMessage;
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
  CChatRoom_DeleteChatMessages_Request_Message: CChatRoom_DeleteChatMessages_Request_Message;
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
  CChatRoom_GetBanList_Response_BanInfo: CChatRoom_GetBanList_Response_BanInfo;
  CChatRoom_GetChatRoomGroupState_Request: CChatRoom_GetChatRoomGroupState_Request;
  CChatRoom_GetChatRoomGroupState_Response: CChatRoom_GetChatRoomGroupState_Response;
  CChatRoom_GetChatRoomGroupSummary_Response: CChatRoom_GetChatRoomGroupSummary_Response;
  CChatRoom_GetInviteInfo_Request: CChatRoom_GetInviteInfo_Request;
  CChatRoom_GetInviteInfo_Response: CChatRoom_GetInviteInfo_Response;
  CChatRoom_GetInviteLinkInfo_Request: CChatRoom_GetInviteLinkInfo_Request;
  CChatRoom_GetInviteLinkInfo_Response: CChatRoom_GetInviteLinkInfo_Response;
  CChatRoom_GetInviteLinksForGroup_Request: CChatRoom_GetInviteLinksForGroup_Request;
  CChatRoom_GetInviteLinksForGroup_Response: CChatRoom_GetInviteLinksForGroup_Response;
  CChatRoom_GetInviteLinksForGroup_Response_LinkInfo: CChatRoom_GetInviteLinksForGroup_Response_LinkInfo;
  CChatRoom_GetInviteList_Request: CChatRoom_GetInviteList_Request;
  CChatRoom_GetInviteList_Response: CChatRoom_GetInviteList_Response;
  CChatRoom_GetMessageHistory_Request: CChatRoom_GetMessageHistory_Request;
  CChatRoom_GetMessageHistory_Response: CChatRoom_GetMessageHistory_Response;
  CChatRoom_GetMessageHistory_Response_ChatMessage: CChatRoom_GetMessageHistory_Response_ChatMessage;
  CChatRoom_GetMessageHistory_Response_ChatMessage_MessageReaction: CChatRoom_GetMessageHistory_Response_ChatMessage_MessageReaction;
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
  CChatRoom_SearchMembers_Response_MemberMatch: CChatRoom_SearchMembers_Response_MemberMatch;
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
  CChatRoom_SetUserChatGroupPreferences_Request_ChatGroupPreferences: CChatRoom_SetUserChatGroupPreferences_Request_ChatGroupPreferences;
  CChatRoom_SetUserChatGroupPreferences_Request_ChatRoomPreferences: CChatRoom_SetUserChatGroupPreferences_Request_ChatRoomPreferences;
  CChatRoom_SetUserChatGroupPreferences_Response: CChatRoom_SetUserChatGroupPreferences_Response;
  CChatRoom_UpdateMemberListView_Notification: CChatRoom_UpdateMemberListView_Notification;
  CChatRoom_UpdateMessageReaction_Request: CChatRoom_UpdateMessageReaction_Request;
  CChatRoom_UpdateMessageReaction_Response: CChatRoom_UpdateMessageReaction_Response;
  CChatRoomClient_MemberListViewUpdated_Notification: CChatRoomClient_MemberListViewUpdated_Notification;
  CChatRoomClient_MemberListViewUpdated_Notification_MemberListViewEntry: CChatRoomClient_MemberListViewUpdated_Notification_MemberListViewEntry;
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
  CChatUsability_ClientUsabilityMetrics_Notification_Metrics: CChatUsability_ClientUsabilityMetrics_Notification_Metrics;
  CChatUsability_ClientUsabilityMetrics_Notification_Settings: CChatUsability_ClientUsabilityMetrics_Notification_Settings;
  CChatUsability_ClientUsabilityMetrics_Notification_UIState: CChatUsability_ClientUsabilityMetrics_Notification_UIState;
  CChatUsability_ClientUsabilityMetrics_Notification_UIState_CategoryCollapseState: CChatUsability_ClientUsabilityMetrics_Notification_UIState_CategoryCollapseState;
  CChatUsability_ClientUsabilityMetrics_Notification_VoiceSettings: CChatUsability_ClientUsabilityMetrics_Notification_VoiceSettings;
  CChatUsability_RequestClientUsabilityMetrics_Notification: CChatUsability_RequestClientUsabilityMetrics_Notification;
  CCheckout_AddFreeLicense_Request: CCheckout_AddFreeLicense_Request;
  CCheckout_AddFreeLicense_Response: CCheckout_AddFreeLicense_Response;
  CCheckout_GetFriendOwnershipForGifting_Request: CCheckout_GetFriendOwnershipForGifting_Request;
  CCheckout_GetFriendOwnershipForGifting_Response: CCheckout_GetFriendOwnershipForGifting_Response;
  CCheckout_GetFriendOwnershipForGifting_Response_FriendOwnership: CCheckout_GetFriendOwnershipForGifting_Response_FriendOwnership;
  CCheckout_GetFriendOwnershipForGifting_Response_OwnershipInfo: CCheckout_GetFriendOwnershipForGifting_Response_OwnershipInfo;
  CCheckout_ValidateCart_Request: CCheckout_ValidateCart_Request;
  CCheckout_ValidateCart_Response: CCheckout_ValidateCart_Response;
  CCheckout_ValidateCart_Response_CartItem: CCheckout_ValidateCart_Response_CartItem;
  CCheckout_ValidateCart_Response_CartItem_Errors: CCheckout_ValidateCart_Response_CartItem_Errors;
  CCheckout_ValidateCart_Response_CartItem_Warnings: CCheckout_ValidateCart_Response_CartItem_Warnings;
  CCheckout_ValidateCart_Response_CartItem_Warnings_AppInMasterSub: CCheckout_ValidateCart_Response_CartItem_Warnings_AppInMasterSub;
  CCheckout_ValidateCart_Response_EstimatedTotals: CCheckout_ValidateCart_Response_EstimatedTotals;
  CClan_GetAdjacentPartnerEvents_Request: CClan_GetAdjacentPartnerEvents_Request;
  CClan_GetAdjacentPartnerEvents_Response: CClan_GetAdjacentPartnerEvents_Response;
  CClan_GetDraftAndRecentPartnerEventSnippet_Request: CClan_GetDraftAndRecentPartnerEventSnippet_Request;
  CClan_GetDraftAndRecentPartnerEventSnippet_Response: CClan_GetDraftAndRecentPartnerEventSnippet_Response;
  CClan_GetDraftAndRecentPartnerEventSnippet_Response_CEventSnippetData: CClan_GetDraftAndRecentPartnerEventSnippet_Response_CEventSnippetData;
  CClan_GetPartnerEventsByBuildIDRange_Request: CClan_GetPartnerEventsByBuildIDRange_Request;
  CClan_GetPartnerEventsByBuildIDRange_Request_PatchNoteRange: CClan_GetPartnerEventsByBuildIDRange_Request_PatchNoteRange;
  CClan_GetPartnerEventsByBuildIDRange_Response: CClan_GetPartnerEventsByBuildIDRange_Response;
  CClan_GetPartnerEventsByBuildIDRange_Response_PatchNotesDesc: CClan_GetPartnerEventsByBuildIDRange_Response_PatchNotesDesc;
  CClan_GetPartnerEventSummaries_Request: CClan_GetPartnerEventSummaries_Request;
  CClan_GetPartnerEventSummaries_Request_Event: CClan_GetPartnerEventSummaries_Request_Event;
  CClan_GetPartnerEventSummaries_Response: CClan_GetPartnerEventSummaries_Response;
  CClan_RespondToClanInvite_Request: CClan_RespondToClanInvite_Request;
  CClan_RespondToClanInvite_Response: CClan_RespondToClanInvite_Response;
  CClanChatRooms_GetClanChatRoomInfo_Request: CClanChatRooms_GetClanChatRoomInfo_Request;
  CClanChatRooms_GetClanChatRoomInfo_Response: CClanChatRooms_GetClanChatRoomInfo_Response;
  CClanChatRooms_SetClanChatRoomPrivate_Request: CClanChatRooms_SetClanChatRoomPrivate_Request;
  CClanChatRooms_SetClanChatRoomPrivate_Response: CClanChatRooms_SetClanChatRoomPrivate_Response;
  CClanEventData: CClanEventData;
  CClanEventUserNewsTuple: CClanEventUserNewsTuple;
  CClanFAQContent: CClanFAQContent;
  CClanFAQS_CheckFAQPermissions_Request: CClanFAQS_CheckFAQPermissions_Request;
  CClanFAQS_CheckFAQPermissions_Response: CClanFAQS_CheckFAQPermissions_Response;
  CClanFAQS_Create_Request: CClanFAQS_Create_Request;
  CClanFAQS_Create_Response: CClanFAQS_Create_Response;
  CClanFAQS_Delete_Request: CClanFAQS_Delete_Request;
  CClanFAQS_Delete_Response: CClanFAQS_Delete_Response;
  CClanFAQs_FetchLocalizationFromCrowdIn_Request: CClanFAQs_FetchLocalizationFromCrowdIn_Request;
  CClanFAQs_FetchLocalizationFromCrowdIn_Response: CClanFAQs_FetchLocalizationFromCrowdIn_Response;
  CClanFAQS_GetAllDrafts_Request: CClanFAQS_GetAllDrafts_Request;
  CClanFAQS_GetAllDrafts_Response: CClanFAQS_GetAllDrafts_Response;
  CClanFAQS_GetAllFAQsForClan_Request: CClanFAQS_GetAllFAQsForClan_Request;
  CClanFAQS_GetAllFAQsForClan_Response: CClanFAQS_GetAllFAQsForClan_Response;
  CClanFAQS_GetAllLatestVersionPublishedFAQS_Request: CClanFAQS_GetAllLatestVersionPublishedFAQS_Request;
  CClanFAQS_GetAllLatestVersionPublishedFAQS_Response: CClanFAQS_GetAllLatestVersionPublishedFAQS_Response;
  CClanFAQs_GetCrowdInMetadata_Request: CClanFAQs_GetCrowdInMetadata_Request;
  CClanFAQs_GetCrowdInMetadata_Response: CClanFAQs_GetCrowdInMetadata_Response;
  CClanFAQS_GetFAQ_Request: CClanFAQS_GetFAQ_Request;
  CClanFAQS_GetFAQ_Response: CClanFAQS_GetFAQ_Response;
  CClanFAQS_GetFAQVersion_Request: CClanFAQS_GetFAQVersion_Request;
  CClanFAQS_GetFAQVersion_Response: CClanFAQS_GetFAQVersion_Response;
  CClanFAQS_PreviewDraft_Request: CClanFAQS_PreviewDraft_Request;
  CClanFAQS_PreviewDraft_Response: CClanFAQS_PreviewDraft_Response;
  CClanFAQS_PublishDraft_Request: CClanFAQS_PublishDraft_Request;
  CClanFAQS_PublishDraft_Response: CClanFAQS_PublishDraft_Response;
  CClanFAQS_SearchFAQs_Request: CClanFAQS_SearchFAQs_Request;
  CClanFAQS_SearchFAQs_Response: CClanFAQS_SearchFAQs_Response;
  CClanFAQS_SearchFAQs_Response_CFAQSearchResult: CClanFAQS_SearchFAQs_Response_CFAQSearchResult;
  CClanFAQS_SetVisibility_Request: CClanFAQS_SetVisibility_Request;
  CClanFAQS_SetVisibility_Response: CClanFAQS_SetVisibility_Response;
  CClanFAQS_UpdateDraft_Request: CClanFAQS_UpdateDraft_Request;
  CClanFAQS_UpdateDraft_Response: CClanFAQS_UpdateDraft_Response;
  CClanFAQS_UpdateInternalName_Request: CClanFAQS_UpdateInternalName_Request;
  CClanFAQS_UpdateInternalName_Response: CClanFAQS_UpdateInternalName_Response;
  CClanFAQS_UpdateJsonData_Request: CClanFAQS_UpdateJsonData_Request;
  CClanFAQS_UpdateJsonData_Response: CClanFAQS_UpdateJsonData_Response;
  CClanFAQSummary: CClanFAQSummary;
  CClanFAQSummary_CLanguageInfo: CClanFAQSummary_CLanguageInfo;
  CClanMatchEventByRange: CClanMatchEventByRange;
  CClientComm_ClientData: CClientComm_ClientData;
  CClientComm_ClientData_RunningGames: CClientComm_ClientData_RunningGames;
  CClientComm_EnableOrDisableDownloads_Request: CClientComm_EnableOrDisableDownloads_Request;
  CClientComm_EnableOrDisableDownloads_Response: CClientComm_EnableOrDisableDownloads_Response;
  CClientComm_GetAllClientLogonInfo_Request: CClientComm_GetAllClientLogonInfo_Request;
  CClientComm_GetAllClientLogonInfo_Response: CClientComm_GetAllClientLogonInfo_Response;
  CClientComm_GetAllClientLogonInfo_Response_Session: CClientComm_GetAllClientLogonInfo_Response_Session;
  CClientComm_GetClientAppList_Request: CClientComm_GetClientAppList_Request;
  CClientComm_GetClientAppList_Response: CClientComm_GetClientAppList_Response;
  CClientComm_GetClientAppList_Response_AppData: CClientComm_GetClientAppList_Response_AppData;
  CClientComm_GetClientAppList_Response_AppData_DLCData: CClientComm_GetClientAppList_Response_AppData_DLCData;
  CClientComm_GetClientInfo_Request: CClientComm_GetClientInfo_Request;
  CClientComm_GetClientInfo_Response: CClientComm_GetClientInfo_Response;
  CClientComm_GetClientLogonInfo_Request: CClientComm_GetClientLogonInfo_Request;
  CClientComm_GetClientLogonInfo_Response: CClientComm_GetClientLogonInfo_Response;
  CClientComm_InstallClientApp_Request: CClientComm_InstallClientApp_Request;
  CClientComm_InstallClientApp_Response: CClientComm_InstallClientApp_Response;
  CClientComm_LaunchClientApp_Request: CClientComm_LaunchClientApp_Request;
  CClientComm_LaunchClientApp_Response: CClientComm_LaunchClientApp_Response;
  CClientComm_SetClientAppUpdateState_Request: CClientComm_SetClientAppUpdateState_Request;
  CClientComm_SetClientAppUpdateState_Response: CClientComm_SetClientAppUpdateState_Response;
  CClientComm_UninstallClientApp_Request: CClientComm_UninstallClientApp_Request;
  CClientComm_UninstallClientApp_Response: CClientComm_UninstallClientApp_Response;
  CClientMetrics_AppInterfaceCreation: CClientMetrics_AppInterfaceCreation;
  CClientMetrics_AppInterfaceMethodCounts: CClientMetrics_AppInterfaceMethodCounts;
  CClientMetrics_AppInterfaceStats_Notification: CClientMetrics_AppInterfaceStats_Notification;
  CClientMetrics_ClientBootstrap_Notification: CClientMetrics_ClientBootstrap_Notification;
  CClientMetrics_ClientBootstrap_RequestInfo: CClientMetrics_ClientBootstrap_RequestInfo;
  CClientMetrics_ClientBootstrap_Summary: CClientMetrics_ClientBootstrap_Summary;
  CClientMetrics_ClipRange_Notification: CClientMetrics_ClipRange_Notification;
  CClientMetrics_ClipRange_Notification_RelativeRangeEdge: CClientMetrics_ClipRange_Notification_RelativeRangeEdge;
  CClientMetrics_ClipShare_Notification: CClientMetrics_ClipShare_Notification;
  CClientMetrics_CloudAppSyncStats_Notification: CClientMetrics_CloudAppSyncStats_Notification;
  CClientMetrics_ContentDownloadResponse_Counts: CClientMetrics_ContentDownloadResponse_Counts;
  CClientMetrics_ContentDownloadResponse_Counts_Notification: CClientMetrics_ContentDownloadResponse_Counts_Notification;
  CClientMetrics_ContentDownloadResponse_HostCounts: CClientMetrics_ContentDownloadResponse_HostCounts;
  CClientMetrics_ContentDownloadResponse_Hosts: CClientMetrics_ContentDownloadResponse_Hosts;
  CClientMetrics_ContentValidation_Notification: CClientMetrics_ContentValidation_Notification;
  CClientMetrics_DownloadRates_Notification: CClientMetrics_DownloadRates_Notification;
  CClientMetrics_DownloadRates_Notification_StatsInfo: CClientMetrics_DownloadRates_Notification_StatsInfo;
  CClientMetrics_EndGameRecording_Notification: CClientMetrics_EndGameRecording_Notification;
  CClientMetrics_GamePerformance_Notification: CClientMetrics_GamePerformance_Notification;
  CClientMetrics_GamePerformance_Notification_FrameRate: CClientMetrics_GamePerformance_Notification_FrameRate;
  CClientMetrics_IPv6Connectivity_Notification: CClientMetrics_IPv6Connectivity_Notification;
  CClientMetrics_IPv6Connectivity_Result: CClientMetrics_IPv6Connectivity_Result;
  CClientMetrics_ReportAccessibilitySettings_Notification: CClientMetrics_ReportAccessibilitySettings_Notification;
  CClientMetrics_ReportClientArgs_Notification: CClientMetrics_ReportClientArgs_Notification;
  CClientMetrics_ReportClientError_Notification: CClientMetrics_ReportClientError_Notification;
  CClientMetrics_ReportClientError_Notification_Error: CClientMetrics_ReportClientError_Notification_Error;
  CClientMetrics_ReportLinuxStats_Notification: CClientMetrics_ReportLinuxStats_Notification;
  CClientMetrics_ReportReactUsage_Notification: CClientMetrics_ReportReactUsage_Notification;
  CClientMetrics_ReportReactUsage_Notification_ActionData: CClientMetrics_ReportReactUsage_Notification_ActionData;
  CClientMetrics_ReportReactUsage_Notification_ComponentData: CClientMetrics_ReportReactUsage_Notification_ComponentData;
  CClientMetrics_ReportReactUsage_Notification_RouteData: CClientMetrics_ReportReactUsage_Notification_RouteData;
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
  CClientNotificationFamilySharingStopPlaying: CClientNotificationFamilySharingStopPlaying;
  CClientNotificationFriendInGame: CClientNotificationFriendInGame;
  CClientNotificationFriendInviteRollup: CClientNotificationFriendInviteRollup;
  CClientNotificationFriendMessage: CClientNotificationFriendMessage;
  CClientNotificationFriendOnline: CClientNotificationFriendOnline;
  CClientNotificationGameRecordingError: CClientNotificationGameRecordingError;
  CClientNotificationGameRecordingInstantClip: CClientNotificationGameRecordingInstantClip;
  CClientNotificationGameRecordingStart: CClientNotificationGameRecordingStart;
  CClientNotificationGameRecordingStop: CClientNotificationGameRecordingStop;
  CClientNotificationGameRecordingUserMarkerAdded: CClientNotificationGameRecordingUserMarkerAdded;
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
  CCloud_BeginHTTPUpload_Response_HTTPHeaders: CCloud_BeginHTTPUpload_Response_HTTPHeaders;
  CCloud_BeginUGCUpload_Request: CCloud_BeginUGCUpload_Request;
  CCloud_BeginUGCUpload_Response: CCloud_BeginUGCUpload_Response;
  CCloud_BeginUGCUpload_Response_HTTPHeaders: CCloud_BeginUGCUpload_Response_HTTPHeaders;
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
  CCloud_ClientFileDownload_Response_HTTPHeaders: CCloud_ClientFileDownload_Response_HTTPHeaders;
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
  CCloudConfigStore_Change_Notification: CCloudConfigStore_Change_Notification;
  CCloudConfigStore_Download_Request: CCloudConfigStore_Download_Request;
  CCloudConfigStore_Download_Response: CCloudConfigStore_Download_Response;
  CCloudConfigStore_Entry: CCloudConfigStore_Entry;
  CCloudConfigStore_NamespaceData: CCloudConfigStore_NamespaceData;
  CCloudConfigStore_NamespaceVersion: CCloudConfigStore_NamespaceVersion;
  CCloudConfigStore_Upload_Request: CCloudConfigStore_Upload_Request;
  CCloudConfigStore_Upload_Response: CCloudConfigStore_Upload_Response;
  CCloudGaming_CreateNonce_Request: CCloudGaming_CreateNonce_Request;
  CCloudGaming_CreateNonce_Response: CCloudGaming_CreateNonce_Response;
  CCloudGaming_GetTimeRemaining_Request: CCloudGaming_GetTimeRemaining_Request;
  CCloudGaming_GetTimeRemaining_Response: CCloudGaming_GetTimeRemaining_Response;
  CCloudGaming_TimeRemaining: CCloudGaming_TimeRemaining;
  CCommentModeration_UpdateCommentReportState_Request: CCommentModeration_UpdateCommentReportState_Request;
  CCommentModeration_UpdateCommentReportState_Request_Sanction: CCommentModeration_UpdateCommentReportState_Request_Sanction;
  CCommentModeration_UpdateCommentReportState_Response: CCommentModeration_UpdateCommentReportState_Response;
  CCommunity_ClanAnnouncementInfo: CCommunity_ClanAnnouncementInfo;
  CCommunity_ClanLocGroupImage: CCommunity_ClanLocGroupImage;
  CCommunity_ClearSinglePartnerEventsAppPriority_Request: CCommunity_ClearSinglePartnerEventsAppPriority_Request;
  CCommunity_ClearSinglePartnerEventsAppPriority_Response: CCommunity_ClearSinglePartnerEventsAppPriority_Response;
  CCommunity_ClearUserPartnerEventsAppPriorities_Request: CCommunity_ClearUserPartnerEventsAppPriorities_Request;
  CCommunity_ClearUserPartnerEventsAppPriorities_Response: CCommunity_ClearUserPartnerEventsAppPriorities_Response;
  CCommunity_Comment: CCommunity_Comment;
  CCommunity_Comment_Reaction: CCommunity_Comment_Reaction;
  CCommunity_DeleteCommentFromThread_Request: CCommunity_DeleteCommentFromThread_Request;
  CCommunity_DeleteCommentFromThread_Response: CCommunity_DeleteCommentFromThread_Response;
  CCommunity_FetchTranslationFromCrowdIn_Request: CCommunity_FetchTranslationFromCrowdIn_Request;
  CCommunity_FetchTranslationFromCrowdIn_Response: CCommunity_FetchTranslationFromCrowdIn_Response;
  CCommunity_GetAppRichPresenceLocalization_Request: CCommunity_GetAppRichPresenceLocalization_Request;
  CCommunity_GetAppRichPresenceLocalization_Response: CCommunity_GetAppRichPresenceLocalization_Response;
  CCommunity_GetAppRichPresenceLocalization_Response_Token: CCommunity_GetAppRichPresenceLocalization_Response_Token;
  CCommunity_GetAppRichPresenceLocalization_Response_TokenList: CCommunity_GetAppRichPresenceLocalization_Response_TokenList;
  CCommunity_GetApps_Request: CCommunity_GetApps_Request;
  CCommunity_GetApps_Response: CCommunity_GetApps_Response;
  CCommunity_GetAvatarHistory_Request: CCommunity_GetAvatarHistory_Request;
  CCommunity_GetAvatarHistory_Response: CCommunity_GetAvatarHistory_Response;
  CCommunity_GetAvatarHistory_Response_AvatarData: CCommunity_GetAvatarHistory_Response_AvatarData;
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
  CCommunity_GetUserPartnerEventNews_Request: CCommunity_GetUserPartnerEventNews_Request;
  CCommunity_GetUserPartnerEventNews_Response: CCommunity_GetUserPartnerEventNews_Response;
  CCommunity_GetUserPartnerEventsAppPriorities_Request: CCommunity_GetUserPartnerEventsAppPriorities_Request;
  CCommunity_GetUserPartnerEventsAppPriorities_Response: CCommunity_GetUserPartnerEventsAppPriorities_Response;
  CCommunity_GetUserPartnerEventViewStatus_Request: CCommunity_GetUserPartnerEventViewStatus_Request;
  CCommunity_GetUserPartnerEventViewStatus_Response: CCommunity_GetUserPartnerEventViewStatus_Response;
  CCommunity_GetUserPartnerEventViewStatus_Response_PartnerEvent: CCommunity_GetUserPartnerEventViewStatus_Response_PartnerEvent;
  CCommunity_HideAndReportComment_Request: CCommunity_HideAndReportComment_Request;
  CCommunity_HideAndReportComment_Response: CCommunity_HideAndReportComment_Response;
  CCommunity_MarkPartnerEventsForUser_Request: CCommunity_MarkPartnerEventsForUser_Request;
  CCommunity_MarkPartnerEventsForUser_Request_PartnerEventMarking: CCommunity_MarkPartnerEventsForUser_Request_PartnerEventMarking;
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
  CCommunity_SanctionComment_Request_Sanction: CCommunity_SanctionComment_Request_Sanction;
  CCommunity_SanctionComment_Response: CCommunity_SanctionComment_Response;
  CCommunity_SetRecommendationBotReviewStatus_Request: CCommunity_SetRecommendationBotReviewStatus_Request;
  CCommunity_SetRecommendationBotReviewStatus_Request_ReviewLabel: CCommunity_SetRecommendationBotReviewStatus_Request_ReviewLabel;
  CCommunity_SetRecommendationBotReviewStatus_Response: CCommunity_SetRecommendationBotReviewStatus_Response;
  CCommunity_VerifyClanMembership_Request: CCommunity_VerifyClanMembership_Request;
  CCommunity_VerifyClanMembership_Response: CCommunity_VerifyClanMembership_Response;
  CCompatManager_GetCompatTools_Request: CCompatManager_GetCompatTools_Request;
  CCompatManager_GetCompatTools_Response: CCompatManager_GetCompatTools_Response;
  CCompatManager_SpecifyCompatTool_Request: CCompatManager_SpecifyCompatTool_Request;
  CCompatManager_SpecifyCompatTool_Response: CCompatManager_SpecifyCompatTool_Response;
  CCompatManager_StateChanged_Notification: CCompatManager_StateChanged_Notification;
  CContentModeration_ClaimBatch_Request: CContentModeration_ClaimBatch_Request;
  CContentModeration_ClaimBatch_Response: CContentModeration_ClaimBatch_Response;
  CContentModeration_EscalateSubjectByID_Request: CContentModeration_EscalateSubjectByID_Request;
  CContentModeration_EscalateSubjectByID_Response: CContentModeration_EscalateSubjectByID_Response;
  CContentModeration_GetAuditLogByID_Request: CContentModeration_GetAuditLogByID_Request;
  CContentModeration_GetAuditLogByID_Response: CContentModeration_GetAuditLogByID_Response;
  CContentModeration_GetAuditLogByID_Response_AuditLogEntry: CContentModeration_GetAuditLogByID_Response_AuditLogEntry;
  CContentModeration_GetClaimedSubjects_Request: CContentModeration_GetClaimedSubjects_Request;
  CContentModeration_GetClaimedSubjects_Response: CContentModeration_GetClaimedSubjects_Response;
  CContentModeration_GetDailyModerationStatistics_Request: CContentModeration_GetDailyModerationStatistics_Request;
  CContentModeration_GetDailyModerationStatistics_Response: CContentModeration_GetDailyModerationStatistics_Response;
  CContentModeration_GetDailyModerationStatistics_Response_DayStatistics: CContentModeration_GetDailyModerationStatistics_Response_DayStatistics;
  CContentModeration_GetModeratorActivity_Request: CContentModeration_GetModeratorActivity_Request;
  CContentModeration_GetModeratorActivity_Response: CContentModeration_GetModeratorActivity_Response;
  CContentModeration_GetModeratorActivity_Response_ModerationActivity: CContentModeration_GetModeratorActivity_Response_ModerationActivity;
  CContentModeration_GetModeratorPreferences_Request: CContentModeration_GetModeratorPreferences_Request;
  CContentModeration_GetModeratorPreferences_Response: CContentModeration_GetModeratorPreferences_Response;
  CContentModeration_GetOldestUnresolvedSubjects_Request: CContentModeration_GetOldestUnresolvedSubjects_Request;
  CContentModeration_GetOldestUnresolvedSubjects_Response: CContentModeration_GetOldestUnresolvedSubjects_Response;
  CContentModeration_GetOldestUnresolvedSubjects_Response_Subject: CContentModeration_GetOldestUnresolvedSubjects_Response_Subject;
  CContentModeration_GetOneReportSubmittedByUser_Request: CContentModeration_GetOneReportSubmittedByUser_Request;
  CContentModeration_GetOneReportSubmittedByUser_Response: CContentModeration_GetOneReportSubmittedByUser_Response;
  CContentModeration_GetReportedContent_Request: CContentModeration_GetReportedContent_Request;
  CContentModeration_GetReportedContent_Response: CContentModeration_GetReportedContent_Response;
  CContentModeration_GetReportedContentByID_Request: CContentModeration_GetReportedContentByID_Request;
  CContentModeration_GetReportedContentByID_Response: CContentModeration_GetReportedContentByID_Response;
  CContentModeration_GetReportedSubjectsByOwner_Request: CContentModeration_GetReportedSubjectsByOwner_Request;
  CContentModeration_GetReportedSubjectsByOwner_Response: CContentModeration_GetReportedSubjectsByOwner_Response;
  CContentModeration_GetReporterCooldown_Request: CContentModeration_GetReporterCooldown_Request;
  CContentModeration_GetReporterCooldown_Response: CContentModeration_GetReporterCooldown_Response;
  CContentModeration_GetReporterStats_Request: CContentModeration_GetReporterStats_Request;
  CContentModeration_GetReporterStats_Response: CContentModeration_GetReporterStats_Response;
  CContentModeration_GetReportsSubmittedByUser_Request: CContentModeration_GetReportsSubmittedByUser_Request;
  CContentModeration_GetReportsSubmittedByUser_Response: CContentModeration_GetReportsSubmittedByUser_Response;
  CContentModeration_GetSubjectOverview_Request: CContentModeration_GetSubjectOverview_Request;
  CContentModeration_GetSubjectOverview_Response: CContentModeration_GetSubjectOverview_Response;
  CContentModeration_GetSubjectOverview_Response_Bucket: CContentModeration_GetSubjectOverview_Response_Bucket;
  CContentModeration_OwnerDisputeModeration_Request: CContentModeration_OwnerDisputeModeration_Request;
  CContentModeration_OwnerDisputeModeration_Response: CContentModeration_OwnerDisputeModeration_Response;
  CContentModeration_ReleaseSubjects_Request: CContentModeration_ReleaseSubjects_Request;
  CContentModeration_ReleaseSubjects_Response: CContentModeration_ReleaseSubjects_Response;
  CContentModeration_ReporterDisputeModeration_Request: CContentModeration_ReporterDisputeModeration_Request;
  CContentModeration_ReporterDisputeModeration_Response: CContentModeration_ReporterDisputeModeration_Response;
  CContentModeration_ResolveByID_Request: CContentModeration_ResolveByID_Request;
  CContentModeration_ResolveByID_Response: CContentModeration_ResolveByID_Response;
  CContentModeration_SetModeratorPreferences_Request: CContentModeration_SetModeratorPreferences_Request;
  CContentModeration_SetModeratorPreferences_Request_SubjectTypeList: CContentModeration_SetModeratorPreferences_Request_SubjectTypeList;
  CContentModeration_SetModeratorPreferences_Response: CContentModeration_SetModeratorPreferences_Response;
  CContentModeration_SustainModerationByID_Request: CContentModeration_SustainModerationByID_Request;
  CContentModeration_SustainModerationByID_Response: CContentModeration_SustainModerationByID_Response;
  CContentModeration_UpdateReporterCooldown_Request: CContentModeration_UpdateReporterCooldown_Request;
  CContentModeration_UpdateReporterCooldown_Response: CContentModeration_UpdateReporterCooldown_Response;
  CContentModeration_UpdateSubjectByID_Request: CContentModeration_UpdateSubjectByID_Request;
  CContentModeration_UpdateSubjectByID_Response: CContentModeration_UpdateSubjectByID_Response;
  CContentModeration_WriteToAuditLogByID_Request: CContentModeration_WriteToAuditLogByID_Request;
  CContentModeration_WriteToAuditLogByID_Response: CContentModeration_WriteToAuditLogByID_Response;
  CContentServerConfig_AllocateOpenCache_Request: CContentServerConfig_AllocateOpenCache_Request;
  CContentServerConfig_AllocateOpenCache_Response: CContentServerConfig_AllocateOpenCache_Response;
  CContentServerConfig_AllocateSteamCache_Request: CContentServerConfig_AllocateSteamCache_Request;
  CContentServerConfig_AllocateSteamCache_Response: CContentServerConfig_AllocateSteamCache_Response;
  CContentServerConfig_AnonymousDepots_Notification: CContentServerConfig_AnonymousDepots_Notification;
  CContentServerConfig_CDNConfigInfo: CContentServerConfig_CDNConfigInfo;
  CContentServerConfig_CheckManifestRequestCode_Request: CContentServerConfig_CheckManifestRequestCode_Request;
  CContentServerConfig_CheckManifestRequestCode_Response: CContentServerConfig_CheckManifestRequestCode_Response;
  CContentServerConfig_CMStats_Notification: CContentServerConfig_CMStats_Notification;
  CContentServerConfig_CMStats_Notification_Stats: CContentServerConfig_CMStats_Notification_Stats;
  CContentServerConfig_ContentServerStats_Notification: CContentServerConfig_ContentServerStats_Notification;
  CContentServerConfig_ContentServerStats_Notification_CDNStats: CContentServerConfig_ContentServerStats_Notification_CDNStats;
  CContentServerConfig_ContentServerStats_Notification_Stats: CContentServerConfig_ContentServerStats_Notification_Stats;
  CContentServerConfig_ContentServerStats_Notification_SteamCacheStats: CContentServerConfig_ContentServerStats_Notification_SteamCacheStats;
  CContentServerConfig_GetCDNConfigurations_Request: CContentServerConfig_GetCDNConfigurations_Request;
  CContentServerConfig_GetCDNConfigurations_Request_CDNInfoRequest: CContentServerConfig_GetCDNConfigurations_Request_CDNInfoRequest;
  CContentServerConfig_GetCDNConfigurations_Response: CContentServerConfig_GetCDNConfigurations_Response;
  CContentServerConfig_GetManifestRequestCode_Request: CContentServerConfig_GetManifestRequestCode_Request;
  CContentServerConfig_GetManifestRequestCode_Response: CContentServerConfig_GetManifestRequestCode_Response;
  CContentServerConfig_GetOpenCacheConfig_Request: CContentServerConfig_GetOpenCacheConfig_Request;
  CContentServerConfig_GetOpenCacheConfig_Response: CContentServerConfig_GetOpenCacheConfig_Response;
  CContentServerConfig_GetOpenCacheConfigHistory_Request: CContentServerConfig_GetOpenCacheConfigHistory_Request;
  CContentServerConfig_GetOpenCacheConfigHistory_Response: CContentServerConfig_GetOpenCacheConfigHistory_Response;
  CContentServerConfig_GetOpenCacheConfigHistory_Response_HistoryEntry: CContentServerConfig_GetOpenCacheConfigHistory_Response_HistoryEntry;
  CContentServerConfig_GetOpenCacheNames_Request: CContentServerConfig_GetOpenCacheNames_Request;
  CContentServerConfig_GetOpenCacheNames_Response: CContentServerConfig_GetOpenCacheNames_Response;
  CContentServerConfig_GetOpenCacheNames_Response_ConfigNames: CContentServerConfig_GetOpenCacheNames_Response_ConfigNames;
  CContentServerConfig_GetSteamCacheConfig_Request: CContentServerConfig_GetSteamCacheConfig_Request;
  CContentServerConfig_GetSteamCacheConfig_Response: CContentServerConfig_GetSteamCacheConfig_Response;
  CContentServerConfig_GetSteamCacheConfigHistory_Request: CContentServerConfig_GetSteamCacheConfigHistory_Request;
  CContentServerConfig_GetSteamCacheConfigHistory_Response: CContentServerConfig_GetSteamCacheConfigHistory_Response;
  CContentServerConfig_GetSteamCacheConfigHistory_Response_HistoryEntry: CContentServerConfig_GetSteamCacheConfigHistory_Response_HistoryEntry;
  CContentServerConfig_GetSteamCacheNames_Request: CContentServerConfig_GetSteamCacheNames_Request;
  CContentServerConfig_GetSteamCacheNames_Response: CContentServerConfig_GetSteamCacheNames_Response;
  CContentServerConfig_GetSteamCacheNames_Response_ConfigNames: CContentServerConfig_GetSteamCacheNames_Response_ConfigNames;
  CContentServerConfig_GetSteamCacheNodeParams_Request: CContentServerConfig_GetSteamCacheNodeParams_Request;
  CContentServerConfig_GetSteamCacheNodeParams_Response: CContentServerConfig_GetSteamCacheNodeParams_Response;
  CContentServerConfig_GetSteamCSConfig_Request: CContentServerConfig_GetSteamCSConfig_Request;
  CContentServerConfig_GetSteamCSConfig_Response: CContentServerConfig_GetSteamCSConfig_Response;
  CContentServerConfig_GetSteamCSConfigHistory_Request: CContentServerConfig_GetSteamCSConfigHistory_Request;
  CContentServerConfig_GetSteamCSConfigHistory_Response: CContentServerConfig_GetSteamCSConfigHistory_Response;
  CContentServerConfig_GetSteamCSConfigHistory_Response_HistoryEntry: CContentServerConfig_GetSteamCSConfigHistory_Response_HistoryEntry;
  CContentServerConfig_GetSteamCSNames_Request: CContentServerConfig_GetSteamCSNames_Request;
  CContentServerConfig_GetSteamCSNames_Response: CContentServerConfig_GetSteamCSNames_Response;
  CContentServerConfig_GetSteamCSNames_Response_ConfigNames: CContentServerConfig_GetSteamCSNames_Response_ConfigNames;
  CContentServerConfig_IsDepotAllowedSteamChina_Request: CContentServerConfig_IsDepotAllowedSteamChina_Request;
  CContentServerConfig_IsDepotAllowedSteamChina_Response: CContentServerConfig_IsDepotAllowedSteamChina_Response;
  CContentServerConfig_OpenCacheConfig: CContentServerConfig_OpenCacheConfig;
  CContentServerConfig_OpenCacheConfigUpdate_Notification: CContentServerConfig_OpenCacheConfigUpdate_Notification;
  CContentServerConfig_RevSteamCacheAPIKey_Request: CContentServerConfig_RevSteamCacheAPIKey_Request;
  CContentServerConfig_RevSteamCacheAPIKey_Response: CContentServerConfig_RevSteamCacheAPIKey_Response;
  CContentServerConfig_SetSteamCacheClientFilters_Request: CContentServerConfig_SetSteamCacheClientFilters_Request;
  CContentServerConfig_SetSteamCacheClientFilters_Response: CContentServerConfig_SetSteamCacheClientFilters_Response;
  CContentServerConfig_SetSteamCachePerformanceStats_Request: CContentServerConfig_SetSteamCachePerformanceStats_Request;
  CContentServerConfig_SetSteamCachePerformanceStats_Response: CContentServerConfig_SetSteamCachePerformanceStats_Response;
  CContentServerConfig_SteamCacheConfig: CContentServerConfig_SteamCacheConfig;
  CContentServerConfig_SteamCacheConfigUpdate_Notification: CContentServerConfig_SteamCacheConfigUpdate_Notification;
  CContentServerConfig_SteamCSConfig: CContentServerConfig_SteamCSConfig;
  CContentServerConfig_SteamCSConfigUpdate_Notification: CContentServerConfig_SteamCSConfigUpdate_Notification;
  CContentServerConfig_UpdateCDNConfig_Request: CContentServerConfig_UpdateCDNConfig_Request;
  CContentServerConfig_UpdateCDNConfig_Response: CContentServerConfig_UpdateCDNConfig_Response;
  CContentServerConfig_UpdateCDNPerformanceStats_Request: CContentServerConfig_UpdateCDNPerformanceStats_Request;
  CContentServerConfig_UpdateCDNPerformanceStats_Response: CContentServerConfig_UpdateCDNPerformanceStats_Response;
  CContentServerConfig_UpdateCSIPFilterRanges_Request: CContentServerConfig_UpdateCSIPFilterRanges_Request;
  CContentServerConfig_UpdateCSIPFilterRanges_Response: CContentServerConfig_UpdateCSIPFilterRanges_Response;
  CContentServerConfig_UpdateOpenCacheConfig_Request: CContentServerConfig_UpdateOpenCacheConfig_Request;
  CContentServerConfig_UpdateOpenCacheConfig_Response: CContentServerConfig_UpdateOpenCacheConfig_Response;
  CContentServerConfig_UpdateSteamCacheConfig_Request: CContentServerConfig_UpdateSteamCacheConfig_Request;
  CContentServerConfig_UpdateSteamCacheConfig_Response: CContentServerConfig_UpdateSteamCacheConfig_Response;
  CContentServerConfig_UpdateSteamCSConfig_Request: CContentServerConfig_UpdateSteamCSConfig_Request;
  CContentServerConfig_UpdateSteamCSConfig_Response: CContentServerConfig_UpdateSteamCSConfig_Response;
  CContentServerDirectory_ConnectedSteamPipeServerInfo: CContentServerDirectory_ConnectedSteamPipeServerInfo;
  CContentServerDirectory_GetCDNAuthToken_Request: CContentServerDirectory_GetCDNAuthToken_Request;
  CContentServerDirectory_GetCDNAuthToken_Response: CContentServerDirectory_GetCDNAuthToken_Response;
  CContentServerDirectory_GetCDNForVideo_Request: CContentServerDirectory_GetCDNForVideo_Request;
  CContentServerDirectory_GetCDNForVideo_Response: CContentServerDirectory_GetCDNForVideo_Response;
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
  CContentServerDirectory_PickSingleContentServer_Request: CContentServerDirectory_PickSingleContentServer_Request;
  CContentServerDirectory_PickSingleContentServer_Response: CContentServerDirectory_PickSingleContentServer_Response;
  CContentServerDirectory_RequestPeerContentServer_Request: CContentServerDirectory_RequestPeerContentServer_Request;
  CContentServerDirectory_RequestPeerContentServer_Response: CContentServerDirectory_RequestPeerContentServer_Response;
  CContentServerDirectory_ServerInfo: CContentServerDirectory_ServerInfo;
  CControllerAccessibilityString: CControllerAccessibilityString;
  CControllerOriginKey: CControllerOriginKey;
  CCrashReport_FinishCrashUpload_Request: CCrashReport_FinishCrashUpload_Request;
  CCrashReport_FinishCrashUpload_Response: CCrashReport_FinishCrashUpload_Response;
  CCrashReport_GetUserReports_Request: CCrashReport_GetUserReports_Request;
  CCrashReport_GetUserReports_Response: CCrashReport_GetUserReports_Response;
  CCrashReport_GetUserReports_Response_Report: CCrashReport_GetUserReports_Response_Report;
  CCrashReport_StartCrashUpload_Request: CCrashReport_StartCrashUpload_Request;
  CCrashReport_StartCrashUpload_Response: CCrashReport_StartCrashUpload_Response;
  CDailyDeal_CancelDailyDeal_Request: CDailyDeal_CancelDailyDeal_Request;
  CDailyDeal_CancelDailyDeal_Response: CDailyDeal_CancelDailyDeal_Response;
  CDailyDeal_CreateDailyDeal_Request: CDailyDeal_CreateDailyDeal_Request;
  CDailyDeal_CreateDailyDeal_Response: CDailyDeal_CreateDailyDeal_Response;
  CDailyDeal_DeleteDailyDeal_Request: CDailyDeal_DeleteDailyDeal_Request;
  CDailyDeal_DeleteDailyDeal_Response: CDailyDeal_DeleteDailyDeal_Response;
  CDailyDeal_GetDailyDeals_Request: CDailyDeal_GetDailyDeals_Request;
  CDailyDeal_GetDailyDeals_Response: CDailyDeal_GetDailyDeals_Response;
  CDailyDeal_GetDailyDeals_Response_DailyDealBlockedDate: CDailyDeal_GetDailyDeals_Response_DailyDealBlockedDate;
  CDailyDeal_GetDailyDeals_Response_DailyDealScheduledSlot: CDailyDeal_GetDailyDeals_Response_DailyDealScheduledSlot;
  CDailyDeal_GetDailyDealsForApps_Request: CDailyDeal_GetDailyDealsForApps_Request;
  CDailyDeal_GetDailyDealsForApps_Response: CDailyDeal_GetDailyDealsForApps_Response;
  CDailyDeal_UpdateDailyDeal_Request: CDailyDeal_UpdateDailyDeal_Request;
  CDailyDeal_UpdateDailyDeal_Response: CDailyDeal_UpdateDailyDeal_Response;
  CDailyDealDetails: CDailyDealDetails;
  CDepotContentDetection_GetAllDetectedAppContent_Request: CDepotContentDetection_GetAllDetectedAppContent_Request;
  CDepotContentDetection_GetAllDetectedAppContent_Response: CDepotContentDetection_GetAllDetectedAppContent_Response;
  CDepotContentDetection_GetDetectedContentSingleApp_Request: CDepotContentDetection_GetDetectedContentSingleApp_Request;
  CDepotContentDetection_GetDetectedContentSingleApp_Response: CDepotContentDetection_GetDetectedContentSingleApp_Response;
  CDeveloperPageLink: CDeveloperPageLink;
  CDeveloperPageToApps: CDeveloperPageToApps;
  CDismissPinData: CDismissPinData;
  CDisplayMarketingMessage: CDisplayMarketingMessage;
  CEcon_AcceptTradeOffer_Request: CEcon_AcceptTradeOffer_Request;
  CEcon_AcceptTradeOffer_Response: CEcon_AcceptTradeOffer_Response;
  CEcon_AcknowledgeTradeUI_Request: CEcon_AcknowledgeTradeUI_Request;
  CEcon_AcknowledgeTradeUI_Response: CEcon_AcknowledgeTradeUI_Response;
  CEcon_ApplyTradeCooldown_Request: CEcon_ApplyTradeCooldown_Request;
  CEcon_ApplyTradeCooldown_Response: CEcon_ApplyTradeCooldown_Response;
  CEcon_AppSummary: CEcon_AppSummary;
  CEcon_AppSupportsRefund_Request: CEcon_AppSupportsRefund_Request;
  CEcon_AppSupportsRefund_Response: CEcon_AppSupportsRefund_Response;
  CEcon_Asset: CEcon_Asset;
  CEcon_BuildItemShopReturnURL_Request: CEcon_BuildItemShopReturnURL_Request;
  CEcon_BuildItemShopReturnURL_Response: CEcon_BuildItemShopReturnURL_Response;
  CEcon_CancelAllTradeOffers_Notification: CEcon_CancelAllTradeOffers_Notification;
  CEcon_CancelAllTradeOffers_Request: CEcon_CancelAllTradeOffers_Request;
  CEcon_CancelAllTradeOffers_Response: CEcon_CancelAllTradeOffers_Response;
  CEcon_CancelTradeOffer_Request: CEcon_CancelTradeOffer_Request;
  CEcon_CancelTradeOffer_Response: CEcon_CancelTradeOffer_Response;
  CEcon_CanUserTradeWithAnyone_Request: CEcon_CanUserTradeWithAnyone_Request;
  CEcon_CanUserTradeWithAnyone_Response: CEcon_CanUserTradeWithAnyone_Response;
  CEcon_CanUserTradeWithPartner_Request: CEcon_CanUserTradeWithPartner_Request;
  CEcon_CanUserTradeWithPartner_Response: CEcon_CanUserTradeWithPartner_Response;
  CEcon_CheckItemShopPartnerHMAC_Request: CEcon_CheckItemShopPartnerHMAC_Request;
  CEcon_CheckItemShopPartnerHMAC_Response: CEcon_CheckItemShopPartnerHMAC_Response;
  CEcon_CheckTradeOfferAccessToken_Request: CEcon_CheckTradeOfferAccessToken_Request;
  CEcon_CheckTradeOfferAccessToken_Response: CEcon_CheckTradeOfferAccessToken_Response;
  CEcon_CheckTradePartnerTrustworthiness_Request: CEcon_CheckTradePartnerTrustworthiness_Request;
  CEcon_CheckTradePartnerTrustworthiness_Response: CEcon_CheckTradePartnerTrustworthiness_Response;
  CEcon_ClientGetItemShopOverlayAuthURL_Request: CEcon_ClientGetItemShopOverlayAuthURL_Request;
  CEcon_ClientGetItemShopOverlayAuthURL_Response: CEcon_ClientGetItemShopOverlayAuthURL_Response;
  CEcon_ConfirmTradeOffer_Request: CEcon_ConfirmTradeOffer_Request;
  CEcon_ConfirmTradeOffer_Response: CEcon_ConfirmTradeOffer_Response;
  CEcon_CreateTradeOffer_Request: CEcon_CreateTradeOffer_Request;
  CEcon_CreateTradeOffer_Request_ForumTopicIdentifier: CEcon_CreateTradeOffer_Request_ForumTopicIdentifier;
  CEcon_CreateTradeOffer_Response: CEcon_CreateTradeOffer_Response;
  CEcon_DeclineTradeOffer_Request: CEcon_DeclineTradeOffer_Request;
  CEcon_DeclineTradeOffer_Response: CEcon_DeclineTradeOffer_Response;
  CEcon_FinishItemShopTxn_Request: CEcon_FinishItemShopTxn_Request;
  CEcon_FinishItemShopTxn_Response: CEcon_FinishItemShopTxn_Response;
  CEcon_FlushAssetAppearanceCache_Request: CEcon_FlushAssetAppearanceCache_Request;
  CEcon_FlushAssetAppearanceCache_Response: CEcon_FlushAssetAppearanceCache_Response;
  CEcon_FlushContextCache_Request: CEcon_FlushContextCache_Request;
  CEcon_FlushContextCache_Response: CEcon_FlushContextCache_Response;
  CEcon_FlushInventoryCache_Request: CEcon_FlushInventoryCache_Request;
  CEcon_FlushInventoryCache_Response: CEcon_FlushInventoryCache_Response;
  CEcon_FlushInventoryServiceDBOs_Request: CEcon_FlushInventoryServiceDBOs_Request;
  CEcon_FlushInventoryServiceDBOs_Response: CEcon_FlushInventoryServiceDBOs_Response;
  CEcon_Generic_Response: CEcon_Generic_Response;
  CEcon_GetAssetClassInfo_Request: CEcon_GetAssetClassInfo_Request;
  CEcon_GetAssetClassInfo_Response: CEcon_GetAssetClassInfo_Response;
  CEcon_GetAssetClassProperties_Request: CEcon_GetAssetClassProperties_Request;
  CEcon_GetAssetClassProperties_Response: CEcon_GetAssetClassProperties_Response;
  CEcon_GetAssetClassProperties_Response_Property: CEcon_GetAssetClassProperties_Response_Property;
  CEcon_GetAssetPrices_Request: CEcon_GetAssetPrices_Request;
  CEcon_GetAssetPrices_Request_AssetClassProperty: CEcon_GetAssetPrices_Request_AssetClassProperty;
  CEcon_GetAssetPrices_Response: CEcon_GetAssetPrices_Response;
  CEcon_GetAssetPrices_Response_Asset: CEcon_GetAssetPrices_Response_Asset;
  CEcon_GetAssetPrices_Response_Price: CEcon_GetAssetPrices_Response_Price;
  CEcon_GetAssetPropertySchema_Request: CEcon_GetAssetPropertySchema_Request;
  CEcon_GetAssetPropertySchema_Response: CEcon_GetAssetPropertySchema_Response;
  CEcon_GetEconAppSettings_Request: CEcon_GetEconAppSettings_Request;
  CEcon_GetEconAppSettings_Response: CEcon_GetEconAppSettings_Response;
  CEcon_GetEconSummary_Request: CEcon_GetEconSummary_Request;
  CEcon_GetEconSummary_Response: CEcon_GetEconSummary_Response;
  CEcon_GetEligibleOneOffRefunds_Request: CEcon_GetEligibleOneOffRefunds_Request;
  CEcon_GetEligibleOneOffRefunds_Response: CEcon_GetEligibleOneOffRefunds_Response;
  CEcon_GetEligibleOneOffRefunds_Response_Asset: CEcon_GetEligibleOneOffRefunds_Response_Asset;
  CEcon_GetInventoryItemsWithDescriptions_Request: CEcon_GetInventoryItemsWithDescriptions_Request;
  CEcon_GetInventoryItemsWithDescriptions_Request_FilterOptions: CEcon_GetInventoryItemsWithDescriptions_Request_FilterOptions;
  CEcon_GetInventoryItemsWithDescriptions_Response: CEcon_GetInventoryItemsWithDescriptions_Response;
  CEcon_GetItemShopItems_Request: CEcon_GetItemShopItems_Request;
  CEcon_GetItemShopItems_Response: CEcon_GetItemShopItems_Response;
  CEcon_GetItemShopItems_Response_Item: CEcon_GetItemShopItems_Response_Item;
  CEcon_GetItemShopPartnerToken_Request: CEcon_GetItemShopPartnerToken_Request;
  CEcon_GetItemShopPartnerToken_Response: CEcon_GetItemShopPartnerToken_Response;
  CEcon_GetItemShopTxnState_Request: CEcon_GetItemShopTxnState_Request;
  CEcon_GetItemShopTxnState_Response: CEcon_GetItemShopTxnState_Response;
  CEcon_GetProvisionalTradeHistory_Request: CEcon_GetProvisionalTradeHistory_Request;
  CEcon_GetTopTradePartners_Request: CEcon_GetTopTradePartners_Request;
  CEcon_GetTopTradePartners_Response: CEcon_GetTopTradePartners_Response;
  CEcon_GetTradeHistory_Request: CEcon_GetTradeHistory_Request;
  CEcon_GetTradeHistory_Response: CEcon_GetTradeHistory_Response;
  CEcon_GetTradeHistory_Response_DeviceDetails: CEcon_GetTradeHistory_Response_DeviceDetails;
  CEcon_GetTradeHistory_Response_Trade: CEcon_GetTradeHistory_Response_Trade;
  CEcon_GetTradeHistory_Response_Trade_Authorization: CEcon_GetTradeHistory_Response_Trade_Authorization;
  CEcon_GetTradeHistory_Response_Trade_TradedAsset: CEcon_GetTradeHistory_Response_Trade_TradedAsset;
  CEcon_GetTradeHistory_Response_Trade_TradedCurrency: CEcon_GetTradeHistory_Response_Trade_TradedCurrency;
  CEcon_GetTradeHoldDurations_Request: CEcon_GetTradeHoldDurations_Request;
  CEcon_GetTradeHoldDurations_Response: CEcon_GetTradeHoldDurations_Response;
  CEcon_GetTradeHoldDurations_Response_Scenario: CEcon_GetTradeHoldDurations_Response_Scenario;
  CEcon_GetTradeOffer_Request: CEcon_GetTradeOffer_Request;
  CEcon_GetTradeOffer_Response: CEcon_GetTradeOffer_Response;
  CEcon_GetTradeOfferAccessToken_Request: CEcon_GetTradeOfferAccessToken_Request;
  CEcon_GetTradeOfferAccessToken_Response: CEcon_GetTradeOfferAccessToken_Response;
  CEcon_GetTradeOfferForAnyUser_Request: CEcon_GetTradeOfferForAnyUser_Request;
  CEcon_GetTradeOfferForConfirmation_Request: CEcon_GetTradeOfferForConfirmation_Request;
  CEcon_GetTradeOfferForConfirmation_Response: CEcon_GetTradeOfferForConfirmation_Response;
  CEcon_GetTradeOffers_Request: CEcon_GetTradeOffers_Request;
  CEcon_GetTradeOffers_Response: CEcon_GetTradeOffers_Response;
  CEcon_GetTradeOffersSummary_Request: CEcon_GetTradeOffersSummary_Request;
  CEcon_GetTradeOffersSummary_Response: CEcon_GetTradeOffersSummary_Response;
  CEcon_GetTradePermissionsForApp_Request: CEcon_GetTradePermissionsForApp_Request;
  CEcon_GetTradePermissionsForApp_Response: CEcon_GetTradePermissionsForApp_Response;
  CEcon_GetTradeStatus_Request: CEcon_GetTradeStatus_Request;
  CEcon_GetUserTradeEligibility_Request: CEcon_GetUserTradeEligibility_Request;
  CEcon_IsSafeToCommitTrade_Request: CEcon_IsSafeToCommitTrade_Request;
  CEcon_NeedTradeUI_Request: CEcon_NeedTradeUI_Request;
  CEcon_NeedTradeUI_Response: CEcon_NeedTradeUI_Response;
  CEcon_ProcessOneOffRefund_Request: CEcon_ProcessOneOffRefund_Request;
  CEcon_ProcessOneOffRefund_Response: CEcon_ProcessOneOffRefund_Response;
  CEcon_QueryRefundAllowed_Request: CEcon_QueryRefundAllowed_Request;
  CEcon_QueryRefundAllowed_Response: CEcon_QueryRefundAllowed_Response;
  CEcon_QueryRefundAllowed_Response_Asset: CEcon_QueryRefundAllowed_Response_Asset;
  CEcon_RefundPurchase_Request: CEcon_RefundPurchase_Request;
  CEcon_RefundPurchase_Response: CEcon_RefundPurchase_Response;
  CEcon_RevertAllTrades_Request: CEcon_RevertAllTrades_Request;
  CEcon_RevertAllTrades_Response: CEcon_RevertAllTrades_Response;
  CEcon_RevertTrade_Request: CEcon_RevertTrade_Request;
  CEcon_RevertTrade_Response: CEcon_RevertTrade_Response;
  CEcon_SendGift_Request: CEcon_SendGift_Request;
  CEcon_SendGift_Response: CEcon_SendGift_Response;
  CEcon_SetForceTradeTrustedTime_Request: CEcon_SetForceTradeTrustedTime_Request;
  CEcon_SetTradeBanTime_Request: CEcon_SetTradeBanTime_Request;
  CEcon_StartItemShopTxn_Request: CEcon_StartItemShopTxn_Request;
  CEcon_StartItemShopTxn_Response: CEcon_StartItemShopTxn_Response;
  CEcon_TopTradePartner: CEcon_TopTradePartner;
  CEcon_TradeLeftEscrow_Request: CEcon_TradeLeftEscrow_Request;
  CEcon_TradeLeftEscrow_Response: CEcon_TradeLeftEscrow_Response;
  CEcon_TradeOffer: CEcon_TradeOffer;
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
  CFamilyGroups_GetChangeLog_Response_Change: CFamilyGroups_GetChangeLog_Response_Change;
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
  CFamilyGroups_GetPreferredLenders_Response_FamilyMember: CFamilyGroups_GetPreferredLenders_Response_FamilyMember;
  CFamilyGroups_GetPurchaseRequests_Request: CFamilyGroups_GetPurchaseRequests_Request;
  CFamilyGroups_GetPurchaseRequests_Response: CFamilyGroups_GetPurchaseRequests_Response;
  CFamilyGroups_GetSharedLibraryApps_Request: CFamilyGroups_GetSharedLibraryApps_Request;
  CFamilyGroups_GetSharedLibraryApps_Response: CFamilyGroups_GetSharedLibraryApps_Response;
  CFamilyGroups_GetSharedLibraryApps_Response_SharedApp: CFamilyGroups_GetSharedLibraryApps_Response_SharedApp;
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
  CFamilyGroupsClient_NotifyRunningApps_Notification_PlayingMember: CFamilyGroupsClient_NotifyRunningApps_Notification_PlayingMember;
  CFamilyGroupsClient_NotifyRunningApps_Notification_RunningApp: CFamilyGroupsClient_NotifyRunningApps_Notification_RunningApp;
  CForums_GetForumDetails_Response: CForums_GetForumDetails_Response;
  CForums_GetTopicDetails_Request: CForums_GetTopicDetails_Request;
  CForums_GetTopicDetails_Response: CForums_GetTopicDetails_Response;
  CForums_ReportPost_Request: CForums_ReportPost_Request;
  CForums_ReportPost_Response: CForums_ReportPost_Response;
  CForums_ResolveReportedPost_Request: CForums_ResolveReportedPost_Request;
  CForums_ResolveReportedPost_Response: CForums_ResolveReportedPost_Response;
  CForums_ResolveReportedPosts_Request: CForums_ResolveReportedPosts_Request;
  CForums_ResolveReportedPosts_Response: CForums_ResolveReportedPosts_Response;
  CForums_SanctionReportedPost_Request: CForums_SanctionReportedPost_Request;
  CForums_SanctionReportedPost_Request_Sanction: CForums_SanctionReportedPost_Request_Sanction;
  CForums_SanctionReportedPost_Response: CForums_SanctionReportedPost_Response;
  CForums_Topic: CForums_Topic;
  CForums_Topic_Reaction: CForums_Topic_Reaction;
  CForums_Topic_TopicMoved: CForums_Topic_TopicMoved;
  CForums_UserBan: CForums_UserBan;
  CForums_UserPermissions: CForums_UserPermissions;
  CFovasVideo_ClientGetOPFSettings_Request: CFovasVideo_ClientGetOPFSettings_Request;
  CFovasVideo_ClientGetOPFSettings_Response: CFovasVideo_ClientGetOPFSettings_Response;
  CFriendMessages_AckMessage_Notification: CFriendMessages_AckMessage_Notification;
  CFriendMessages_DismissSessionNotice_Notification: CFriendMessages_DismissSessionNotice_Notification;
  CFriendMessages_GetPartnerSharedChatGroup_Request: CFriendMessages_GetPartnerSharedChatGroup_Request;
  CFriendMessages_GetPartnerSharedChatGroup_Response: CFriendMessages_GetPartnerSharedChatGroup_Response;
  CFriendMessages_GetRecentMessages_Request: CFriendMessages_GetRecentMessages_Request;
  CFriendMessages_GetRecentMessages_Response: CFriendMessages_GetRecentMessages_Response;
  CFriendMessages_GetRecentMessages_Response_FriendMessage: CFriendMessages_GetRecentMessages_Response_FriendMessage;
  CFriendMessages_GetRecentMessages_Response_FriendMessage_MessageReaction: CFriendMessages_GetRecentMessages_Response_FriendMessage_MessageReaction;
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
  CFriendSharedYearInView: CFriendSharedYearInView;
  CFriendsList_FavoritesChanged_Notification: CFriendsList_FavoritesChanged_Notification;
  CFriendsList_GetCategories_Request: CFriendsList_GetCategories_Request;
  CFriendsList_GetCategories_Response: CFriendsList_GetCategories_Response;
  CFriendsList_GetFavorites_Request: CFriendsList_GetFavorites_Request;
  CFriendsList_GetFavorites_Response: CFriendsList_GetFavorites_Response;
  CFriendsList_GetFriendsList_Request: CFriendsList_GetFriendsList_Request;
  CFriendsList_GetFriendsList_Response: CFriendsList_GetFriendsList_Response;
  CFriendsList_SetFavorites_Request: CFriendsList_SetFavorites_Request;
  CFriendsList_SetFavorites_Response: CFriendsList_SetFavorites_Response;
  CFriendsListCategory: CFriendsListCategory;
  CFriendsListFavoriteEntry: CFriendsListFavoriteEntry;
  CFriendsMessages_GetActiveMessageSessions_Request: CFriendsMessages_GetActiveMessageSessions_Request;
  CFriendsMessages_GetActiveMessageSessions_Response: CFriendsMessages_GetActiveMessageSessions_Response;
  CFriendsMessages_GetActiveMessageSessions_Response_FriendMessageSession: CFriendsMessages_GetActiveMessageSessions_Response_FriendMessageSession;
  CGameAchievements: CGameAchievements;
  CGameNetworkingUI_AppSummary: CGameNetworkingUI_AppSummary;
  CGameNetworkingUI_ConnectionState: CGameNetworkingUI_ConnectionState;
  CGameNetworkingUI_ConnectionSummary: CGameNetworkingUI_ConnectionSummary;
  CGameNotes_UploadImage_Request: CGameNotes_UploadImage_Request;
  CGameNotes_UploadImage_Response: CGameNotes_UploadImage_Response;
  CGamePerformanceStats_GetGameFrameRateStats_Request: CGamePerformanceStats_GetGameFrameRateStats_Request;
  CGamePerformanceStats_GetGameFrameRateStats_Response: CGamePerformanceStats_GetGameFrameRateStats_Response;
  CGamePerformanceStats_GetGameFrameRateStats_Response_FrameRate: CGamePerformanceStats_GetGameFrameRateStats_Response_FrameRate;
  CGamePlaytimeStats: CGamePlaytimeStats;
  CGameRank: CGameRank;
  CGameRankings: CGameRankings;
  CGameRecording_AudioSessionsChanged_Notification: CGameRecording_AudioSessionsChanged_Notification;
  CGameRecording_AudioSessionsChanged_Notification_Session: CGameRecording_AudioSessionsChanged_Notification_Session;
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
  CGameRecording_GetAppsWithBackgroundVideo_Response_App: CGameRecording_GetAppsWithBackgroundVideo_Response_App;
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
  CGameRecording_GetThumbnails_Response_Thumbnail: CGameRecording_GetThumbnails_Response_Thumbnail;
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
  CGameRecording_QueryPhases_Request_Tag: CGameRecording_QueryPhases_Request_Tag;
  CGameRecording_QueryPhases_Response: CGameRecording_QueryPhases_Response;
  CGameRecording_QueryPhases_Response_Phase: CGameRecording_QueryPhases_Response_Phase;
  CGameRecording_QueryPhases_Response_Phase_BackgroundRecording: CGameRecording_QueryPhases_Response_Phase_BackgroundRecording;
  CGameRecording_RecordingSessionChanged_Notification: CGameRecording_RecordingSessionChanged_Notification;
  CGameRecording_SaveClip_Request: CGameRecording_SaveClip_Request;
  CGameRecording_SaveClip_Request_Position: CGameRecording_SaveClip_Request_Position;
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
  CGameRecordingDebug_AddTimelineHighlightMarker_Request: CGameRecordingDebug_AddTimelineHighlightMarker_Request;
  CGameRecordingDebug_AddTimelineHighlightMarker_Response: CGameRecordingDebug_AddTimelineHighlightMarker_Response;
  CGameRecordingDebug_AddTimelineRangeEnd_Request: CGameRecordingDebug_AddTimelineRangeEnd_Request;
  CGameRecordingDebug_AddTimelineRangeEnd_Response: CGameRecordingDebug_AddTimelineRangeEnd_Response;
  CGameRecordingDebug_AddTimelineRangeStart_Request: CGameRecordingDebug_AddTimelineRangeStart_Request;
  CGameRecordingDebug_AddTimelineRangeStart_Response: CGameRecordingDebug_AddTimelineRangeStart_Response;
  CGameRecordingDebug_AddTimelineTimestamp_Request: CGameRecordingDebug_AddTimelineTimestamp_Request;
  CGameRecordingDebug_AddTimelineTimestamp_Response: CGameRecordingDebug_AddTimelineTimestamp_Response;
  CGameRecordingDebug_SetTimelineGameMode_Request: CGameRecordingDebug_SetTimelineGameMode_Request;
  CGameRecordingDebug_SetTimelineGameMode_Response: CGameRecordingDebug_SetTimelineGameMode_Response;
  CGameRecordingPhase: CGameRecordingPhase;
  CGameRecordingPhase_Tag: CGameRecordingPhase_Tag;
  CGameRecordingTimelineEvent: CGameRecordingTimelineEvent;
  CGameRecordingTimelineMetadata: CGameRecordingTimelineMetadata;
  CGameRecordingTimelineMetadata_Recording: CGameRecordingTimelineMetadata_Recording;
  CGamescope_GetState_Request: CGamescope_GetState_Request;
  CGamescope_GetState_Response: CGamescope_GetState_Response;
  CGamescope_ReArmMuraCalibration_Request: CGamescope_ReArmMuraCalibration_Request;
  CGamescope_ReArmMuraCalibration_Response: CGamescope_ReArmMuraCalibration_Response;
  CGamescope_SetBlurParams_Request: CGamescope_SetBlurParams_Request;
  CGamescope_SetBlurParams_Response: CGamescope_SetBlurParams_Response;
  CGamescope_SetDisplayPowerState_Request: CGamescope_SetDisplayPowerState_Request;
  CGamescope_SetDisplayPowerState_Response: CGamescope_SetDisplayPowerState_Response;
  CGamescope_StateChanged_Notification: CGamescope_StateChanged_Notification;
  CGameSummary: CGameSummary;
  CGlobalPercentiles: CGlobalPercentiles;
  CGlobalPlaytimeDistribution: CGlobalPlaytimeDistribution;
  CHardwarePackageDetails: CHardwarePackageDetails;
  CHardwareTeam_GetRMAUpdates_Request: CHardwareTeam_GetRMAUpdates_Request;
  CHardwareTeam_GetRMAUpdates_Response: CHardwareTeam_GetRMAUpdates_Response;
  CHardwareTeam_RepairDetails: CHardwareTeam_RepairDetails;
  CHardwareTeam_RMAInformation: CHardwareTeam_RMAInformation;
  CHardwareUpdate_CheckForUpdates_Request: CHardwareUpdate_CheckForUpdates_Request;
  CHardwareUpdate_CheckForUpdates_Response: CHardwareUpdate_CheckForUpdates_Response;
  CHardwareUpdate_EnumerateDevices_Request: CHardwareUpdate_EnumerateDevices_Request;
  CHardwareUpdate_EnumerateDevices_Response: CHardwareUpdate_EnumerateDevices_Response;
  CHardwareUpdate_EnumerateDevices_Response_Device: CHardwareUpdate_EnumerateDevices_Response_Device;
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
  CHelpRequestLogs_GetApplicationLogDemand_Request: CHelpRequestLogs_GetApplicationLogDemand_Request;
  CHelpRequestLogs_GetApplicationLogDemand_Response: CHelpRequestLogs_GetApplicationLogDemand_Response;
  CHelpRequestLogs_UploadUserApplicationLog_Request: CHelpRequestLogs_UploadUserApplicationLog_Request;
  CHelpRequestLogs_UploadUserApplicationLog_Response: CHelpRequestLogs_UploadUserApplicationLog_Response;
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
  ClientCloudFileUploadBlockDetails_HTTPHeaders: ClientCloudFileUploadBlockDetails_HTTPHeaders;
  CLocalizationToken: CLocalizationToken;
  CLocalLLMDebug_ContinueConversation_Request: CLocalLLMDebug_ContinueConversation_Request;
  CLocalLLMDebug_ContinueConversation_Response: CLocalLLMDebug_ContinueConversation_Response;
  CLocalLLMDebug_ContinueConversation_Response_Response: CLocalLLMDebug_ContinueConversation_Response_Response;
  CLocalLLMDebug_SimpleInference_Request: CLocalLLMDebug_SimpleInference_Request;
  CLocalLLMDebug_SimpleInference_Response: CLocalLLMDebug_SimpleInference_Response;
  CLocalLLMDebug_StartConversation_Request: CLocalLLMDebug_StartConversation_Request;
  CLocalLLMDebug_StartConversation_Response: CLocalLLMDebug_StartConversation_Response;
  CLoyaltyRewards_AddReaction_Request: CLoyaltyRewards_AddReaction_Request;
  CLoyaltyRewards_AddReaction_Response: CLoyaltyRewards_AddReaction_Response;
  CLoyaltyRewards_BatchedQueryRewardItems_Request: CLoyaltyRewards_BatchedQueryRewardItems_Request;
  CLoyaltyRewards_BatchedQueryRewardItems_Response: CLoyaltyRewards_BatchedQueryRewardItems_Response;
  CLoyaltyRewards_BatchedQueryRewardItems_Response_Response: CLoyaltyRewards_BatchedQueryRewardItems_Response_Response;
  CLoyaltyRewards_GetActivePurchaseBonuses_Request: CLoyaltyRewards_GetActivePurchaseBonuses_Request;
  CLoyaltyRewards_GetActivePurchaseBonuses_Response: CLoyaltyRewards_GetActivePurchaseBonuses_Response;
  CLoyaltyRewards_GetEligibleApps_Request: CLoyaltyRewards_GetEligibleApps_Request;
  CLoyaltyRewards_GetEligibleApps_Response: CLoyaltyRewards_GetEligibleApps_Response;
  CLoyaltyRewards_GetEligibleApps_Response_EligibleApp: CLoyaltyRewards_GetEligibleApps_Response_EligibleApp;
  CLoyaltyRewards_GetEquippedProfileItems_Request: CLoyaltyRewards_GetEquippedProfileItems_Request;
  CLoyaltyRewards_GetEquippedProfileItems_Response: CLoyaltyRewards_GetEquippedProfileItems_Response;
  CLoyaltyRewards_GetPointsForSpend_Request: CLoyaltyRewards_GetPointsForSpend_Request;
  CLoyaltyRewards_GetPointsForSpend_Response: CLoyaltyRewards_GetPointsForSpend_Response;
  CLoyaltyRewards_GetProfileCustomizationsConfig_Request: CLoyaltyRewards_GetProfileCustomizationsConfig_Request;
  CLoyaltyRewards_GetProfileCustomizationsConfig_Response: CLoyaltyRewards_GetProfileCustomizationsConfig_Response;
  CLoyaltyRewards_GetReactionConfig_Request: CLoyaltyRewards_GetReactionConfig_Request;
  CLoyaltyRewards_GetReactionConfig_Response: CLoyaltyRewards_GetReactionConfig_Response;
  CLoyaltyRewards_GetReactionConfig_Response_ReactionConfig: CLoyaltyRewards_GetReactionConfig_Response_ReactionConfig;
  CLoyaltyRewards_GetReactions_Request: CLoyaltyRewards_GetReactions_Request;
  CLoyaltyRewards_GetReactions_Response: CLoyaltyRewards_GetReactions_Response;
  CLoyaltyRewards_GetReactionsSummaryForUser_Request: CLoyaltyRewards_GetReactionsSummaryForUser_Request;
  CLoyaltyRewards_GetReactionsSummaryForUser_Response: CLoyaltyRewards_GetReactionsSummaryForUser_Response;
  CLoyaltyRewards_GetReactionsSummaryForUser_Response_Breakdown: CLoyaltyRewards_GetReactionsSummaryForUser_Response_Breakdown;
  CLoyaltyRewards_GetSummary_Request: CLoyaltyRewards_GetSummary_Request;
  CLoyaltyRewards_GetSummary_Response: CLoyaltyRewards_GetSummary_Response;
  CLoyaltyRewards_GetSummary_Response_Summary: CLoyaltyRewards_GetSummary_Response_Summary;
  CLoyaltyRewards_QueryRewardItems_Request: CLoyaltyRewards_QueryRewardItems_Request;
  CLoyaltyRewards_QueryRewardItems_Response: CLoyaltyRewards_QueryRewardItems_Response;
  CLoyaltyRewards_RedeemPoints_Request: CLoyaltyRewards_RedeemPoints_Request;
  CLoyaltyRewards_RedeemPoints_Response: CLoyaltyRewards_RedeemPoints_Response;
  CLoyaltyRewards_RedeemPointsForBadgeLevel_Request: CLoyaltyRewards_RedeemPointsForBadgeLevel_Request;
  CLoyaltyRewards_RedeemPointsForProfileCustomization_Request: CLoyaltyRewards_RedeemPointsForProfileCustomization_Request;
  CLoyaltyRewards_RedeemPointsForProfileCustomization_Response: CLoyaltyRewards_RedeemPointsForProfileCustomization_Response;
  CLoyaltyRewards_RedeemPointsForProfileCustomizationUpgrade_Request: CLoyaltyRewards_RedeemPointsForProfileCustomizationUpgrade_Request;
  CLoyaltyRewards_RedeemPointsForProfileCustomizationUpgrade_Response: CLoyaltyRewards_RedeemPointsForProfileCustomizationUpgrade_Response;
  CLoyaltyRewards_RedeemPointsToUpgradeItem_Request: CLoyaltyRewards_RedeemPointsToUpgradeItem_Request;
  CLoyaltyRewards_RegisterForSteamDeckRewards_Request: CLoyaltyRewards_RegisterForSteamDeckRewards_Request;
  CLoyaltyRewards_RegisterForSteamDeckRewards_Response: CLoyaltyRewards_RegisterForSteamDeckRewards_Response;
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
  CMarketingMessages_GetMarketingMessagesForUser_Response_MarketingMessageForUser: CMarketingMessages_GetMarketingMessagesForUser_Response_MarketingMessageForUser;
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
  CMDSAdmin_AppBuildUpdated_Notification: CMDSAdmin_AppBuildUpdated_Notification;
  CMDSAdmin_AppContentPurge_Request: CMDSAdmin_AppContentPurge_Request;
  CMDSAdmin_AppContentPurge_Response: CMDSAdmin_AppContentPurge_Response;
  CMDSAdmin_AppContentPurgeStatus_Request: CMDSAdmin_AppContentPurgeStatus_Request;
  CMDSAdmin_AppContentPurgeStatus_Response: CMDSAdmin_AppContentPurgeStatus_Response;
  CMDSAdmin_BeginOriginMigrationJob_Request: CMDSAdmin_BeginOriginMigrationJob_Request;
  CMDSAdmin_BeginOriginMigrationJob_Response: CMDSAdmin_BeginOriginMigrationJob_Response;
  CMDSAdmin_ChunkStorageLocation: CMDSAdmin_ChunkStorageLocation;
  CMDSAdmin_CSFailedToReadChunkFromStorage_Notification: CMDSAdmin_CSFailedToReadChunkFromStorage_Notification;
  CMDSAdmin_CSPurgeDepot_Notification: CMDSAdmin_CSPurgeDepot_Notification;
  CMDSAdmin_DepotDownloadBytesInfo: CMDSAdmin_DepotDownloadBytesInfo;
  CMDSAdmin_DepotIngestChunkReceived_Request: CMDSAdmin_DepotIngestChunkReceived_Request;
  CMDSAdmin_DepotIngestChunkReceived_Response: CMDSAdmin_DepotIngestChunkReceived_Response;
  CMDSAdmin_DepotIngestChunkStorageFailure_Notification: CMDSAdmin_DepotIngestChunkStorageFailure_Notification;
  CMDSAdmin_DepotIngestChunkStored_Request: CMDSAdmin_DepotIngestChunkStored_Request;
  CMDSAdmin_DepotIngestChunkStored_Response: CMDSAdmin_DepotIngestChunkStored_Response;
  CMDSAdmin_GetDepotChunkLocation_Request: CMDSAdmin_GetDepotChunkLocation_Request;
  CMDSAdmin_GetDepotChunkLocation_Response: CMDSAdmin_GetDepotChunkLocation_Response;
  CMDSAdmin_GetDepotDownloadBytes_Request: CMDSAdmin_GetDepotDownloadBytes_Request;
  CMDSAdmin_GetDepotDownloadBytes_Response: CMDSAdmin_GetDepotDownloadBytes_Response;
  CMDSAdmin_InvalidateDepotMetadata_Notification: CMDSAdmin_InvalidateDepotMetadata_Notification;
  CMDSAdmin_ManifestAppBranchInfo_Request: CMDSAdmin_ManifestAppBranchInfo_Request;
  CMDSAdmin_ManifestAppBranchInfo_Response: CMDSAdmin_ManifestAppBranchInfo_Response;
  CMDSAdmin_MDSFlushDepotCache_Notification: CMDSAdmin_MDSFlushDepotCache_Notification;
  CMDSAdmin_MDSFlushManifestVersion_Notification: CMDSAdmin_MDSFlushManifestVersion_Notification;
  CMDSAdmin_NewChunkAnnouncement_Notification: CMDSAdmin_NewChunkAnnouncement_Notification;
  CMDSAdmin_ReloadOriginStorageInfo_Notification: CMDSAdmin_ReloadOriginStorageInfo_Notification;
  CMobileApp_GetMobileSummary_Request: CMobileApp_GetMobileSummary_Request;
  CMobileApp_GetMobileSummary_Response: CMobileApp_GetMobileSummary_Response;
  CMobileAuth_MigrateMobileSession_Request: CMobileAuth_MigrateMobileSession_Request;
  CMobileAuth_MigrateMobileSession_Request_DeviceDetails: CMobileAuth_MigrateMobileSession_Request_DeviceDetails;
  CMobileAuth_MigrateMobileSession_Response: CMobileAuth_MigrateMobileSession_Response;
  CMobileDevice_DeregisterMobileDevice_Notification: CMobileDevice_DeregisterMobileDevice_Notification;
  CMobileDevice_HasMobileDevice_Request: CMobileDevice_HasMobileDevice_Request;
  CMobileDevice_HasMobileDevice_Response: CMobileDevice_HasMobileDevice_Response;
  CMobileDevice_RegisterMobileDevice_Request: CMobileDevice_RegisterMobileDevice_Request;
  CMobileDevice_RegisterMobileDevice_Response: CMobileDevice_RegisterMobileDevice_Response;
  CMobilePerAccount_GetSettings_Request: CMobilePerAccount_GetSettings_Request;
  CMobilePerAccount_GetSettings_Response: CMobilePerAccount_GetSettings_Response;
  CMobilePerAccount_SetSettings_Request: CMobilePerAccount_SetSettings_Request;
  CMobilePerAccount_SetSettings_Response: CMobilePerAccount_SetSettings_Response;
  CMonthlyPlaytimeStats: CMonthlyPlaytimeStats;
  CMsgAchievementChange: CMsgAchievementChange;
  CMsgAvailableHardwareUpdate: CMsgAvailableHardwareUpdate;
  CMsgBadgeCraftedNotification: CMsgBadgeCraftedNotification;
  CMsgBluetoothManagerAdapterDetails: CMsgBluetoothManagerAdapterDetails;
  CMsgBluetoothManagerAdapterInfo: CMsgBluetoothManagerAdapterInfo;
  CMsgBluetoothManagerDeviceDetails: CMsgBluetoothManagerDeviceDetails;
  CMsgBluetoothManagerDeviceInfo: CMsgBluetoothManagerDeviceInfo;
  CMsgClientAccountInfo: CMsgClientAccountInfo;
  CMsgClientAddFriendToGroup: CMsgClientAddFriendToGroup;
  CMsgClientAddFriendToGroupResponse: CMsgClientAddFriendToGroupResponse;
  CMsgClientAMGetPersonaNameHistory: CMsgClientAMGetPersonaNameHistory;
  CMsgClientAMGetPersonaNameHistory_IdInstance: CMsgClientAMGetPersonaNameHistory_IdInstance;
  CMsgClientAMGetPersonaNameHistoryResponse: CMsgClientAMGetPersonaNameHistoryResponse;
  CMsgClientAMGetPersonaNameHistoryResponse_NameTableInstance: CMsgClientAMGetPersonaNameHistoryResponse_NameTableInstance;
  CMsgClientAMGetPersonaNameHistoryResponse_NameTableInstance_NameInstance: CMsgClientAMGetPersonaNameHistoryResponse_NameTableInstance_NameInstance;
  CMsgClientChangeStatus: CMsgClientChangeStatus;
  CMsgClientClanState: CMsgClientClanState;
  CMsgClientClanState_Event: CMsgClientClanState_Event;
  CMsgClientClanState_NameInfo: CMsgClientClanState_NameInfo;
  CMsgClientClanState_UserCounts: CMsgClientClanState_UserCounts;
  CMsgClientCreateFriendsGroup: CMsgClientCreateFriendsGroup;
  CMsgClientCreateFriendsGroupResponse: CMsgClientCreateFriendsGroupResponse;
  CMsgClientDeleteFriendsGroup: CMsgClientDeleteFriendsGroup;
  CMsgClientDeleteFriendsGroupResponse: CMsgClientDeleteFriendsGroupResponse;
  CMsgClientEmoticonList: CMsgClientEmoticonList;
  CMsgClientEmoticonList_Effect: CMsgClientEmoticonList_Effect;
  CMsgClientEmoticonList_Emoticon: CMsgClientEmoticonList_Emoticon;
  CMsgClientEmoticonList_Sticker: CMsgClientEmoticonList_Sticker;
  CMsgClientFriendsList: CMsgClientFriendsList;
  CMsgClientFriendsList_Friend: CMsgClientFriendsList_Friend;
  CMsgClientGetClanActivityCounts: CMsgClientGetClanActivityCounts;
  CMsgClientGetEmoticonList: CMsgClientGetEmoticonList;
  CMsgClientHeartBeat: CMsgClientHeartBeat;
  CMsgClientInviteToGame: CMsgClientInviteToGame;
  CMsgClientItemAnnouncements: CMsgClientItemAnnouncements;
  CMsgClientItemAnnouncements_UnseenItem: CMsgClientItemAnnouncements_UnseenItem;
  CMsgClientLoggedOff: CMsgClientLoggedOff;
  CMsgClientLogon: CMsgClientLogon;
  CMsgClientLogonResponse: CMsgClientLogonResponse;
  CMsgClientManageFriendsGroup: CMsgClientManageFriendsGroup;
  CMsgClientManageFriendsGroupResponse: CMsgClientManageFriendsGroupResponse;
  CMsgClientMMSInviteToLobby: CMsgClientMMSInviteToLobby;
  CMsgClientOfflineMessageNotification: CMsgClientOfflineMessageNotification;
  CMsgClientPersonaState: CMsgClientPersonaState;
  CMsgClientPersonaState_Friend: CMsgClientPersonaState_Friend;
  CMsgClientPersonaState_Friend_ClanData: CMsgClientPersonaState_Friend_ClanData;
  CMsgClientPersonaState_Friend_KV: CMsgClientPersonaState_Friend_KV;
  CMsgClientPersonaState_Friend_OtherGameData: CMsgClientPersonaState_Friend_OtherGameData;
  CMsgClientRemoveFriendFromGroup: CMsgClientRemoveFriendFromGroup;
  CMsgClientRemoveFriendFromGroupResponse: CMsgClientRemoveFriendFromGroupResponse;
  CMsgClientRequestFriendData: CMsgClientRequestFriendData;
  CMsgClientRequestOfflineMessageCount: CMsgClientRequestOfflineMessageCount;
  CMsgClientSecret: CMsgClientSecret;
  CMsgClientServersAvailable: CMsgClientServersAvailable;
  CMsgClientServersAvailable_Server_Types_Available: CMsgClientServersAvailable_Server_Types_Available;
  CMsgClientServerTimestampRequest: CMsgClientServerTimestampRequest;
  CMsgClientServerTimestampResponse: CMsgClientServerTimestampResponse;
  CMsgClientSettings: CMsgClientSettings;
  CMsgCloudPendingRemoteOperations: CMsgCloudPendingRemoteOperations;
  CMsgCompatManagerAlias: CMsgCompatManagerAlias;
  CMsgCompatManagerTool: CMsgCompatManagerTool;
  CMsgControllerActionSetMiscSettings: CMsgControllerActionSetMiscSettings;
  CMsgControllerConfiguration: CMsgControllerConfiguration;
  CMsgControllerInput: CMsgControllerInput;
  CMsgControllerInputActivator: CMsgControllerInputActivator;
  CMsgControllerInputBinding: CMsgControllerInputBinding;
  CMsgControllerInputBinding_IconBindingData: CMsgControllerInputBinding_IconBindingData;
  CMsgControllerInputBinding_KeyBindingData: CMsgControllerInputBinding_KeyBindingData;
  CMsgControllerInputControllerActionBinding: CMsgControllerInputControllerActionBinding;
  CMsgControllerInputControllerActionCameraHorizonReset: CMsgControllerInputControllerActionCameraHorizonReset;
  CMsgControllerInputControllerActionChangePlayerNumberBinding: CMsgControllerInputControllerActionChangePlayerNumberBinding;
  CMsgControllerInputControllerActionDotsPer360CalibrationSpin: CMsgControllerInputControllerActionDotsPer360CalibrationSpin;
  CMsgControllerInputControllerActionGameActionSetBinding: CMsgControllerInputControllerActionGameActionSetBinding;
  CMsgControllerInputControllerActionLEDColorBinding: CMsgControllerInputControllerActionLEDColorBinding;
  CMsgControllerInputControllerActionMouseBinding: CMsgControllerInputControllerActionMouseBinding;
  CMsgControllerInputControllerActionTurnToFaceDirection: CMsgControllerInputControllerActionTurnToFaceDirection;
  CMsgControllerInputGameActionBinding: CMsgControllerInputGameActionBinding;
  CMsgControllerInputGamepadButtonBinding: CMsgControllerInputGamepadButtonBinding;
  CMsgControllerInputKeyBinding: CMsgControllerInputKeyBinding;
  CMsgControllerInputModeShiftBinding: CMsgControllerInputModeShiftBinding;
  CMsgControllerInputMouseButtonBinding: CMsgControllerInputMouseButtonBinding;
  CMsgControllerInputMouseWheelBinding: CMsgControllerInputMouseWheelBinding;
  CMsgControllerMode: CMsgControllerMode;
  CMsgControllerSetting: CMsgControllerSetting;
  CMsgControllerSourceGroup: CMsgControllerSourceGroup;
  CMsgControllerSources: CMsgControllerSources;
  CMsgControllerVirtualMenuPreviewInfo: CMsgControllerVirtualMenuPreviewInfo;
  CMsgCREGetUserPublishedItemVoteDetails: CMsgCREGetUserPublishedItemVoteDetails;
  CMsgCREGetUserPublishedItemVoteDetails_PublishedFileId: CMsgCREGetUserPublishedItemVoteDetails_PublishedFileId;
  CMsgCREGetUserPublishedItemVoteDetailsResponse: CMsgCREGetUserPublishedItemVoteDetailsResponse;
  CMsgCREGetUserPublishedItemVoteDetailsResponse_UserItemVoteDetail: CMsgCREGetUserPublishedItemVoteDetailsResponse_UserItemVoteDetail;
  CMsgCREUpdateUserPublishedItemVote: CMsgCREUpdateUserPublishedItemVote;
  CMsgCREUpdateUserPublishedItemVoteResponse: CMsgCREUpdateUserPublishedItemVoteResponse;
  CMsgDisplayInfo: CMsgDisplayInfo;
  CMsgFactoryResetState: CMsgFactoryResetState;
  CMsgGameAction: CMsgGameAction;
  CMsgGameActionBindingType: CMsgGameActionBindingType;
  CMsgGameActionSet: CMsgGameActionSet;
  CMsgGamescopeState: CMsgGamescopeState;
  CMsgGCRoutingProtoBufHeader: CMsgGCRoutingProtoBufHeader;
  CMsgHotkey: CMsgHotkey;
  CMsgInferenceIterateBeamSearch: CMsgInferenceIterateBeamSearch;
  CMsgInferenceIterateBeamSearch_CustomItemScalar: CMsgInferenceIterateBeamSearch_CustomItemScalar;
  CMsgIPAddress: CMsgIPAddress;
  CMsgKeyValuePair: CMsgKeyValuePair;
  CMsgKeyValueSet: CMsgKeyValueSet;
  CMsgLEDColor: CMsgLEDColor;
  CMsgLEDManagerDevice: CMsgLEDManagerDevice;
  CMsgLEDManagerState: CMsgLEDManagerState;
  CMsgMonitorInfo: CMsgMonitorInfo;
  CMsgMonitorInfo_MonitorInfo: CMsgMonitorInfo_MonitorInfo;
  CMsgMulti: CMsgMulti;
  CMsgNetworkDeviceConnect: CMsgNetworkDeviceConnect;
  CMsgNetworkDeviceConnect_Credentials: CMsgNetworkDeviceConnect_Credentials;
  CMsgNetworkDeviceConnect_CustomAP: CMsgNetworkDeviceConnect_CustomAP;
  CMsgNetworkDeviceConnect_KnownAP: CMsgNetworkDeviceConnect_KnownAP;
  CMsgNetworkDeviceConnect_Wireless: CMsgNetworkDeviceConnect_Wireless;
  CMsgNetworkDeviceIP4Address: CMsgNetworkDeviceIP4Address;
  CMsgNetworkDeviceIP4Config: CMsgNetworkDeviceIP4Config;
  CMsgNetworkDeviceIP6Address: CMsgNetworkDeviceIP6Address;
  CMsgNetworkDeviceIP6Config: CMsgNetworkDeviceIP6Config;
  CMsgNetworkDevicesData: CMsgNetworkDevicesData;
  CMsgNetworkDevicesData_Device: CMsgNetworkDevicesData_Device;
  CMsgNetworkDevicesData_Device_Wired: CMsgNetworkDevicesData_Device_Wired;
  CMsgNetworkDevicesData_Device_Wireless: CMsgNetworkDevicesData_Device_Wireless;
  CMsgNetworkDevicesData_Device_Wireless_AP: CMsgNetworkDevicesData_Device_Wireless_AP;
  CMsgNetworkDeviceSetOptions: CMsgNetworkDeviceSetOptions;
  CMsgNetworkDeviceSetOptions_Wireless: CMsgNetworkDeviceSetOptions_Wireless;
  CMsgProtoBufHeader: CMsgProtoBufHeader;
  CMsgSelectOSBranchParams: CMsgSelectOSBranchParams;
  CMsgSetControllerActionSet: CMsgSetControllerActionSet;
  CMsgSetControllerInputActivator: CMsgSetControllerInputActivator;
  CMsgSetControllerInputActivatorEnabled: CMsgSetControllerInputActivatorEnabled;
  CMsgSetControllerInputBinding: CMsgSetControllerInputBinding;
  CMsgSetControllerSourceMode: CMsgSetControllerSourceMode;
  CMsgSetModeShiftButton: CMsgSetModeShiftButton;
  CMsgSleepManagerState: CMsgSleepManagerState;
  CMsgSteamDatagramConnectionQuality: CMsgSteamDatagramConnectionQuality;
  CMsgSteamDatagramLinkInstantaneousStats: CMsgSteamDatagramLinkInstantaneousStats;
  CMsgSteamDatagramLinkLifetimeStats: CMsgSteamDatagramLinkLifetimeStats;
  CMsgSteamDatagramP2PRoutingSummary: CMsgSteamDatagramP2PRoutingSummary;
  CMsgSteamLearn_BatchOperation_Request: CMsgSteamLearn_BatchOperation_Request;
  CMsgSteamLearn_BatchOperation_Response: CMsgSteamLearn_BatchOperation_Response;
  CMsgSteamLearn_CacheData_Request: CMsgSteamLearn_CacheData_Request;
  CMsgSteamLearn_CacheData_Response: CMsgSteamLearn_CacheData_Response;
  CMsgSteamLearn_CreateProject_Request: CMsgSteamLearn_CreateProject_Request;
  CMsgSteamLearn_CreateProject_Response: CMsgSteamLearn_CreateProject_Response;
  CMsgSteamLearn_EditProject_Request: CMsgSteamLearn_EditProject_Request;
  CMsgSteamLearn_EditProject_Response: CMsgSteamLearn_EditProject_Response;
  CMsgSteamLearn_EditProjectConfig_Request: CMsgSteamLearn_EditProjectConfig_Request;
  CMsgSteamLearn_EditProjectConfig_Response: CMsgSteamLearn_EditProjectConfig_Response;
  CMsgSteamLearn_GetAccessTokens_Request: CMsgSteamLearn_GetAccessTokens_Request;
  CMsgSteamLearn_GetAccessTokens_Response: CMsgSteamLearn_GetAccessTokens_Response;
  CMsgSteamLearn_GetBatchedStatus_Request: CMsgSteamLearn_GetBatchedStatus_Request;
  CMsgSteamLearn_GetBatchedStatus_Response: CMsgSteamLearn_GetBatchedStatus_Response;
  CMsgSteamLearn_GetDataSource_Request: CMsgSteamLearn_GetDataSource_Request;
  CMsgSteamLearn_GetDataSource_Response: CMsgSteamLearn_GetDataSource_Response;
  CMsgSteamLearn_GetEmbeddingValues_Request: CMsgSteamLearn_GetEmbeddingValues_Request;
  CMsgSteamLearn_GetEmbeddingValues_Response: CMsgSteamLearn_GetEmbeddingValues_Response;
  CMsgSteamLearn_GetEmbeddingValues_Response_EmbeddingData: CMsgSteamLearn_GetEmbeddingValues_Response_EmbeddingData;
  CMsgSteamLearn_GetFetchStatus_Request: CMsgSteamLearn_GetFetchStatus_Request;
  CMsgSteamLearn_GetFetchStatus_Response: CMsgSteamLearn_GetFetchStatus_Response;
  CMsgSteamLearn_GetFetchStatus_Response_Metadata: CMsgSteamLearn_GetFetchStatus_Response_Metadata;
  CMsgSteamLearn_GetFetchStatusVersions_Request: CMsgSteamLearn_GetFetchStatusVersions_Request;
  CMsgSteamLearn_GetFetchStatusVersions_Response: CMsgSteamLearn_GetFetchStatusVersions_Response;
  CMsgSteamLearn_GetLogEvents_Request: CMsgSteamLearn_GetLogEvents_Request;
  CMsgSteamLearn_GetLogEvents_Response: CMsgSteamLearn_GetLogEvents_Response;
  CMsgSteamLearn_GetNearestEmbedding_Request: CMsgSteamLearn_GetNearestEmbedding_Request;
  CMsgSteamLearn_GetNearestEmbedding_Response: CMsgSteamLearn_GetNearestEmbedding_Response;
  CMsgSteamLearn_GetNearestEmbedding_Response_NearEmbedding: CMsgSteamLearn_GetNearestEmbedding_Response_NearEmbedding;
  CMsgSteamLearn_GetProject_Request: CMsgSteamLearn_GetProject_Request;
  CMsgSteamLearn_GetProject_Response: CMsgSteamLearn_GetProject_Response;
  CMsgSteamLearn_GetProjectConfig_Request: CMsgSteamLearn_GetProjectConfig_Request;
  CMsgSteamLearn_GetProjectConfig_Response: CMsgSteamLearn_GetProjectConfig_Response;
  CMsgSteamLearn_GetSnapshotStatus_Request: CMsgSteamLearn_GetSnapshotStatus_Request;
  CMsgSteamLearn_GetSnapshotStatus_Response: CMsgSteamLearn_GetSnapshotStatus_Response;
  CMsgSteamLearn_GetTrainLogs_Request: CMsgSteamLearn_GetTrainLogs_Request;
  CMsgSteamLearn_GetTrainLogs_Response: CMsgSteamLearn_GetTrainLogs_Response;
  CMsgSteamLearn_GetTrainStatus_Request: CMsgSteamLearn_GetTrainStatus_Request;
  CMsgSteamLearn_GetTrainStatus_Response: CMsgSteamLearn_GetTrainStatus_Response;
  CMsgSteamLearn_GetTrainStatus_Response_Batch: CMsgSteamLearn_GetTrainStatus_Response_Batch;
  CMsgSteamLearn_GetTrainStatus_Response_Epoch: CMsgSteamLearn_GetTrainStatus_Response_Epoch;
  CMsgSteamLearn_GetTrainStatusVersions_Request: CMsgSteamLearn_GetTrainStatusVersions_Request;
  CMsgSteamLearn_GetTrainStatusVersions_Response: CMsgSteamLearn_GetTrainStatusVersions_Response;
  CMsgSteamLearn_Inference_Request: CMsgSteamLearn_Inference_Request;
  CMsgSteamLearn_Inference_Response: CMsgSteamLearn_Inference_Response;
  CMsgSteamLearn_InferenceBackend_Request: CMsgSteamLearn_InferenceBackend_Request;
  CMsgSteamLearn_InferenceBackend_Response: CMsgSteamLearn_InferenceBackend_Response;
  CMsgSteamLearn_InferenceBackend_Response_BinaryCrossEntropyOutput: CMsgSteamLearn_InferenceBackend_Response_BinaryCrossEntropyOutput;
  CMsgSteamLearn_InferenceBackend_Response_CategoricalCrossEntropyOutput: CMsgSteamLearn_InferenceBackend_Response_CategoricalCrossEntropyOutput;
  CMsgSteamLearn_InferenceBackend_Response_MutliBinaryCrossEntropyOutput: CMsgSteamLearn_InferenceBackend_Response_MutliBinaryCrossEntropyOutput;
  CMsgSteamLearn_InferenceBackend_Response_NamedInferenceOutput: CMsgSteamLearn_InferenceBackend_Response_NamedInferenceOutput;
  CMsgSteamLearn_InferenceBackend_Response_Output: CMsgSteamLearn_InferenceBackend_Response_Output;
  CMsgSteamLearn_InferenceBackend_Response_RegressionOutput: CMsgSteamLearn_InferenceBackend_Response_RegressionOutput;
  CMsgSteamLearn_InferenceBackend_Response_Sequence: CMsgSteamLearn_InferenceBackend_Response_Sequence;
  CMsgSteamLearn_InferenceMetadata_Request: CMsgSteamLearn_InferenceMetadata_Request;
  CMsgSteamLearn_InferenceMetadata_Response: CMsgSteamLearn_InferenceMetadata_Response;
  CMsgSteamLearn_InferenceMetadata_Response_AppInfo: CMsgSteamLearn_InferenceMetadata_Response_AppInfo;
  CMsgSteamLearn_InferenceMetadata_Response_AppInfoEntry: CMsgSteamLearn_InferenceMetadata_Response_AppInfoEntry;
  CMsgSteamLearn_InferenceMetadata_Response_CompactTable: CMsgSteamLearn_InferenceMetadata_Response_CompactTable;
  CMsgSteamLearn_InferenceMetadata_Response_CompactTable_Entry: CMsgSteamLearn_InferenceMetadata_Response_CompactTable_Entry;
  CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapMappingsEntry: CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapMappingsEntry;
  CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapStringValuesEntry: CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapStringValuesEntry;
  CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapValuesEntry: CMsgSteamLearn_InferenceMetadata_Response_CompactTable_MapValuesEntry;
  CMsgSteamLearn_InferenceMetadata_Response_KMeans: CMsgSteamLearn_InferenceMetadata_Response_KMeans;
  CMsgSteamLearn_InferenceMetadata_Response_KMeans_Cluster: CMsgSteamLearn_InferenceMetadata_Response_KMeans_Cluster;
  CMsgSteamLearn_InferenceMetadata_Response_Range: CMsgSteamLearn_InferenceMetadata_Response_Range;
  CMsgSteamLearn_InferenceMetadata_Response_RowRange: CMsgSteamLearn_InferenceMetadata_Response_RowRange;
  CMsgSteamLearn_InferenceMetadata_Response_SnapshotHistogram: CMsgSteamLearn_InferenceMetadata_Response_SnapshotHistogram;
  CMsgSteamLearn_InferenceMetadata_Response_StdDev: CMsgSteamLearn_InferenceMetadata_Response_StdDev;
  CMsgSteamLearn_ListDataSources_Request: CMsgSteamLearn_ListDataSources_Request;
  CMsgSteamLearn_ListDataSources_Response: CMsgSteamLearn_ListDataSources_Response;
  CMsgSteamLearn_ListProjectConfigs_Request: CMsgSteamLearn_ListProjectConfigs_Request;
  CMsgSteamLearn_ListProjectConfigs_Response: CMsgSteamLearn_ListProjectConfigs_Response;
  CMsgSteamLearn_ListProjectConfigs_Response_ProjectConfigInfo: CMsgSteamLearn_ListProjectConfigs_Response_ProjectConfigInfo;
  CMsgSteamLearn_ListProjects_Request: CMsgSteamLearn_ListProjects_Request;
  CMsgSteamLearn_ListProjects_Response: CMsgSteamLearn_ListProjects_Response;
  CMsgSteamLearn_LogEvent: CMsgSteamLearn_LogEvent;
  CMsgSteamLearn_LogEvent_Autosnapshot: CMsgSteamLearn_LogEvent_Autosnapshot;
  CMsgSteamLearn_LogEvent_TrainEnded: CMsgSteamLearn_LogEvent_TrainEnded;
  CMsgSteamLearn_LogEvent_TrainSetLive: CMsgSteamLearn_LogEvent_TrainSetLive;
  CMsgSteamLearn_LogEvent_TrainStarted: CMsgSteamLearn_LogEvent_TrainStarted;
  CMsgSteamLearn_ProjectStatus_Request: CMsgSteamLearn_ProjectStatus_Request;
  CMsgSteamLearn_ProjectStatus_Request_RequestAll: CMsgSteamLearn_ProjectStatus_Request_RequestAll;
  CMsgSteamLearn_ProjectStatus_Request_RequestSpecific: CMsgSteamLearn_ProjectStatus_Request_RequestSpecific;
  CMsgSteamLearn_ProjectStatus_Request_RequestTrain: CMsgSteamLearn_ProjectStatus_Request_RequestTrain;
  CMsgSteamLearn_ProjectStatus_Response: CMsgSteamLearn_ProjectStatus_Response;
  CMsgSteamLearn_ProjectStatus_Response_Autosnapshot: CMsgSteamLearn_ProjectStatus_Response_Autosnapshot;
  CMsgSteamLearn_ProjectStatus_Response_BatchDetails: CMsgSteamLearn_ProjectStatus_Response_BatchDetails;
  CMsgSteamLearn_ProjectStatus_Response_Epoch: CMsgSteamLearn_ProjectStatus_Response_Epoch;
  CMsgSteamLearn_ProjectStatus_Response_EpochDetails: CMsgSteamLearn_ProjectStatus_Response_EpochDetails;
  CMsgSteamLearn_ProjectStatus_Response_Metadata: CMsgSteamLearn_ProjectStatus_Response_Metadata;
  CMsgSteamLearn_ProjectStatus_Response_ProjectStatus: CMsgSteamLearn_ProjectStatus_Response_ProjectStatus;
  CMsgSteamLearn_ProjectStatus_Response_Train: CMsgSteamLearn_ProjectStatus_Response_Train;
  CMsgSteamLearn_PublishProject_Request: CMsgSteamLearn_PublishProject_Request;
  CMsgSteamLearn_PublishProject_Response: CMsgSteamLearn_PublishProject_Response;
  CMsgSteamLearn_RegisterDataSource_Request: CMsgSteamLearn_RegisterDataSource_Request;
  CMsgSteamLearn_RegisterDataSource_Response: CMsgSteamLearn_RegisterDataSource_Response;
  CMsgSteamLearn_SetTrainLive_Request: CMsgSteamLearn_SetTrainLive_Request;
  CMsgSteamLearn_SetTrainLive_Response: CMsgSteamLearn_SetTrainLive_Response;
  CMsgSteamLearn_SnapshotProject_Request: CMsgSteamLearn_SnapshotProject_Request;
  CMsgSteamLearn_SnapshotProject_Response: CMsgSteamLearn_SnapshotProject_Response;
  CMsgSteamLearn_Train_Request: CMsgSteamLearn_Train_Request;
  CMsgSteamLearn_Train_Request_Fetch: CMsgSteamLearn_Train_Request_Fetch;
  CMsgSteamLearn_Train_Request_Train: CMsgSteamLearn_Train_Request_Train;
  CMsgSteamLearn_Train_Response: CMsgSteamLearn_Train_Response;
  CMsgSteamLearnAccessTokens: CMsgSteamLearnAccessTokens;
  CMsgSteamLearnAccessTokens_CacheDataAccessToken: CMsgSteamLearnAccessTokens_CacheDataAccessToken;
  CMsgSteamLearnAccessTokens_InferenceAccessToken: CMsgSteamLearnAccessTokens_InferenceAccessToken;
  CMsgSteamLearnAccessTokens_SnapshotProjectAccessToken: CMsgSteamLearnAccessTokens_SnapshotProjectAccessToken;
  CMsgSteamLearnData: CMsgSteamLearnData;
  CMsgSteamLearnDataElement: CMsgSteamLearnDataElement;
  CMsgSteamLearnDataList: CMsgSteamLearnDataList;
  CMsgSteamLearnDataObject: CMsgSteamLearnDataObject;
  CMsgSteamLearnDataRetentionConfig: CMsgSteamLearnDataRetentionConfig;
  CMsgSteamLearnDataSource: CMsgSteamLearnDataSource;
  CMsgSteamLearnDataSourceDescElement: CMsgSteamLearnDataSourceDescElement;
  CMsgSteamLearnDataSourceDescObject: CMsgSteamLearnDataSourceDescObject;
  CMsgSteamLearnDataSourceElementUsage: CMsgSteamLearnDataSourceElementUsage;
  CMsgSteamLearnFetchInfo: CMsgSteamLearnFetchInfo;
  CMsgSteamLearnModelNodeBatchNormalization: CMsgSteamLearnModelNodeBatchNormalization;
  CMsgSteamLearnModelNodeBert: CMsgSteamLearnModelNodeBert;
  CMsgSteamLearnModelNodeBertFinetune: CMsgSteamLearnModelNodeBertFinetune;
  CMsgSteamLearnModelNodeBertTokenizer: CMsgSteamLearnModelNodeBertTokenizer;
  CMsgSteamLearnModelNodeCombine: CMsgSteamLearnModelNodeCombine;
  CMsgSteamLearnModelNodeConcatenate: CMsgSteamLearnModelNodeConcatenate;
  CMsgSteamLearnModelNodeConditionalSwap: CMsgSteamLearnModelNodeConditionalSwap;
  CMsgSteamLearnModelNodeConv1D: CMsgSteamLearnModelNodeConv1D;
  CMsgSteamLearnModelNodeDense: CMsgSteamLearnModelNodeDense;
  CMsgSteamLearnModelNodeDenseStack: CMsgSteamLearnModelNodeDenseStack;
  CMsgSteamLearnModelNodeDot: CMsgSteamLearnModelNodeDot;
  CMsgSteamLearnModelNodeDropout: CMsgSteamLearnModelNodeDropout;
  CMsgSteamLearnModelNodeEmbedding: CMsgSteamLearnModelNodeEmbedding;
  CMsgSteamLearnModelNodeExplode: CMsgSteamLearnModelNodeExplode;
  CMsgSteamLearnModelNodeExternalEmbedding: CMsgSteamLearnModelNodeExternalEmbedding;
  CMsgSteamLearnModelNodeExternalModel: CMsgSteamLearnModelNodeExternalModel;
  CMsgSteamLearnModelNodeExtract: CMsgSteamLearnModelNodeExtract;
  CMsgSteamLearnModelNodeFlatten: CMsgSteamLearnModelNodeFlatten;
  CMsgSteamLearnModelNodeGlobalAvgPooling1D: CMsgSteamLearnModelNodeGlobalAvgPooling1D;
  CMsgSteamLearnModelNodeGlobalMaxPooling1D: CMsgSteamLearnModelNodeGlobalMaxPooling1D;
  CMsgSteamLearnModelNodeInput: CMsgSteamLearnModelNodeInput;
  CMsgSteamLearnModelNodeKMeansCluster: CMsgSteamLearnModelNodeKMeansCluster;
  CMsgSteamLearnModelNodeLogic: CMsgSteamLearnModelNodeLogic;
  CMsgSteamLearnModelNodeMaskedHead: CMsgSteamLearnModelNodeMaskedHead;
  CMsgSteamLearnModelNodeNamedInference: CMsgSteamLearnModelNodeNamedInference;
  CMsgSteamLearnModelNodeNormalize: CMsgSteamLearnModelNodeNormalize;
  CMsgSteamLearnModelNodeOnehot: CMsgSteamLearnModelNodeOnehot;
  CMsgSteamLearnModelNodeReshape2D: CMsgSteamLearnModelNodeReshape2D;
  CMsgSteamLearnModelNodeRowExtract: CMsgSteamLearnModelNodeRowExtract;
  CMsgSteamLearnModelNodeScaledCosineSimilarity: CMsgSteamLearnModelNodeScaledCosineSimilarity;
  CMsgSteamLearnModelNodeShuffle: CMsgSteamLearnModelNodeShuffle;
  CMsgSteamLearnModelNodeSyncedShuffle: CMsgSteamLearnModelNodeSyncedShuffle;
  CMsgSteamLearnModelNodeTextVectorization: CMsgSteamLearnModelNodeTextVectorization;
  CMsgSteamLearnModelNodeThreshold: CMsgSteamLearnModelNodeThreshold;
  CMsgSteamLearnModelNodeTimeDistributedDense: CMsgSteamLearnModelNodeTimeDistributedDense;
  CMsgSteamLearnModelNodeTokenMask: CMsgSteamLearnModelNodeTokenMask;
  CMsgSteamLearnModelNodeTokenTransformer: CMsgSteamLearnModelNodeTokenTransformer;
  CMsgSteamLearnModelNodeTrain: CMsgSteamLearnModelNodeTrain;
  CMsgSteamLearnProject: CMsgSteamLearnProject;
  CMsgSteamLearnProjectConfig: CMsgSteamLearnProjectConfig;
  CMsgSteamLearnProjectConfig_MapDataElementSqlColumnEntry: CMsgSteamLearnProjectConfig_MapDataElementSqlColumnEntry;
  CMsgSteamLearnProjectNode: CMsgSteamLearnProjectNode;
  CMsgSteamLearnProjectNodeConnector: CMsgSteamLearnProjectNodeConnector;
  CMsgSteamLearnProjectSnapshotConfig: CMsgSteamLearnProjectSnapshotConfig;
  CMsgSteamLearnProjectSnapshotConfigAccountIDs: CMsgSteamLearnProjectSnapshotConfigAccountIDs;
  CMsgSteamLearnProjectSnapshotConfigAppIDs: CMsgSteamLearnProjectSnapshotConfigAppIDs;
  CMsgSteamLearnProjectSnapshotConfigDataSource: CMsgSteamLearnProjectSnapshotConfigDataSource;
  CMsgSteamLearnProjectSnapshotConfigOtherProject: CMsgSteamLearnProjectSnapshotConfigOtherProject;
  CMsgSteamLearnProjectSnapshotFilter: CMsgSteamLearnProjectSnapshotFilter;
  CMsgSteamLearnProjectSnapshotFilterHistogram: CMsgSteamLearnProjectSnapshotFilterHistogram;
  CMsgSteamLearnProjectSnapshotFilterRange: CMsgSteamLearnProjectSnapshotFilterRange;
  CMsgSteamLearnRawDataElement: CMsgSteamLearnRawDataElement;
  CMsgSteamLearnScheduledTrainConfig: CMsgSteamLearnScheduledTrainConfig;
  CMsgSteamLearnSnapshotStorage: CMsgSteamLearnSnapshotStorage;
  CMsgSteamLearnSnapshotStorage_MapStorageElementsEntry: CMsgSteamLearnSnapshotStorage_MapStorageElementsEntry;
  CMsgSteamLearnSnapshotStorage_StorageElement: CMsgSteamLearnSnapshotStorage_StorageElement;
  CMsgSteamLearnTrainConfig: CMsgSteamLearnTrainConfig;
  CMsgSteamLearnTrainInfo: CMsgSteamLearnTrainInfo;
  CMsgSteamNetworkingICESessionSummary: CMsgSteamNetworkingICESessionSummary;
  CMsgSteamNetworkingP2PSDRRoutingSummary: CMsgSteamNetworkingP2PSDRRoutingSummary;
  CMsgSteamUIBrowserWindow: CMsgSteamUIBrowserWindow;
  CMsgSwapControllerSourceModes: CMsgSwapControllerSourceModes;
  CMsgSwapModeInputBindings: CMsgSwapModeInputBindings;
  CMsgSwapModeInputBindings_CModeInputSwap: CMsgSwapModeInputBindings_CModeInputSwap;
  CMsgSystemAudioManagerDevice: CMsgSystemAudioManagerDevice;
  CMsgSystemAudioManagerLink: CMsgSystemAudioManagerLink;
  CMsgSystemAudioManagerNode: CMsgSystemAudioManagerNode;
  CMsgSystemAudioManagerObject: CMsgSystemAudioManagerObject;
  CMsgSystemAudioManagerPort: CMsgSystemAudioManagerPort;
  CMsgSystemAudioManagerState: CMsgSystemAudioManagerState;
  CMsgSystemAudioManagerStateHW: CMsgSystemAudioManagerStateHW;
  CMsgSystemAudioManagerUpdateSomething: CMsgSystemAudioManagerUpdateSomething;
  CMsgSystemAudioVolume: CMsgSystemAudioVolume;
  CMsgSystemAudioVolume_ChannelEntry: CMsgSystemAudioVolume_ChannelEntry;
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
  CMsgSystemPerfLimits: CMsgSystemPerfLimits;
  CMsgSystemPerfNetworkInterface: CMsgSystemPerfNetworkInterface;
  CMsgSystemPerfSettings: CMsgSystemPerfSettings;
  CMsgSystemPerfSettingsGlobal: CMsgSystemPerfSettingsGlobal;
  CMsgSystemPerfSettingsPerApp: CMsgSystemPerfSettingsPerApp;
  CMsgSystemPerfState: CMsgSystemPerfState;
  CMsgSystemPerfUpdateSettings: CMsgSystemPerfUpdateSettings;
  CMsgSystemUpdateApplyParams: CMsgSystemUpdateApplyParams;
  CMsgSystemUpdateApplyResult: CMsgSystemUpdateApplyResult;
  CMsgSystemUpdateCheckResult: CMsgSystemUpdateCheckResult;
  CMsgSystemUpdateProgress: CMsgSystemUpdateProgress;
  CMsgSystemUpdateState: CMsgSystemUpdateState;
  CMsgVideoGameRecordingComponent: CMsgVideoGameRecordingComponent;
  CMsgVideoGameRecordingDef: CMsgVideoGameRecordingDef;
  CMsgVideoGameRecordingRepresentation: CMsgVideoGameRecordingRepresentation;
  CMsgWebUITransportFailure: CMsgWebUITransportFailure;
  CNews_ConvertHTMLToBBCode_Request: CNews_ConvertHTMLToBBCode_Request;
  CNews_ConvertHTMLToBBCode_Response: CNews_ConvertHTMLToBBCode_Response;
  CNews_GetBatchPublishedPartnerEvent_Request: CNews_GetBatchPublishedPartnerEvent_Request;
  CNews_GetBatchPublishedPartnerEvent_Response: CNews_GetBatchPublishedPartnerEvent_Response;
  CNews_GetNewsFeedByRepublishClan_Request: CNews_GetNewsFeedByRepublishClan_Request;
  CNews_GetNewsFeedByRepublishClan_Response: CNews_GetNewsFeedByRepublishClan_Response;
  CNews_PreviewPartnerEvents_Request: CNews_PreviewPartnerEvents_Request;
  CNews_PreviewPartnerEvents_Response: CNews_PreviewPartnerEvents_Response;
  CNews_PublishPartnerEvent_Request: CNews_PublishPartnerEvent_Request;
  CNews_PublishPartnerEvent_Response: CNews_PublishPartnerEvent_Response;
  CNewsFeedDef: CNewsFeedDef;
  CNewsFeedPostDef: CNewsFeedPostDef;
  CNewsPartnerEventPreview: CNewsPartnerEventPreview;
  CommentClassification: CommentClassification;
  CommunityItemDefinition: CommunityItemDefinition;
  ContentDescriptor: ContentDescriptor;
  ContentDescriptorSurvey: ContentDescriptorSurvey;
  ContentModerationAccountStatus: ContentModerationAccountStatus;
  ContentReport: ContentReport;
  ContentReportSubject: ContentReportSubject;
  ContentReportSubjectKey: ContentReportSubjectKey;
  ContentReportSubjectSanction: ContentReportSubjectSanction;
  ContentSurveyAuxData: ContentSurveyAuxData;
  ContentSurveyDisclosure: ContentSurveyDisclosure;
  ContentSurveyLocalizedText: ContentSurveyLocalizedText;
  ControllerGyroEulerAngles: ControllerGyroEulerAngles;
  ControllerQuaternion: ControllerQuaternion;
  ControllerVector2: ControllerVector2;
  ControllerVector3: ControllerVector3;
  COptInDef: COptInDef;
  CPackageQuantity: CPackageQuantity;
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
  CParterMeetSteam_TestFireEmails_Request: CParterMeetSteam_TestFireEmails_Request;
  CParterMeetSteam_TestFireEmails_Response: CParterMeetSteam_TestFireEmails_Response;
  CPartnerAppNotes_CreateNotes_Request: CPartnerAppNotes_CreateNotes_Request;
  CPartnerAppNotes_CreateNotes_Response: CPartnerAppNotes_CreateNotes_Response;
  CPartnerAppNotes_GetMultipleNotes_Request: CPartnerAppNotes_GetMultipleNotes_Request;
  CPartnerAppNotes_GetMultipleNotes_Response: CPartnerAppNotes_GetMultipleNotes_Response;
  CPartnerAppNotes_GetMultipleNotes_Response_Container: CPartnerAppNotes_GetMultipleNotes_Response_Container;
  CPartnerAppNotes_GetNotes_Request: CPartnerAppNotes_GetNotes_Request;
  CPartnerAppNotes_GetNotes_Response: CPartnerAppNotes_GetNotes_Response;
  CPartnerAppNotes_UpdateNotes_Request: CPartnerAppNotes_UpdateNotes_Request;
  CPartnerAppNotes_UpdateNotes_Response: CPartnerAppNotes_UpdateNotes_Response;
  CPartnerAppOptInData: CPartnerAppOptInData;
  CPartnerAppOptInEmailDef: CPartnerAppOptInEmailDef;
  CPartnerAppOptInEmailStats: CPartnerAppOptInEmailStats;
  CPartnerDeadline: CPartnerDeadline;
  CPartnerDeadline_GetDeadlineByTimeRange_Request: CPartnerDeadline_GetDeadlineByTimeRange_Request;
  CPartnerDeadline_GetDeadlineByTimeRange_Response: CPartnerDeadline_GetDeadlineByTimeRange_Response;
  CPartnerDeadline_GetDeadlineByTimeRange_Response_Result: CPartnerDeadline_GetDeadlineByTimeRange_Response_Result;
  CPartnerDeadline_GetDeadlinesForPartner_Request: CPartnerDeadline_GetDeadlinesForPartner_Request;
  CPartnerDeadline_GetDeadlinesForPartner_Response: CPartnerDeadline_GetDeadlinesForPartner_Response;
  CPartnerDeadline_GetDeadlinesForPartner_Response_Result: CPartnerDeadline_GetDeadlinesForPartner_Response_Result;
  CPartnerDeadlineLookUpKey: CPartnerDeadlineLookUpKey;
  CPartnerDismiss_CreateDismiss_Request: CPartnerDismiss_CreateDismiss_Request;
  CPartnerDismiss_CreateDismiss_Response: CPartnerDismiss_CreateDismiss_Response;
  CPartnerDismiss_DeleteDismiss_Request: CPartnerDismiss_DeleteDismiss_Request;
  CPartnerDismiss_DeleteDismiss_Response: CPartnerDismiss_DeleteDismiss_Response;
  CPartnerDismiss_GetDismissTimeRange_Request: CPartnerDismiss_GetDismissTimeRange_Request;
  CPartnerDismiss_GetDismissTimeRange_Response: CPartnerDismiss_GetDismissTimeRange_Response;
  CPartnerEmailAndName: CPartnerEmailAndName;
  CPartnerEventSummary: CPartnerEventSummary;
  CPartnerEventSummary_CrossPromo: CPartnerEventSummary_CrossPromo;
  CPartnerEventSummary_Image: CPartnerEventSummary_Image;
  CPartnerMeetSteam_EmailInvitees_Request: CPartnerMeetSteam_EmailInvitees_Request;
  CPartnerMeetSteam_EmailInvitees_Response: CPartnerMeetSteam_EmailInvitees_Response;
  CPartnerMeetSteam_GetAvailability_Request: CPartnerMeetSteam_GetAvailability_Request;
  CPartnerMeetSteam_GetAvailability_Response: CPartnerMeetSteam_GetAvailability_Response;
  CPartnerMeetSteam_GetAvailability_Response_Session: CPartnerMeetSteam_GetAvailability_Response_Session;
  CPartnerMeetSteam_GetBatchPartnerEmailAndName_Request: CPartnerMeetSteam_GetBatchPartnerEmailAndName_Request;
  CPartnerMeetSteam_GetBatchPartnerEmailAndName_Response: CPartnerMeetSteam_GetBatchPartnerEmailAndName_Response;
  CPartnerMeetSteam_GetRegistrations_Request: CPartnerMeetSteam_GetRegistrations_Request;
  CPartnerMeetSteam_GetRegistrations_Response: CPartnerMeetSteam_GetRegistrations_Response;
  CPartnerMeetSteam_GetRegistrations_Response_Registration: CPartnerMeetSteam_GetRegistrations_Response_Registration;
  CPartnerMeetSteam_GetSaleEventOrganizers_Request: CPartnerMeetSteam_GetSaleEventOrganizers_Request;
  CPartnerMeetSteam_GetSaleEventOrganizers_Response: CPartnerMeetSteam_GetSaleEventOrganizers_Response;
  CPartnerMeetSteam_UpdateRegistration_Request: CPartnerMeetSteam_UpdateRegistration_Request;
  CPartnerMeetSteam_UpdateRegistration_Response: CPartnerMeetSteam_UpdateRegistration_Response;
  CPartnerMembershipInvite_GetInvites_Request: CPartnerMembershipInvite_GetInvites_Request;
  CPartnerMembershipInvite_GetInvites_Response: CPartnerMembershipInvite_GetInvites_Response;
  CPartnerOptInEmailTracking: CPartnerOptInEmailTracking;
  CPartnerStoreBrowse_GetCountryRestrictions_Request: CPartnerStoreBrowse_GetCountryRestrictions_Request;
  CPartnerStoreBrowse_GetCountryRestrictions_Response: CPartnerStoreBrowse_GetCountryRestrictions_Response;
  CPartnerStoreBrowse_GetCountryRestrictions_Response_CCountryRestrictions: CPartnerStoreBrowse_GetCountryRestrictions_Response_CCountryRestrictions;
  CPartnerStoreBrowse_GetItems_Request: CPartnerStoreBrowse_GetItems_Request;
  CPerAppEmailOptions: CPerAppEmailOptions;
  CPerClanEmailOptions: CPerClanEmailOptions;
  CPhaseAttribute: CPhaseAttribute;
  CPhone_AddPhoneToAccount_Response: CPhone_AddPhoneToAccount_Response;
  CPhone_ConfirmAddPhoneToAccount_Request: CPhone_ConfirmAddPhoneToAccount_Request;
  CPhone_IsAccountWaitingForEmailConfirmation_Request: CPhone_IsAccountWaitingForEmailConfirmation_Request;
  CPhone_IsAccountWaitingForEmailConfirmation_Response: CPhone_IsAccountWaitingForEmailConfirmation_Response;
  CPhone_SendPhoneVerificationCode_Request: CPhone_SendPhoneVerificationCode_Request;
  CPhone_SendPhoneVerificationCode_Response: CPhone_SendPhoneVerificationCode_Response;
  CPhone_SetAccountPhoneNumber_Request: CPhone_SetAccountPhoneNumber_Request;
  CPhone_SetAccountPhoneNumber_Response: CPhone_SetAccountPhoneNumber_Response;
  CPhone_VerifyAccountPhoneWithCode_Request: CPhone_VerifyAccountPhoneWithCode_Request;
  CPhone_VerifyAccountPhoneWithCode_Response: CPhone_VerifyAccountPhoneWithCode_Response;
  CPhysicalGoods_CheckInventoryAvailableByPackage_Request: CPhysicalGoods_CheckInventoryAvailableByPackage_Request;
  CPhysicalGoods_CheckInventoryAvailableByPackage_Response: CPhysicalGoods_CheckInventoryAvailableByPackage_Response;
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
  CPlayer_GetAchievementsProgress_Response_AchievementProgress: CPlayer_GetAchievementsProgress_Response_AchievementProgress;
  CPlayer_GetAnimatedAvatar_Request: CPlayer_GetAnimatedAvatar_Request;
  CPlayer_GetAnimatedAvatar_Response: CPlayer_GetAnimatedAvatar_Response;
  CPlayer_GetAvatarFrame_Request: CPlayer_GetAvatarFrame_Request;
  CPlayer_GetAvatarFrame_Response: CPlayer_GetAvatarFrame_Response;
  CPlayer_GetCommunityBadgeProgress_Request: CPlayer_GetCommunityBadgeProgress_Request;
  CPlayer_GetCommunityBadgeProgress_Response: CPlayer_GetCommunityBadgeProgress_Response;
  CPlayer_GetCommunityBadgeProgress_Response_Quest: CPlayer_GetCommunityBadgeProgress_Response_Quest;
  CPlayer_GetCommunityPreferences_Request: CPlayer_GetCommunityPreferences_Request;
  CPlayer_GetCommunityPreferences_Response: CPlayer_GetCommunityPreferences_Response;
  CPlayer_GetDurationControl_Request: CPlayer_GetDurationControl_Request;
  CPlayer_GetDurationControl_Response: CPlayer_GetDurationControl_Response;
  CPlayer_GetEmoticonList_Request: CPlayer_GetEmoticonList_Request;
  CPlayer_GetEmoticonList_Response: CPlayer_GetEmoticonList_Response;
  CPlayer_GetEmoticonList_Response_Emoticon: CPlayer_GetEmoticonList_Response_Emoticon;
  CPlayer_GetFavoriteBadge_Request: CPlayer_GetFavoriteBadge_Request;
  CPlayer_GetFavoriteBadge_Response: CPlayer_GetFavoriteBadge_Response;
  CPlayer_GetFriendsGameplayInfo_Request: CPlayer_GetFriendsGameplayInfo_Request;
  CPlayer_GetFriendsGameplayInfo_Response: CPlayer_GetFriendsGameplayInfo_Response;
  CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo: CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo;
  CPlayer_GetFriendsGameplayInfo_Response_OwnGameplayInfo: CPlayer_GetFriendsGameplayInfo_Response_OwnGameplayInfo;
  CPlayer_GetGameAchievements_Request: CPlayer_GetGameAchievements_Request;
  CPlayer_GetGameAchievements_Response: CPlayer_GetGameAchievements_Response;
  CPlayer_GetGameAchievements_Response_Achievement: CPlayer_GetGameAchievements_Response_Achievement;
  CPlayer_GetGameAchievements_Response_Group: CPlayer_GetGameAchievements_Response_Group;
  CPlayer_GetGameBadgeLevels_Request: CPlayer_GetGameBadgeLevels_Request;
  CPlayer_GetGameBadgeLevels_Response: CPlayer_GetGameBadgeLevels_Response;
  CPlayer_GetGameBadgeLevels_Response_Badge: CPlayer_GetGameBadgeLevels_Response_Badge;
  CPlayer_GetGamesWithAchievementProgress_Request: CPlayer_GetGamesWithAchievementProgress_Request;
  CPlayer_GetGamesWithAchievementProgress_Response: CPlayer_GetGamesWithAchievementProgress_Response;
  CPlayer_GetGamesWithAchievementProgress_Response_GroupProgress: CPlayer_GetGamesWithAchievementProgress_Response_GroupProgress;
  CPlayer_GetGlobalAchievementPercentages_Request: CPlayer_GetGlobalAchievementPercentages_Request;
  CPlayer_GetGlobalAchievementPercentages_Response: CPlayer_GetGlobalAchievementPercentages_Response;
  CPlayer_GetGlobalAchievementPercentages_Response_Achievement: CPlayer_GetGlobalAchievementPercentages_Response_Achievement;
  CPlayer_GetGlobalAchievementPercentages_Response_Group: CPlayer_GetGlobalAchievementPercentages_Response_Group;
  CPlayer_GetLastPlayedTimes_Request: CPlayer_GetLastPlayedTimes_Request;
  CPlayer_GetLastPlayedTimes_Response: CPlayer_GetLastPlayedTimes_Response;
  CPlayer_GetLastPlayedTimes_Response_Game: CPlayer_GetLastPlayedTimes_Response_Game;
  CPlayer_GetMiniProfileBackground_Request: CPlayer_GetMiniProfileBackground_Request;
  CPlayer_GetMiniProfileBackground_Response: CPlayer_GetMiniProfileBackground_Response;
  CPlayer_GetMiniprofileData_Request: CPlayer_GetMiniprofileData_Request;
  CPlayer_GetMiniprofileData_Response: CPlayer_GetMiniprofileData_Response;
  CPlayer_GetMiniprofileData_Response_FavoriteBadge: CPlayer_GetMiniprofileData_Response_FavoriteBadge;
  CPlayer_GetMiniprofileData_Response_InGame: CPlayer_GetMiniprofileData_Response_InGame;
  CPlayer_GetMiniprofileData_Response_Playtime: CPlayer_GetMiniprofileData_Response_Playtime;
  CPlayer_GetMiniprofileData_Response_RichPresenceKey: CPlayer_GetMiniprofileData_Response_RichPresenceKey;
  CPlayer_GetMutualFriendsForIncomingInvites_Request: CPlayer_GetMutualFriendsForIncomingInvites_Request;
  CPlayer_GetMutualFriendsForIncomingInvites_Response: CPlayer_GetMutualFriendsForIncomingInvites_Response;
  CPlayer_GetNewSteamAnnouncementState_Request: CPlayer_GetNewSteamAnnouncementState_Request;
  CPlayer_GetNewSteamAnnouncementState_Response: CPlayer_GetNewSteamAnnouncementState_Response;
  CPlayer_GetNicknameList_Request: CPlayer_GetNicknameList_Request;
  CPlayer_GetNicknameList_Response: CPlayer_GetNicknameList_Response;
  CPlayer_GetNicknameList_Response_PlayerNickname: CPlayer_GetNicknameList_Response_PlayerNickname;
  CPlayer_GetOwnedGames_Request: CPlayer_GetOwnedGames_Request;
  CPlayer_GetOwnedGames_Response: CPlayer_GetOwnedGames_Response;
  CPlayer_GetOwnedGames_Response_Game: CPlayer_GetOwnedGames_Response_Game;
  CPlayer_GetPerFriendPreferences_Request: CPlayer_GetPerFriendPreferences_Request;
  CPlayer_GetPerFriendPreferences_Response: CPlayer_GetPerFriendPreferences_Response;
  CPlayer_GetPlayerLinkDetails_Request: CPlayer_GetPlayerLinkDetails_Request;
  CPlayer_GetPlayerLinkDetails_Response: CPlayer_GetPlayerLinkDetails_Response;
  CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails: CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails;
  CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPrivateData: CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPrivateData;
  CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPublicData: CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPublicData;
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
  CPlayer_GetProfileCustomization_Response_PurchasedCustomization: CPlayer_GetProfileCustomization_Response_PurchasedCustomization;
  CPlayer_GetProfileItemsEquipped_Request: CPlayer_GetProfileItemsEquipped_Request;
  CPlayer_GetProfileItemsEquipped_Response: CPlayer_GetProfileItemsEquipped_Response;
  CPlayer_GetProfileItemsOwned_Request: CPlayer_GetProfileItemsOwned_Request;
  CPlayer_GetProfileItemsOwned_Response: CPlayer_GetProfileItemsOwned_Response;
  CPlayer_GetProfileThemesAvailable_Request: CPlayer_GetProfileThemesAvailable_Request;
  CPlayer_GetProfileThemesAvailable_Response: CPlayer_GetProfileThemesAvailable_Response;
  CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Request: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Request;
  CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response;
  CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_PurchasedCustomization: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_PurchasedCustomization;
  CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_UpgradedCustomization: CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_UpgradedCustomization;
  CPlayer_GetPurchasedProfileCustomizations_Request: CPlayer_GetPurchasedProfileCustomizations_Request;
  CPlayer_GetPurchasedProfileCustomizations_Response: CPlayer_GetPurchasedProfileCustomizations_Response;
  CPlayer_GetPurchasedProfileCustomizations_Response_PurchasedCustomization: CPlayer_GetPurchasedProfileCustomizations_Response_PurchasedCustomization;
  CPlayer_GetRecentPlaytimeSessionsForChild_Request: CPlayer_GetRecentPlaytimeSessionsForChild_Request;
  CPlayer_GetRecentPlaytimeSessionsForChild_Response: CPlayer_GetRecentPlaytimeSessionsForChild_Response;
  CPlayer_GetRecentPlaytimeSessionsForChild_Response_PlaytimeSession: CPlayer_GetRecentPlaytimeSessionsForChild_Response_PlaytimeSession;
  CPlayer_GetSteamDeckKeyboardSkin_Request: CPlayer_GetSteamDeckKeyboardSkin_Request;
  CPlayer_GetSteamDeckKeyboardSkin_Response: CPlayer_GetSteamDeckKeyboardSkin_Response;
  CPlayer_GetTextFilterWords_Request: CPlayer_GetTextFilterWords_Request;
  CPlayer_GetTextFilterWords_Response: CPlayer_GetTextFilterWords_Response;
  CPlayer_GetTimeSSAAccepted_Request: CPlayer_GetTimeSSAAccepted_Request;
  CPlayer_GetTimeSSAAccepted_Response: CPlayer_GetTimeSSAAccepted_Response;
  CPlayer_GetTopAchievementsForGames_Request: CPlayer_GetTopAchievementsForGames_Request;
  CPlayer_GetTopAchievementsForGames_Response: CPlayer_GetTopAchievementsForGames_Response;
  CPlayer_GetTopAchievementsForGames_Response_Achievement: CPlayer_GetTopAchievementsForGames_Response_Achievement;
  CPlayer_GetTopAchievementsForGames_Response_Game: CPlayer_GetTopAchievementsForGames_Response_Game;
  CPlayer_GetUserAchievements_Request: CPlayer_GetUserAchievements_Request;
  CPlayer_GetUserAchievements_Response: CPlayer_GetUserAchievements_Response;
  CPlayer_GetUserAchievements_Response_Achievement: CPlayer_GetUserAchievements_Response_Achievement;
  CPlayer_GetUserAchievements_Response_Group: CPlayer_GetUserAchievements_Response_Group;
  CPlayer_GetUserStats_Request: CPlayer_GetUserStats_Request;
  CPlayer_GetUserStats_Response: CPlayer_GetUserStats_Response;
  CPlayer_GetUserStats_Response_Stats: CPlayer_GetUserStats_Response_Stats;
  CPlayer_GetUserStats_Response_Unlock_Time: CPlayer_GetUserStats_Response_Unlock_Time;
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
  CPlayer_RecordDisconnectedPlaytime_Request_PlayHistory: CPlayer_RecordDisconnectedPlaytime_Request_PlayHistory;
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
  CPlaytest_GetInviteHistory_Request: CPlaytest_GetInviteHistory_Request;
  CPlaytest_GetInviteHistory_Response: CPlaytest_GetInviteHistory_Response;
  CPlaytest_GetInviteHistory_Response_Invite: CPlaytest_GetInviteHistory_Response_Invite;
  CPlaytest_GetInviteOptions_Request: CPlaytest_GetInviteOptions_Request;
  CPlaytest_GetInviteOptions_Response: CPlaytest_GetInviteOptions_Response;
  CPlaytest_GetInvites_Request: CPlaytest_GetInvites_Request;
  CPlaytest_GetInvites_Response: CPlaytest_GetInvites_Response;
  CPlaytest_GetInvites_Response_Invite: CPlaytest_GetInvites_Response_Invite;
  CPlaytest_GetUserStatus_Request: CPlaytest_GetUserStatus_Request;
  CPlaytest_GetUserStatus_Response: CPlaytest_GetUserStatus_Response;
  CPlaytest_GetUserStatus_Response_AppStatus: CPlaytest_GetUserStatus_Response_AppStatus;
  CPlaytest_RequestInvite_Request: CPlaytest_RequestInvite_Request;
  CPlaytest_RequestInvite_Response: CPlaytest_RequestInvite_Response;
  CPlaytest_UpdateInvites_Request: CPlaytest_UpdateInvites_Request;
  CPlaytest_UpdateInvites_Response: CPlaytest_UpdateInvites_Response;
  CPlaytimeByNumbers: CPlaytimeByNumbers;
  CPlaytimeRanks: CPlaytimeRanks;
  CPlaytimeStats: CPlaytimeStats;
  CPlaytimeStreak: CPlaytimeStreak;
  CPlaytimeStreakGame: CPlaytimeStreakGame;
  CPreviousYIRSummaryData: CPreviousYIRSummaryData;
  CPrivacySettings: CPrivacySettings;
  CProductImpressionsFromClient_Notification: CProductImpressionsFromClient_Notification;
  CProductImpressionsFromClient_Notification_Impression: CProductImpressionsFromClient_Notification_Impression;
  CProductInfo_AddToMasterDiscount_Request: CProductInfo_AddToMasterDiscount_Request;
  CProductInfo_AddToMasterDiscount_Response: CProductInfo_AddToMasterDiscount_Response;
  CProductInfo_AdminPackage: CProductInfo_AdminPackage;
  CProductInfo_AdminPackage_Partner: CProductInfo_AdminPackage_Partner;
  CProductInfo_AdminPackage_Query: CProductInfo_AdminPackage_Query;
  CProductInfo_AllPackagePriceProposal: CProductInfo_AllPackagePriceProposal;
  CProductInfo_Amount: CProductInfo_Amount;
  CProductInfo_AppInfoSection_ClearCache_Request: CProductInfo_AppInfoSection_ClearCache_Request;
  CProductInfo_AppInfoSection_ClearCache_Response: CProductInfo_AppInfoSection_ClearCache_Response;
  CProductInfo_AppInfoSection_Commit_Request: CProductInfo_AppInfoSection_Commit_Request;
  CProductInfo_AppInfoSection_Commit_Response: CProductInfo_AppInfoSection_Commit_Response;
  CProductInfo_AppInfoSection_Get_Request: CProductInfo_AppInfoSection_Get_Request;
  CProductInfo_AppInfoSection_Get_Response: CProductInfo_AppInfoSection_Get_Response;
  CProductInfo_AppInfoSection_GetCommittedSections_Request: CProductInfo_AppInfoSection_GetCommittedSections_Request;
  CProductInfo_AppInfoSection_GetCommittedSections_Response: CProductInfo_AppInfoSection_GetCommittedSections_Response;
  CProductInfo_AppInfoSection_GetCommittedSections_Response_CommittedSections: CProductInfo_AppInfoSection_GetCommittedSections_Response_CommittedSections;
  CProductInfo_AppInfoSection_GetHasUncommittedChanges_Request: CProductInfo_AppInfoSection_GetHasUncommittedChanges_Request;
  CProductInfo_AppInfoSection_GetHasUncommittedChanges_Response: CProductInfo_AppInfoSection_GetHasUncommittedChanges_Response;
  CProductInfo_AppInfoSection_GetHistory_Request: CProductInfo_AppInfoSection_GetHistory_Request;
  CProductInfo_AppInfoSection_GetHistory_Response: CProductInfo_AppInfoSection_GetHistory_Response;
  CProductInfo_AppInfoSection_GetHistory_Response_HistoryEntry: CProductInfo_AppInfoSection_GetHistory_Response_HistoryEntry;
  CProductInfo_AppInfoSection_GetUncommittedSections_Request: CProductInfo_AppInfoSection_GetUncommittedSections_Request;
  CProductInfo_AppInfoSection_GetUncommittedSections_Response: CProductInfo_AppInfoSection_GetUncommittedSections_Response;
  CProductInfo_AppInfoSection_GetUncommittedSections_Response_UncommittedSections: CProductInfo_AppInfoSection_GetUncommittedSections_Response_UncommittedSections;
  CProductInfo_AppInfoSection_Revert_Request: CProductInfo_AppInfoSection_Revert_Request;
  CProductInfo_AppInfoSection_Revert_Response: CProductInfo_AppInfoSection_Revert_Response;
  CProductInfo_AppInfoSection_RevertUnchanged_Request: CProductInfo_AppInfoSection_RevertUnchanged_Request;
  CProductInfo_AppInfoSection_RevertUnchanged_Response: CProductInfo_AppInfoSection_RevertUnchanged_Response;
  CProductInfo_AppInfoSection_Save_Request: CProductInfo_AppInfoSection_Save_Request;
  CProductInfo_AppInfoSection_Save_Response: CProductInfo_AppInfoSection_Save_Response;
  CProductInfo_AppLaunchOptionUpdated_Notification: CProductInfo_AppLaunchOptionUpdated_Notification;
  CProductInfo_ApplyApprovedPrices_Request: CProductInfo_ApplyApprovedPrices_Request;
  CProductInfo_ApplyApprovedPrices_Request_ApprovedProposal: CProductInfo_ApplyApprovedPrices_Request_ApprovedProposal;
  CProductInfo_ApplyApprovedPrices_Response: CProductInfo_ApplyApprovedPrices_Response;
  CProductInfo_AppRetirementUpdated_Notification: CProductInfo_AppRetirementUpdated_Notification;
  CProductInfo_ApproveProposedPrices_Request: CProductInfo_ApproveProposedPrices_Request;
  CProductInfo_ApproveProposedPrices_Request_ApprovedProposal: CProductInfo_ApproveProposedPrices_Request_ApprovedProposal;
  CProductInfo_ApproveProposedPrices_Response: CProductInfo_ApproveProposedPrices_Response;
  CProductInfo_CancelPackageDiscount_Request: CProductInfo_CancelPackageDiscount_Request;
  CProductInfo_CancelPackageDiscount_Response: CProductInfo_CancelPackageDiscount_Response;
  CProductInfo_CancelProposedPrices_Request: CProductInfo_CancelProposedPrices_Request;
  CProductInfo_CancelProposedPrices_Response: CProductInfo_CancelProposedPrices_Response;
  CProductInfo_CddbPackage: CProductInfo_CddbPackage;
  CProductInfo_CddbPackage_AppItemID: CProductInfo_CddbPackage_AppItemID;
  CProductInfo_CddbPackage_Query: CProductInfo_CddbPackage_Query;
  CProductInfo_CloneCommercialPackageFromRetail_Request: CProductInfo_CloneCommercialPackageFromRetail_Request;
  CProductInfo_CloneCommercialPackageFromRetail_Response: CProductInfo_CloneCommercialPackageFromRetail_Response;
  CProductInfo_CommitAppInfoSectionValues_Request: CProductInfo_CommitAppInfoSectionValues_Request;
  CProductInfo_CommitAppInfoSectionValues_Response: CProductInfo_CommitAppInfoSectionValues_Response;
  CProductInfo_CostInfo: CProductInfo_CostInfo;
  CProductInfo_CostInfo_AmountByCountryCode: CProductInfo_CostInfo_AmountByCountryCode;
  CProductInfo_CostInfo_AmountByRegion: CProductInfo_CostInfo_AmountByRegion;
  CProductInfo_CreateBundle_Request: CProductInfo_CreateBundle_Request;
  CProductInfo_CreateBundle_Response: CProductInfo_CreateBundle_Response;
  CProductInfo_CreateOrUpdateMasterDiscount_Request: CProductInfo_CreateOrUpdateMasterDiscount_Request;
  CProductInfo_CreateOrUpdateMasterDiscount_Response: CProductInfo_CreateOrUpdateMasterDiscount_Response;
  CProductInfo_CreatePackage_Request: CProductInfo_CreatePackage_Request;
  CProductInfo_CreatePackage_Response: CProductInfo_CreatePackage_Response;
  CProductInfo_CreatePackageDiscount_Request: CProductInfo_CreatePackageDiscount_Request;
  CProductInfo_CreatePackageDiscount_Response: CProductInfo_CreatePackageDiscount_Response;
  CProductInfo_CreateProposedPrices_Request: CProductInfo_CreateProposedPrices_Request;
  CProductInfo_CreateProposedPrices_Response: CProductInfo_CreateProposedPrices_Response;
  CProductInfo_CurrencyPrice: CProductInfo_CurrencyPrice;
  CProductInfo_DiscountInfo: CProductInfo_DiscountInfo;
  CProductInfo_FindBundles_Request: CProductInfo_FindBundles_Request;
  CProductInfo_FindBundles_Response: CProductInfo_FindBundles_Response;
  CProductInfo_GenerateAlternativePackagePricing_Request: CProductInfo_GenerateAlternativePackagePricing_Request;
  CProductInfo_GenerateAlternativePackagePricing_Response: CProductInfo_GenerateAlternativePackagePricing_Response;
  CProductInfo_GenerateAppId_Request: CProductInfo_GenerateAppId_Request;
  CProductInfo_GenerateAppId_Response: CProductInfo_GenerateAppId_Response;
  CProductInfo_GeneratePricingGuidelines_Request: CProductInfo_GeneratePricingGuidelines_Request;
  CProductInfo_GeneratePricingGuidelines_Response: CProductInfo_GeneratePricingGuidelines_Response;
  CProductInfo_GetAllProposedPrices_Request: CProductInfo_GetAllProposedPrices_Request;
  CProductInfo_GetAllProposedPrices_Response: CProductInfo_GetAllProposedPrices_Response;
  CProductInfo_GetAppsInCollection_Request: CProductInfo_GetAppsInCollection_Request;
  CProductInfo_GetAppsInCollection_Request_CollectionFilters: CProductInfo_GetAppsInCollection_Request_CollectionFilters;
  CProductInfo_GetAppsInCollection_Response: CProductInfo_GetAppsInCollection_Response;
  CProductInfo_GetBatchPackageLastPriceRaise_Request: CProductInfo_GetBatchPackageLastPriceRaise_Request;
  CProductInfo_GetBatchPackageLastPriceRaise_Response: CProductInfo_GetBatchPackageLastPriceRaise_Response;
  CProductInfo_GetBatchPackageLastPriceRaise_Response_CPackageAndTime: CProductInfo_GetBatchPackageLastPriceRaise_Response_CPackageAndTime;
  CProductInfo_GetBundleDetails_Request: CProductInfo_GetBundleDetails_Request;
  CProductInfo_GetBundleDetails_Response: CProductInfo_GetBundleDetails_Response;
  CProductInfo_GetCddbPackages_Request: CProductInfo_GetCddbPackages_Request;
  CProductInfo_GetCddbPackages_Response: CProductInfo_GetCddbPackages_Response;
  CProductInfo_GetCddbPackages_Response_UnretrievedPackage: CProductInfo_GetCddbPackages_Response_UnretrievedPackage;
  CProductInfo_GetCostSetFromPriceGuideline_Request: CProductInfo_GetCostSetFromPriceGuideline_Request;
  CProductInfo_GetCostSetFromPriceGuideline_Response: CProductInfo_GetCostSetFromPriceGuideline_Response;
  CProductInfo_GetCouponDefinition_Request: CProductInfo_GetCouponDefinition_Request;
  CProductInfo_GetCouponDefinition_Response: CProductInfo_GetCouponDefinition_Response;
  CProductInfo_GetCouponDefinition_Response_CouponDefinition: CProductInfo_GetCouponDefinition_Response_CouponDefinition;
  CProductInfo_GetCouponDefinitionList_Request: CProductInfo_GetCouponDefinitionList_Request;
  CProductInfo_GetCouponDefinitionList_Response: CProductInfo_GetCouponDefinitionList_Response;
  CProductInfo_GetCurrencyCodeForCountry_Request: CProductInfo_GetCurrencyCodeForCountry_Request;
  CProductInfo_GetCurrencyCodeForCountry_Response: CProductInfo_GetCurrencyCodeForCountry_Response;
  CProductInfo_GetCurrentRecommendedPricingID_Request: CProductInfo_GetCurrentRecommendedPricingID_Request;
  CProductInfo_GetCurrentRecommendedPricingID_Response: CProductInfo_GetCurrentRecommendedPricingID_Response;
  CProductInfo_GetMasterDiscountDetails_Request: CProductInfo_GetMasterDiscountDetails_Request;
  CProductInfo_GetMasterDiscountDetails_Response: CProductInfo_GetMasterDiscountDetails_Response;
  CProductInfo_GetMaxCouponDiscount_Request: CProductInfo_GetMaxCouponDiscount_Request;
  CProductInfo_GetMaxCouponDiscount_Response: CProductInfo_GetMaxCouponDiscount_Response;
  CProductInfo_GetPackageDiscountsByIds_Request: CProductInfo_GetPackageDiscountsByIds_Request;
  CProductInfo_GetPackageDiscountsByIds_Response: CProductInfo_GetPackageDiscountsByIds_Response;
  CProductInfo_GetPackageLastPriceRaise_Request: CProductInfo_GetPackageLastPriceRaise_Request;
  CProductInfo_GetPackageLastPriceRaise_Response: CProductInfo_GetPackageLastPriceRaise_Response;
  CProductInfo_GetPackagePrice_Request: CProductInfo_GetPackagePrice_Request;
  CProductInfo_GetPackagePrice_Response: CProductInfo_GetPackagePrice_Response;
  CProductInfo_GetPackagesAndUSDPriceForApps_Request: CProductInfo_GetPackagesAndUSDPriceForApps_Request;
  CProductInfo_GetPackagesAndUSDPriceForApps_Response: CProductInfo_GetPackagesAndUSDPriceForApps_Response;
  CProductInfo_GetPackagesAndUSDPriceForApps_Response_CAppToPackages: CProductInfo_GetPackagesAndUSDPriceForApps_Response_CAppToPackages;
  CProductInfo_GetPackagesAndUSDPriceForApps_Response_CPackageWithUSCents: CProductInfo_GetPackagesAndUSDPriceForApps_Response_CPackageWithUSCents;
  CProductInfo_GetPackagesDiscounts_Request: CProductInfo_GetPackagesDiscounts_Request;
  CProductInfo_GetPackagesDiscounts_Response: CProductInfo_GetPackagesDiscounts_Response;
  CProductInfo_GetPackagesDiscountsByTimeRange_Request: CProductInfo_GetPackagesDiscountsByTimeRange_Request;
  CProductInfo_GetPackagesDiscountsByTimeRange_Response: CProductInfo_GetPackagesDiscountsByTimeRange_Response;
  CProductInfo_GetPhysicalItemList_Request: CProductInfo_GetPhysicalItemList_Request;
  CProductInfo_GetPhysicalItemList_Response: CProductInfo_GetPhysicalItemList_Response;
  CProductInfo_GetPhysicalItemList_Response_PhysicalItem: CProductInfo_GetPhysicalItemList_Response_PhysicalItem;
  CProductInfo_GetPhysicalItems_Request: CProductInfo_GetPhysicalItems_Request;
  CProductInfo_GetPhysicalItems_Response: CProductInfo_GetPhysicalItems_Response;
  CProductInfo_GetPriceProposalHistory_Request: CProductInfo_GetPriceProposalHistory_Request;
  CProductInfo_GetPriceProposalHistory_Response: CProductInfo_GetPriceProposalHistory_Response;
  CProductInfo_GetPricesForMultiplePackages_Request: CProductInfo_GetPricesForMultiplePackages_Request;
  CProductInfo_GetPricesForMultiplePackages_Response: CProductInfo_GetPricesForMultiplePackages_Response;
  CProductInfo_GetPricesForMultiplePackages_Response_PackagePrices: CProductInfo_GetPricesForMultiplePackages_Response_PackagePrices;
  CProductInfo_GetPricingGuidelinesFromDatabase_Request: CProductInfo_GetPricingGuidelinesFromDatabase_Request;
  CProductInfo_GetPricingGuidelinesFromDatabase_Response: CProductInfo_GetPricingGuidelinesFromDatabase_Response;
  CProductInfo_GetPricingGuidelinesSubmissionFloor_Request: CProductInfo_GetPricingGuidelinesSubmissionFloor_Request;
  CProductInfo_GetPricingGuidelinesSubmissionFloor_Response: CProductInfo_GetPricingGuidelinesSubmissionFloor_Response;
  CProductInfo_GetPricingGuidelinesVisibilityFloor_Request: CProductInfo_GetPricingGuidelinesVisibilityFloor_Request;
  CProductInfo_GetPricingGuidelinesVisibilityFloor_Response: CProductInfo_GetPricingGuidelinesVisibilityFloor_Response;
  CProductInfo_GetPricingHistory_Request: CProductInfo_GetPricingHistory_Request;
  CProductInfo_GetPricingHistory_Response: CProductInfo_GetPricingHistory_Response;
  CProductInfo_GetPricingToolData_Request: CProductInfo_GetPricingToolData_Request;
  CProductInfo_GetPricingToolData_Response: CProductInfo_GetPricingToolData_Response;
  CProductInfo_GetPricingToolData_Response_Package: CProductInfo_GetPricingToolData_Response_Package;
  CProductInfo_GetProposedPrices_Request: CProductInfo_GetProposedPrices_Request;
  CProductInfo_GetProposedPrices_Response: CProductInfo_GetProposedPrices_Response;
  CProductInfo_ModifyBundle_Request: CProductInfo_ModifyBundle_Request;
  CProductInfo_ModifyBundle_Response: CProductInfo_ModifyBundle_Response;
  CProductInfo_NotifyForceReloadAppsInSolr_Notification: CProductInfo_NotifyForceReloadAppsInSolr_Notification;
  CProductInfo_Package: CProductInfo_Package;
  CProductInfo_PackagePolicies: CProductInfo_PackagePolicies;
  CProductInfo_PackagePolicies_CouponToGrant: CProductInfo_PackagePolicies_CouponToGrant;
  CProductInfo_PackagePolicies_IpLoginRestriction: CProductInfo_PackagePolicies_IpLoginRestriction;
  CProductInfo_PackagePolicies_Query: CProductInfo_PackagePolicies_Query;
  CProductInfo_PackagePriceProposal: CProductInfo_PackagePriceProposal;
  CProductInfo_PhysicalItem: CProductInfo_PhysicalItem;
  CProductInfo_PhysicalItem_CountrySKU: CProductInfo_PhysicalItem_CountrySKU;
  CProductInfo_PhysicalItem_ShippingCost: CProductInfo_PhysicalItem_ShippingCost;
  CProductInfo_PricePoint: CProductInfo_PricePoint;
  CProductInfo_PriceProposal: CProductInfo_PriceProposal;
  CProductInfo_PriceProposal_ProposedAmount: CProductInfo_PriceProposal_ProposedAmount;
  CProductInfo_PublishCouponDefinition_Request: CProductInfo_PublishCouponDefinition_Request;
  CProductInfo_PublishCouponDefinition_Response: CProductInfo_PublishCouponDefinition_Response;
  CProductInfo_RegionPrice: CProductInfo_RegionPrice;
  CProductInfo_SaveCouponDefinition_Request: CProductInfo_SaveCouponDefinition_Request;
  CProductInfo_SaveCouponDefinition_Response: CProductInfo_SaveCouponDefinition_Response;
  CProductInfo_SearchForPackages_Filter: CProductInfo_SearchForPackages_Filter;
  CProductInfo_SearchForPackages_Request: CProductInfo_SearchForPackages_Request;
  CProductInfo_SearchForPackages_Response: CProductInfo_SearchForPackages_Response;
  CProductInfo_SetCddbPackages_Request: CProductInfo_SetCddbPackages_Request;
  CProductInfo_SetCddbPackages_Response: CProductInfo_SetCddbPackages_Response;
  CProductInfo_SetCddbPackages_Response_PackageNotSet: CProductInfo_SetCddbPackages_Response_PackageNotSet;
  CProductInfo_SetCddbPackages_Response_PackageSet: CProductInfo_SetCddbPackages_Response_PackageSet;
  CProductInfo_SetPackagePrice_Request: CProductInfo_SetPackagePrice_Request;
  CProductInfo_SetPackagePrice_Response: CProductInfo_SetPackagePrice_Response;
  CProductInfo_SetPhysicalItem_Request: CProductInfo_SetPhysicalItem_Request;
  CProductInfo_SetPhysicalItem_Response: CProductInfo_SetPhysicalItem_Response;
  CProductInfo_SetRichPresenceLocalization_Request: CProductInfo_SetRichPresenceLocalization_Request;
  CProductInfo_SetRichPresenceLocalization_Request_LanguageSection: CProductInfo_SetRichPresenceLocalization_Request_LanguageSection;
  CProductInfo_SetRichPresenceLocalization_Request_Token: CProductInfo_SetRichPresenceLocalization_Request_Token;
  CProductInfo_SetRichPresenceLocalization_Response: CProductInfo_SetRichPresenceLocalization_Response;
  CProductInfo_SetSteamChinaPartnerSiteToolsEnabled_Request: CProductInfo_SetSteamChinaPartnerSiteToolsEnabled_Request;
  CProductInfo_SetSteamChinaPartnerSiteToolsEnabled_Response: CProductInfo_SetSteamChinaPartnerSiteToolsEnabled_Response;
  CProductInfo_UpdateAdditionalRevenueShareAppDetails_Notification: CProductInfo_UpdateAdditionalRevenueShareAppDetails_Notification;
  CProductInfo_UpdateAppsWithSpecialDLCCache_Notification: CProductInfo_UpdateAppsWithSpecialDLCCache_Notification;
  CProductInfo_UpdateCddbPackages_Request: CProductInfo_UpdateCddbPackages_Request;
  CProductInfo_UpdateCddbPackages_Request_PackageData: CProductInfo_UpdateCddbPackages_Request_PackageData;
  CProductInfo_UpdateCddbPackages_Response: CProductInfo_UpdateCddbPackages_Response;
  CProductInfo_UpdateMultipleDiscounts_Request: CProductInfo_UpdateMultipleDiscounts_Request;
  CProductInfo_UpdateMultipleDiscounts_Response: CProductInfo_UpdateMultipleDiscounts_Response;
  CProductInfo_UpdateMultipleDiscounts_Response_UpdatedDiscountResult: CProductInfo_UpdateMultipleDiscounts_Response_UpdatedDiscountResult;
  CProductInfo_UpdatePackageDiscount_Request: CProductInfo_UpdatePackageDiscount_Request;
  CProductInfo_UpdatePackageDiscount_Response: CProductInfo_UpdatePackageDiscount_Response;
  CProductInfo_UpdateProposedPrices_Request: CProductInfo_UpdateProposedPrices_Request;
  CProductInfo_UpdateProposedPrices_Response: CProductInfo_UpdateProposedPrices_Response;
  CProductInfo_UpdateStandaloneDLCCache_Notification: CProductInfo_UpdateStandaloneDLCCache_Notification;
  CProductInfo_WaitForEditsToGoLive_Request: CProductInfo_WaitForEditsToGoLive_Request;
  CProductInfo_WaitForEditsToGoLive_Response: CProductInfo_WaitForEditsToGoLive_Response;
  CPromoAssociation: CPromoAssociation;
  CPromotionEventInvitation: CPromotionEventInvitation;
  CPromotionEventInviteReceive: CPromotionEventInviteReceive;
  CPromotionEventInvites_AcceptInvite_Request: CPromotionEventInvites_AcceptInvite_Request;
  CPromotionEventInvites_AcceptInvite_Response: CPromotionEventInvites_AcceptInvite_Response;
  CPromotionEventInvites_CancelInvite_Request: CPromotionEventInvites_CancelInvite_Request;
  CPromotionEventInvites_CancelInvite_Response: CPromotionEventInvites_CancelInvite_Response;
  CPromotionEventInvites_GetEmailTargets_Request: CPromotionEventInvites_GetEmailTargets_Request;
  CPromotionEventInvites_GetEmailTargets_Response: CPromotionEventInvites_GetEmailTargets_Response;
  CPromotionEventInvites_GetInvite_Request: CPromotionEventInvites_GetInvite_Request;
  CPromotionEventInvites_GetInvite_Response: CPromotionEventInvites_GetInvite_Response;
  CPromotionEventInvites_ResendEmailInvite_Request: CPromotionEventInvites_ResendEmailInvite_Request;
  CPromotionEventInvites_ResendEmailInvite_Response: CPromotionEventInvites_ResendEmailInvite_Response;
  CPromotionEventInvites_SetInvite_Request: CPromotionEventInvites_SetInvite_Request;
  CPromotionEventInvites_SetInvite_Response: CPromotionEventInvites_SetInvite_Response;
  CPromotionNotificationResults: CPromotionNotificationResults;
  CPromotionPlan: CPromotionPlan;
  CPromotionPlan_CreateSalePageForPromo_Request: CPromotionPlan_CreateSalePageForPromo_Request;
  CPromotionPlan_CreateSalePageForPromo_Response: CPromotionPlan_CreateSalePageForPromo_Response;
  CPromotionPlan_GetPromotionPlanSalesDaily_Request: CPromotionPlan_GetPromotionPlanSalesDaily_Request;
  CPromotionPlan_GetPromotionPlanSalesDaily_Response: CPromotionPlan_GetPromotionPlanSalesDaily_Response;
  CPromotionPlan_GetPromotionPlanSalesDaily_Response_DailyPromotionSales: CPromotionPlan_GetPromotionPlanSalesDaily_Response_DailyPromotionSales;
  CPromotionPlan_GetPromotionPlanSalesDaily_Response_Product: CPromotionPlan_GetPromotionPlanSalesDaily_Response_Product;
  CPromotionPlan_GetPromotionPlanSalesDaily_Response_PromotionSaleData: CPromotionPlan_GetPromotionPlanSalesDaily_Response_PromotionSaleData;
  CPromotionPlan_SummarySaleResult: CPromotionPlan_SummarySaleResult;
  CPromotionPlanning_CreatePlan_Request: CPromotionPlanning_CreatePlan_Request;
  CPromotionPlanning_CreatePlan_Response: CPromotionPlanning_CreatePlan_Response;
  CPromotionPlanning_DeletePlan_Request: CPromotionPlanning_DeletePlan_Request;
  CPromotionPlanning_DeletePlan_Response: CPromotionPlanning_DeletePlan_Response;
  CPromotionPlanning_GetAdvertisingAppsForPartner_Request: CPromotionPlanning_GetAdvertisingAppsForPartner_Request;
  CPromotionPlanning_GetAdvertisingAppsForPartner_Response: CPromotionPlanning_GetAdvertisingAppsForPartner_Response;
  CPromotionPlanning_GetAdvertisingAppsForPartner_Response_advertising_app: CPromotionPlanning_GetAdvertisingAppsForPartner_Response_advertising_app;
  CPromotionPlanning_GetAllActivePlan_Request: CPromotionPlanning_GetAllActivePlan_Request;
  CPromotionPlanning_GetAllActivePlan_Response: CPromotionPlanning_GetAllActivePlan_Response;
  CPromotionPlanning_GetAllPlansForApps_Request: CPromotionPlanning_GetAllPlansForApps_Request;
  CPromotionPlanning_GetAllPlansForApps_Response: CPromotionPlanning_GetAllPlansForApps_Response;
  CPromotionPlanning_GetAllPlansForApps_Response_CAppIncludedInSales: CPromotionPlanning_GetAllPlansForApps_Response_CAppIncludedInSales;
  CPromotionPlanning_GetPlan_Request: CPromotionPlanning_GetPlan_Request;
  CPromotionPlanning_GetPlan_Response: CPromotionPlanning_GetPlan_Response;
  CPromotionPlanning_GetPlanByAssociationID_Request: CPromotionPlanning_GetPlanByAssociationID_Request;
  CPromotionPlanning_GetPlanByAssociationID_Response: CPromotionPlanning_GetPlanByAssociationID_Response;
  CPromotionPlanning_GetPlanByInputAccessKey_Request: CPromotionPlanning_GetPlanByInputAccessKey_Request;
  CPromotionPlanning_GetPlanByInputAccessKey_Response: CPromotionPlanning_GetPlanByInputAccessKey_Response;
  CPromotionPlanning_GetPlanCompletedInDateRange_Request: CPromotionPlanning_GetPlanCompletedInDateRange_Request;
  CPromotionPlanning_GetPlanCompletedInDateRange_Response: CPromotionPlanning_GetPlanCompletedInDateRange_Response;
  CPromotionPlanning_GetPlansUpdatedSince_Request: CPromotionPlanning_GetPlansUpdatedSince_Request;
  CPromotionPlanning_GetPlansUpdatedSince_Response: CPromotionPlanning_GetPlansUpdatedSince_Response;
  CPromotionPlanning_GetPromotionPlanForSalePages_Request: CPromotionPlanning_GetPromotionPlanForSalePages_Request;
  CPromotionPlanning_GetPromotionPlanForSalePages_Request_CSalePage: CPromotionPlanning_GetPromotionPlanForSalePages_Request_CSalePage;
  CPromotionPlanning_GetPromotionPlanForSalePages_Response: CPromotionPlanning_GetPromotionPlanForSalePages_Response;
  CPromotionPlanning_GetSalePageCandidatesForPromo_Request: CPromotionPlanning_GetSalePageCandidatesForPromo_Request;
  CPromotionPlanning_GetSalePageCandidatesForPromo_Response: CPromotionPlanning_GetSalePageCandidatesForPromo_Response;
  CPromotionPlanning_GetSalePageCandidatesForPromo_Response_clan: CPromotionPlanning_GetSalePageCandidatesForPromo_Response_clan;
  CPromotionPlanning_GetSalePageCandidatesForPromo_Response_salepage: CPromotionPlanning_GetSalePageCandidatesForPromo_Response_salepage;
  CPromotionPlanning_GetSentNotification_Request: CPromotionPlanning_GetSentNotification_Request;
  CPromotionPlanning_GetSentNotification_Response: CPromotionPlanning_GetSentNotification_Response;
  CPromotionPlanning_GetUpcomingScheduledDiscounts_Request: CPromotionPlanning_GetUpcomingScheduledDiscounts_Request;
  CPromotionPlanning_GetUpcomingScheduledDiscounts_Response: CPromotionPlanning_GetUpcomingScheduledDiscounts_Response;
  CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingAppDiscountInfo: CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingAppDiscountInfo;
  CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingPackageDiscountInfo: CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingPackageDiscountInfo;
  CPromotionPlanning_MarkLocalizationAssetComplete_Request: CPromotionPlanning_MarkLocalizationAssetComplete_Request;
  CPromotionPlanning_MarkLocalizationAssetComplete_Response: CPromotionPlanning_MarkLocalizationAssetComplete_Response;
  CPromotionPlanning_ResendNotification_Request: CPromotionPlanning_ResendNotification_Request;
  CPromotionPlanning_ResendNotification_Response: CPromotionPlanning_ResendNotification_Response;
  CPromotionPlanning_SearchPlan_Request: CPromotionPlanning_SearchPlan_Request;
  CPromotionPlanning_SearchPlan_Response: CPromotionPlanning_SearchPlan_Response;
  CPromotionPlanning_SendNotification_Request: CPromotionPlanning_SendNotification_Request;
  CPromotionPlanning_SendNotification_Response: CPromotionPlanning_SendNotification_Response;
  CPromotionPlanning_SetPromotionEmailTarget_Request: CPromotionPlanning_SetPromotionEmailTarget_Request;
  CPromotionPlanning_SetPromotionEmailTarget_Response: CPromotionPlanning_SetPromotionEmailTarget_Response;
  CPromotionPlanning_UpdatePlan_Request: CPromotionPlanning_UpdatePlan_Request;
  CPromotionPlanning_UpdatePlan_Response: CPromotionPlanning_UpdatePlan_Response;
  CPromotionRequirements: CPromotionRequirements;
  CPromotionStats_GetOptInDemoStats_Request: CPromotionStats_GetOptInDemoStats_Request;
  CPromotionStats_GetOptInDemoStats_Response: CPromotionStats_GetOptInDemoStats_Response;
  CPromotionStats_GetOptInDemoStats_Response_PerAppStats: CPromotionStats_GetOptInDemoStats_Response_PerAppStats;
  CPublishedFile_AcquitPublishedFile_Request: CPublishedFile_AcquitPublishedFile_Request;
  CPublishedFile_AcquitPublishedFile_Response: CPublishedFile_AcquitPublishedFile_Response;
  CPublishedFile_AddAppRelationship_Request: CPublishedFile_AddAppRelationship_Request;
  CPublishedFile_AddAppRelationship_Response: CPublishedFile_AddAppRelationship_Response;
  CPublishedFile_AddChild_Request: CPublishedFile_AddChild_Request;
  CPublishedFile_AddChild_Response: CPublishedFile_AddChild_Response;
  CPublishedFile_AreFilesInSubscriptionList_Request: CPublishedFile_AreFilesInSubscriptionList_Request;
  CPublishedFile_AreFilesInSubscriptionList_Response: CPublishedFile_AreFilesInSubscriptionList_Response;
  CPublishedFile_AreFilesInSubscriptionList_Response_InList: CPublishedFile_AreFilesInSubscriptionList_Response_InList;
  CPublishedFile_CanSubscribe_Request: CPublishedFile_CanSubscribe_Request;
  CPublishedFile_CanSubscribe_Response: CPublishedFile_CanSubscribe_Response;
  CPublishedFile_Delete_Request: CPublishedFile_Delete_Request;
  CPublishedFile_Delete_Response: CPublishedFile_Delete_Response;
  CPublishedFile_FileDeleted_Client_Notification: CPublishedFile_FileDeleted_Client_Notification;
  CPublishedFile_FileSubscribed_Notification: CPublishedFile_FileSubscribed_Notification;
  CPublishedFile_FileSubscribed_Notification_RevisionData: CPublishedFile_FileSubscribed_Notification_RevisionData;
  CPublishedFile_FileUnsubscribed_Notification: CPublishedFile_FileUnsubscribed_Notification;
  CPublishedFile_GetAppRelationships_Request: CPublishedFile_GetAppRelationships_Request;
  CPublishedFile_GetAppRelationships_Response: CPublishedFile_GetAppRelationships_Response;
  CPublishedFile_GetAppRelationships_Response_AppRelationship: CPublishedFile_GetAppRelationships_Response_AppRelationship;
  CPublishedFile_GetAppRelationshipsBatched_Request: CPublishedFile_GetAppRelationshipsBatched_Request;
  CPublishedFile_GetAppRelationshipsBatched_Response: CPublishedFile_GetAppRelationshipsBatched_Response;
  CPublishedFile_GetAppRelationshipsBatched_Response_AppRelationship: CPublishedFile_GetAppRelationshipsBatched_Response_AppRelationship;
  CPublishedFile_GetAppRelationshipsBatched_Response_PublishedFileAppRelationship: CPublishedFile_GetAppRelationshipsBatched_Response_PublishedFileAppRelationship;
  CPublishedFile_GetChangeHistory_Request: CPublishedFile_GetChangeHistory_Request;
  CPublishedFile_GetChangeHistory_Response: CPublishedFile_GetChangeHistory_Response;
  CPublishedFile_GetChangeHistory_Response_ChangeLog: CPublishedFile_GetChangeHistory_Response_ChangeLog;
  CPublishedFile_GetChangeHistoryEntry_Request: CPublishedFile_GetChangeHistoryEntry_Request;
  CPublishedFile_GetChangeHistoryEntry_Response: CPublishedFile_GetChangeHistoryEntry_Response;
  CPublishedFile_GetContentDescriptors_Request: CPublishedFile_GetContentDescriptors_Request;
  CPublishedFile_GetContentDescriptors_Response: CPublishedFile_GetContentDescriptors_Response;
  CPublishedFile_GetContentDescriptors_Response_ContentDescriptor: CPublishedFile_GetContentDescriptors_Response_ContentDescriptor;
  CPublishedFile_GetDetails_Request: CPublishedFile_GetDetails_Request;
  CPublishedFile_GetDetails_Response: CPublishedFile_GetDetails_Response;
  CPublishedFile_GetItemChanges_Request: CPublishedFile_GetItemChanges_Request;
  CPublishedFile_GetItemChanges_Response: CPublishedFile_GetItemChanges_Response;
  CPublishedFile_GetItemChanges_Response_WorkshopItemInfo: CPublishedFile_GetItemChanges_Response_WorkshopItemInfo;
  CPublishedFile_GetItemInfo_Request: CPublishedFile_GetItemInfo_Request;
  CPublishedFile_GetItemInfo_Request_WorkshopItem: CPublishedFile_GetItemInfo_Request_WorkshopItem;
  CPublishedFile_GetItemInfo_Response: CPublishedFile_GetItemInfo_Response;
  CPublishedFile_GetItemInfo_Response_WorkshopItemInfo: CPublishedFile_GetItemInfo_Response_WorkshopItemInfo;
  CPublishedFile_GetSubSectionData_Request: CPublishedFile_GetSubSectionData_Request;
  CPublishedFile_GetSubSectionData_Response: CPublishedFile_GetSubSectionData_Response;
  CPublishedFile_GetUserFiles_Request: CPublishedFile_GetUserFiles_Request;
  CPublishedFile_GetUserFiles_Request_DateRange: CPublishedFile_GetUserFiles_Request_DateRange;
  CPublishedFile_GetUserFiles_Request_KVTag: CPublishedFile_GetUserFiles_Request_KVTag;
  CPublishedFile_GetUserFiles_Request_TagGroup: CPublishedFile_GetUserFiles_Request_TagGroup;
  CPublishedFile_GetUserFiles_Response: CPublishedFile_GetUserFiles_Response;
  CPublishedFile_GetUserFiles_Response_App: CPublishedFile_GetUserFiles_Response_App;
  CPublishedFile_GetUserVoteSummary_Request: CPublishedFile_GetUserVoteSummary_Request;
  CPublishedFile_GetUserVoteSummary_Response: CPublishedFile_GetUserVoteSummary_Response;
  CPublishedFile_GetUserVoteSummary_Response_VoteSummary: CPublishedFile_GetUserVoteSummary_Response_VoteSummary;
  CPublishedFile_Publish_Request: CPublishedFile_Publish_Request;
  CPublishedFile_Publish_Response: CPublishedFile_Publish_Response;
  CPublishedFile_QueryFiles_Request: CPublishedFile_QueryFiles_Request;
  CPublishedFile_QueryFiles_Request_DateRange: CPublishedFile_QueryFiles_Request_DateRange;
  CPublishedFile_QueryFiles_Request_KVTag: CPublishedFile_QueryFiles_Request_KVTag;
  CPublishedFile_QueryFiles_Request_TagGroup: CPublishedFile_QueryFiles_Request_TagGroup;
  CPublishedFile_QueryFiles_Response: CPublishedFile_QueryFiles_Response;
  CPublishedFile_RefreshVotingQueue_Request: CPublishedFile_RefreshVotingQueue_Request;
  CPublishedFile_RefreshVotingQueue_Response: CPublishedFile_RefreshVotingQueue_Response;
  CPublishedFile_RemoveAppRelationship_Request: CPublishedFile_RemoveAppRelationship_Request;
  CPublishedFile_RemoveAppRelationship_Response: CPublishedFile_RemoveAppRelationship_Response;
  CPublishedFile_RemoveChild_Request: CPublishedFile_RemoveChild_Request;
  CPublishedFile_RemoveChild_Response: CPublishedFile_RemoveChild_Response;
  CPublishedFile_SanctionPublishedFile_Request: CPublishedFile_SanctionPublishedFile_Request;
  CPublishedFile_SanctionPublishedFile_Request_Sanction: CPublishedFile_SanctionPublishedFile_Request_Sanction;
  CPublishedFile_SanctionPublishedFile_Response: CPublishedFile_SanctionPublishedFile_Response;
  CPublishedFile_SetCollectionChildren_Request: CPublishedFile_SetCollectionChildren_Request;
  CPublishedFile_SetCollectionChildren_Response: CPublishedFile_SetCollectionChildren_Response;
  CPublishedFile_SetPlaytimeForControllerConfigs_Request: CPublishedFile_SetPlaytimeForControllerConfigs_Request;
  CPublishedFile_SetPlaytimeForControllerConfigs_Request_ControllerConfigUsage: CPublishedFile_SetPlaytimeForControllerConfigs_Request_ControllerConfigUsage;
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
  CPublishedFileCommerce_ChangeForSaleStatus_Request: CPublishedFileCommerce_ChangeForSaleStatus_Request;
  CPublishedFileCommerce_ChangeForSaleStatus_Response: CPublishedFileCommerce_ChangeForSaleStatus_Response;
  CPublishedFileCommerce_GetForSaleData_Request: CPublishedFileCommerce_GetForSaleData_Request;
  CPublishedFileCommerce_GetForSaleData_Response: CPublishedFileCommerce_GetForSaleData_Response;
  CPublishedFileCommerce_NotifyPurchaseActivity_Request: CPublishedFileCommerce_NotifyPurchaseActivity_Request;
  CPublishedFileCommerce_NotifyPurchaseActivity_Response: CPublishedFileCommerce_NotifyPurchaseActivity_Response;
  CPublishedFileCommerce_SetBundleForSaleData_Request: CPublishedFileCommerce_SetBundleForSaleData_Request;
  CPublishedFileCommerce_SetBundleForSaleData_Response: CPublishedFileCommerce_SetBundleForSaleData_Response;
  CPublishedFileCommerce_SetForSaleData_Request: CPublishedFileCommerce_SetForSaleData_Request;
  CPublishedFileCommerce_SetForSaleData_Response: CPublishedFileCommerce_SetForSaleData_Response;
  CPublishing_CreatePartnerAppOptInEmail_Request: CPublishing_CreatePartnerAppOptInEmail_Request;
  CPublishing_CreatePartnerAppOptInEmail_Response: CPublishing_CreatePartnerAppOptInEmail_Response;
  CPublishing_GetEstimatePartnerAppOptInEmail_Request: CPublishing_GetEstimatePartnerAppOptInEmail_Request;
  CPublishing_GetEstimatePartnerAppOptInEmail_Response: CPublishing_GetEstimatePartnerAppOptInEmail_Response;
  CPublishing_GetOptInAppealsSummaryStats_Request: CPublishing_GetOptInAppealsSummaryStats_Request;
  CPublishing_GetOptInAppealsSummaryStats_Response: CPublishing_GetOptInAppealsSummaryStats_Response;
  CPublishing_GetOptInAppealsSummaryStats_Response_CSummary: CPublishing_GetOptInAppealsSummaryStats_Response_CSummary;
  CPublishing_GetOptInEmailTracking_Request: CPublishing_GetOptInEmailTracking_Request;
  CPublishing_GetOptInEmailTracking_Response: CPublishing_GetOptInEmailTracking_Response;
  CPublishing_GetOptInHistoryInternal_Request: CPublishing_GetOptInHistoryInternal_Request;
  CPublishing_GetOptInHistoryInternal_Response: CPublishing_GetOptInHistoryInternal_Response;
  CPublishing_GetPartnerAppOptInEmailDefAndStats_Request: CPublishing_GetPartnerAppOptInEmailDefAndStats_Request;
  CPublishing_GetPartnerAppOptInEmailDefAndStats_Response: CPublishing_GetPartnerAppOptInEmailDefAndStats_Response;
  CPublishing_GetPartnerAppOptInsIDs_Request: CPublishing_GetPartnerAppOptInsIDs_Request;
  CPublishing_GetPartnerAppOptInsIDs_Response: CPublishing_GetPartnerAppOptInsIDs_Response;
  CPublishing_GetPartnerPaidGivenPackageList_Request: CPublishing_GetPartnerPaidGivenPackageList_Request;
  CPublishing_GetPartnerPaidGivenPackageList_Response: CPublishing_GetPartnerPaidGivenPackageList_Response;
  CPublishing_GetPartnerPaidGivenPackageList_Response_CPackageAndPartnerPair: CPublishing_GetPartnerPaidGivenPackageList_Response_CPackageAndPartnerPair;
  CPublishing_GetSinglePartnerAppOptIns_Request: CPublishing_GetSinglePartnerAppOptIns_Request;
  CPublishing_GetSinglePartnerAppOptIns_Response: CPublishing_GetSinglePartnerAppOptIns_Response;
  CPublishing_SendPartnerAppOptInEmailAndWait_Request: CPublishing_SendPartnerAppOptInEmailAndWait_Request;
  CPublishing_SendPartnerAppOptInEmailAndWait_Response: CPublishing_SendPartnerAppOptInEmailAndWait_Response;
  CPublishing_SetFeaturingOnPartnerAppOptIn_Request: CPublishing_SetFeaturingOnPartnerAppOptIn_Request;
  CPublishing_SetFeaturingOnPartnerAppOptIn_Response: CPublishing_SetFeaturingOnPartnerAppOptIn_Response;
  CPublishing_TestFirePartnerAppOptInEmail_Request: CPublishing_TestFirePartnerAppOptInEmail_Request;
  CPublishing_TestFirePartnerAppOptInEmail_Response: CPublishing_TestFirePartnerAppOptInEmail_Response;
  CPublishing_UpdatePartnerAppOptInEmail_Request: CPublishing_UpdatePartnerAppOptInEmail_Request;
  CPublishing_UpdatePartnerAppOptInEmail_Response: CPublishing_UpdatePartnerAppOptInEmail_Response;
  CQueryCache_GetDocument_Request: CQueryCache_GetDocument_Request;
  CQueryCache_GetDocument_Response: CQueryCache_GetDocument_Response;
  CQueryCache_SetDocument_Notification: CQueryCache_SetDocument_Notification;
  CQuest_ActivateProfileModifierItem_Request: CQuest_ActivateProfileModifierItem_Request;
  CQuest_ActivateProfileModifierItem_Response: CQuest_ActivateProfileModifierItem_Response;
  CQuest_CommunityItem: CQuest_CommunityItem;
  CQuest_CommunityItem_Attribute: CQuest_CommunityItem_Attribute;
  CQuest_GetCommunityInventory_Request: CQuest_GetCommunityInventory_Request;
  CQuest_GetCommunityInventory_Response: CQuest_GetCommunityInventory_Response;
  CQuest_GetCommunityItemDefinitions_Request: CQuest_GetCommunityItemDefinitions_Request;
  CQuest_GetCommunityItemDefinitions_Response: CQuest_GetCommunityItemDefinitions_Response;
  CQuest_GetCommunityItemDefinitions_Response_ItemDefinition: CQuest_GetCommunityItemDefinitions_Response_ItemDefinition;
  CQuest_GetNumTradingCardsEarned_Request: CQuest_GetNumTradingCardsEarned_Request;
  CQuest_GetNumTradingCardsEarned_Response: CQuest_GetNumTradingCardsEarned_Response;
  CQuest_SetVirtualItemRewardDefinition_Request: CQuest_SetVirtualItemRewardDefinition_Request;
  CQuest_SetVirtualItemRewardDefinition_Response: CQuest_SetVirtualItemRewardDefinition_Response;
  CQuest_VirtualItemRewardDefinition_Request: CQuest_VirtualItemRewardDefinition_Request;
  CQuest_VirtualItemRewardDefinition_Response: CQuest_VirtualItemRewardDefinition_Response;
  CRankingCategory: CRankingCategory;
  CRemoteClient_AllocateRelayServer_Request: CRemoteClient_AllocateRelayServer_Request;
  CRemoteClient_AllocateRelayServer_Response: CRemoteClient_AllocateRelayServer_Response;
  CRemoteClient_AllocateSDR_Request: CRemoteClient_AllocateSDR_Request;
  CRemoteClient_AllocateSDR_Response: CRemoteClient_AllocateSDR_Response;
  CRemoteClient_ClientDetails: CRemoteClient_ClientDetails;
  CRemoteClient_CreateRemotePlayTogetherInvitation_Request: CRemoteClient_CreateRemotePlayTogetherInvitation_Request;
  CRemoteClient_CreateRemotePlayTogetherInvitation_Response: CRemoteClient_CreateRemotePlayTogetherInvitation_Response;
  CRemoteClient_DeleteRemotePlayTogetherInvitation_Request: CRemoteClient_DeleteRemotePlayTogetherInvitation_Request;
  CRemoteClient_DeleteRemotePlayTogetherInvitation_Response: CRemoteClient_DeleteRemotePlayTogetherInvitation_Response;
  CRemoteClient_DeviceDetails: CRemoteClient_DeviceDetails;
  CRemoteClient_DisableSteamBroadcast_Notification: CRemoteClient_DisableSteamBroadcast_Notification;
  CRemoteClient_EnableSteamBroadcast_Notification: CRemoteClient_EnableSteamBroadcast_Notification;
  CRemoteClient_GetPairingInfo_Request: CRemoteClient_GetPairingInfo_Request;
  CRemoteClient_GetPairingInfo_Response: CRemoteClient_GetPairingInfo_Response;
  CRemoteClient_GetRecentClients_Request: CRemoteClient_GetRecentClients_Request;
  CRemoteClient_GetRecentClients_Response: CRemoteClient_GetRecentClients_Response;
  CRemoteClient_MarkTaskComplete_Request: CRemoteClient_MarkTaskComplete_Request;
  CRemoteClient_MarkTaskComplete_Response: CRemoteClient_MarkTaskComplete_Response;
  CRemoteClient_Online_Notification: CRemoteClient_Online_Notification;
  CRemoteClient_RegisterStatusUpdate_Notification: CRemoteClient_RegisterStatusUpdate_Notification;
  CRemoteClient_RemotePacket_Notification: CRemoteClient_RemotePacket_Notification;
  CRemoteClient_ReplyPacket_Notification: CRemoteClient_ReplyPacket_Notification;
  CRemoteClient_SteamBroadcast_Notification: CRemoteClient_SteamBroadcast_Notification;
  CRemoteClient_SteamToSteam_Notification: CRemoteClient_SteamToSteam_Notification;
  CRemoteClient_Task: CRemoteClient_Task;
  CRemoteClient_TaskList_Notification: CRemoteClient_TaskList_Notification;
  CRemoteClient_UnregisterStatusUpdate_Notification: CRemoteClient_UnregisterStatusUpdate_Notification;
  CRemotePlay_SessionStarted_Request: CRemotePlay_SessionStarted_Request;
  CRemotePlay_SessionStarted_Response: CRemotePlay_SessionStarted_Response;
  CRemotePlay_SessionStopped_Notification: CRemotePlay_SessionStopped_Notification;
  CRemotePlayTogether_Notification: CRemotePlayTogether_Notification;
  CRemotePlayTogether_Notification_ControllerSlot: CRemotePlayTogether_Notification_ControllerSlot;
  CRemotePlayTogether_Notification_ControllerSlot_obsolete: CRemotePlayTogether_Notification_ControllerSlot_obsolete;
  CRemotePlayTogether_Notification_GroupUpdated: CRemotePlayTogether_Notification_GroupUpdated;
  CRemotePlayTogether_Notification_Player: CRemotePlayTogether_Notification_Player;
  CRemoveAuthenticatorViaChallengeContinue_Replacement_Token: CRemoveAuthenticatorViaChallengeContinue_Replacement_Token;
  CReservationPositionMessage: CReservationPositionMessage;
  CSaleEventOrganizerInfo: CSaleEventOrganizerInfo;
  CSaleFeature_GetAllUserActionDataForType_Request: CSaleFeature_GetAllUserActionDataForType_Request;
  CSaleFeature_GetAllUserActionDataForType_Response: CSaleFeature_GetAllUserActionDataForType_Response;
  CSaleFeature_GetAllUserActionDataForType_Response_Entry: CSaleFeature_GetAllUserActionDataForType_Response_Entry;
  CSaleFeature_GetFriendsSharedYearInReview_Request: CSaleFeature_GetFriendsSharedYearInReview_Request;
  CSaleFeature_GetFriendsSharedYearInReview_Response: CSaleFeature_GetFriendsSharedYearInReview_Response;
  CSaleFeature_GetMultipleUserActionData_Request: CSaleFeature_GetMultipleUserActionData_Request;
  CSaleFeature_GetMultipleUserActionData_Response: CSaleFeature_GetMultipleUserActionData_Response;
  CSaleFeature_GetMultipleUserActionData_Response_Entry: CSaleFeature_GetMultipleUserActionData_Response_Entry;
  CSaleFeature_GetUserActionData_Request: CSaleFeature_GetUserActionData_Request;
  CSaleFeature_GetUserActionData_Response: CSaleFeature_GetUserActionData_Response;
  CSaleFeature_GetUserSharingPermissions_Request: CSaleFeature_GetUserSharingPermissions_Request;
  CSaleFeature_GetUserSharingPermissions_Response: CSaleFeature_GetUserSharingPermissions_Response;
  CSaleFeature_GetUserYearAchievements_Request: CSaleFeature_GetUserYearAchievements_Request;
  CSaleFeature_GetUserYearAchievements_Response: CSaleFeature_GetUserYearAchievements_Response;
  CSaleFeature_GetUserYearAchievementSets_Request: CSaleFeature_GetUserYearAchievementSets_Request;
  CSaleFeature_GetUserYearAchievementSets_Response: CSaleFeature_GetUserYearAchievementSets_Response;
  CSaleFeature_GetUserYearAchievementSets_Response_CompletedSet: CSaleFeature_GetUserYearAchievementSets_Response_CompletedSet;
  CSaleFeature_GetUserYearAchievementSets_Response_Game: CSaleFeature_GetUserYearAchievementSets_Response_Game;
  CSaleFeature_GetUserYearInReview_Request: CSaleFeature_GetUserYearInReview_Request;
  CSaleFeature_GetUserYearInReview_Response: CSaleFeature_GetUserYearInReview_Response;
  CSaleFeature_GetUserYearInReviewShareImage_Request: CSaleFeature_GetUserYearInReviewShareImage_Request;
  CSaleFeature_GetUserYearInReviewShareImage_Response: CSaleFeature_GetUserYearInReviewShareImage_Response;
  CSaleFeature_GetUserYearInReviewShareImage_Response_Image: CSaleFeature_GetUserYearInReviewShareImage_Response_Image;
  CSaleFeature_GetUserYearScreenshots_Request: CSaleFeature_GetUserYearScreenshots_Request;
  CSaleFeature_GetUserYearScreenshots_Response: CSaleFeature_GetUserYearScreenshots_Response;
  CSaleFeature_GetUserYearScreenshots_Response_Screenshot: CSaleFeature_GetUserYearScreenshots_Response_Screenshot;
  CSaleFeature_GetUserYearScreenshots_Response_ScreenshotsByApp: CSaleFeature_GetUserYearScreenshots_Response_ScreenshotsByApp;
  CSaleFeature_GetYIRCurrentMonthlySummary_Request: CSaleFeature_GetYIRCurrentMonthlySummary_Request;
  CSaleFeature_GetYIRCurrentMonthlySummary_Response: CSaleFeature_GetYIRCurrentMonthlySummary_Response;
  CSaleFeature_SetUserSharingPermissions_Request: CSaleFeature_SetUserSharingPermissions_Request;
  CSaleFeature_SetUserSharingPermissions_Response: CSaleFeature_SetUserSharingPermissions_Response;
  CSaleItemRewards_CanClaimItem_Request: CSaleItemRewards_CanClaimItem_Request;
  CSaleItemRewards_CanClaimItem_Response: CSaleItemRewards_CanClaimItem_Response;
  CSaleItemRewards_ClaimItem_Request: CSaleItemRewards_ClaimItem_Request;
  CSaleItemRewards_ClaimItem_Response: CSaleItemRewards_ClaimItem_Response;
  CSaleItemRewards_GetClaimedSaleRewards_Request: CSaleItemRewards_GetClaimedSaleRewards_Request;
  CSaleItemRewards_GetClaimedSaleRewards_Response: CSaleItemRewards_GetClaimedSaleRewards_Response;
  CSaleItemRewards_GetCurrentDefinition_Request: CSaleItemRewards_GetCurrentDefinition_Request;
  CSaleItemRewards_GetCurrentDefinition_Response: CSaleItemRewards_GetCurrentDefinition_Response;
  CSaleItemRewards_GetRewardDefinitions_Request: CSaleItemRewards_GetRewardDefinitions_Request;
  CSaleItemRewards_GetRewardDefinitions_Response: CSaleItemRewards_GetRewardDefinitions_Response;
  CSaleItemRewards_SetRewardDefinitions_Request: CSaleItemRewards_SetRewardDefinitions_Request;
  CSaleItemRewards_SetRewardDefinitions_Response: CSaleItemRewards_SetRewardDefinitions_Response;
  CScreensaver_ActiveStateChanged_Notification: CScreensaver_ActiveStateChanged_Notification;
  CScreensaver_ForceScreensaver_Request: CScreensaver_ForceScreensaver_Request;
  CScreensaver_ForceScreensaver_Response: CScreensaver_ForceScreensaver_Response;
  CScreensaver_GetActiveState_Request: CScreensaver_GetActiveState_Request;
  CScreensaver_GetActiveState_Response: CScreensaver_GetActiveState_Response;
  CScreensaver_GetLocalScreensavers_Request: CScreensaver_GetLocalScreensavers_Request;
  CScreensaver_GetLocalScreensavers_Response: CScreensaver_GetLocalScreensavers_Response;
  CScreensaver_GetLocalScreensavers_Response_Screensaver: CScreensaver_GetLocalScreensavers_Response_Screensaver;
  CSeasonPass: CSeasonPass;
  CSeasonPassDateAndDisplay: CSeasonPassDateAndDisplay;
  CSeasonPassMilestone: CSeasonPassMilestone;
  CSharedJSContext_GetDesiredSteamUIWindows_Request: CSharedJSContext_GetDesiredSteamUIWindows_Request;
  CSharedJSContext_GetDesiredSteamUIWindows_Response: CSharedJSContext_GetDesiredSteamUIWindows_Response;
  CShoppingCart_AddBundle_Request: CShoppingCart_AddBundle_Request;
  CShoppingCart_AddBundle_Response: CShoppingCart_AddBundle_Response;
  CShoppingCart_AddPackages_Request: CShoppingCart_AddPackages_Request;
  CShoppingCart_AddPackages_Response: CShoppingCart_AddPackages_Response;
  CShoppingCart_Amount: CShoppingCart_Amount;
  CShoppingCart_AvailableCoupon: CShoppingCart_AvailableCoupon;
  CShoppingCart_BundleItem: CShoppingCart_BundleItem;
  CShoppingCart_Contents: CShoppingCart_Contents;
  CShoppingCart_CouponItem: CShoppingCart_CouponItem;
  CShoppingCart_CreateNew_Request: CShoppingCart_CreateNew_Request;
  CShoppingCart_CreateNew_Response: CShoppingCart_CreateNew_Response;
  CShoppingCart_GetContents_Request: CShoppingCart_GetContents_Request;
  CShoppingCart_GetContents_Response: CShoppingCart_GetContents_Response;
  CShoppingCart_Item: CShoppingCart_Item;
  CShoppingCart_LoyaltyRewardItem: CShoppingCart_LoyaltyRewardItem;
  CShoppingCart_MicroTxnAsset: CShoppingCart_MicroTxnAsset;
  CShoppingCart_ModifyLineItem_Request: CShoppingCart_ModifyLineItem_Request;
  CShoppingCart_ModifyLineItem_Response: CShoppingCart_ModifyLineItem_Response;
  CShoppingCart_PackageItem: CShoppingCart_PackageItem;
  CShoppingCart_Potentials: CShoppingCart_Potentials;
  CShoppingCart_RelationShip: CShoppingCart_RelationShip;
  CShoppingCart_RemoveLineItems_Request: CShoppingCart_RemoveLineItems_Request;
  CShoppingCart_RemoveLineItems_Response: CShoppingCart_RemoveLineItems_Response;
  CShoppingCart_UpdatePackageQuantity_Request: CShoppingCart_UpdatePackageQuantity_Request;
  CShoppingCart_UpdatePackageQuantity_Response: CShoppingCart_UpdatePackageQuantity_Response;
  CShoppingCart_WalletCreditItem: CShoppingCart_WalletCreditItem;
  CSimpleGameSummary: CSimpleGameSummary;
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
  CSteamAwards_GetNominationRecommendations_Request: CSteamAwards_GetNominationRecommendations_Request;
  CSteamAwards_GetNominationRecommendations_Response: CSteamAwards_GetNominationRecommendations_Response;
  CSteamAwards_GetNominationRecommendations_Response_PlayedApps: CSteamAwards_GetNominationRecommendations_Response_PlayedApps;
  CSteamAwards_GetNominationRecommendations_Response_SuggestedApp: CSteamAwards_GetNominationRecommendations_Response_SuggestedApp;
  CSteamAwards_GetNominationRecommendations_Response_SuggestedEvent: CSteamAwards_GetNominationRecommendations_Response_SuggestedEvent;
  CSteamAwards_GetNominationShareLink_Request: CSteamAwards_GetNominationShareLink_Request;
  CSteamAwards_GetNominationShareLink_Response: CSteamAwards_GetNominationShareLink_Response;
  CSteamAwards_GetOtherUserNominations_Request: CSteamAwards_GetOtherUserNominations_Request;
  CSteamAwards_GetUserNominations_Request: CSteamAwards_GetUserNominations_Request;
  CSteamAwards_GetUserNominations_Response: CSteamAwards_GetUserNominations_Response;
  CSteamAwards_Nominate_Request: CSteamAwards_Nominate_Request;
  CSteamAwards_Nominate_Response: CSteamAwards_Nominate_Response;
  CSteamAwardsNomination: CSteamAwardsNomination;
  CSteamCharts_GetBestOfYearPages_Request: CSteamCharts_GetBestOfYearPages_Request;
  CSteamCharts_GetBestOfYearPages_Response: CSteamCharts_GetBestOfYearPages_Response;
  CSteamCharts_GetBestOfYearPages_Response_BestOfYearPage: CSteamCharts_GetBestOfYearPages_Response_BestOfYearPage;
  CSteamCharts_GetGamesByConcurrentPlayers_Request: CSteamCharts_GetGamesByConcurrentPlayers_Request;
  CSteamCharts_GetGamesByConcurrentPlayers_Response: CSteamCharts_GetGamesByConcurrentPlayers_Response;
  CSteamCharts_GetGamesByConcurrentPlayers_Response_MostPlayedRank: CSteamCharts_GetGamesByConcurrentPlayers_Response_MostPlayedRank;
  CSteamCharts_GetMonthTopAppReleases_Request: CSteamCharts_GetMonthTopAppReleases_Request;
  CSteamCharts_GetMonthTopAppReleases_Response: CSteamCharts_GetMonthTopAppReleases_Response;
  CSteamCharts_GetMostPlayedGames_Request: CSteamCharts_GetMostPlayedGames_Request;
  CSteamCharts_GetMostPlayedGames_Response: CSteamCharts_GetMostPlayedGames_Response;
  CSteamCharts_GetMostPlayedGames_Response_MostPlayedRank: CSteamCharts_GetMostPlayedGames_Response_MostPlayedRank;
  CSteamCharts_GetMostPlayedSteamDeckGames_Request: CSteamCharts_GetMostPlayedSteamDeckGames_Request;
  CSteamCharts_GetMostPlayedSteamDeckGames_Response: CSteamCharts_GetMostPlayedSteamDeckGames_Response;
  CSteamCharts_GetMostPlayedSteamDeckGames_Response_MostPlayedRank: CSteamCharts_GetMostPlayedSteamDeckGames_Response_MostPlayedRank;
  CSteamCharts_GetTopReleasesPages_Request: CSteamCharts_GetTopReleasesPages_Request;
  CSteamCharts_GetTopReleasesPages_Response: CSteamCharts_GetTopReleasesPages_Response;
  CSteamCharts_GetTopReleasesPages_Response_TopReleasesPage: CSteamCharts_GetTopReleasesPages_Response_TopReleasesPage;
  CSteamCharts_GetYearTopAppReleases_Request: CSteamCharts_GetYearTopAppReleases_Request;
  CSteamCharts_GetYearTopAppReleases_Response: CSteamCharts_GetYearTopAppReleases_Response;
  CSteamCharts_GetYearTopAppReleases_Response_TopApps: CSteamCharts_GetYearTopAppReleases_Response_TopApps;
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
  CSteamInputService_GetDongles_Response_Dongle: CSteamInputService_GetDongles_Response_Dongle;
  CSteamInputService_GetTritonPairingInfo_Request: CSteamInputService_GetTritonPairingInfo_Request;
  CSteamInputService_GetTritonPairingInfo_Response: CSteamInputService_GetTritonPairingInfo_Response;
  CSteamInputService_GetTritonPairingInfo_Response_Slot: CSteamInputService_GetTritonPairingInfo_Response_Slot;
  CSteamInputService_GyroAccelerometerChanged_Notification: CSteamInputService_GyroAccelerometerChanged_Notification;
  CSteamInputService_GyroCalibration_Notification: CSteamInputService_GyroCalibration_Notification;
  CSteamInputService_GyroQuaternionChanged_Notification: CSteamInputService_GyroQuaternionChanged_Notification;
  CSteamInputService_GyroSoftwareCalibration_Request: CSteamInputService_GyroSoftwareCalibration_Request;
  CSteamInputService_GyroSoftwareCalibration_Response: CSteamInputService_GyroSoftwareCalibration_Response;
  CSteamInputService_GyroSpeedChanged_Notification: CSteamInputService_GyroSpeedChanged_Notification;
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
  CSteamItemRewardDefinition: CSteamItemRewardDefinition;
  CSteamML_Debug_Response: CSteamML_Debug_Response;
  CSteamML_Debug_Response_CModelTable: CSteamML_Debug_Response_CModelTable;
  CSteamML_Debug_Response_CModelTable_CSchemaTable: CSteamML_Debug_Response_CModelTable_CSchemaTable;
  CSteamML_Debug_Response_CModelTable_CSchemaTable_CTableEntry: CSteamML_Debug_Response_CModelTable_CSchemaTable_CTableEntry;
  CSteamML_GetLogContents_Request: CSteamML_GetLogContents_Request;
  CSteamML_GetLogContents_Response: CSteamML_GetLogContents_Response;
  CSteamML_Inference_Response: CSteamML_Inference_Response;
  CSteamML_Inference_Response_CTrustPrediction: CSteamML_Inference_Response_CTrustPrediction;
  CSteamML_Inference_Response_CTrustPrediction_Prediction: CSteamML_Inference_Response_CTrustPrediction_Prediction;
  CSteamMLAdmin_CreateProblem_Request: CSteamMLAdmin_CreateProblem_Request;
  CSteamMLAdmin_CreateProblem_Response: CSteamMLAdmin_CreateProblem_Response;
  CSteamMLAdmin_DeleteProblem_Request: CSteamMLAdmin_DeleteProblem_Request;
  CSteamMLAdmin_DeleteProblem_Response: CSteamMLAdmin_DeleteProblem_Response;
  CSteamMLAdmin_GetProblemList_Request: CSteamMLAdmin_GetProblemList_Request;
  CSteamMLAdmin_GetProblemList_Response: CSteamMLAdmin_GetProblemList_Response;
  CSteamMLAdmin_GetSchemaDetails_Request: CSteamMLAdmin_GetSchemaDetails_Request;
  CSteamMLAdmin_GetSchemaDetails_Response: CSteamMLAdmin_GetSchemaDetails_Response;
  CSteamMLAdmin_GetSchemaList_Request: CSteamMLAdmin_GetSchemaList_Request;
  CSteamMLAdmin_GetSchemaList_Response: CSteamMLAdmin_GetSchemaList_Response;
  CSteamMLAdmin_ReadProblem_Request: CSteamMLAdmin_ReadProblem_Request;
  CSteamMLAdmin_ReadProblem_Response: CSteamMLAdmin_ReadProblem_Response;
  CSteamMLAdmin_ReloadSchemaStatus_Request: CSteamMLAdmin_ReloadSchemaStatus_Request;
  CSteamMLAdmin_ReloadSchemaStatus_Response: CSteamMLAdmin_ReloadSchemaStatus_Response;
  CSteamMLAdmin_UpdateProblem_Request: CSteamMLAdmin_UpdateProblem_Request;
  CSteamMLAdmin_UpdateProblem_Response: CSteamMLAdmin_UpdateProblem_Response;
  CSteamMLLog: CSteamMLLog;
  CSteamMLLogLine: CSteamMLLogLine;
  CSteamMLProblemMsg: CSteamMLProblemMsg;
  CSteamMLSchemaDetailsMsg: CSteamMLSchemaDetailsMsg;
  CSteamNotification_GetPreferences_Request: CSteamNotification_GetPreferences_Request;
  CSteamNotification_GetPreferences_Response: CSteamNotification_GetPreferences_Response;
  CSteamNotification_GetSteamNotifications_Request: CSteamNotification_GetSteamNotifications_Request;
  CSteamNotification_GetSteamNotifications_Response: CSteamNotification_GetSteamNotifications_Response;
  CSteamNotification_HideNotification_Notification: CSteamNotification_HideNotification_Notification;
  CSteamNotification_MarkNotificationsRead_Notification: CSteamNotification_MarkNotificationsRead_Notification;
  CSteamNotification_MarkNotificationsViewed_Notification: CSteamNotification_MarkNotificationsViewed_Notification;
  CSteamNotification_NotificationsReceived_Notification: CSteamNotification_NotificationsReceived_Notification;
  CSteamNotification_PreferencesUpdated_Notification: CSteamNotification_PreferencesUpdated_Notification;
  CSteamNotification_SetPreferences_Request: CSteamNotification_SetPreferences_Request;
  CSteamNotification_SetPreferences_Response: CSteamNotification_SetPreferences_Response;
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
  CSteamTV_GetBroadcastChannelBroadcasters_Response_Broadcaster: CSteamTV_GetBroadcastChannelBroadcasters_Response_Broadcaster;
  CSteamTV_GetBroadcastChannelClips_Request: CSteamTV_GetBroadcastChannelClips_Request;
  CSteamTV_GetBroadcastChannelClips_Response: CSteamTV_GetBroadcastChannelClips_Response;
  CSteamTV_GetBroadcastChannelID_Request: CSteamTV_GetBroadcastChannelID_Request;
  CSteamTV_GetBroadcastChannelID_Response: CSteamTV_GetBroadcastChannelID_Response;
  CSteamTV_GetBroadcastChannelImages_Request: CSteamTV_GetBroadcastChannelImages_Request;
  CSteamTV_GetBroadcastChannelImages_Response: CSteamTV_GetBroadcastChannelImages_Response;
  CSteamTV_GetBroadcastChannelImages_Response_Images: CSteamTV_GetBroadcastChannelImages_Response_Images;
  CSteamTV_GetBroadcastChannelInteraction_Request: CSteamTV_GetBroadcastChannelInteraction_Request;
  CSteamTV_GetBroadcastChannelInteraction_Response: CSteamTV_GetBroadcastChannelInteraction_Response;
  CSteamTV_GetBroadcastChannelLinks_Request: CSteamTV_GetBroadcastChannelLinks_Request;
  CSteamTV_GetBroadcastChannelLinks_Response: CSteamTV_GetBroadcastChannelLinks_Response;
  CSteamTV_GetBroadcastChannelLinks_Response_Links: CSteamTV_GetBroadcastChannelLinks_Response_Links;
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
  CSteamTV_SetBroadcastChannelLinkRegions_Request_Links: CSteamTV_SetBroadcastChannelLinkRegions_Request_Links;
  CSteamTV_SetBroadcastChannelLinkRegions_Response: CSteamTV_SetBroadcastChannelLinkRegions_Response;
  CSteamTV_SetBroadcastChannelProfile_Request: CSteamTV_SetBroadcastChannelProfile_Request;
  CSteamTV_SetBroadcastChannelProfile_Response: CSteamTV_SetBroadcastChannelProfile_Response;
  CSteamTV_SetSteamTVUserSettings_Request: CSteamTV_SetSteamTVUserSettings_Request;
  CSteamTV_SetSteamTVUserSettings_Response: CSteamTV_SetSteamTVUserSettings_Response;
  CSteamTV_SubscribeBroadcastChannel_Request: CSteamTV_SubscribeBroadcastChannel_Request;
  CSteamTV_SubscribeBroadcastChannel_Response: CSteamTV_SubscribeBroadcastChannel_Response;
  CSteamVR_AudioSettings_ChangeSettings_Request: CSteamVR_AudioSettings_ChangeSettings_Request;
  CSteamVR_AudioSettings_RegisterForSettings_Request: CSteamVR_AudioSettings_RegisterForSettings_Request;
  CSteamVR_AudioSettings_Settings: CSteamVR_AudioSettings_Settings;
  CSteamVR_AudioSettings_Settings_Channel: CSteamVR_AudioSettings_Settings_Channel;
  CSteamVR_AudioSettings_SettingsChanged_Notification: CSteamVR_AudioSettings_SettingsChanged_Notification;
  CSteamVR_ControllerPairing_Controller: CSteamVR_ControllerPairing_Controller;
  CSteamVR_ControllerPairing_Request: CSteamVR_ControllerPairing_Request;
  CSteamVR_ControllerPairing_Request_DisconnectAllControllers: CSteamVR_ControllerPairing_Request_DisconnectAllControllers;
  CSteamVR_ControllerPairing_Request_DisconnectController: CSteamVR_ControllerPairing_Request_DisconnectController;
  CSteamVR_ControllerPairing_Request_IdentifyController: CSteamVR_ControllerPairing_Request_IdentifyController;
  CSteamVR_ControllerPairing_Request_StartPairing: CSteamVR_ControllerPairing_Request_StartPairing;
  CSteamVR_ControllerPairing_Request_StopPairing: CSteamVR_ControllerPairing_Request_StopPairing;
  CSteamVR_ControllerPairing_Request_UnpairAllControllers: CSteamVR_ControllerPairing_Request_UnpairAllControllers;
  CSteamVR_ControllerPairing_Request_UnpairController: CSteamVR_ControllerPairing_Request_UnpairController;
  CSteamVR_ControllerPairing_Request_UnpairDisconnectedControllers: CSteamVR_ControllerPairing_Request_UnpairDisconnectedControllers;
  CSteamVR_ControllerPairing_Request_Update: CSteamVR_ControllerPairing_Request_Update;
  CSteamVR_ControllerPairing_State_Message: CSteamVR_ControllerPairing_State_Message;
  CSteamVR_ControllerUpdate_Controller: CSteamVR_ControllerUpdate_Controller;
  CSteamVR_ControllerUpdate_Request: CSteamVR_ControllerUpdate_Request;
  CSteamVR_ControllerUpdate_Request_IdentifyController: CSteamVR_ControllerUpdate_Request_IdentifyController;
  CSteamVR_ControllerUpdate_Request_StartUpdate: CSteamVR_ControllerUpdate_Request_StartUpdate;
  CSteamVR_ControllerUpdate_Request_UpdateState: CSteamVR_ControllerUpdate_Request_UpdateState;
  CSteamVR_ControllerUpdate_State_Message: CSteamVR_ControllerUpdate_State_Message;
  CSteamVR_GuidedTour_StartPlayspaceSetup: CSteamVR_GuidedTour_StartPlayspaceSetup;
  CSteamVR_Header: CSteamVR_Header;
  CSteamVR_LinkInfo: CSteamVR_LinkInfo;
  CSteamVR_MultiLinkStatusUpdate_Message: CSteamVR_MultiLinkStatusUpdate_Message;
  CSteamVR_OverlayInputFocusChanged_Message: CSteamVR_OverlayInputFocusChanged_Message;
  CSteamVR_PushOverlayInputFocus_Message: CSteamVR_PushOverlayInputFocus_Message;
  CSteamVR_Settings_SetValue_Request: CSteamVR_Settings_SetValue_Request;
  CSteamVR_VoiceChat_Active_Notification: CSteamVR_VoiceChat_Active_Notification;
  CSteamVR_VoiceChat_ConfigureVideo_Request: CSteamVR_VoiceChat_ConfigureVideo_Request;
  CSteamVR_VoiceChat_ConfigureVideo_Response: CSteamVR_VoiceChat_ConfigureVideo_Response;
  CSteamVR_VoiceChat_ExitRoomChat_Request: CSteamVR_VoiceChat_ExitRoomChat_Request;
  CSteamVR_VoiceChat_ExitRoomChat_Response: CSteamVR_VoiceChat_ExitRoomChat_Response;
  CSteamVR_VoiceChat_GetAvatarUrl_Request: CSteamVR_VoiceChat_GetAvatarUrl_Request;
  CSteamVR_VoiceChat_GetAvatarUrl_Response: CSteamVR_VoiceChat_GetAvatarUrl_Response;
  CSteamVR_VoiceChat_GroupName_Notification: CSteamVR_VoiceChat_GroupName_Notification;
  CSteamVR_VoiceChat_Inactive_Notification: CSteamVR_VoiceChat_Inactive_Notification;
  CSteamVR_VoiceChat_InitiateRoomChat_Request: CSteamVR_VoiceChat_InitiateRoomChat_Request;
  CSteamVR_VoiceChat_InitiateRoomChat_Response: CSteamVR_VoiceChat_InitiateRoomChat_Response;
  CSteamVR_VoiceChat_NewGroupChatMsgAdded_Notification: CSteamVR_VoiceChat_NewGroupChatMsgAdded_Notification;
  CSteamVR_VoiceChat_PerUserGainValue_Notification: CSteamVR_VoiceChat_PerUserGainValue_Notification;
  CSteamVR_VoiceChat_PerUserVoiceStatus_Notification: CSteamVR_VoiceChat_PerUserVoiceStatus_Notification;
  CSteamVR_VoiceChat_Ready_Notification: CSteamVR_VoiceChat_Ready_Notification;
  CSteamVR_VoiceChat_SendGroupChatMessage_Request: CSteamVR_VoiceChat_SendGroupChatMessage_Request;
  CSteamVR_VoiceChat_SendGroupChatMessage_Response: CSteamVR_VoiceChat_SendGroupChatMessage_Response;
  CSteamVR_VoiceChat_SetDefaultSession_Notification: CSteamVR_VoiceChat_SetDefaultSession_Notification;
  CSteamVR_VoiceChat_SetPerUserMuting_Request: CSteamVR_VoiceChat_SetPerUserMuting_Request;
  CSteamVR_VoiceChat_SetPerUserMuting_Response: CSteamVR_VoiceChat_SetPerUserMuting_Response;
  CSteamVR_VoiceChat_SetPerUserVideo_Request: CSteamVR_VoiceChat_SetPerUserVideo_Request;
  CSteamVR_VoiceChat_SetPerUserVideo_Response: CSteamVR_VoiceChat_SetPerUserVideo_Response;
  CSteamVR_VRGamepadUI_Message: CSteamVR_VRGamepadUI_Message;
  CSteamVR_WebRTC_Active_Notification: CSteamVR_WebRTC_Active_Notification;
  CSteamVR_WebRTC_CloseDataChannel_Request: CSteamVR_WebRTC_CloseDataChannel_Request;
  CSteamVR_WebRTC_CloseDataChannel_Response: CSteamVR_WebRTC_CloseDataChannel_Response;
  CSteamVR_WebRTC_CreateDataChannel_Request: CSteamVR_WebRTC_CreateDataChannel_Request;
  CSteamVR_WebRTC_CreateDataChannel_Response: CSteamVR_WebRTC_CreateDataChannel_Response;
  CSteamVR_WebRTC_DataChannel_Close_Notification: CSteamVR_WebRTC_DataChannel_Close_Notification;
  CSteamVR_WebRTC_DataChannel_Error_Notification: CSteamVR_WebRTC_DataChannel_Error_Notification;
  CSteamVR_WebRTC_DataChannel_Message_Notification: CSteamVR_WebRTC_DataChannel_Message_Notification;
  CSteamVR_WebRTC_DataChannel_Open_Notification: CSteamVR_WebRTC_DataChannel_Open_Notification;
  CSteamVR_WebRTC_Inactive_Notification: CSteamVR_WebRTC_Inactive_Notification;
  CSteamVR_WebRTC_OnDataChannel_Notification: CSteamVR_WebRTC_OnDataChannel_Notification;
  CSteamVRPathRecord: CSteamVRPathRecord;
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
  CStore_GetLocalizedNameForTags_Response_Tag: CStore_GetLocalizedNameForTags_Response_Tag;
  CStore_GetMostPopularTags_Request: CStore_GetMostPopularTags_Request;
  CStore_GetMostPopularTags_Response: CStore_GetMostPopularTags_Response;
  CStore_GetMostPopularTags_Response_Tag: CStore_GetMostPopularTags_Response_Tag;
  CStore_GetRecommendedTagsForUser_Request: CStore_GetRecommendedTagsForUser_Request;
  CStore_GetRecommendedTagsForUser_Response: CStore_GetRecommendedTagsForUser_Response;
  CStore_GetRecommendedTagsForUser_Response_Tag: CStore_GetRecommendedTagsForUser_Response_Tag;
  CStore_GetStorePreferences_Request: CStore_GetStorePreferences_Request;
  CStore_GetStorePreferences_Response: CStore_GetStorePreferences_Response;
  CStore_GetTagList_Request: CStore_GetTagList_Request;
  CStore_GetTagList_Response: CStore_GetTagList_Response;
  CStore_GetTagList_Response_Tag: CStore_GetTagList_Response_Tag;
  CStore_GetTrendingAppsAmongFriends_Request: CStore_GetTrendingAppsAmongFriends_Request;
  CStore_GetTrendingAppsAmongFriends_Response: CStore_GetTrendingAppsAmongFriends_Response;
  CStore_GetTrendingAppsAmongFriends_Response_TrendingAppData: CStore_GetTrendingAppsAmongFriends_Response_TrendingAppData;
  CStore_GetUserGameInterestState_Request: CStore_GetUserGameInterestState_Request;
  CStore_GetUserGameInterestState_Response: CStore_GetUserGameInterestState_Response;
  CStore_GetUserGameInterestState_Response_InQueue: CStore_GetUserGameInterestState_Response_InQueue;
  CStore_GetUserVotes_Request: CStore_GetUserVotes_Request;
  CStore_GetUserVotes_Response: CStore_GetUserVotes_Response;
  CStore_GetVoteDefinitions_Request: CStore_GetVoteDefinitions_Request;
  CStore_GetVoteDefinitions_Response: CStore_GetVoteDefinitions_Response;
  CStore_GetWishlistDemoEmailStatus_Request: CStore_GetWishlistDemoEmailStatus_Request;
  CStore_GetWishlistDemoEmailStatus_Response: CStore_GetWishlistDemoEmailStatus_Response;
  CStore_MigratePartnerLinkTracking_Notification: CStore_MigratePartnerLinkTracking_Notification;
  CStore_PurchaseReceiptInfo: CStore_PurchaseReceiptInfo;
  CStore_PurchaseReceiptInfo_LineItem: CStore_PurchaseReceiptInfo_LineItem;
  CStore_QueueWishlistDemoEmailToFire_Request: CStore_QueueWishlistDemoEmailToFire_Request;
  CStore_QueueWishlistDemoEmailToFire_Response: CStore_QueueWishlistDemoEmailToFire_Response;
  CStore_RegisterCDKey_Request: CStore_RegisterCDKey_Request;
  CStore_RegisterCDKey_Response: CStore_RegisterCDKey_Response;
  CStore_ReloadAllReservationPositionMessages_Notification: CStore_ReloadAllReservationPositionMessages_Notification;
  CStore_ReportApp_Request: CStore_ReportApp_Request;
  CStore_ReportApp_Response: CStore_ReportApp_Response;
  CStore_SetReservationPositionMessage_Request: CStore_SetReservationPositionMessage_Request;
  CStore_SetReservationPositionMessage_Response: CStore_SetReservationPositionMessage_Response;
  CStore_SetVote_Request: CStore_SetVote_Request;
  CStore_SetVote_Response: CStore_SetVote_Response;
  CStore_SkipDiscoveryQueueItem_Request: CStore_SkipDiscoveryQueueItem_Request;
  CStore_SkipDiscoveryQueueItem_Response: CStore_SkipDiscoveryQueueItem_Response;
  CStore_StorePreferencesChanged_Notification: CStore_StorePreferencesChanged_Notification;
  CStore_UpdatePackageReservations_Request: CStore_UpdatePackageReservations_Request;
  CStore_UpdatePackageReservations_Response: CStore_UpdatePackageReservations_Response;
  CStore_UserPreferences: CStore_UserPreferences;
  CStore_UserTagPreferences: CStore_UserTagPreferences;
  CStore_UserTagPreferences_Tag: CStore_UserTagPreferences_Tag;
  CStore_VoteDefinition: CStore_VoteDefinition;
  CStore_VoteDefinition_AppDefinition: CStore_VoteDefinition_AppDefinition;
  CStore_VoteDefinition_GroupDefinition: CStore_VoteDefinition_GroupDefinition;
  CStore_VoteDefinition_Localization: CStore_VoteDefinition_Localization;
  CStoreAppSimilarity_IdentifyClustersFromPlaytime_Request: CStoreAppSimilarity_IdentifyClustersFromPlaytime_Request;
  CStoreAppSimilarity_IdentifyClustersFromPlaytime_Response: CStoreAppSimilarity_IdentifyClustersFromPlaytime_Response;
  CStoreAppSimilarity_IdentifyClustersFromPlaytime_Response_Cluster: CStoreAppSimilarity_IdentifyClustersFromPlaytime_Response_Cluster;
  CStoreAppSimilarity_PrioritizeAppsForUser_Request: CStoreAppSimilarity_PrioritizeAppsForUser_Request;
  CStoreAppSimilarity_PrioritizeAppsForUser_Response: CStoreAppSimilarity_PrioritizeAppsForUser_Response;
  CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem: CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem;
  CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem_MatchDebugInfo: CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem_MatchDebugInfo;
  CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem_PopularityDebugInfo: CStoreAppSimilarity_PrioritizeAppsForUser_Response_ResultItem_PopularityDebugInfo;
  CStoreBrowse_GetContentHubConfig_Request: CStoreBrowse_GetContentHubConfig_Request;
  CStoreBrowse_GetContentHubConfig_Response: CStoreBrowse_GetContentHubConfig_Response;
  CStoreBrowse_GetContentHubConfig_Response_ContentHubConfig: CStoreBrowse_GetContentHubConfig_Response_ContentHubConfig;
  CStoreBrowse_GetDLCForApps_Request: CStoreBrowse_GetDLCForApps_Request;
  CStoreBrowse_GetDLCForApps_Response: CStoreBrowse_GetDLCForApps_Response;
  CStoreBrowse_GetDLCForApps_Response_DLCData: CStoreBrowse_GetDLCForApps_Response_DLCData;
  CStoreBrowse_GetDLCForApps_Response_PlaytimeForApp: CStoreBrowse_GetDLCForApps_Response_PlaytimeForApp;
  CStoreBrowse_GetDLCForAppsSolr_Request: CStoreBrowse_GetDLCForAppsSolr_Request;
  CStoreBrowse_GetDLCForAppsSolr_Response: CStoreBrowse_GetDLCForAppsSolr_Response;
  CStoreBrowse_GetDLCForAppsSolr_Response_DLCList: CStoreBrowse_GetDLCForAppsSolr_Response_DLCList;
  CStoreBrowse_GetHardwareItems_Request: CStoreBrowse_GetHardwareItems_Request;
  CStoreBrowse_GetHardwareItems_Response: CStoreBrowse_GetHardwareItems_Response;
  CStoreBrowse_GetItems_Request: CStoreBrowse_GetItems_Request;
  CStoreBrowse_GetItems_Response: CStoreBrowse_GetItems_Response;
  CStoreBrowse_GetPriceStops_Request: CStoreBrowse_GetPriceStops_Request;
  CStoreBrowse_GetPriceStops_Response: CStoreBrowse_GetPriceStops_Response;
  CStoreBrowse_GetPriceStops_Response_PriceStop: CStoreBrowse_GetPriceStops_Response_PriceStop;
  CStoreBrowse_GetStoreCategories_Request: CStoreBrowse_GetStoreCategories_Request;
  CStoreBrowse_GetStoreCategories_Response: CStoreBrowse_GetStoreCategories_Response;
  CStoreBrowse_GetStoreCategories_Response_Category: CStoreBrowse_GetStoreCategories_Response_Category;
  CStoreCatalog_GetDevPageAllAppsLinked_Request: CStoreCatalog_GetDevPageAllAppsLinked_Request;
  CStoreCatalog_GetDevPageAllAppsLinked_Response: CStoreCatalog_GetDevPageAllAppsLinked_Response;
  CStoreCatalog_GetDevPageLinks_Request: CStoreCatalog_GetDevPageLinks_Request;
  CStoreCatalog_GetDevPageLinks_Response: CStoreCatalog_GetDevPageLinks_Response;
  CStoreCatalog_GetDevPageListApps_Request: CStoreCatalog_GetDevPageListApps_Request;
  CStoreCatalog_GetDevPageListApps_Response: CStoreCatalog_GetDevPageListApps_Response;
  CStoreCatalog_GetDevPageListApps_Response_ListApp: CStoreCatalog_GetDevPageListApps_Response_ListApp;
  CStoreCatalog_GetDevPagesForPartner_Request: CStoreCatalog_GetDevPagesForPartner_Request;
  CStoreCatalog_GetDevPagesForPartner_Response: CStoreCatalog_GetDevPagesForPartner_Response;
  CStoreCatalog_GetDevPagesForPartner_Response_CDevPageInfo: CStoreCatalog_GetDevPagesForPartner_Response_CDevPageInfo;
  CStoreCatalog_SetDevPageLink_Request: CStoreCatalog_SetDevPageLink_Request;
  CStoreCatalog_SetDevPageLink_Response: CStoreCatalog_SetDevPageLink_Response;
  CStoreCuration_GetListDetails_Request: CStoreCuration_GetListDetails_Request;
  CStoreCuration_GetListDetails_Response: CStoreCuration_GetListDetails_Response;
  CStoreCuration_GetLists_Request: CStoreCuration_GetLists_Request;
  CStoreCuration_GetLists_Response: CStoreCuration_GetLists_Response;
  CStoreCuration_ListDetails: CStoreCuration_ListDetails;
  CStoreCuration_ListDetails_ListItem: CStoreCuration_ListDetails_ListItem;
  CStoreCuration_RecommendedApp: CStoreCuration_RecommendedApp;
  CStoreDiscoveryQueueSettings: CStoreDiscoveryQueueSettings;
  CStoreMarketing_GetFrontPageConfig_Request: CStoreMarketing_GetFrontPageConfig_Request;
  CStoreMarketing_GetFrontPageConfig_Response: CStoreMarketing_GetFrontPageConfig_Response;
  CStoreMarketing_GetItemsToFeature_Request: CStoreMarketing_GetItemsToFeature_Request;
  CStoreMarketing_GetItemsToFeature_Request_SpotlightFilter: CStoreMarketing_GetItemsToFeature_Request_SpotlightFilter;
  CStoreMarketing_GetItemsToFeature_Response: CStoreMarketing_GetItemsToFeature_Response;
  CStoreMarketing_GetItemsToFeature_Response_Spotlight: CStoreMarketing_GetItemsToFeature_Response_Spotlight;
  CStorePageCluster: CStorePageCluster;
  CStorePageCluster_Asset: CStorePageCluster_Asset;
  CStorePageCluster_CapsuleList: CStorePageCluster_CapsuleList;
  CStorePageCluster_Field: CStorePageCluster_Field;
  CStorePageFilter: CStorePageFilter;
  CStorePageFilter_ContentHubFilter: CStorePageFilter_ContentHubFilter;
  CStorePageFilter_ContentHubFilter_OptInInfo: CStorePageFilter_ContentHubFilter_OptInInfo;
  CStorePageFilter_SalePageFilter: CStorePageFilter_SalePageFilter;
  CStorePageFilter_StoreFilter: CStorePageFilter_StoreFilter;
  CStorePreferences_GetIgnoreList_Request: CStorePreferences_GetIgnoreList_Request;
  CStorePreferences_GetIgnoreList_Response: CStorePreferences_GetIgnoreList_Response;
  CStorePreferences_GetIgnoreList_Response_IgnoreListEntry: CStorePreferences_GetIgnoreList_Response_IgnoreListEntry;
  CStoreQuery_GetItemByUserCombinedTagsPriority_Request: CStoreQuery_GetItemByUserCombinedTagsPriority_Request;
  CStoreQuery_GetItemByUserCombinedTagsPriority_Response: CStoreQuery_GetItemByUserCombinedTagsPriority_Response;
  CStoreQuery_GetItemsByUserRecommendedTags_Request: CStoreQuery_GetItemsByUserRecommendedTags_Request;
  CStoreQuery_GetItemsByUserRecommendedTags_Request_RecommendedTag: CStoreQuery_GetItemsByUserRecommendedTags_Request_RecommendedTag;
  CStoreQuery_GetItemsByUserRecommendedTags_Request_Section: CStoreQuery_GetItemsByUserRecommendedTags_Request_Section;
  CStoreQuery_GetItemsByUserRecommendedTags_Response: CStoreQuery_GetItemsByUserRecommendedTags_Response;
  CStoreQuery_GetItemsByUserRecommendedTags_Response_Section: CStoreQuery_GetItemsByUserRecommendedTags_Response_Section;
  CStoreQuery_GetSaleBrowserItems_Request: CStoreQuery_GetSaleBrowserItems_Request;
  CStoreQuery_GetSaleBrowserItems_Response: CStoreQuery_GetSaleBrowserItems_Response;
  CStoreQuery_GetSaleBrowserItems_Response_FacetField: CStoreQuery_GetSaleBrowserItems_Response_FacetField;
  CStoreQuery_GetSaleBrowserItems_Response_FacetValue: CStoreQuery_GetSaleBrowserItems_Response_FacetValue;
  CStoreQuery_MoreLikeThis_Request: CStoreQuery_MoreLikeThis_Request;
  CStoreQuery_MoreLikeThis_Request_MoreLikeThisOptions: CStoreQuery_MoreLikeThis_Request_MoreLikeThisOptions;
  CStoreQuery_MoreLikeThis_Response: CStoreQuery_MoreLikeThis_Response;
  CStoreQuery_Query_Request: CStoreQuery_Query_Request;
  CStoreQuery_Query_Response: CStoreQuery_Query_Response;
  CStoreQuery_SearchSuggestions_Request: CStoreQuery_SearchSuggestions_Request;
  CStoreQuery_SearchSuggestions_Response: CStoreQuery_SearchSuggestions_Response;
  CStoreQueryFilters: CStoreQueryFilters;
  CStoreQueryFilters_CategoryFilter: CStoreQueryFilters_CategoryFilter;
  CStoreQueryFilters_CompatibilityFilter: CStoreQueryFilters_CompatibilityFilter;
  CStoreQueryFilters_DiscountedDatesFilter: CStoreQueryFilters_DiscountedDatesFilter;
  CStoreQueryFilters_PlatformFilter: CStoreQueryFilters_PlatformFilter;
  CStoreQueryFilters_PredefinedFilter: CStoreQueryFilters_PredefinedFilter;
  CStoreQueryFilters_PriceFilters: CStoreQueryFilters_PriceFilters;
  CStoreQueryFilters_ReleaseDateFilter: CStoreQueryFilters_ReleaseDateFilter;
  CStoreQueryFilters_ReviewScoreFilter: CStoreQueryFilters_ReviewScoreFilter;
  CStoreQueryFilters_TagFilter: CStoreQueryFilters_TagFilter;
  CStoreQueryFilters_TypeFilters: CStoreQueryFilters_TypeFilters;
  CStoreQueryParams: CStoreQueryParams;
  CStoreQueryPerResultMetadata: CStoreQueryPerResultMetadata;
  CStoreQueryResultMetadata: CStoreQueryResultMetadata;
  CStoreRecommendations_GetLiveSales_Request: CStoreRecommendations_GetLiveSales_Request;
  CStoreRecommendations_GetLiveSales_Response: CStoreRecommendations_GetLiveSales_Response;
  CStoreRecommendations_GetLiveSales_Response_Sale: CStoreRecommendations_GetLiveSales_Response_Sale;
  CStoreRecommendations_GetPackagePurchaseRecommendations_Request: CStoreRecommendations_GetPackagePurchaseRecommendations_Request;
  CStoreRecommendations_GetPackagePurchaseRecommendations_Response: CStoreRecommendations_GetPackagePurchaseRecommendations_Response;
  CStoreRecommendations_GetPackagePurchaseRecommendations_Response_Recommendation: CStoreRecommendations_GetPackagePurchaseRecommendations_Response_Recommendation;
  CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Request: CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Request;
  CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response: CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response;
  CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response_Recommendation: CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response_Recommendation;
  CStoreTopSellers_GetCountryList_Request: CStoreTopSellers_GetCountryList_Request;
  CStoreTopSellers_GetCountryList_Response: CStoreTopSellers_GetCountryList_Response;
  CStoreTopSellers_GetCountryList_Response_Country: CStoreTopSellers_GetCountryList_Response_Country;
  CStoreTopSellers_GetWeeklyTopSellers_Request: CStoreTopSellers_GetWeeklyTopSellers_Request;
  CStoreTopSellers_GetWeeklyTopSellers_Response: CStoreTopSellers_GetWeeklyTopSellers_Response;
  CStoreTopSellers_GetWeeklyTopSellers_Response_TopSellersRank: CStoreTopSellers_GetWeeklyTopSellers_Response_TopSellersRank;
  CStreamingClientCaps: CStreamingClientCaps;
  CStreamingClientConfig: CStreamingClientConfig;
  CStreamingServerConfig: CStreamingServerConfig;
  CStreamVideoLimit: CStreamVideoLimit;
  CStreamVideoMode: CStreamVideoMode;
  CSupportAgents_GetQuickText_Request: CSupportAgents_GetQuickText_Request;
  CSupportAgents_GetQuickText_Response: CSupportAgents_GetQuickText_Response;
  CSupportData_QuickText: CSupportData_QuickText;
  CSupportData_QuickTextContent: CSupportData_QuickTextContent;
  CSupportRefreshTokenAudit: CSupportRefreshTokenAudit;
  CSupportRefreshTokenDescription: CSupportRefreshTokenDescription;
  CSupportRefreshTokenDescription_TokenUsageEvent: CSupportRefreshTokenDescription_TokenUsageEvent;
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
  CTempCloud_DeleteFile_Request: CTempCloud_DeleteFile_Request;
  CTempCloud_DeleteFile_Response: CTempCloud_DeleteFile_Response;
  CTempCloud_RecordFileUploaded_Request: CTempCloud_RecordFileUploaded_Request;
  CTempCloud_RecordFileUploaded_Response: CTempCloud_RecordFileUploaded_Response;
  CTimelineEntry: CTimelineEntry;
  CTimelineTag: CTimelineTag;
  CTopAppNewRelease: CTopAppNewRelease;
  CTransportAuth_Authenticate_Request: CTransportAuth_Authenticate_Request;
  CTransportAuth_Authenticate_Response: CTransportAuth_Authenticate_Response;
  CTransportAuth_StartShutdown_Notification: CTransportAuth_StartShutdown_Notification;
  CTransportValidation_AddNumbers_Request: CTransportValidation_AddNumbers_Request;
  CTransportValidation_AddNumbers_Response: CTransportValidation_AddNumbers_Response;
  CTransportValidation_AppendToString_Request: CTransportValidation_AppendToString_Request;
  CTransportValidation_AppendToString_Response: CTransportValidation_AppendToString_Response;
  CTransportValidation_CountOrderedBytes_Request: CTransportValidation_CountOrderedBytes_Request;
  CTransportValidation_CountOrderedBytes_Response: CTransportValidation_CountOrderedBytes_Response;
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
  CUser_GetCachedFriendData_Request: CUser_GetCachedFriendData_Request;
  CUser_GetCachedFriendData_Response: CUser_GetCachedFriendData_Response;
  CUser_GetCachedFriendData_Response_Player: CUser_GetCachedFriendData_Response_Player;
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
  CUserAccount_GetAvailableValveDiscountPromotions_Response_ValveDiscountPromotionDetails: CUserAccount_GetAvailableValveDiscountPromotions_Response_ValveDiscountPromotionDetails;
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
  CUserGameActivity_Event: CUserGameActivity_Event;
  CUserGameActivity_GetActivity_Request: CUserGameActivity_GetActivity_Request;
  CUserGameActivity_GetActivity_Response: CUserGameActivity_GetActivity_Response;
  CUserGameNote: CUserGameNote;
  CUserGameNotes_DeleteNote_Request: CUserGameNotes_DeleteNote_Request;
  CUserGameNotes_DeleteNote_Response: CUserGameNotes_DeleteNote_Response;
  CUserGameNotes_GetGamesWithNotes_Request: CUserGameNotes_GetGamesWithNotes_Request;
  CUserGameNotes_GetGamesWithNotes_Response: CUserGameNotes_GetGamesWithNotes_Response;
  CUserGameNotes_GetGamesWithNotes_Response_GameWithNotes: CUserGameNotes_GetGamesWithNotes_Response_GameWithNotes;
  CUserGameNotes_GetNotesForGame_Request: CUserGameNotes_GetNotesForGame_Request;
  CUserGameNotes_GetNotesForGame_Response: CUserGameNotes_GetNotesForGame_Response;
  CUserGameNotes_SaveNote_Request: CUserGameNotes_SaveNote_Request;
  CUserGameNotes_SaveNote_Response: CUserGameNotes_SaveNote_Response;
  CUserInterface_CuratorData: CUserInterface_CuratorData;
  CUserInterface_NavData: CUserInterface_NavData;
  CUserNews_Event: CUserNews_Event;
  CUserNews_GetAppDetailsSpotlight_Request: CUserNews_GetAppDetailsSpotlight_Request;
  CUserNews_GetAppDetailsSpotlight_Response: CUserNews_GetAppDetailsSpotlight_Response;
  CUserNews_GetAppDetailsSpotlight_Response_FeaturedEvent: CUserNews_GetAppDetailsSpotlight_Response_FeaturedEvent;
  CUserNews_GetUserNews_Request: CUserNews_GetUserNews_Request;
  CUserNews_GetUserNews_Response: CUserNews_GetUserNews_Response;
  CUserNewsAchievementDisplayData: CUserNewsAchievementDisplayData;
  CUserNewsAchievementDisplayData_CAchievement: CUserNewsAchievementDisplayData_CAchievement;
  CUserPlaytimeStats: CUserPlaytimeStats;
  CUserPlaytimeSummaryStats: CUserPlaytimeSummaryStats;
  CUserReviews_BackfillSavedHardware_Request: CUserReviews_BackfillSavedHardware_Request;
  CUserReviews_BackfillSavedHardware_Response: CUserReviews_BackfillSavedHardware_Response;
  CUserReviews_CheckCanUserWriteReview_Request: CUserReviews_CheckCanUserWriteReview_Request;
  CUserReviews_CheckCanUserWriteReview_Response: CUserReviews_CheckCanUserWriteReview_Response;
  CUserReviews_GetFriendsRecommendedApp_Request: CUserReviews_GetFriendsRecommendedApp_Request;
  CUserReviews_GetFriendsRecommendedApp_Response: CUserReviews_GetFriendsRecommendedApp_Response;
  CUserReviews_GetIndividualRecommendations_Request: CUserReviews_GetIndividualRecommendations_Request;
  CUserReviews_GetIndividualRecommendations_Request_RecommendationRequest: CUserReviews_GetIndividualRecommendations_Request_RecommendationRequest;
  CUserReviews_GetIndividualRecommendations_Response: CUserReviews_GetIndividualRecommendations_Response;
  CUserReviews_Recommendation_LoyaltyReaction: CUserReviews_Recommendation_LoyaltyReaction;
  CUserReviews_Recommendation_Tag: CUserReviews_Recommendation_Tag;
  CUserReviews_Recommendation_Tag_Range: CUserReviews_Recommendation_Tag_Range;
  CUserReviews_Update_Request: CUserReviews_Update_Request;
  CUserReviews_Update_Response: CUserReviews_Update_Response;
  CUserStoreVisit_GetFrequentlyVisitedPages_Request: CUserStoreVisit_GetFrequentlyVisitedPages_Request;
  CUserStoreVisit_GetFrequentlyVisitedPages_Response: CUserStoreVisit_GetFrequentlyVisitedPages_Response;
  CUserStoreVisit_GetFrequentlyVisitedPages_Response_FrequentHubs: CUserStoreVisit_GetFrequentlyVisitedPages_Response_FrequentHubs;
  CUserStoreVisit_GetMostVisitedItemsOnStore_Request: CUserStoreVisit_GetMostVisitedItemsOnStore_Request;
  CUserStoreVisit_GetMostVisitedItemsOnStore_Response: CUserStoreVisit_GetMostVisitedItemsOnStore_Response;
  CUserStoreVisitData: CUserStoreVisitData;
  CUserStoreVisitData_RecentApps: CUserStoreVisitData_RecentApps;
  CUserTagStats: CUserTagStats;
  CUserTagStats_Tag: CUserTagStats_Tag;
  CUserYearInReviewStats: CUserYearInReviewStats;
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
  CVideo_GameRecordingSegmentUploadInfo_HTTPHeaders: CVideo_GameRecordingSegmentUploadInfo_HTTPHeaders;
  CVideo_GetVideoBookmarks_Request: CVideo_GetVideoBookmarks_Request;
  CVideo_GetVideoBookmarks_Response: CVideo_GetVideoBookmarks_Response;
  CVideo_SetVideoBookmark_Notification: CVideo_SetVideoBookmark_Notification;
  CVideo_UnlockedH264_Notification: CVideo_UnlockedH264_Notification;
  CVideoManagerClipID: CVideoManagerClipID;
  CVirtualItemRewardDefinition: CVirtualItemRewardDefinition;
  CVirtualMenuCreateDestroy: CVirtualMenuCreateDestroy;
  CVirtualMenuCreateDestroy_TouchMenuKey: CVirtualMenuCreateDestroy_TouchMenuKey;
  CVirtualMenuKey: CVirtualMenuKey;
  CVoiceChat_AllMembersStatus_Notification: CVoiceChat_AllMembersStatus_Notification;
  CVoiceChat_AnswerOneOnOneChat_Request: CVoiceChat_AnswerOneOnOneChat_Request;
  CVoiceChat_AnswerOneOnOneChat_Response: CVoiceChat_AnswerOneOnOneChat_Response;
  CVoiceChat_EndOneOnOneChat_Request: CVoiceChat_EndOneOnOneChat_Request;
  CVoiceChat_EndOneOnOneChat_Response: CVoiceChat_EndOneOnOneChat_Response;
  CVoiceChat_LeaveOneOnOneChat_Request: CVoiceChat_LeaveOneOnOneChat_Request;
  CVoiceChat_LeaveOneOnOneChat_Response: CVoiceChat_LeaveOneOnOneChat_Response;
  CVoiceChat_LeaveVoiceChat_Request: CVoiceChat_LeaveVoiceChat_Request;
  CVoiceChat_LeaveVoiceChat_Response: CVoiceChat_LeaveVoiceChat_Response;
  CVoiceChat_OneOnOneChatRequested_Notification: CVoiceChat_OneOnOneChatRequested_Notification;
  CVoiceChat_OneOnOneChatRequestResponse_Notification: CVoiceChat_OneOnOneChatRequestResponse_Notification;
  CVoiceChat_RequestOneOnOneChat_Request: CVoiceChat_RequestOneOnOneChat_Request;
  CVoiceChat_RequestOneOnOneChat_Response: CVoiceChat_RequestOneOnOneChat_Response;
  CVoiceChat_UpdateUserVideoStatus_Request: CVoiceChat_UpdateUserVideoStatus_Request;
  CVoiceChat_UpdateUserVideoStatus_Response: CVoiceChat_UpdateUserVideoStatus_Response;
  CVoiceChat_UpdateVoiceChatWebRTCData_Request: CVoiceChat_UpdateVoiceChatWebRTCData_Request;
  CVoiceChat_UpdateVoiceChatWebRTCData_Response: CVoiceChat_UpdateVoiceChatWebRTCData_Response;
  CVoiceChat_UploadClientVoiceChatLogs_Request: CVoiceChat_UploadClientVoiceChatLogs_Request;
  CVoiceChat_UploadClientVoiceChatLogs_Response: CVoiceChat_UploadClientVoiceChatLogs_Response;
  CVoiceChat_UserJoinedVoiceChat_Notification: CVoiceChat_UserJoinedVoiceChat_Notification;
  CVoiceChat_UserLeftVoiceChat_Notification: CVoiceChat_UserLeftVoiceChat_Notification;
  CVoiceChat_UserVoiceStatus_Notification: CVoiceChat_UserVoiceStatus_Notification;
  CVoiceChat_VoiceChatEnded_Notification: CVoiceChat_VoiceChatEnded_Notification;
  CVRGamepadUI_Frame: CVRGamepadUI_Frame;
  CVRGamepadUI_Frame_FrameActions: CVRGamepadUI_Frame_FrameActions;
  CVRGamepadUI_Frame_FrameControls: CVRGamepadUI_Frame_FrameControls;
  CVRGamepadUI_Frame_FrameControls_Item: CVRGamepadUI_Frame_FrameControls_Item;
  CVRGamepadUI_Frame_FrameMenu: CVRGamepadUI_Frame_FrameMenu;
  CVRGamepadUI_Frame_FrameMenu_Item: CVRGamepadUI_Frame_FrameMenu_Item;
  CVRGamepadUI_Frame_FrameMenu_Item_SteamGameInfo: CVRGamepadUI_Frame_FrameMenu_Item_SteamGameInfo;
  CVRGamepadUI_Frame_FrameMenu_Item_SteamGameWindowItemsOptions: CVRGamepadUI_Frame_FrameMenu_Item_SteamGameWindowItemsOptions;
  CVRGamepadUI_Frame_FrameMenu_Item_SteamMainMenuOptions: CVRGamepadUI_Frame_FrameMenu_Item_SteamMainMenuOptions;
  CVRGamepadUI_Message_CycleDashboardFocus_Request: CVRGamepadUI_Message_CycleDashboardFocus_Request;
  CVRGamepadUI_Message_CycleDashboardFocus_Response: CVRGamepadUI_Message_CycleDashboardFocus_Response;
  CVRGamepadUI_Message_DashboardActionInvoked_Request: CVRGamepadUI_Message_DashboardActionInvoked_Request;
  CVRGamepadUI_Message_DashboardActionInvoked_Response: CVRGamepadUI_Message_DashboardActionInvoked_Response;
  CVRGamepadUI_Message_DashboardDesktopWindowClicked_Request: CVRGamepadUI_Message_DashboardDesktopWindowClicked_Request;
  CVRGamepadUI_Message_DashboardDesktopWindowClicked_Response: CVRGamepadUI_Message_DashboardDesktopWindowClicked_Response;
  CVRGamepadUI_Message_DashboardTabClicked_Request: CVRGamepadUI_Message_DashboardTabClicked_Request;
  CVRGamepadUI_Message_DashboardTabClicked_Response: CVRGamepadUI_Message_DashboardTabClicked_Response;
  CVRGamepadUI_Message_Error_Response: CVRGamepadUI_Message_Error_Response;
  CVRGamepadUI_Message_ExecuteSteamURL_Request: CVRGamepadUI_Message_ExecuteSteamURL_Request;
  CVRGamepadUI_Message_ExecuteSteamURL_Response: CVRGamepadUI_Message_ExecuteSteamURL_Response;
  CVRGamepadUI_Message_FocusDashboardBar_Request: CVRGamepadUI_Message_FocusDashboardBar_Request;
  CVRGamepadUI_Message_FocusDashboardBar_Response: CVRGamepadUI_Message_FocusDashboardBar_Response;
  CVRGamepadUI_Message_GamepadButtonAction_Request: CVRGamepadUI_Message_GamepadButtonAction_Request;
  CVRGamepadUI_Message_GamepadButtonAction_Response: CVRGamepadUI_Message_GamepadButtonAction_Response;
  CVRGamepadUI_Message_GetAppIcon_Request: CVRGamepadUI_Message_GetAppIcon_Request;
  CVRGamepadUI_Message_GetAppIcon_Response: CVRGamepadUI_Message_GetAppIcon_Response;
  CVRGamepadUI_Message_Header: CVRGamepadUI_Message_Header;
  CVRGamepadUI_Message_HideDashboardPopup_Request: CVRGamepadUI_Message_HideDashboardPopup_Request;
  CVRGamepadUI_Message_HideDashboardPopup_Response: CVRGamepadUI_Message_HideDashboardPopup_Response;
  CVRGamepadUI_Message_InitFrameSystem_Request: CVRGamepadUI_Message_InitFrameSystem_Request;
  CVRGamepadUI_Message_InitFrameSystem_Response: CVRGamepadUI_Message_InitFrameSystem_Response;
  CVRGamepadUI_Message_NavigateInstance_Request: CVRGamepadUI_Message_NavigateInstance_Request;
  CVRGamepadUI_Message_NavigateInstance_Response: CVRGamepadUI_Message_NavigateInstance_Response;
  CVRGamepadUI_Message_RemoteVideoStream_Request: CVRGamepadUI_Message_RemoteVideoStream_Request;
  CVRGamepadUI_Message_RemoteVideoStream_Response: CVRGamepadUI_Message_RemoteVideoStream_Response;
  CVRGamepadUI_Message_ReportVRPanelErrorBoundaryError_Request: CVRGamepadUI_Message_ReportVRPanelErrorBoundaryError_Request;
  CVRGamepadUI_Message_ReportVRPanelErrorBoundaryError_Response: CVRGamepadUI_Message_ReportVRPanelErrorBoundaryError_Response;
  CVRGamepadUI_Message_RequestAppQuit_Request: CVRGamepadUI_Message_RequestAppQuit_Request;
  CVRGamepadUI_Message_RequestAppQuit_Response: CVRGamepadUI_Message_RequestAppQuit_Response;
  CVRGamepadUI_Message_ResetHMDPerfSettings_Request: CVRGamepadUI_Message_ResetHMDPerfSettings_Request;
  CVRGamepadUI_Message_ResetHMDPerfSettings_Response: CVRGamepadUI_Message_ResetHMDPerfSettings_Response;
  CVRGamepadUI_Message_ResetHMDSettings_Request: CVRGamepadUI_Message_ResetHMDSettings_Request;
  CVRGamepadUI_Message_ResetHMDSettings_Response: CVRGamepadUI_Message_ResetHMDSettings_Response;
  CVRGamepadUI_Message_SetAppVRInputPreference_Request: CVRGamepadUI_Message_SetAppVRInputPreference_Request;
  CVRGamepadUI_Message_SetAppVRInputPreference_Response: CVRGamepadUI_Message_SetAppVRInputPreference_Response;
  CVRGamepadUI_Message_SetCurrentLanguage_Request: CVRGamepadUI_Message_SetCurrentLanguage_Request;
  CVRGamepadUI_Message_SetCurrentLanguage_Response: CVRGamepadUI_Message_SetCurrentLanguage_Response;
  CVRGamepadUI_Message_SetDisplayBrightness_Request: CVRGamepadUI_Message_SetDisplayBrightness_Request;
  CVRGamepadUI_Message_SetDisplayBrightness_Response: CVRGamepadUI_Message_SetDisplayBrightness_Response;
  CVRGamepadUI_Message_SetHMDSettings_Request: CVRGamepadUI_Message_SetHMDSettings_Request;
  CVRGamepadUI_Message_SetHMDSettings_Response: CVRGamepadUI_Message_SetHMDSettings_Response;
  CVRGamepadUI_Message_SetPeripheralIndicatorSuppressed_Request: CVRGamepadUI_Message_SetPeripheralIndicatorSuppressed_Request;
  CVRGamepadUI_Message_SetPeripheralIndicatorSuppressed_Response: CVRGamepadUI_Message_SetPeripheralIndicatorSuppressed_Response;
  CVRGamepadUI_Message_SetSpatializeEnabled_Request: CVRGamepadUI_Message_SetSpatializeEnabled_Request;
  CVRGamepadUI_Message_SetSpatializeEnabled_Response: CVRGamepadUI_Message_SetSpatializeEnabled_Response;
  CVRGamepadUI_Message_SetSpatializeSurroundEnabled_Request: CVRGamepadUI_Message_SetSpatializeSurroundEnabled_Request;
  CVRGamepadUI_Message_SetSpatializeSurroundEnabled_Response: CVRGamepadUI_Message_SetSpatializeSurroundEnabled_Response;
  CVRGamepadUI_Message_ShowDashboardPopup_Request: CVRGamepadUI_Message_ShowDashboardPopup_Request;
  CVRGamepadUI_Message_ShowDashboardPopup_Request_NormalizedPosition: CVRGamepadUI_Message_ShowDashboardPopup_Request_NormalizedPosition;
  CVRGamepadUI_Message_ShowDashboardPopup_Request_Position: CVRGamepadUI_Message_ShowDashboardPopup_Request_Position;
  CVRGamepadUI_Message_ShowDashboardPopup_Request_Rect: CVRGamepadUI_Message_ShowDashboardPopup_Request_Rect;
  CVRGamepadUI_Message_ShowDashboardPopup_Request_Rotation: CVRGamepadUI_Message_ShowDashboardPopup_Request_Rotation;
  CVRGamepadUI_Message_ShowDashboardPopup_Request_Scale: CVRGamepadUI_Message_ShowDashboardPopup_Request_Scale;
  CVRGamepadUI_Message_ShowDashboardPopup_Response: CVRGamepadUI_Message_ShowDashboardPopup_Response;
  CVRGamepadUI_Message_ShowGame_Request: CVRGamepadUI_Message_ShowGame_Request;
  CVRGamepadUI_Message_ShowGame_Response: CVRGamepadUI_Message_ShowGame_Response;
  CVRGamepadUI_Message_ShowOverlay_Request: CVRGamepadUI_Message_ShowOverlay_Request;
  CVRGamepadUI_Message_ShowOverlay_Response: CVRGamepadUI_Message_ShowOverlay_Response;
  CVRGamepadUI_Message_ShowPowerMenu_Request: CVRGamepadUI_Message_ShowPowerMenu_Request;
  CVRGamepadUI_Message_ShowPowerMenu_Response: CVRGamepadUI_Message_ShowPowerMenu_Response;
  CVRGamepadUI_Message_UpdateFrameUIs_Request: CVRGamepadUI_Message_UpdateFrameUIs_Request;
  CVRGamepadUI_Message_UpdateFrameUIs_Response: CVRGamepadUI_Message_UpdateFrameUIs_Response;
  CVRGamepadUI_Message_UpdateFrameUIs_Response_FrameUpdateResult: CVRGamepadUI_Message_UpdateFrameUIs_Response_FrameUpdateResult;
  CVRGamepadUIShared_Action: CVRGamepadUIShared_Action;
  CVRGamepadUIShared_DEPRECATED_DashboardActionIcon: CVRGamepadUIShared_DEPRECATED_DashboardActionIcon;
  CVRGamepadUIShared_DEPRECATED_DashboardBarAction: CVRGamepadUIShared_DEPRECATED_DashboardBarAction;
  CVRGamepadUIShared_DEPRECATED_DashboardTabIcon: CVRGamepadUIShared_DEPRECATED_DashboardTabIcon;
  CVRGamepadUIShared_Icon: CVRGamepadUIShared_Icon;
  CVRGamepadUIShared_PathProperty_ClientSettings: CVRGamepadUIShared_PathProperty_ClientSettings;
  CVRGamepadUIShared_PathProperty_ClientUserInfo: CVRGamepadUIShared_PathProperty_ClientUserInfo;
  CVRGamepadUIShared_PathProperty_Controllers: CVRGamepadUIShared_PathProperty_Controllers;
  CVRGamepadUIShared_PathProperty_Controllers_Controller: CVRGamepadUIShared_PathProperty_Controllers_Controller;
  CVRGamepadUIShared_PathProperty_DashboardBarActions: CVRGamepadUIShared_PathProperty_DashboardBarActions;
  CVRGamepadUIShared_PathProperty_DashboardBarActions_BarButton: CVRGamepadUIShared_PathProperty_DashboardBarActions_BarButton;
  CVRGamepadUIShared_PathProperty_DashboardBarActions_BarMenuItem: CVRGamepadUIShared_PathProperty_DashboardBarActions_BarMenuItem;
  CVRGamepadUIShared_PathProperty_DashboardState: CVRGamepadUIShared_PathProperty_DashboardState;
  CVRGamepadUIShared_PathProperty_DashboardTabs: CVRGamepadUIShared_PathProperty_DashboardTabs;
  CVRGamepadUIShared_PathProperty_DashboardTabs_Tab: CVRGamepadUIShared_PathProperty_DashboardTabs_Tab;
  CVRGamepadUIShared_PathProperty_DesktopWindows: CVRGamepadUIShared_PathProperty_DesktopWindows;
  CVRGamepadUIShared_PathProperty_DesktopWindows_Window: CVRGamepadUIShared_PathProperty_DesktopWindows_Window;
  CVRGamepadUIShared_PathProperty_HMDSettings: CVRGamepadUIShared_PathProperty_HMDSettings;
  CVRGamepadUIShared_PathProperty_PeripheralIndicators: CVRGamepadUIShared_PathProperty_PeripheralIndicators;
  CVRGamepadUIShared_PathProperty_PeripheralIndicators_Indicator: CVRGamepadUIShared_PathProperty_PeripheralIndicators_Indicator;
  CVRGamepadUIShared_PathProperty_PowerOptions: CVRGamepadUIShared_PathProperty_PowerOptions;
  CVRGamepadUIShared_PathProperty_RunningApps: CVRGamepadUIShared_PathProperty_RunningApps;
  CVRGamepadUIShared_PathProperty_RunningApps_App: CVRGamepadUIShared_PathProperty_RunningApps_App;
  CVRGamepadUIShared_PathProperty_VRVersionInfo: CVRGamepadUIShared_PathProperty_VRVersionInfo;
  CVRGamepadUIShared_RichFloat: CVRGamepadUIShared_RichFloat;
  CWebRTC_WebRTCSessionConnected_Notification: CWebRTC_WebRTCSessionConnected_Notification;
  CWebRTC_WebRTCUpdateRemoteDescription_Notification: CWebRTC_WebRTCUpdateRemoteDescription_Notification;
  CWebRTC_WebRTCUpdateRemoteDescription_Notification_CSSRCToAccountIDMapping: CWebRTC_WebRTCUpdateRemoteDescription_Notification_CSSRCToAccountIDMapping;
  CWebRTCClient_AcknowledgeUpdatedRemoteDescription_Request: CWebRTCClient_AcknowledgeUpdatedRemoteDescription_Request;
  CWebRTCClient_AcknowledgeUpdatedRemoteDescription_Response: CWebRTCClient_AcknowledgeUpdatedRemoteDescription_Response;
  CWebRTCClient_InitiateWebRTCConnection_Request: CWebRTCClient_InitiateWebRTCConnection_Request;
  CWebRTCClient_InitiateWebRTCConnection_Response: CWebRTCClient_InitiateWebRTCConnection_Response;
  CWebRTCClient_UpdateWebRTCConnection_Request: CWebRTCClient_UpdateWebRTCConnection_Request;
  CWebRTCClient_UpdateWebRTCConnection_Response: CWebRTCClient_UpdateWebRTCConnection_Response;
  CWishlist_AddToWishlist_Request: CWishlist_AddToWishlist_Request;
  CWishlist_AddToWishlist_Response: CWishlist_AddToWishlist_Response;
  CWishlist_AddWishlistItemCategory_Request: CWishlist_AddWishlistItemCategory_Request;
  CWishlist_AddWishlistItemCategory_Response: CWishlist_AddWishlistItemCategory_Response;
  CWishlist_GetItemCategories_Request: CWishlist_GetItemCategories_Request;
  CWishlist_GetItemCategories_Response: CWishlist_GetItemCategories_Response;
  CWishlist_GetSharedWishlistCategories_Request: CWishlist_GetSharedWishlistCategories_Request;
  CWishlist_GetSharedWishlistCategories_Response: CWishlist_GetSharedWishlistCategories_Response;
  CWishlist_GetWishlist_Request: CWishlist_GetWishlist_Request;
  CWishlist_GetWishlist_Response: CWishlist_GetWishlist_Response;
  CWishlist_GetWishlist_Response_WishlistItem: CWishlist_GetWishlist_Response_WishlistItem;
  CWishlist_GetWishlistCategories_Request: CWishlist_GetWishlistCategories_Request;
  CWishlist_GetWishlistCategories_Response: CWishlist_GetWishlistCategories_Response;
  CWishlist_GetWishlistItemCount_Request: CWishlist_GetWishlistItemCount_Request;
  CWishlist_GetWishlistItemCount_Response: CWishlist_GetWishlistItemCount_Response;
  CWishlist_GetWishlistItemsOnSale_Request: CWishlist_GetWishlistItemsOnSale_Request;
  CWishlist_GetWishlistItemsOnSale_Response: CWishlist_GetWishlistItemsOnSale_Response;
  CWishlist_GetWishlistItemsOnSale_Response_WishlistItem: CWishlist_GetWishlistItemsOnSale_Response_WishlistItem;
  CWishlist_GetWishlistSortedFiltered_Request: CWishlist_GetWishlistSortedFiltered_Request;
  CWishlist_GetWishlistSortedFiltered_Response: CWishlist_GetWishlistSortedFiltered_Response;
  CWishlist_GetWishlistSortedFiltered_Response_WishlistItem: CWishlist_GetWishlistSortedFiltered_Response_WishlistItem;
  CWishlist_RemoveFromWishlist_Request: CWishlist_RemoveFromWishlist_Request;
  CWishlist_RemoveFromWishlist_Response: CWishlist_RemoveFromWishlist_Response;
  CWishlist_RemoveWishlistItemCategory_Request: CWishlist_RemoveWishlistItemCategory_Request;
  CWishlist_RemoveWishlistItemCategory_Response: CWishlist_RemoveWishlistItemCategory_Response;
  CWishlist_RenameWishlistCategory_Request: CWishlist_RenameWishlistCategory_Request;
  CWishlist_RenameWishlistCategory_Response: CWishlist_RenameWishlistCategory_Response;
  CWishlist_SetWishlistCategoryNotifications_Request: CWishlist_SetWishlistCategoryNotifications_Request;
  CWishlist_SetWishlistCategoryNotifications_Request_CategorySettings: CWishlist_SetWishlistCategoryNotifications_Request_CategorySettings;
  CWishlist_SetWishlistCategoryNotifications_Response: CWishlist_SetWishlistCategoryNotifications_Response;
  CWishlist_SetWishlistItemCategoryBulk_Request: CWishlist_SetWishlistItemCategoryBulk_Request;
  CWishlist_SetWishlistItemCategoryBulk_Response: CWishlist_SetWishlistItemCategoryBulk_Response;
  CWishlistCategory: CWishlistCategory;
  CWishlistFilters: CWishlistFilters;
  CWishlistFilters_ExcludeTypeFilters: CWishlistFilters_ExcludeTypeFilters;
  CWishlistFilters_SteamDeckFilters: CWishlistFilters_SteamDeckFilters;
  CYearInReviewPerformanceStats: CYearInReviewPerformanceStats;
  DetectedAppContent: DetectedAppContent;
  FamilyGroupFormerMember: FamilyGroupFormerMember;
  FamilyGroupMember: FamilyGroupMember;
  FamilyGroupMembership: FamilyGroupMembership;
  FamilyGroupPendingInvite: FamilyGroupPendingInvite;
  FamilyGroupPendingInviteForUser: FamilyGroupPendingInviteForUser;
  GameListEntry: GameListEntry;
  GamePerformanceSettings: GamePerformanceSettings;
  GeneratedGameContent: GeneratedGameContent;
  GeneratedGameRating: GeneratedGameRating;
  GeneratedGameRatings: GeneratedGameRatings;
  GetBroadcastChannelEntry: GetBroadcastChannelEntry;
  LoyaltyRewardDefinition: LoyaltyRewardDefinition;
  LoyaltyRewardDefinition_BadgeData: LoyaltyRewardDefinition_BadgeData;
  LoyaltyRewardDefinition_CommunityItemData: LoyaltyRewardDefinition_CommunityItemData;
  LoyaltyRewardPurchaseBonus: LoyaltyRewardPurchaseBonus;
  MembershipInvite: MembershipInvite;
  NoResponse: NoResponse;
  NotImplemented: NotImplemented;
  ParentalApp: ParentalApp;
  ParentalFeatureRequest: ParentalFeatureRequest;
  ParentalPlaytimeDay: ParentalPlaytimeDay;
  ParentalPlaytimeRequest: ParentalPlaytimeRequest;
  ParentalPlaytimeRestrictions: ParentalPlaytimeRestrictions;
  ParentalSettings: ParentalSettings;
  ParentalTemporaryPlaytimeRestrictions: ParentalTemporaryPlaytimeRestrictions;
  PerFriendPreferences: PerFriendPreferences;
  ProfileCustomization: ProfileCustomization;
  ProfileCustomizationSlot: ProfileCustomizationSlot;
  ProfileItem: ProfileItem;
  ProfileItem_ProfileColor: ProfileItem_ProfileColor;
  ProfilePreferences: ProfilePreferences;
  ProfileTheme: ProfileTheme;
  PublishedFileAuthorSnapshot: PublishedFileAuthorSnapshot;
  PublishedFileDetails: PublishedFileDetails;
  PublishedFileDetails_Child: PublishedFileDetails_Child;
  PublishedFileDetails_ForSaleData: PublishedFileDetails_ForSaleData;
  PublishedFileDetails_KVTag: PublishedFileDetails_KVTag;
  PublishedFileDetails_PlaytimeStats: PublishedFileDetails_PlaytimeStats;
  PublishedFileDetails_Preview: PublishedFileDetails_Preview;
  PublishedFileDetails_Reaction: PublishedFileDetails_Reaction;
  PublishedFileDetails_Tag: PublishedFileDetails_Tag;
  PublishedFileDetails_VoteData: PublishedFileDetails_VoteData;
  PublishedFileSubSection: PublishedFileSubSection;
  PurchaseRequest: PurchaseRequest;
  RecommendationDetails: RecommendationDetails;
  ReportedContentCoordinates: ReportedContentCoordinates;
  SaleItemRewardGrant: SaleItemRewardGrant;
  SaleReward_ItemDefinition: SaleReward_ItemDefinition;
  ServerMessage: ServerMessage;
  SiteServerUI_CancelLogin_Request: SiteServerUI_CancelLogin_Request;
  SiteServerUI_CancelLogin_Response: SiteServerUI_CancelLogin_Response;
  SiteServerUI_ClientStatus_Request: SiteServerUI_ClientStatus_Request;
  SiteServerUI_ClientStatus_Response: SiteServerUI_ClientStatus_Response;
  SiteServerUI_ClientStatus_Response_ClientInfo: SiteServerUI_ClientStatus_Response_ClientInfo;
  SiteServerUI_ClientStatus_Response_Payment: SiteServerUI_ClientStatus_Response_Payment;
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
  SteamAwardsUserVote: SteamAwardsUserVote;
  SteamML_FullAccountUpdate_Request: SteamML_FullAccountUpdate_Request;
  SteamML_FullAccountUpdate_Response: SteamML_FullAccountUpdate_Response;
  SteamML_GetLogContentsForTraining_Request: SteamML_GetLogContentsForTraining_Request;
  SteamML_GetLogContentsForTraining_Response: SteamML_GetLogContentsForTraining_Response;
  SteamML_PartialAccountUpdate_Request: SteamML_PartialAccountUpdate_Request;
  SteamML_PartialAccountUpdate_Response: SteamML_PartialAccountUpdate_Response;
  SteamML_SetModelStatus_Request: SteamML_SetModelStatus_Request;
  SteamML_SetModelStatus_Response: SteamML_SetModelStatus_Response;
  SteamNotificationData: SteamNotificationData;
  SteamNotificationPreference: SteamNotificationPreference;
  StoreAppSimilarityPriorityOptions: StoreAppSimilarityPriorityOptions;
  StoreBrowseContext: StoreBrowseContext;
  StoreBrowseFilterFailure: StoreBrowseFilterFailure;
  StoreBrowseItemDataRequest: StoreBrowseItemDataRequest;
  StoreCapsule: StoreCapsule;
  StoreGameRating: StoreGameRating;
  StoreItem: StoreItem;
  StoreItem_Assets: StoreItem_Assets;
  StoreItem_BasicInfo: StoreItem_BasicInfo;
  StoreItem_BasicInfo_CreatorHomeLink: StoreItem_BasicInfo_CreatorHomeLink;
  StoreItem_BasicInfo_FeaturedCreatorHomeApp: StoreItem_BasicInfo_FeaturedCreatorHomeApp;
  StoreItem_Categories: StoreItem_Categories;
  StoreItem_Demo: StoreItem_Demo;
  StoreItem_ExtraDetails: StoreItem_ExtraDetails;
  StoreItem_ExtraDetails_AIGeneratedContentService: StoreItem_ExtraDetails_AIGeneratedContentService;
  StoreItem_ExtraDetails_Anticheat: StoreItem_ExtraDetails_Anticheat;
  StoreItem_ExtraDetails_CastAndCrew: StoreItem_ExtraDetails_CastAndCrew;
  StoreItem_ExtraDetails_DLCForPurchase: StoreItem_ExtraDetails_DLCForPurchase;
  StoreItem_ExtraDetails_DLCForPurchase_Dependency: StoreItem_ExtraDetails_DLCForPurchase_Dependency;
  StoreItem_ExtraDetails_DLCForPurchase_DLC: StoreItem_ExtraDetails_DLCForPurchase_DLC;
  StoreItem_ExtraDetails_EarlyAccess: StoreItem_ExtraDetails_EarlyAccess;
  StoreItem_ExtraDetails_Episode: StoreItem_ExtraDetails_Episode;
  StoreItem_ExtraDetails_Eula: StoreItem_ExtraDetails_Eula;
  StoreItem_ExtraDetails_EventSpotlight: StoreItem_ExtraDetails_EventSpotlight;
  StoreItem_ExtraDetails_HardwareCompatibility: StoreItem_ExtraDetails_HardwareCompatibility;
  StoreItem_ExtraDetails_HardwareCompatibility_SteamOSTestResult: StoreItem_ExtraDetails_HardwareCompatibility_SteamOSTestResult;
  StoreItem_ExtraDetails_HardwareCompatibility_TestResult: StoreItem_ExtraDetails_HardwareCompatibility_TestResult;
  StoreItem_ExtraDetails_LinksAndInfo: StoreItem_ExtraDetails_LinksAndInfo;
  StoreItem_ExtraDetails_MasterSub: StoreItem_ExtraDetails_MasterSub;
  StoreItem_ExtraDetails_Metacritic: StoreItem_ExtraDetails_Metacritic;
  StoreItem_ExtraDetails_MusicAlbum: StoreItem_ExtraDetails_MusicAlbum;
  StoreItem_ExtraDetails_MusicAlbum_Track: StoreItem_ExtraDetails_MusicAlbum_Track;
  StoreItem_ExtraDetails_PageSection: StoreItem_ExtraDetails_PageSection;
  StoreItem_ExtraDetails_PressReview: StoreItem_ExtraDetails_PressReview;
  StoreItem_ExtraDetails_SalePage: StoreItem_ExtraDetails_SalePage;
  StoreItem_ExtraDetails_Season: StoreItem_ExtraDetails_Season;
  StoreItem_ExtraDetails_SystemRequirements: StoreItem_ExtraDetails_SystemRequirements;
  StoreItem_ExtraDetails_SystemRequirements_PlatformRequirements: StoreItem_ExtraDetails_SystemRequirements_PlatformRequirements;
  StoreItem_ExtraDetails_SystemRequirements_Requirements: StoreItem_ExtraDetails_SystemRequirements_Requirements;
  StoreItem_ExtraDetails_SystemRequirements_Size: StoreItem_ExtraDetails_SystemRequirements_Size;
  StoreItem_FreeWeekend: StoreItem_FreeWeekend;
  StoreItem_IncludedItems: StoreItem_IncludedItems;
  StoreItem_Link: StoreItem_Link;
  StoreItem_OptInRegistrationTags: StoreItem_OptInRegistrationTags;
  StoreItem_PackageGroup: StoreItem_PackageGroup;
  StoreItem_Platforms: StoreItem_Platforms;
  StoreItem_Platforms_VRSupport: StoreItem_Platforms_VRSupport;
  StoreItem_Playtest: StoreItem_Playtest;
  StoreItem_PurchaseNote: StoreItem_PurchaseNote;
  StoreItem_PurchaseOption: StoreItem_PurchaseOption;
  StoreItem_PurchaseOption_Discount: StoreItem_PurchaseOption_Discount;
  StoreItem_PurchaseOption_RecurrenceInfo: StoreItem_PurchaseOption_RecurrenceInfo;
  StoreItem_RelatedF2P: StoreItem_RelatedF2P;
  StoreItem_RelatedItems: StoreItem_RelatedItems;
  StoreItem_ReleaseInfo: StoreItem_ReleaseInfo;
  StoreItem_Reviews: StoreItem_Reviews;
  StoreItem_Reviews_StoreReviewSummary: StoreItem_Reviews_StoreReviewSummary;
  StoreItem_Screenshots: StoreItem_Screenshots;
  StoreItem_Screenshots_Screenshot: StoreItem_Screenshots_Screenshot;
  StoreItem_SupportedLanguage: StoreItem_SupportedLanguage;
  StoreItem_Tag: StoreItem_Tag;
  StoreItem_Trailers: StoreItem_Trailers;
  StoreItem_Trailers_AdaptiveTrailer: StoreItem_Trailers_AdaptiveTrailer;
  StoreItem_Trailers_Trailer: StoreItem_Trailers_Trailer;
  StoreItem_Trailers_VideoSource: StoreItem_Trailers_VideoSource;
  StoreItemID: StoreItemID;
  SurveySectionReviewed: SurveySectionReviewed;
  Trust_GetTrustHistory_Request: Trust_GetTrustHistory_Request;
  Trust_GetTrustHistory_Response: Trust_GetTrustHistory_Response;
  Trust_GetTrustHistory_Response_CTrustValue: Trust_GetTrustHistory_Response_CTrustValue;
  Trust_GetTrustScore_Request: Trust_GetTrustScore_Request;
  Trust_GetTrustScore_Response: Trust_GetTrustScore_Response;
  Trust_GetTrustScoreInternal_Request: Trust_GetTrustScoreInternal_Request;
  Trust_GetTrustScoreInternal_Response: Trust_GetTrustScoreInternal_Response;
  Trust_GetTrustValueDebug_Request: Trust_GetTrustValueDebug_Request;
  Trust_GetTrustValueDebug_Response: Trust_GetTrustValueDebug_Response;
  Trust_GetTrustValueExplained_Request: Trust_GetTrustValueExplained_Request;
  Trust_GetTrustValueExplained_Response: Trust_GetTrustValueExplained_Response;
  Trust_GetTrustValueExplained_Response_Partialvalue: Trust_GetTrustValueExplained_Response_Partialvalue;
  UserContentDescriptorPreferences: UserContentDescriptorPreferences;
  UserContentDescriptorPreferences_ContentDescriptor: UserContentDescriptorPreferences_ContentDescriptor;
  UserSystemInformation: UserSystemInformation;
  VideoBookmark: VideoBookmark;
}
