/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { WebUINoResponse } from "./webuimessages_base";

export interface CMsgCompatManagerTool {
  name?: string;
  display_name?: string;
  is_default?: boolean;
  is_active?: boolean;
  is_legacy?: boolean;
  is_incompatible?: boolean;
}

export interface CMsgCompatManagerAlias {
  alias?: string;
  display_name?: string;
  current_tool_name?: string;
}

export interface CCompatManager_GetCompatTools_Request {
  appid?: number;
}

export interface CCompatManager_GetCompatTools_Response {
  tools?: CMsgCompatManagerTool[];
  aliases?: CMsgCompatManagerAlias[];
  selected_tool_identifier?: string;
  default_tool_identifier?: string;
}

export interface CCompatManager_SpecifyCompatTool_Request {
  appid?: number;
  tool_name?: string;
}

export type CCompatManager_SpecifyCompatTool_Response = Record<string, never>;

export type CCompatManager_StateChanged_Notification = Record<string, never>;

export abstract class CompatManagerService {
  abstract GetCompatTools(
    request: CCompatManager_GetCompatTools_Request,
  ): Promise<CCompatManager_GetCompatTools_Response>;
  abstract SpecifyCompatTool(
    request: CCompatManager_SpecifyCompatTool_Request,
  ): Promise<CCompatManager_SpecifyCompatTool_Response>;
  abstract NotifyStateChanged(
    request: CCompatManager_StateChanged_Notification,
  ): Promise<WebUINoResponse>;
}
