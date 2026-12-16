/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface AdditionalSubjectData {
  data?: AdditionalSubjectData_DataEntry[];
}

export interface AdditionalSubjectData_DataEntry {
  key?: string;
  value?: string;
}

export interface CContentModeration_ClaimBatch_Request {
  subject_type?: number;
  moderator_level?: number;
  filters?: ReportedContentCoordinates[];
}

export interface CContentModeration_ClaimBatch_Response {
  subjects?: ContentReportSubject[];
}

export interface CContentModeration_EscalateSubjectByID_Request {
  reported_content_id?: bigint;
  new_level?: number;
  reason?: number;
  note?: string;
}

export type CContentModeration_EscalateSubjectByID_Response = Record<string, never>;

export interface CContentModeration_GetAuditLogByID_Request {
  reported_content_id?: bigint;
}

export interface CContentModeration_GetAuditLogByID_Response {
  entries?: CContentModeration_GetAuditLogByID_Response_AuditLogEntry[];
}

export interface CContentModeration_GetAuditLogByID_Response_AuditLogEntry {
  timestamp?: number;
  actor_steamid?: bigint;
  automated_action?: boolean;
  action?: number;
  additional_json_data?: string;
  actor_is_support?: boolean;
  actor_account_status?: ContentModerationAccountStatus;
}

export interface CContentModeration_GetClaimedSubjects_Request {
  steamid?: bigint;
}

export interface CContentModeration_GetClaimedSubjects_Response {
  subjects?: ContentReportSubject[];
}

export interface CContentModeration_GetDailyModerationStatistics_Request {
  rtime_start_date?: number;
  rtime_end_date?: number;
  subject_type?: number;
}

export interface CContentModeration_GetDailyModerationStatistics_Response {
  stats?: CContentModeration_GetDailyModerationStatistics_Response_DayStatistics[];
}

export interface CContentModeration_GetDailyModerationStatistics_Response_DayStatistics {
  rtime_date?: number;
  times_unresolved?: number;
  times_resolved?: number;
}

export interface CContentModeration_GetModeratorActivity_Request {
  steamid?: bigint;
  rt_start?: number;
}

export interface CContentModeration_GetModeratorActivity_Response {
  activities?: CContentModeration_GetModeratorActivity_Response_ModerationActivity[];
}

export interface CContentModeration_GetModeratorActivity_Response_ModerationActivity {
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  timestamp?: number;
  action?: number;
  json_data?: string;
  reported_content_id?: bigint;
}

export interface CContentModeration_GetModeratorPreferences_Request {
  steamid?: bigint;
}

export interface CContentModeration_GetModeratorPreferences_Response {
  preferred_level?: number;
  enabled_subject_types?: number[];
}

export interface CContentModeration_GetOldestUnresolvedSubjects_Request {
  subject_type?: number;
  count?: number;
}

export interface CContentModeration_GetOldestUnresolvedSubjects_Response {
  subjects?: CContentModeration_GetOldestUnresolvedSubjects_Response_Subject[];
}

export interface CContentModeration_GetOldestUnresolvedSubjects_Response_Subject {
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  reported_content_id?: bigint;
}

export interface CContentModeration_GetOneReportSubmittedByUser_Request {
  steamid?: bigint;
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  reported_content_id?: bigint;
}

export interface CContentModeration_GetOneReportSubmittedByUser_Response {
  content_report?: ContentReport;
}

export interface CContentModeration_GetReportedContent_Request {
  coordinates?: ReportedContentCoordinates;
}

export interface CContentModeration_GetReportedContent_Response {
  subjects?: ContentReportSubject[];
}

export interface CContentModeration_GetReportedContentByID_Request {
  reported_content_id?: bigint;
  include_reporter_account_status?: boolean;
}

export interface CContentModeration_GetReportedContentByID_Response {
  subject?: ContentReportSubject;
}

export interface CContentModeration_GetReportedSubjectsByOwner_Request {
  steamid?: bigint;
}

export interface CContentModeration_GetReportedSubjectsByOwner_Response {
  subject?: ContentReportSubject[];
}

export interface CContentModeration_GetReporterCooldown_Request {
  steamid?: bigint;
}

export interface CContentModeration_GetReporterCooldown_Response {
  rtime_cooldown_ends?: number;
}

export interface CContentModeration_GetReporterStats_Request {
  steamid?: bigint;
}

export interface CContentModeration_GetReporterStats_Response {
  total_reports?: number;
  total_acquitted_reports?: number;
  reports_in_last_week?: number;
  acquitted_reports_in_last_week?: number;
}

export interface CContentModeration_GetReportsSubmittedByUser_Request {
  steamid?: bigint;
  start?: number;
  count?: number;
}

export interface CContentModeration_GetReportsSubmittedByUser_Response {
  content_report?: ContentReport[];
  total_count?: number;
}

export type CContentModeration_GetSubjectOverview_Request = Record<string, never>;

export interface CContentModeration_GetSubjectOverview_Response {
  buckets?: CContentModeration_GetSubjectOverview_Response_Bucket[];
  pending_for_any_moderator?: number;
  pending_for_supervisor?: number;
  pending_for_valve?: number;
}

export interface CContentModeration_GetSubjectOverview_Response_Bucket {
  subject_type?: number;
  unresolved_count?: number;
  oldest_unresolved?: number;
  unclaimed_count?: number;
  oldest_disputed?: number;
  disputed_count?: number;
  unclaimed_disputed_count?: number;
  pending_for_any_moderator?: number;
  pending_for_supervisor?: number;
  pending_for_valve?: number;
  oldest_unresolved_for_any_moderator?: number;
  oldest_unresolved_for_supervisor?: number;
  oldest_unresolved_for_valve?: number;
  coordinates?: ReportedContentCoordinates;
  claimable_for_any_moderator?: number;
  claimable_for_supervisor?: number;
  claimable_for_valve?: number;
}

export interface CContentModeration_OwnerDisputeModeration_Request {
  reported_content_id?: bigint;
  details?: string;
}

export type CContentModeration_OwnerDisputeModeration_Response = Record<string, never>;

export interface CContentModeration_ReleaseSubjects_Request {
  subjects_to_release?: ContentReportSubjectKey[];
}

export type CContentModeration_ReleaseSubjects_Response = Record<string, never>;

export interface CContentModeration_ReporterDisputeModeration_Request {
  reported_content_id?: bigint;
  report_id?: bigint;
  dispute_details?: string;
}

export type CContentModeration_ReporterDisputeModeration_Response = Record<string, never>;

export interface CContentModeration_ResolveByID_Request {
  reported_content_id?: bigint;
  reason?: number;
  note?: string;
  resolution?: number;
  resolved_by_automation?: number;
  sanctions_applied?: ContentReportSubjectSanction[];
  skip_lock?: boolean;
}

export type CContentModeration_ResolveByID_Response = Record<string, never>;

export interface CContentModeration_SetModeratorPreferences_Request {
  preferred_level?: number;
  enabled_subject_types?: CContentModeration_SetModeratorPreferences_Request_SubjectTypeList;
}

export interface CContentModeration_SetModeratorPreferences_Request_SubjectTypeList {
  subject_types?: number[];
}

export type CContentModeration_SetModeratorPreferences_Response = Record<string, never>;

export interface CContentModeration_SustainModerationByID_Request {
  reported_content_id?: bigint;
}

export type CContentModeration_SustainModerationByID_Response = Record<string, never>;

export interface CContentModeration_UpdateReporterCooldown_Request {
  steamid?: bigint;
  rtime_cooldown_ends?: number;
  acquit_unresolved_reports?: boolean;
}

export type CContentModeration_UpdateReporterCooldown_Response = Record<string, never>;

export interface CContentModeration_UpdateSubjectByID_Request {
  reported_content_id?: bigint;
  csam_status?: number;
  terrorism_status?: number;
  credible_threat_of_violence_status?: number;
  additional_subject_data?: AdditionalSubjectData;
  owner_dispute_details?: string;
}

export type CContentModeration_UpdateSubjectByID_Response = Record<string, never>;

export interface CContentModeration_WriteToAuditLogByID_Request {
  reported_content_id?: bigint;
  action?: number;
  automated_action?: boolean;
  additional_json_data?: string;
  actor_steamid?: bigint;
}

export type CContentModeration_WriteToAuditLogByID_Response = Record<string, never>;

export interface ContentModerationAccountStatus {
  is_support?: boolean;
  is_developer?: boolean;
  trust_bucket?: number;
}

export interface ContentReport {
  report_id?: bigint;
  reporter_steamid?: bigint;
  time_reported?: number;
  report_reason?: number;
  report_text?: string;
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  resolved?: number;
  time_resolved?: number;
  resolver_steamid?: bigint;
  time_notified?: number;
  additional_subject_data?: AdditionalSubjectData;
  time_disputed?: number;
  dispute_details?: string;
  dispute_resolver_steamid?: bigint;
  dispute_resolved?: number;
  time_dispute_resolved?: number;
  detected_by_automation?: boolean;
  resolved_by_automation?: number;
  content_moderated_reason?: number;
  dispute_resolved_reason?: number;
  sanctions_applied?: ContentReportSubjectSanction[];
  sanctions_applied_on_dispute?: ContentReportSubjectSanction[];
  reported_content_id?: bigint;
  coordinates?: ReportedContentCoordinates;
  reporter_is_support?: boolean;
  reporter_account_status?: ContentModerationAccountStatus;
}

export interface ContentReportSubject {
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  owner_steam_id?: bigint;
  language?: number;
  resolved?: number;
  time_resolved?: number;
  unresolved_report_count?: number;
  oldest_unresolved_report_time?: number;
  resolver_steamid?: bigint;
  assigned_moderator_steamid?: bigint;
  time_claimed_by_moderator?: bigint;
  reports?: ContentReport[];
  additional_subject_data?: AdditionalSubjectData;
  csam_status?: number;
  terrorism_status?: number;
  content_moderated_reason?: number;
  unresolved_dispute_count?: number;
  oldest_unresolved_dispute_time?: number;
  owner_dispute_time?: number;
  owner_dispute_resolved_time?: number;
  owner_dispute_details?: string;
  required_moderator_level?: number;
  resolved_by_automation?: number;
  detected_by_automation?: boolean;
  credible_threat_of_violence_status?: number;
  sanctions_applied?: ContentReportSubjectSanction[];
  sanctions_applied_after_dispute?: ContentReportSubjectSanction[];
  decision_reversed?: boolean;
  reported_content_id?: bigint;
  coordinates?: ReportedContentCoordinates;
}

export interface ContentReportSubjectKey {
  subject_type?: number;
  subject_group_id?: bigint;
  subject_id?: bigint;
  reported_content_id?: bigint;
}

export interface ContentReportSubjectSanction {
  sanction?: number;
  days?: number;
  escalate_to?: number;
}

export interface ReportedContentCoordinates {
  subject_type?: number;
  steamid?: bigint;
  forum?: bigint;
  topic?: bigint;
  comment?: bigint;
  comment_thread_id?: bigint;
  sender_account_id?: number;
  chat_message_rtime?: number;
  chat_message_ordinal?: number;
  chat_group_id?: bigint;
  chat_room_id?: bigint;
  receiver_account_id?: number;
  published_file_id?: bigint;
  ugc_content_type?: number;
  appid?: number;
}

export abstract class ContentModerationService {
  abstract ClaimBatch(
    request: CContentModeration_ClaimBatch_Request,
  ): Promise<CContentModeration_ClaimBatch_Response>;
  abstract EscalateSubjectByID(
    request: CContentModeration_EscalateSubjectByID_Request,
  ): Promise<CContentModeration_EscalateSubjectByID_Response>;
  abstract GetAuditLogByID(
    request: CContentModeration_GetAuditLogByID_Request,
  ): Promise<CContentModeration_GetAuditLogByID_Response>;
  abstract GetClaimedSubjects(
    request: CContentModeration_GetClaimedSubjects_Request,
  ): Promise<CContentModeration_GetClaimedSubjects_Response>;
  abstract GetDailyModerationStatistics(
    request: CContentModeration_GetDailyModerationStatistics_Request,
  ): Promise<CContentModeration_GetDailyModerationStatistics_Response>;
  abstract GetModeratorActivity(
    request: CContentModeration_GetModeratorActivity_Request,
  ): Promise<CContentModeration_GetModeratorActivity_Response>;
  abstract GetModeratorPreferences(
    request: CContentModeration_GetModeratorPreferences_Request,
  ): Promise<CContentModeration_GetModeratorPreferences_Response>;
  abstract GetOldestUnresolvedSubjects(
    request: CContentModeration_GetOldestUnresolvedSubjects_Request,
  ): Promise<CContentModeration_GetOldestUnresolvedSubjects_Response>;
  abstract GetOneReportSubmittedByUser(
    request: CContentModeration_GetOneReportSubmittedByUser_Request,
  ): Promise<CContentModeration_GetOneReportSubmittedByUser_Response>;
  abstract GetReportedContent(
    request: CContentModeration_GetReportedContent_Request,
  ): Promise<CContentModeration_GetReportedContent_Response>;
  abstract GetReportedContentByID(
    request: CContentModeration_GetReportedContentByID_Request,
  ): Promise<CContentModeration_GetReportedContentByID_Response>;
  abstract GetReportedSubjectsByOwner(
    request: CContentModeration_GetReportedSubjectsByOwner_Request,
  ): Promise<CContentModeration_GetReportedSubjectsByOwner_Response>;
  abstract GetReporterCooldown(
    request: CContentModeration_GetReporterCooldown_Request,
  ): Promise<CContentModeration_GetReporterCooldown_Response>;
  abstract GetReporterStats(
    request: CContentModeration_GetReporterStats_Request,
  ): Promise<CContentModeration_GetReporterStats_Response>;
  abstract GetReportsSubmittedByUser(
    request: CContentModeration_GetReportsSubmittedByUser_Request,
  ): Promise<CContentModeration_GetReportsSubmittedByUser_Response>;
  abstract GetSubjectOverview(
    request: CContentModeration_GetSubjectOverview_Request,
  ): Promise<CContentModeration_GetSubjectOverview_Response>;
  abstract OwnerDisputeModeration(
    request: CContentModeration_OwnerDisputeModeration_Request,
  ): Promise<CContentModeration_OwnerDisputeModeration_Response>;
  abstract ReleaseSubjects(
    request: CContentModeration_ReleaseSubjects_Request,
  ): Promise<CContentModeration_ReleaseSubjects_Response>;
  abstract ReporterDisputeModeration(
    request: CContentModeration_ReporterDisputeModeration_Request,
  ): Promise<CContentModeration_ReporterDisputeModeration_Response>;
  abstract ResolveByID(
    request: CContentModeration_ResolveByID_Request,
  ): Promise<CContentModeration_ResolveByID_Response>;
  abstract SetModeratorPreferences(
    request: CContentModeration_SetModeratorPreferences_Request,
  ): Promise<CContentModeration_SetModeratorPreferences_Response>;
  abstract SustainModerationByID(
    request: CContentModeration_SustainModerationByID_Request,
  ): Promise<CContentModeration_SustainModerationByID_Response>;
  abstract UpdateReporterCooldown(
    request: CContentModeration_UpdateReporterCooldown_Request,
  ): Promise<CContentModeration_UpdateReporterCooldown_Response>;
  abstract UpdateSubjectByID(
    request: CContentModeration_UpdateSubjectByID_Request,
  ): Promise<CContentModeration_UpdateSubjectByID_Response>;
  abstract WriteToAuditLogByID(
    request: CContentModeration_WriteToAuditLogByID_Request,
  ): Promise<CContentModeration_WriteToAuditLogByID_Response>;
}
