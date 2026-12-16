/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CSupportAgents_GetQuickText_Request {
  quicktext_id?: number;
  language?: string;
  from_sql?: boolean;
}

export interface CSupportAgents_GetQuickText_Response {
  quicktext?: CSupportData_QuickText;
  english_reference?: CSupportData_QuickTextContent;
  localization_url?: string;
}

export interface CSupportData_QuickText {
  quicktext_id?: number;
  requires_update?: boolean;
  title?: string;
  hidden?: boolean;
  approved?: boolean;
  help_request_types?: number[];
  content?: CSupportData_QuickTextContent;
  button_text?: string;
  replacement?: boolean;
  payment_methods?: number[];
  appids?: number[];
  escalation_level?: number;
  partner_only?: boolean;
}

export interface CSupportData_QuickTextContent {
  content?: string;
  major_revision?: number;
  minor_revision?: number;
  author?: number;
  last_update?: number;
  language?: number;
}

export abstract class SupportAgentsService {
  abstract GetQuickText(
    request: CSupportAgents_GetQuickText_Request,
  ): Promise<CSupportAgents_GetQuickText_Response>;
}
