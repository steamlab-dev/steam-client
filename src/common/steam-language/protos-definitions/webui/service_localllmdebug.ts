/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CLocalLLMDebug_ContinueConversation_Request {
  conversation_id?: bigint;
  user_prompt?: string;
  choice_count?: number;
  choice_selected?: number;
}

export interface CLocalLLMDebug_ContinueConversation_Response {
  response?: CLocalLLMDebug_ContinueConversation_Response_Response[];
  think?: string;
}

export interface CLocalLLMDebug_ContinueConversation_Response_Response {
  content?: string;
  think?: string;
}

export interface CLocalLLMDebug_SimpleInference_Request {
  model?: string;
  system_prompt?: string;
  user_prompt?: string;
  json_response_format?: boolean;
}

export interface CLocalLLMDebug_SimpleInference_Response {
  response?: string;
}

export interface CLocalLLMDebug_StartConversation_Request {
  model?: string;
  system_prompt?: string;
  json_response_format?: boolean;
}

export interface CLocalLLMDebug_StartConversation_Response {
  conversation_id?: bigint;
}

export abstract class LocalLLMDebugService {
  abstract ContinueConversation(
    request: CLocalLLMDebug_ContinueConversation_Request,
  ): Promise<CLocalLLMDebug_ContinueConversation_Response>;
  abstract SimpleInference(
    request: CLocalLLMDebug_SimpleInference_Request,
  ): Promise<CLocalLLMDebug_SimpleInference_Response>;
  abstract StartConversation(
    request: CLocalLLMDebug_StartConversation_Request,
  ): Promise<CLocalLLMDebug_StartConversation_Response>;
}
