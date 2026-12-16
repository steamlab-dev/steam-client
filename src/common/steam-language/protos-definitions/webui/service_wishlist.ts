/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type {
  CUserInterface_NavData,
  StoreBrowseContext,
  StoreBrowseItemDataRequest,
  StoreItem,
} from "./common";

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

export abstract class WishlistService {
  abstract AddToWishlist(
    request: CWishlist_AddToWishlist_Request,
  ): Promise<CWishlist_AddToWishlist_Response>;
  abstract AddWishlistItemCategory(
    request: CWishlist_AddWishlistItemCategory_Request,
  ): Promise<CWishlist_AddWishlistItemCategory_Response>;
  abstract GetItemCategories(
    request: CWishlist_GetItemCategories_Request,
  ): Promise<CWishlist_GetItemCategories_Response>;
  abstract GetSharedWishlistCategories(
    request: CWishlist_GetSharedWishlistCategories_Request,
  ): Promise<CWishlist_GetSharedWishlistCategories_Response>;
  abstract GetWishlist(
    request: CWishlist_GetWishlist_Request,
  ): Promise<CWishlist_GetWishlist_Response>;
  abstract GetWishlistCategories(
    request: CWishlist_GetWishlistCategories_Request,
  ): Promise<CWishlist_GetWishlistCategories_Response>;
  abstract GetWishlistItemCount(
    request: CWishlist_GetWishlistItemCount_Request,
  ): Promise<CWishlist_GetWishlistItemCount_Response>;
  abstract GetWishlistItemsOnSale(
    request: CWishlist_GetWishlistItemsOnSale_Request,
  ): Promise<CWishlist_GetWishlistItemsOnSale_Response>;
  abstract GetWishlistSortedFiltered(
    request: CWishlist_GetWishlistSortedFiltered_Request,
  ): Promise<CWishlist_GetWishlistSortedFiltered_Response>;
  abstract RemoveFromWishlist(
    request: CWishlist_RemoveFromWishlist_Request,
  ): Promise<CWishlist_RemoveFromWishlist_Response>;
  abstract RemoveWishlistItemCategory(
    request: CWishlist_RemoveWishlistItemCategory_Request,
  ): Promise<CWishlist_RemoveWishlistItemCategory_Response>;
  abstract RenameWishlistCategory(
    request: CWishlist_RenameWishlistCategory_Request,
  ): Promise<CWishlist_RenameWishlistCategory_Response>;
  abstract SetWishlistCategoryNotifications(
    request: CWishlist_SetWishlistCategoryNotifications_Request,
  ): Promise<CWishlist_SetWishlistCategoryNotifications_Response>;
  abstract SetWishlistItemCategoryBulk(
    request: CWishlist_SetWishlistItemCategoryBulk_Request,
  ): Promise<CWishlist_SetWishlistItemCategoryBulk_Response>;
}
