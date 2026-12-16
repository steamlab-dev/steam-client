/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { WebUINoResponse } from "./webuimessages_base";

export const EQueryCache = {
  k_eQueryCacheInvalid: 0,
  k_eQueryCacheAchievements: 1,
  k_eQueryCacheStoreItems: 2,
} as const;

export type EQueryCache = (typeof EQueryCache)[keyof typeof EQueryCache];

export interface CQueryCache_GetDocument_Request {
  cache?: EQueryCache;
  key_parts?: string[];
  max_age_seconds?: number;
}

export interface CQueryCache_GetDocument_Response {
  data?: Buffer;
}

export interface CQueryCache_SetDocument_Notification {
  cache?: EQueryCache;
  key_parts?: string[];
  data?: Buffer;
}

export abstract class QueryCacheService {
  abstract GetDocument(
    request: CQueryCache_GetDocument_Request,
  ): Promise<CQueryCache_GetDocument_Response>;
  abstract SetDocument(request: CQueryCache_SetDocument_Notification): Promise<WebUINoResponse>;
}
