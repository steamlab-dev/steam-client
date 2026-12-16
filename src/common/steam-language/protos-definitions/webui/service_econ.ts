/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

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

export abstract class EconService {
  abstract AcceptTradeOffer(
    request: CEcon_AcceptTradeOffer_Request,
  ): Promise<CEcon_AcceptTradeOffer_Response>;
  abstract AcknowledgeTradeUI(
    request: CEcon_AcknowledgeTradeUI_Request,
  ): Promise<CEcon_AcknowledgeTradeUI_Response>;
  abstract ApplyTradeCooldown(
    request: CEcon_ApplyTradeCooldown_Request,
  ): Promise<CEcon_ApplyTradeCooldown_Response>;
  abstract AppSupportsRefund(
    request: CEcon_AppSupportsRefund_Request,
  ): Promise<CEcon_AppSupportsRefund_Response>;
  abstract BuildItemShopReturnURL(
    request: CEcon_BuildItemShopReturnURL_Request,
  ): Promise<CEcon_BuildItemShopReturnURL_Response>;
  abstract CancelAllTradeOffers(
    request: CEcon_CancelAllTradeOffers_Request,
  ): Promise<CEcon_CancelAllTradeOffers_Response>;
  abstract CancelTradeOffer(
    request: CEcon_CancelTradeOffer_Request,
  ): Promise<CEcon_CancelTradeOffer_Response>;
  abstract CanUserTradeWithAnyone(
    request: CEcon_CanUserTradeWithAnyone_Request,
  ): Promise<CEcon_CanUserTradeWithAnyone_Response>;
  abstract CanUserTradeWithPartner(
    request: CEcon_CanUserTradeWithPartner_Request,
  ): Promise<CEcon_CanUserTradeWithPartner_Response>;
  abstract CheckItemShopPartnerHMAC(
    request: CEcon_CheckItemShopPartnerHMAC_Request,
  ): Promise<CEcon_CheckItemShopPartnerHMAC_Response>;
  abstract CheckTradeOfferAccessToken(
    request: CEcon_CheckTradeOfferAccessToken_Request,
  ): Promise<CEcon_CheckTradeOfferAccessToken_Response>;
  abstract CheckTradePartnerTrustworthiness(
    request: CEcon_CheckTradePartnerTrustworthiness_Request,
  ): Promise<CEcon_CheckTradePartnerTrustworthiness_Response>;
  abstract ClientGetItemShopOverlayAuthURL(
    request: CEcon_ClientGetItemShopOverlayAuthURL_Request,
  ): Promise<CEcon_ClientGetItemShopOverlayAuthURL_Response>;
  abstract ConfirmTradeOffer(
    request: CEcon_ConfirmTradeOffer_Request,
  ): Promise<CEcon_ConfirmTradeOffer_Response>;
  abstract CreateTradeOffer(
    request: CEcon_CreateTradeOffer_Request,
  ): Promise<CEcon_CreateTradeOffer_Response>;
  abstract DeclineTradeOffer(
    request: CEcon_DeclineTradeOffer_Request,
  ): Promise<CEcon_DeclineTradeOffer_Response>;
  abstract FinishItemShopTxn(
    request: CEcon_FinishItemShopTxn_Request,
  ): Promise<CEcon_FinishItemShopTxn_Response>;
  abstract FlushAssetAppearanceCache(
    request: CEcon_FlushAssetAppearanceCache_Request,
  ): Promise<CEcon_FlushAssetAppearanceCache_Response>;
  abstract FlushContextCache(
    request: CEcon_FlushContextCache_Request,
  ): Promise<CEcon_FlushContextCache_Response>;
  abstract FlushInventoryCache(
    request: CEcon_FlushInventoryCache_Request,
  ): Promise<CEcon_FlushInventoryCache_Response>;
  abstract FlushInventoryServiceDBOs(
    request: CEcon_FlushInventoryServiceDBOs_Request,
  ): Promise<CEcon_FlushInventoryServiceDBOs_Response>;
  abstract GetAssetClassInfo(
    request: CEcon_GetAssetClassInfo_Request,
  ): Promise<CEcon_GetAssetClassInfo_Response>;
  abstract GetAssetClassInfoInternal(
    request: CEcon_GetAssetClassInfo_Request,
  ): Promise<CEcon_GetAssetClassInfo_Response>;
  abstract GetAssetClassProperties(
    request: CEcon_GetAssetClassProperties_Request,
  ): Promise<CEcon_GetAssetClassProperties_Response>;
  abstract GetAssetPrices(
    request: CEcon_GetAssetPrices_Request,
  ): Promise<CEcon_GetAssetPrices_Response>;
  abstract GetAssetPropertySchema(
    request: CEcon_GetAssetPropertySchema_Request,
  ): Promise<CEcon_GetAssetPropertySchema_Response>;
  abstract GetEconAppSettings(
    request: CEcon_GetEconAppSettings_Request,
  ): Promise<CEcon_GetEconAppSettings_Response>;
  abstract GetEconSummary(
    request: CEcon_GetEconSummary_Request,
  ): Promise<CEcon_GetEconSummary_Response>;
  abstract GetEligibleOneOffRefunds(
    request: CEcon_GetEligibleOneOffRefunds_Request,
  ): Promise<CEcon_GetEligibleOneOffRefunds_Response>;
  abstract GetInventoryItemsWithDescriptions(
    request: CEcon_GetInventoryItemsWithDescriptions_Request,
  ): Promise<CEcon_GetInventoryItemsWithDescriptions_Response>;
  abstract GetItemShopItems(
    request: CEcon_GetItemShopItems_Request,
  ): Promise<CEcon_GetItemShopItems_Response>;
  abstract GetItemShopPartnerToken(
    request: CEcon_GetItemShopPartnerToken_Request,
  ): Promise<CEcon_GetItemShopPartnerToken_Response>;
  abstract GetItemShopTxnState(
    request: CEcon_GetItemShopTxnState_Request,
  ): Promise<CEcon_GetItemShopTxnState_Response>;
  abstract GetProvisionalTradeHistory(
    request: CEcon_GetProvisionalTradeHistory_Request,
  ): Promise<CEcon_GetTradeHistory_Response>;
  abstract GetTopTradePartners(
    request: CEcon_GetTopTradePartners_Request,
  ): Promise<CEcon_GetTopTradePartners_Response>;
  abstract GetTradeHistory(
    request: CEcon_GetTradeHistory_Request,
  ): Promise<CEcon_GetTradeHistory_Response>;
  abstract GetTradeHoldDurations(
    request: CEcon_GetTradeHoldDurations_Request,
  ): Promise<CEcon_GetTradeHoldDurations_Response>;
  abstract GetTradeOffer(
    request: CEcon_GetTradeOffer_Request,
  ): Promise<CEcon_GetTradeOffer_Response>;
  abstract GetTradeOfferAccessToken(
    request: CEcon_GetTradeOfferAccessToken_Request,
  ): Promise<CEcon_GetTradeOfferAccessToken_Response>;
  abstract GetTradeOfferForAnyUser(
    request: CEcon_GetTradeOfferForAnyUser_Request,
  ): Promise<CEcon_GetTradeOffer_Response>;
  abstract GetTradeOfferForConfirmation(
    request: CEcon_GetTradeOfferForConfirmation_Request,
  ): Promise<CEcon_GetTradeOfferForConfirmation_Response>;
  abstract GetTradeOffers(
    request: CEcon_GetTradeOffers_Request,
  ): Promise<CEcon_GetTradeOffers_Response>;
  abstract GetTradeOffersSummary(
    request: CEcon_GetTradeOffersSummary_Request,
  ): Promise<CEcon_GetTradeOffersSummary_Response>;
  abstract GetTradePermissionsForApp(
    request: CEcon_GetTradePermissionsForApp_Request,
  ): Promise<CEcon_GetTradePermissionsForApp_Response>;
  abstract GetTradeStatus(
    request: CEcon_GetTradeStatus_Request,
  ): Promise<CEcon_GetTradeHistory_Response>;
  abstract GetUserTradeEligibility(
    request: CEcon_GetUserTradeEligibility_Request,
  ): Promise<CEcon_CanUserTradeWithAnyone_Response>;
  abstract IsSafeToCommitTrade(
    request: CEcon_IsSafeToCommitTrade_Request,
  ): Promise<CEcon_Generic_Response>;
  abstract NeedTradeUI(request: CEcon_NeedTradeUI_Request): Promise<CEcon_NeedTradeUI_Response>;
  abstract NotifyCancelAllTradeOffers(
    request: CEcon_CancelAllTradeOffers_Notification,
  ): Promise<void>;
  abstract ProcessOneOffRefund(
    request: CEcon_ProcessOneOffRefund_Request,
  ): Promise<CEcon_ProcessOneOffRefund_Response>;
  abstract QueryRefundAllowed(
    request: CEcon_QueryRefundAllowed_Request,
  ): Promise<CEcon_QueryRefundAllowed_Response>;
  abstract RefundPurchase(
    request: CEcon_RefundPurchase_Request,
  ): Promise<CEcon_RefundPurchase_Response>;
  abstract RevertAllTrades(
    request: CEcon_RevertAllTrades_Request,
  ): Promise<CEcon_RevertAllTrades_Response>;
  abstract RevertTrade(request: CEcon_RevertTrade_Request): Promise<CEcon_RevertTrade_Response>;
  abstract SendGift(request: CEcon_SendGift_Request): Promise<CEcon_SendGift_Response>;
  abstract SetForceTradeTrustedTime(
    request: CEcon_SetForceTradeTrustedTime_Request,
  ): Promise<CEcon_Generic_Response>;
  abstract SetTradeBanTime(request: CEcon_SetTradeBanTime_Request): Promise<CEcon_Generic_Response>;
  abstract StartItemShopTxn(
    request: CEcon_StartItemShopTxn_Request,
  ): Promise<CEcon_StartItemShopTxn_Response>;
  abstract TradeLeftEscrow(
    request: CEcon_TradeLeftEscrow_Request,
  ): Promise<CEcon_TradeLeftEscrow_Response>;
}
