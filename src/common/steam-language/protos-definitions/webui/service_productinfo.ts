/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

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

export interface CPackageQuantity {
  packageid?: number;
  quantity?: number;
  ordinal?: number;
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

export abstract class ProductInfoService {
  abstract AddToMasterDiscount(
    request: CProductInfo_AddToMasterDiscount_Request,
  ): Promise<CProductInfo_AddToMasterDiscount_Response>;
  abstract ApplyApprovedPrices(
    request: CProductInfo_ApplyApprovedPrices_Request,
  ): Promise<CProductInfo_ApplyApprovedPrices_Response>;
  abstract ApproveProposedPrices(
    request: CProductInfo_ApproveProposedPrices_Request,
  ): Promise<CProductInfo_ApproveProposedPrices_Response>;
  abstract CancelPackageDiscount(
    request: CProductInfo_CancelPackageDiscount_Request,
  ): Promise<CProductInfo_CancelPackageDiscount_Response>;
  abstract CancelProposedPrices(
    request: CProductInfo_CancelProposedPrices_Request,
  ): Promise<CProductInfo_CancelProposedPrices_Response>;
  abstract ClearAppInfoSectionCache(
    request: CProductInfo_AppInfoSection_ClearCache_Request,
  ): Promise<CProductInfo_AppInfoSection_ClearCache_Response>;
  abstract CloneCommercialPackageFromRetail(
    request: CProductInfo_CloneCommercialPackageFromRetail_Request,
  ): Promise<CProductInfo_CloneCommercialPackageFromRetail_Response>;
  abstract CommitAppInfoSection(
    request: CProductInfo_AppInfoSection_Commit_Request,
  ): Promise<CProductInfo_AppInfoSection_Commit_Response>;
  abstract CommitAppInfoSectionValues(
    request: CProductInfo_CommitAppInfoSectionValues_Request,
  ): Promise<CProductInfo_CommitAppInfoSectionValues_Response>;
  abstract CreateBundle(
    request: CProductInfo_CreateBundle_Request,
  ): Promise<CProductInfo_CreateBundle_Response>;
  abstract CreateOrUpdateMasterDiscount(
    request: CProductInfo_CreateOrUpdateMasterDiscount_Request,
  ): Promise<CProductInfo_CreateOrUpdateMasterDiscount_Response>;
  abstract CreatePackage(
    request: CProductInfo_CreatePackage_Request,
  ): Promise<CProductInfo_CreatePackage_Response>;
  abstract CreatePackageDiscount(
    request: CProductInfo_CreatePackageDiscount_Request,
  ): Promise<CProductInfo_CreatePackageDiscount_Response>;
  abstract CreateProposedPrices(
    request: CProductInfo_CreateProposedPrices_Request,
  ): Promise<CProductInfo_CreateProposedPrices_Response>;
  abstract FindBundles(
    request: CProductInfo_FindBundles_Request,
  ): Promise<CProductInfo_FindBundles_Response>;
  abstract GenerateAlternativePackagePricing(
    request: CProductInfo_GenerateAlternativePackagePricing_Request,
  ): Promise<CProductInfo_GenerateAlternativePackagePricing_Response>;
  abstract GenerateAppId(
    request: CProductInfo_GenerateAppId_Request,
  ): Promise<CProductInfo_GenerateAppId_Response>;
  abstract GeneratePricingGuidelines(
    request: CProductInfo_GeneratePricingGuidelines_Request,
  ): Promise<CProductInfo_GeneratePricingGuidelines_Response>;
  abstract GetAllProposedPrices(
    request: CProductInfo_GetAllProposedPrices_Request,
  ): Promise<CProductInfo_GetAllProposedPrices_Response>;
  abstract GetAppInfoSection(
    request: CProductInfo_AppInfoSection_Get_Request,
  ): Promise<CProductInfo_AppInfoSection_Get_Response>;
  abstract GetAppInfoSectionHistory(
    request: CProductInfo_AppInfoSection_GetHistory_Request,
  ): Promise<CProductInfo_AppInfoSection_GetHistory_Response>;
  abstract GetAppsInCollection(
    request: CProductInfo_GetAppsInCollection_Request,
  ): Promise<CProductInfo_GetAppsInCollection_Response>;
  abstract GetBatchPackageLastPriceRaise(
    request: CProductInfo_GetBatchPackageLastPriceRaise_Request,
  ): Promise<CProductInfo_GetBatchPackageLastPriceRaise_Response>;
  abstract GetBundleDetails(
    request: CProductInfo_GetBundleDetails_Request,
  ): Promise<CProductInfo_GetBundleDetails_Response>;
  abstract GetCddbPackages(
    request: CProductInfo_GetCddbPackages_Request,
  ): Promise<CProductInfo_GetCddbPackages_Response>;
  abstract GetCommittedAppInfoSections(
    request: CProductInfo_AppInfoSection_GetCommittedSections_Request,
  ): Promise<CProductInfo_AppInfoSection_GetCommittedSections_Response>;
  abstract GetCostSetFromPriceGuideline(
    request: CProductInfo_GetCostSetFromPriceGuideline_Request,
  ): Promise<CProductInfo_GetCostSetFromPriceGuideline_Response>;
  abstract GetCouponDefinition(
    request: CProductInfo_GetCouponDefinition_Request,
  ): Promise<CProductInfo_GetCouponDefinition_Response>;
  abstract GetCouponDefinitionList(
    request: CProductInfo_GetCouponDefinitionList_Request,
  ): Promise<CProductInfo_GetCouponDefinitionList_Response>;
  abstract GetCurrencyCodeForCountry(
    request: CProductInfo_GetCurrencyCodeForCountry_Request,
  ): Promise<CProductInfo_GetCurrencyCodeForCountry_Response>;
  abstract GetCurrentRecommendedPricingID(
    request: CProductInfo_GetCurrentRecommendedPricingID_Request,
  ): Promise<CProductInfo_GetCurrentRecommendedPricingID_Response>;
  abstract GetHasUncommittedChanges(
    request: CProductInfo_AppInfoSection_GetHasUncommittedChanges_Request,
  ): Promise<CProductInfo_AppInfoSection_GetHasUncommittedChanges_Response>;
  abstract GetMasterDiscountDetails(
    request: CProductInfo_GetMasterDiscountDetails_Request,
  ): Promise<CProductInfo_GetMasterDiscountDetails_Response>;
  abstract GetMaxCouponDiscount(
    request: CProductInfo_GetMaxCouponDiscount_Request,
  ): Promise<CProductInfo_GetMaxCouponDiscount_Response>;
  abstract GetPackageDiscountsByIds(
    request: CProductInfo_GetPackageDiscountsByIds_Request,
  ): Promise<CProductInfo_GetPackageDiscountsByIds_Response>;
  abstract GetPackageLastPriceRaise(
    request: CProductInfo_GetPackageLastPriceRaise_Request,
  ): Promise<CProductInfo_GetPackageLastPriceRaise_Response>;
  abstract GetPackagePrice(
    request: CProductInfo_GetPackagePrice_Request,
  ): Promise<CProductInfo_GetPackagePrice_Response>;
  abstract GetPackagesAndUSDPriceForApps(
    request: CProductInfo_GetPackagesAndUSDPriceForApps_Request,
  ): Promise<CProductInfo_GetPackagesAndUSDPriceForApps_Response>;
  abstract GetPackagesDiscounts(
    request: CProductInfo_GetPackagesDiscounts_Request,
  ): Promise<CProductInfo_GetPackagesDiscounts_Response>;
  abstract GetPackagesDiscountsByTimeRange(
    request: CProductInfo_GetPackagesDiscountsByTimeRange_Request,
  ): Promise<CProductInfo_GetPackagesDiscountsByTimeRange_Response>;
  abstract GetPhysicalItemList(
    request: CProductInfo_GetPhysicalItemList_Request,
  ): Promise<CProductInfo_GetPhysicalItemList_Response>;
  abstract GetPhysicalItems(
    request: CProductInfo_GetPhysicalItems_Request,
  ): Promise<CProductInfo_GetPhysicalItems_Response>;
  abstract GetPriceProposalHistory(
    request: CProductInfo_GetPriceProposalHistory_Request,
  ): Promise<CProductInfo_GetPriceProposalHistory_Response>;
  abstract GetPricesForMultiplePackages(
    request: CProductInfo_GetPricesForMultiplePackages_Request,
  ): Promise<CProductInfo_GetPricesForMultiplePackages_Response>;
  abstract GetPricingGuidelinesFromDatabase(
    request: CProductInfo_GetPricingGuidelinesFromDatabase_Request,
  ): Promise<CProductInfo_GetPricingGuidelinesFromDatabase_Response>;
  abstract GetPricingGuidelinesSubmissionFloor(
    request: CProductInfo_GetPricingGuidelinesSubmissionFloor_Request,
  ): Promise<CProductInfo_GetPricingGuidelinesSubmissionFloor_Response>;
  abstract GetPricingGuidelinesVisibilityFloor(
    request: CProductInfo_GetPricingGuidelinesVisibilityFloor_Request,
  ): Promise<CProductInfo_GetPricingGuidelinesVisibilityFloor_Response>;
  abstract GetPricingHistory(
    request: CProductInfo_GetPricingHistory_Request,
  ): Promise<CProductInfo_GetPricingHistory_Response>;
  abstract GetPricingToolData(
    request: CProductInfo_GetPricingToolData_Request,
  ): Promise<CProductInfo_GetPricingToolData_Response>;
  abstract GetProposedPrices(
    request: CProductInfo_GetProposedPrices_Request,
  ): Promise<CProductInfo_GetProposedPrices_Response>;
  abstract GetUncommittedAppInfoSections(
    request: CProductInfo_AppInfoSection_GetUncommittedSections_Request,
  ): Promise<CProductInfo_AppInfoSection_GetUncommittedSections_Response>;
  abstract ModifyBundle(
    request: CProductInfo_ModifyBundle_Request,
  ): Promise<CProductInfo_ModifyBundle_Response>;
  abstract NotifyAppLaunchOptionUpdated(
    request: CProductInfo_AppLaunchOptionUpdated_Notification,
  ): Promise<void>;
  abstract NotifyAppRetirementUpdated(
    request: CProductInfo_AppRetirementUpdated_Notification,
  ): Promise<void>;
  abstract NotifyForceReloadAppsInSolr(
    request: CProductInfo_NotifyForceReloadAppsInSolr_Notification,
  ): Promise<void>;
  abstract PublishCouponDefinition(
    request: CProductInfo_PublishCouponDefinition_Request,
  ): Promise<CProductInfo_PublishCouponDefinition_Response>;
  abstract RevertAppInfoSection(
    request: CProductInfo_AppInfoSection_Revert_Request,
  ): Promise<CProductInfo_AppInfoSection_Revert_Response>;
  abstract RevertUnchangedAppInfoSections(
    request: CProductInfo_AppInfoSection_RevertUnchanged_Request,
  ): Promise<CProductInfo_AppInfoSection_RevertUnchanged_Response>;
  abstract SaveAppInfoSection(
    request: CProductInfo_AppInfoSection_Save_Request,
  ): Promise<CProductInfo_AppInfoSection_Save_Response>;
  abstract SaveCouponDefinition(
    request: CProductInfo_SaveCouponDefinition_Request,
  ): Promise<CProductInfo_SaveCouponDefinition_Response>;
  abstract SearchForPackages(
    request: CProductInfo_SearchForPackages_Request,
  ): Promise<CProductInfo_SearchForPackages_Response>;
  abstract SetCddbPackages(
    request: CProductInfo_SetCddbPackages_Request,
  ): Promise<CProductInfo_SetCddbPackages_Response>;
  abstract SetPackagePrice(
    request: CProductInfo_SetPackagePrice_Request,
  ): Promise<CProductInfo_SetPackagePrice_Response>;
  abstract SetPhysicalItem(
    request: CProductInfo_SetPhysicalItem_Request,
  ): Promise<CProductInfo_SetPhysicalItem_Response>;
  abstract SetRichPresenceLocalization(
    request: CProductInfo_SetRichPresenceLocalization_Request,
  ): Promise<CProductInfo_SetRichPresenceLocalization_Response>;
  abstract SetSteamChinaPartnerSiteToolsEnabled(
    request: CProductInfo_SetSteamChinaPartnerSiteToolsEnabled_Request,
  ): Promise<CProductInfo_SetSteamChinaPartnerSiteToolsEnabled_Response>;
  abstract UpdateAdditionalRevenueShareAppDetails(
    request: CProductInfo_UpdateAdditionalRevenueShareAppDetails_Notification,
  ): Promise<void>;
  abstract UpdateAppsWithSpecialDLCCache(
    request: CProductInfo_UpdateAppsWithSpecialDLCCache_Notification,
  ): Promise<void>;
  abstract UpdateCddbPackages(
    request: CProductInfo_UpdateCddbPackages_Request,
  ): Promise<CProductInfo_UpdateCddbPackages_Response>;
  abstract UpdateMultipleDiscounts(
    request: CProductInfo_UpdateMultipleDiscounts_Request,
  ): Promise<CProductInfo_UpdateMultipleDiscounts_Response>;
  abstract UpdatePackageDiscount(
    request: CProductInfo_UpdatePackageDiscount_Request,
  ): Promise<CProductInfo_UpdatePackageDiscount_Response>;
  abstract UpdateProposedPrices(
    request: CProductInfo_UpdateProposedPrices_Request,
  ): Promise<CProductInfo_UpdateProposedPrices_Response>;
  abstract UpdateStandaloneDLCCache(
    request: CProductInfo_UpdateStandaloneDLCCache_Notification,
  ): Promise<void>;
  abstract WaitForEditsToGoLive(
    request: CProductInfo_WaitForEditsToGoLive_Request,
  ): Promise<CProductInfo_WaitForEditsToGoLive_Response>;
}
