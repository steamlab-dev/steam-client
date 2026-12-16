/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CClan_GetAdjacentPartnerEvents_Request {
  steamid?: bigint;
  clan_event_gid?: bigint;
  clan_announcement_gid?: bigint;
  count_earlier?: number;
  count_later?: number;
  required_tags?: string[];
  require_no_tags?: boolean;
  language_preference?: number[];
  rtime_oldest_date?: number;
  include_old_announcements?: boolean;
  include_old_events?: boolean;
  exclude_tags?: string[];
  event_type_filter?: number[];
  exclude_event_types?: number[];
  only_summaries?: boolean;
}

export interface CClan_GetAdjacentPartnerEvents_Response {
  event_data?: CClanEventData[];
  more_before?: boolean;
  more_after?: boolean;
  clan_is_creator_home?: boolean;
  clan_is_ogg?: boolean;
  clan_is_ovg?: boolean;
}

export interface CClan_GetDraftAndRecentPartnerEventSnippet_Request {
  steamid?: bigint;
  rtime_oldest_date?: number;
}

export interface CClan_GetDraftAndRecentPartnerEventSnippet_Response {
  snippets?: CClan_GetDraftAndRecentPartnerEventSnippet_Response_CEventSnippetData[];
}

export interface CClan_GetDraftAndRecentPartnerEventSnippet_Response_CEventSnippetData {
  gid?: bigint;
  announcement_gid?: bigint;
  hidden?: boolean;
  published?: boolean;
  rtime32_start_time?: number;
  event_name?: string;
  event_type?: number;
}

export interface CClan_GetPartnerEventsByBuildIDRange_Request {
  requests?: CClan_GetPartnerEventsByBuildIDRange_Request_PatchNoteRange[];
  cursor?: string;
  count?: number;
}

export interface CClan_GetPartnerEventsByBuildIDRange_Request_PatchNoteRange {
  appid?: number;
  start_build_id?: number;
  end_build_id?: number;
  branch?: string;
}

export interface CClan_GetPartnerEventsByBuildIDRange_Response {
  matches?: CClan_GetPartnerEventsByBuildIDRange_Response_PatchNotesDesc[];
  num_total_results?: number;
  next_cursor?: string;
}

export interface CClan_GetPartnerEventsByBuildIDRange_Response_PatchNotesDesc {
  appid?: number;
  build_id?: number;
  branch?: string;
  clan_event_gid?: bigint;
  clan_account_id?: number;
}

export interface CClan_GetPartnerEventSummaries_Request {
  steamid?: bigint;
  events?: CClan_GetPartnerEventSummaries_Request_Event[];
  language?: number;
}

export interface CClan_GetPartnerEventSummaries_Request_Event {
  clan_accountid?: number;
  clan_event_gid?: bigint;
  announcement_gid?: bigint;
}

export interface CClan_GetPartnerEventSummaries_Response {
  summaries?: CPartnerEventSummary[];
}

export interface CClan_RespondToClanInvite_Request {
  steamid?: bigint;
  accept?: boolean;
}

export type CClan_RespondToClanInvite_Response = Record<string, never>;

export interface CClanEventData {
  gid?: bigint;
  clan_steamid?: bigint;
  event_name?: string;
  event_type?: number;
  appid?: number;
  server_address?: string;
  server_password?: string;
  rtime32_start_time?: number;
  rtime32_end_time?: number;
  comment_count?: number;
  creator_steamid?: bigint;
  last_update_steamid?: bigint;
  event_notes?: string;
  jsondata?: string;
  announcement_body?: CCommunity_ClanAnnouncementInfo;
  published?: boolean;
  hidden?: boolean;
  rtime32_visibility_start?: number;
  rtime32_visibility_end?: number;
  broadcaster_accountid?: number;
  follower_count?: number;
  ignore_count?: number;
  forum_topic_id?: bigint;
  rtime32_last_modified?: number;
  news_post_gid?: bigint;
  rtime_mod_reviewed?: number;
  featured_app_tagid?: number;
  referenced_appids?: number[];
  build_id?: number;
  build_branch?: string;
  unlisted?: boolean;
  rtime_created?: number;
}

export interface CCommunity_ClanAnnouncementInfo {
  gid?: bigint;
  clanid?: bigint;
  posterid?: bigint;
  headline?: string;
  posttime?: number;
  updatetime?: number;
  body?: string;
  commentcount?: number;
  tags?: string[];
  language?: number;
  hidden?: boolean;
  forum_topic_id?: bigint;
  event_gid?: bigint;
  voteupcount?: number;
  votedowncount?: number;
  ban_check_result?: number;
  banned?: boolean;
}

export interface CPartnerEventSummary {
  clan_accountid?: number;
  clan_event_gid?: bigint;
  announcement_gid?: bigint;
  appid?: number;
  event_type?: number;
  tags?: string[];
  rtime32_start_time?: number;
  rtime32_end_time?: number;
  rtime32_visibility_start?: number;
  rtime32_visibility_end?: number;
  event_name?: string;
  subtitle?: string;
  summary?: string;
  capsule_image?: CPartnerEventSummary_Image;
  store_path?: string;
  rtime32_post_time?: number;
  cross_promo?: CPartnerEventSummary_CrossPromo;
  adult_only_content?: boolean;
}

export interface CPartnerEventSummary_CrossPromo {
  background_image?: string;
  scrim_color?: string;
  desktop_layout?: string;
  logo?: CPartnerEventSummary_Image;
}

export interface CPartnerEventSummary_Image {
  image?: string;
  language?: number;
  from_body?: boolean;
}

export abstract class ClanService {
  abstract GetAdjacentPartnerEvents(
    request: CClan_GetAdjacentPartnerEvents_Request,
  ): Promise<CClan_GetAdjacentPartnerEvents_Response>;
  abstract GetDraftAndRecentPartnerEventSnippet(
    request: CClan_GetDraftAndRecentPartnerEventSnippet_Request,
  ): Promise<CClan_GetDraftAndRecentPartnerEventSnippet_Response>;
  abstract GetPartnerEventsByBuildIDRange(
    request: CClan_GetPartnerEventsByBuildIDRange_Request,
  ): Promise<CClan_GetPartnerEventsByBuildIDRange_Response>;
  abstract GetPartnerEventSummaries(
    request: CClan_GetPartnerEventSummaries_Request,
  ): Promise<CClan_GetPartnerEventSummaries_Response>;
  abstract RespondToClanInvite(
    request: CClan_RespondToClanInvite_Request,
  ): Promise<CClan_RespondToClanInvite_Response>;
}
