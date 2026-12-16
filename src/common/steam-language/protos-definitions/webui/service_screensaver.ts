/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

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

export abstract class ScreensaverService {
  abstract ForceScreensaver(
    request: CScreensaver_ForceScreensaver_Request,
  ): Promise<CScreensaver_ForceScreensaver_Response>;
  abstract GetActiveState(
    request: CScreensaver_GetActiveState_Request,
  ): Promise<CScreensaver_GetActiveState_Response>;
  abstract GetLocalScreensavers(
    request: CScreensaver_GetLocalScreensavers_Request,
  ): Promise<CScreensaver_GetLocalScreensavers_Response>;
  abstract NotifyActiveStateChanged(
    request: CScreensaver_ActiveStateChanged_Notification,
  ): Promise<void>;
}
