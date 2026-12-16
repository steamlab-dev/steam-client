/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface AIContentSurvey {
  desc_code_generated?: string;
  desc_copyright_infringement_guarantee?: string;
  desc_content_moderation_strategy?: string;
  external_service_name?: string;
  external_service_url?: string;
  desc_external_service_how_content_available_to_players?: string;
  desc_external_service_monetization?: string;
}

export interface AppRating {
  rating_agency?: number;
  rating?: string;
  source?: number;
  banned?: boolean;
  required_age?: number;
  use_age_gate?: boolean;
  aux_data?: AppRatingAuxData;
  agency_rating?: number;
}

export interface AppRatingAuxData {
  descriptors?: string[];
  interactive_elements?: string[];
  official_id?: string;
  esrb_online_music_not_rated?: boolean;
  esrb_online_interactions_not_rated?: boolean;
  descriptor_images?: number[];
}

export interface CAppContentDescriptors_GetActiveSurvey_Request {
  appid?: number;
  include_descriptors?: boolean;
  include_keyvalues?: boolean;
  include_categories?: boolean;
  include_ai_survey?: boolean;
  include_all_ratings?: boolean;
}

export interface CAppContentDescriptors_GetSurvey_Response {
  surveyid?: bigint;
  survey?: ContentDescriptorSurvey;
}

export interface CAppContentDescriptors_GetWorkingSurvey_Request {
  appid?: number;
  include_descriptors?: boolean;
  include_keyvalues?: boolean;
  include_categories?: boolean;
  include_ai_survey?: boolean;
  include_all_ratings?: boolean;
}

export interface ContentDescriptor {
  id?: number;
}

export interface ContentDescriptorSurvey {
  surveyid?: bigint;
  state?: number;
  descriptors?: ContentDescriptor[];
  timestamp_started?: number;
  timestamp_updated?: number;
  timestamp_finished?: number;
  accountid?: number;
  developer_notes?: string;
  keyvalues?: string;
  ratings?: GeneratedGameRatings;
  categories?: number[];
  ai_survey?: AIContentSurvey;
  internal_notes?: string;
  all_ratings?: AppRating[];
  sections_reviewed?: SurveySectionReviewed[];
  disclosure?: ContentSurveyDisclosure;
  inherited_surveyid?: bigint;
  started_from_scratch?: boolean;
  survey_aux_data?: ContentSurveyAuxData;
  source?: number;
  flags?: bigint;
}

export interface ContentSurveyAuxData {
  disclosure?: ContentSurveyDisclosure;
  interactive_elements?: number[];
}

export interface ContentSurveyDisclosure {
  customer_notes?: ContentSurveyLocalizedText[];
  customer_notes_ai?: ContentSurveyLocalizedText[];
  mature_tags?: number[];
  has_mature_content?: boolean;
  ai_external_service_name?: string;
  ai_external_service_url?: string;
}

export interface ContentSurveyLocalizedText {
  elanguage?: number;
  text?: string;
}

export interface GeneratedGameContent {
  content_category?: number;
  questionaire_categories?: number[];
}

export interface GeneratedGameRating {
  rating_agency?: string;
  rating?: string;
  required_age?: number;
  descriptors?: string[];
  banned?: boolean;
}

export interface GeneratedGameRatings {
  timestamp_generated?: number;
  generated_version?: number;
  ratings?: GeneratedGameRating[];
  content_categories?: GeneratedGameContent[];
}

export interface SurveySectionReviewed {
  survey_section?: number;
  time_reviewed?: number;
  accountid_reviewer?: number;
}

export abstract class AppContentDescriptorService {
  abstract GetActiveSurvey(
    request: CAppContentDescriptors_GetActiveSurvey_Request,
  ): Promise<CAppContentDescriptors_GetSurvey_Response>;
  abstract GetWorkingSurvey(
    request: CAppContentDescriptors_GetWorkingSurvey_Request,
  ): Promise<CAppContentDescriptors_GetSurvey_Response>;
}
