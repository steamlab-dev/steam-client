/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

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

export abstract class AppService {
  abstract GetCachedDetails(
    request: CApp_GetCachedDetails_Request,
  ): Promise<CApp_GetCachedDetails_Response>;
  abstract SetCachedDetails(
    request: CApp_SetCachedDetails_Request,
  ): Promise<CApp_SetCachedDetails_Response>;
}
