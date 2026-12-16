/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { StoreBrowseContext, StoreItemID } from "./common";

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

export abstract class StoreRecommendationsService {
  abstract GetLiveSales(
    request: CStoreRecommendations_GetLiveSales_Request,
  ): Promise<CStoreRecommendations_GetLiveSales_Response>;
  abstract GetPackagePurchaseRecommendations(
    request: CStoreRecommendations_GetPackagePurchaseRecommendations_Request,
  ): Promise<CStoreRecommendations_GetPackagePurchaseRecommendations_Response>;
  abstract GetPackagePurchaseRecommendationsForItems(
    request: CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Request,
  ): Promise<CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response>;
}
