/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { NotImplemented } from "./common_base";

export interface CSteamML_Debug_Response {
  inference_response?: CSteamML_Inference_Response;
  model_table?: CSteamML_Debug_Response_CModelTable[];
}

export interface CSteamML_Debug_Response_CModelTable {
  modelid?: bigint;
  pipeline_stage?: string;
  schema_table?: CSteamML_Debug_Response_CModelTable_CSchemaTable[];
}

export interface CSteamML_Debug_Response_CModelTable_CSchemaTable {
  schemaid?: bigint;
  entry?: CSteamML_Debug_Response_CModelTable_CSchemaTable_CTableEntry[];
}

export interface CSteamML_Debug_Response_CModelTable_CSchemaTable_CTableEntry {
  header?: string;
  float_val?: number;
  int_val?: number;
}

export interface CSteamML_Inference_Response {
  trust?: CSteamML_Inference_Response_CTrustPrediction;
}

export interface CSteamML_Inference_Response_CTrustPrediction {
  prediction?: CSteamML_Inference_Response_CTrustPrediction_Prediction[];
}

export interface CSteamML_Inference_Response_CTrustPrediction_Prediction {
  modelid?: bigint;
  score_times_1e9?: number;
}

export interface Trust_GetTrustHistory_Request {
  steamid?: bigint;
  appid?: number;
}

export interface Trust_GetTrustHistory_Response {
  trust_values?: Trust_GetTrustHistory_Response_CTrustValue[];
  modelid_active?: bigint;
}

export interface Trust_GetTrustHistory_Response_CTrustValue {
  appid?: number;
  calc_time?: number;
  value?: number;
  modelid?: bigint;
}

export interface Trust_GetTrustScore_Request {
  steamid?: bigint;
  appid?: number;
}

export interface Trust_GetTrustScore_Response {
  trust_score?: number;
  precision?: number;
  account_age?: number;
  account_bucket?: number;
  related_account?: number;
  related_account_confidence?: number;
  related_account_confidence_score?: number;
  inference_eresult?: number;
}

export interface Trust_GetTrustScoreInternal_Request {
  steamid?: bigint;
  appid?: number;
  ignore_future_bans?: boolean;
  force_bucket_write?: boolean;
}

export interface Trust_GetTrustScoreInternal_Response {
  trust_score?: number;
  precision?: number;
  account_age?: number;
  account_bucket?: number;
  related_account?: number;
  inference_eresult?: number;
}

export interface Trust_GetTrustValueDebug_Request {
  steamid?: bigint;
  appid?: number;
}

export interface Trust_GetTrustValueDebug_Response {
  backend_response?: CSteamML_Debug_Response;
}

export interface Trust_GetTrustValueExplained_Request {
  steamid?: bigint;
  appid?: number;
}

export interface Trust_GetTrustValueExplained_Response {
  partialvalues?: Trust_GetTrustValueExplained_Response_Partialvalue[];
}

export interface Trust_GetTrustValueExplained_Response_Partialvalue {
  score_times_1e9?: number;
  schemaid_skipped?: bigint;
}

export abstract class TrustService {
  abstract AccountTrustDeleteDBO(request: NotImplemented): Promise<void>;
  abstract ComputeAccountTrustBucket(request: NotImplemented): Promise<void>;
  abstract ComputeTrustValues(request: NotImplemented): Promise<void>;
  abstract GetTrustHistory(
    request: Trust_GetTrustHistory_Request,
  ): Promise<Trust_GetTrustHistory_Response>;
  abstract GetTrustScore(
    request: Trust_GetTrustScore_Request,
  ): Promise<Trust_GetTrustScore_Response>;
  abstract GetTrustScoreInternal(
    request: Trust_GetTrustScoreInternal_Request,
  ): Promise<Trust_GetTrustScoreInternal_Response>;
  abstract GetTrustValueDebug(
    request: Trust_GetTrustValueDebug_Request,
  ): Promise<Trust_GetTrustValueDebug_Response>;
  abstract GetTrustValueExplained(
    request: Trust_GetTrustValueExplained_Request,
  ): Promise<Trust_GetTrustValueExplained_Response>;
}
