/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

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

export interface CUserAccount_GetOptOutEmailOptions_Request {
  opt_out_token?: string;
}

export interface CPerAppEmailOptions {
  appid?: number;
  opt_out_in_library_events?: boolean;
}

export interface CPerClanEmailOptions {
  clanid?: number;
  opt_out_in_library_events?: boolean;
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

export interface CUserAccount_GetClientWalletDetails_Request {
  include_balance_in_usd?: boolean;
  wallet_region?: number;
  include_formatted_balance?: boolean;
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

export type CUserAccount_GetAccountLinkStatus_Request = Record<string, never>;

export interface CUserAccount_GetAccountLinkStatus_Response {
  pwid?: number;
  identity_verification?: number;
  performed_age_verification?: boolean;
}

export interface CUserAccount_CancelLicenseForApp_Request {
  appid?: number;
}

export type CUserAccount_CancelLicenseForApp_Response = Record<string, never>;

export interface CUserAccount_GetUserCountry_Request {
  steamid?: bigint;
}

export interface CUserAccount_GetUserCountry_Response {
  country?: string;
}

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

export type CUserAccount_GetFriendInviteTokens_Request = Record<string, never>;

export interface CUserAccount_GetFriendInviteTokens_Response {
  tokens?: CUserAccount_CreateFriendInviteToken_Response[];
}

export interface CUserAccount_ViewFriendInviteToken_Request {
  steamid?: bigint;
  invite_token?: string;
}

export interface CUserAccount_ViewFriendInviteToken_Response {
  valid?: boolean;
  steamid?: bigint;
  invite_duration?: bigint;
}

export interface CUserAccount_RedeemFriendInviteToken_Request {
  steamid?: bigint;
  invite_token?: string;
}

export type CUserAccount_RedeemFriendInviteToken_Response = Record<string, never>;

export interface CUserAccount_RevokeFriendInviteToken_Request {
  invite_token?: string;
}

export type CUserAccount_RevokeFriendInviteToken_Response = Record<string, never>;

export interface CUserAccount_RegisterCompatTool_Request {
  compat_tool?: number;
}

export type CUserAccount_RegisterCompatTool_Response = Record<string, never>;

export interface CEmbeddedClient_AuthorizeCurrentDevice_Request {
  steamid?: bigint;
  appid?: number;
  device_info?: string;
  deviceid?: number;
}

export interface CEmbeddedClient_Token {
  steamid?: bigint;
  client_token?: Buffer;
  expiry?: number;
  deviceid?: number;
}

export interface CEmbeddedClient_AuthorizeDevice_Response {
  result?: number;
  token?: CEmbeddedClient_Token;
}

export abstract class UserAccountService {
  abstract GetAvailableValveDiscountPromotions(
    request: CUserAccount_GetAvailableValveDiscountPromotions_Request,
  ): Promise<CUserAccount_GetAvailableValveDiscountPromotions_Response>;
  abstract GetOptOutEmailOptions(
    request: CUserAccount_GetOptOutEmailOptions_Request,
  ): Promise<CUserAccount_GetOptOutEmailOptions_Response>;
  abstract SetOptOutEmailOptions(
    request: CUserAccount_SetOptOutEmailOptions_Request,
  ): Promise<CUserAccount_SetOptOutEmailOptions_Response>;
  abstract GetClientWalletDetails(
    request: CUserAccount_GetClientWalletDetails_Request,
  ): Promise<CUserAccount_GetWalletDetails_Response>;
  abstract GetAccountLinkStatus(
    request: CUserAccount_GetAccountLinkStatus_Request,
  ): Promise<CUserAccount_GetAccountLinkStatus_Response>;
  abstract CancelLicenseForApp(
    request: CUserAccount_CancelLicenseForApp_Request,
  ): Promise<CUserAccount_CancelLicenseForApp_Response>;
  abstract GetUserCountry(
    request: CUserAccount_GetUserCountry_Request,
  ): Promise<CUserAccount_GetUserCountry_Response>;
  abstract CreateFriendInviteToken(
    request: CUserAccount_CreateFriendInviteToken_Request,
  ): Promise<CUserAccount_CreateFriendInviteToken_Response>;
  abstract GetFriendInviteTokens(
    request: CUserAccount_GetFriendInviteTokens_Request,
  ): Promise<CUserAccount_GetFriendInviteTokens_Response>;
  abstract ViewFriendInviteToken(
    request: CUserAccount_ViewFriendInviteToken_Request,
  ): Promise<CUserAccount_ViewFriendInviteToken_Response>;
  abstract RedeemFriendInviteToken(
    request: CUserAccount_RedeemFriendInviteToken_Request,
  ): Promise<CUserAccount_RedeemFriendInviteToken_Response>;
  abstract RevokeFriendInviteToken(
    request: CUserAccount_RevokeFriendInviteToken_Request,
  ): Promise<CUserAccount_RevokeFriendInviteToken_Response>;
  abstract RegisterCompatTool(
    request: CUserAccount_RegisterCompatTool_Request,
  ): Promise<CUserAccount_RegisterCompatTool_Response>;
}

export abstract class EmbeddedClientService {
  abstract AuthorizeCurrentDevice(
    request: CEmbeddedClient_AuthorizeCurrentDevice_Request,
  ): Promise<CEmbeddedClient_AuthorizeDevice_Response>;
}
