/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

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

export abstract class PublishedFileCommerceService {
  abstract ChangeForSaleStatus(
    request: CPublishedFileCommerce_ChangeForSaleStatus_Request,
  ): Promise<CPublishedFileCommerce_ChangeForSaleStatus_Response>;
  abstract GetForSaleData(
    request: CPublishedFileCommerce_GetForSaleData_Request,
  ): Promise<CPublishedFileCommerce_GetForSaleData_Response>;
  abstract NotifyPurchaseActivity(
    request: CPublishedFileCommerce_NotifyPurchaseActivity_Request,
  ): Promise<CPublishedFileCommerce_NotifyPurchaseActivity_Response>;
  abstract SetBundleForSaleData(
    request: CPublishedFileCommerce_SetBundleForSaleData_Request,
  ): Promise<CPublishedFileCommerce_SetBundleForSaleData_Response>;
  abstract SetForSaleData(
    request: CPublishedFileCommerce_SetForSaleData_Request,
  ): Promise<CPublishedFileCommerce_SetForSaleData_Response>;
}
