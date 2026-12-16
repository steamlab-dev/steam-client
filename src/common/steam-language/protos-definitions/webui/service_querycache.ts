/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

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

export abstract class QueryCacheService {
  abstract GetDocument(
    request: CQueryCache_GetDocument_Request,
  ): Promise<CQueryCache_GetDocument_Response>;
  abstract SetDocument(request: CQueryCache_SetDocument_Notification): Promise<void>;
}
