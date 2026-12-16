/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type {
  EContentModerationSanction,
  EContentModeratorLevel,
  EContentReportReason,
  EResolutionAutomation,
} from "./enums";
import type { EContentDescriptorID } from "./enums_productinfo";
import type { EBanContentCheckResult } from "./steammessages_base";

export const EPublishedFileRevision = {
  k_EPublishedFileRevision_Default: 0,
  k_EPublishedFileRevision_Latest: 1,
  k_EPublishedFileRevision_ApprovedSnapshot: 2,
  k_EPublishedFileRevision_ApprovedSnapshot_China: 3,
  k_EPublishedFileRevision_RejectedSnapshot: 4,
  k_EPublishedFileRevision_RejectedSnapshot_China: 5,
  k_EPublishedFileRevision_AuthorSnapshot: 6,
} as const;

export type EPublishedFileRevision =
  (typeof EPublishedFileRevision)[keyof typeof EPublishedFileRevision];

export const EPublishedFileForSaleStatus = {
  k_PFFSS_NotForSale: 0,
  k_PFFSS_PendingApproval: 1,
  k_PFFSS_ApprovedForSale: 2,
  k_PFFSS_RejectedForSale: 3,
  k_PFFSS_NoLongerForSale: 4,
  k_PFFSS_TentativeApproval: 5,
} as const;

export type EPublishedFileForSaleStatus =
  (typeof EPublishedFileForSaleStatus)[keyof typeof EPublishedFileForSaleStatus];

export const EQueryFilesSpecialFilter = {
  k_EQueryFilesSpecialFilter_None: 0,
  k_EQueryFilesSpecialFilter_AcceptedForUse: 1,
  k_EQueryFilesSpecialFilter_FavoritedByFriends: 2,
  k_EQueryFilesSpecialFilter_CreateByFriends: 3,
  k_EQueryFilesSpecialFilter_CreatedByFollowed: 4,
  k_EQueryFilesSpecialFilter_Reported: 5,
  k_EQueryFilesSpecialFilter_ParentItems: 6,
  k_EQueryFilesSpecialFilter_ParentCollections: 7,
} as const;

export type EQueryFilesSpecialFilter =
  (typeof EQueryFilesSpecialFilter)[keyof typeof EQueryFilesSpecialFilter];

export const EQueryFilesSearchTextTarget = {
  k_EQueryFilesSearchTextTarget_AllText: 0,
  k_EQueryFilesSearchTextTarget_Title: 1,
  k_EQueryFilesSearchTextTarget_Description: 2,
} as const;

export type EQueryFilesSearchTextTarget =
  (typeof EQueryFilesSearchTextTarget)[keyof typeof EQueryFilesSearchTextTarget];

export interface CPublishedFile_Vote_Request {
  publishedfileid?: bigint;
  vote_up?: boolean;
}

export type CPublishedFile_Vote_Response = Record<string, never>;

export interface CPublishedFile_Subscribe_Request {
  publishedfileid?: bigint;
  list_type?: number;
  appid?: number;
  notify_client?: boolean;
  include_dependencies?: boolean;
}

export type CPublishedFile_Subscribe_Response = Record<string, never>;

export interface CPublishedFile_Unsubscribe_Request {
  publishedfileid?: bigint;
  list_type?: number;
  appid?: number;
  notify_client?: boolean;
}

export type CPublishedFile_Unsubscribe_Response = Record<string, never>;

export interface CPublishedFile_CanSubscribe_Request {
  publishedfileid?: bigint;
}

export interface CPublishedFile_CanSubscribe_Response {
  can_subscribe?: boolean;
}

export interface CPublishedFile_GetSubSectionData_Request {
  publishedfileid?: bigint;
  for_table_of_contents?: boolean;
  specific_sectionid?: bigint;
  desired_revision?: EPublishedFileRevision;
}

export interface PublishedFileSubSection {
  sectionid?: bigint;
  title?: string;
  description_text?: string;
  sort_order?: number;
}

export interface CPublishedFile_GetSubSectionData_Response {
  sub_sections?: PublishedFileSubSection[];
}

export interface CPublishedFile_Publish_Request {
  appid?: number;
  consumer_appid?: number;
  cloudfilename?: string;
  preview_cloudfilename?: string;
  title?: string;
  file_description?: string;
  file_type?: number;
  consumer_shortcut_name?: string;
  youtube_username?: string;
  youtube_videoid?: string;
  visibility?: number;
  redirect_uri?: string;
  tags?: string[];
  collection_type?: string;
  game_type?: string;
  url?: string;
  language?: number;
}

export interface CPublishedFile_Publish_Response {
  publishedfileid?: bigint;
  redirect_uri?: string;
}

export interface CPublishedFile_GetDetails_Request {
  publishedfileids?: bigint[];
  includetags?: boolean;
  includeadditionalpreviews?: boolean;
  includechildren?: boolean;
  includekvtags?: boolean;
  includevotes?: boolean;
  short_description?: boolean;
  includeforsaledata?: boolean;
  includemetadata?: boolean;
  language?: number;
  return_playtime_stats?: number;
  appid?: number;
  strip_description_bbcode?: boolean;
  desired_revision?: EPublishedFileRevision;
  includereactions?: boolean;
  admin_query?: boolean;
}

export interface PublishedFileAuthorSnapshot {
  timestamp?: number;
  game_branch_min?: string;
  game_branch_max?: string;
  manifestid?: bigint;
}

export interface PublishedFileDetails {
  result?: number;
  publishedfileid?: bigint;
  creator?: bigint;
  creator_appid?: number;
  consumer_appid?: number;
  consumer_shortcutid?: number;
  filename?: string;
  file_size?: bigint;
  preview_file_size?: bigint;
  file_url?: string;
  preview_url?: string;
  youtubevideoid?: string;
  url?: string;
  hcontent_file?: bigint;
  hcontent_preview?: bigint;
  title?: string;
  file_description?: string;
  short_description?: string;
  time_created?: number;
  time_updated?: number;
  visibility?: number;
  flags?: number;
  workshop_file?: boolean;
  workshop_accepted?: boolean;
  show_subscribe_all?: boolean;
  num_comments_developer?: number;
  num_comments_public?: number;
  banned?: boolean;
  ban_reason?: string;
  banner?: bigint;
  can_be_deleted?: boolean;
  incompatible?: boolean;
  app_name?: string;
  file_type?: number;
  can_subscribe?: boolean;
  subscriptions?: number;
  favorited?: number;
  followers?: number;
  lifetime_subscriptions?: number;
  lifetime_favorited?: number;
  lifetime_followers?: number;
  lifetime_playtime?: bigint;
  lifetime_playtime_sessions?: bigint;
  views?: number;
  image_width?: number;
  image_height?: number;
  image_url?: string;
  spoiler_tag?: boolean;
  shortcutid?: number;
  shortcutname?: string;
  num_children?: number;
  num_reports?: number;
  previews?: PublishedFileDetails.Preview[];
  tags?: PublishedFileDetails.Tag[];
  children?: PublishedFileDetails.Child[];
  kvtags?: PublishedFileDetails.KVTag[];
  vote_data?: PublishedFileDetails.VoteData;
  playtime_stats?: PublishedFileDetails.PlaytimeStats;
  time_subscribed?: number;
  for_sale_data?: PublishedFileDetails.ForSaleData;
  metadata?: string;
  language?: number;
  maybe_inappropriate_sex?: boolean;
  maybe_inappropriate_violence?: boolean;
  content_descriptorids?: EContentDescriptorID[];
  revision_change_number?: bigint;
  revision?: EPublishedFileRevision;
  available_revisions?: EPublishedFileRevision[];
  reactions?: PublishedFileDetails.Reaction[];
  ban_text_check_result?: EBanContentCheckResult;
  search_score?: number;
  external_asset_id?: bigint;
  author_snapshots?: PublishedFileAuthorSnapshot[];
}

export namespace PublishedFileDetails {
  export interface Tag {
    tag?: string;
    adminonly?: boolean;
    display_name?: string;
  }

  export interface Preview {
    previewid?: bigint;
    sortorder?: number;
    url?: string;
    size?: number;
    filename?: string;
    youtubevideoid?: string;
    preview_type?: number;
    external_reference?: string;
  }

  export interface Child {
    publishedfileid?: bigint;
    sortorder?: number;
    file_type?: number;
  }

  export interface KVTag {
    key?: string;
    value?: string;
  }

  export interface VoteData {
    score?: number;
    votes_up?: number;
    votes_down?: number;
    trusted_score?: number;
    trusted_votes_up?: number;
    trusted_votes_down?: number;
  }

  export interface ForSaleData {
    is_for_sale?: boolean;
    price_category?: number;
    estatus?: EPublishedFileForSaleStatus;
    price_category_floor?: number;
    price_is_pay_what_you_want?: boolean;
    discount_percentage?: number;
  }

  export interface PlaytimeStats {
    playtime_seconds?: bigint;
    num_sessions?: bigint;
  }

  export interface Reaction {
    reactionid?: number;
    count?: number;
  }
}

export interface CPublishedFile_GetDetails_Response {
  publishedfiledetails?: PublishedFileDetails[];
}

export interface CPublishedFile_GetItemInfo_Request {
  appid?: number;
  last_time_updated?: number;
  workshop_items?: CPublishedFile_GetItemInfo_Request.WorkshopItem[];
  desired_revision?: EPublishedFileRevision;
  full_reconcile?: boolean;
}

export namespace CPublishedFile_GetItemInfo_Request {
  export interface WorkshopItem {
    published_file_id?: bigint;
    time_updated?: number;
    desired_revision?: EPublishedFileRevision;
  }
}

export interface CPublishedFile_GetItemInfo_Response {
  update_time?: number;
  workshop_items?: CPublishedFile_GetItemInfo_Response.WorkshopItemInfo[];
  private_items?: bigint[];
  banned_items?: bigint[];
}

export namespace CPublishedFile_GetItemInfo_Response {
  export interface WorkshopItemInfo {
    published_file_id?: bigint;
    time_updated?: number;
    manifest_id?: bigint;
    flags?: number;
    revision?: EPublishedFileRevision;
    author_snapshots?: PublishedFileAuthorSnapshot[];
  }
}

export interface CPublishedFile_GetUserFiles_Request {
  steamid?: bigint;
  appid?: number;
  shortcutid?: number;
  page?: number;
  numperpage?: number;
  type?: string;
  sortmethod?: string;
  privacy?: number;
  requiredtags?: string[];
  excludedtags?: string[];
  required_kv_tags?: CPublishedFile_GetUserFiles_Request.KVTag[];
  filetype?: number;
  creator_appid?: number;
  match_cloud_filename?: string;
  cache_max_age_seconds?: number;
  language?: number;
  taggroups?: CPublishedFile_GetUserFiles_Request.TagGroup[];
  date_range_created?: CPublishedFile_GetUserFiles_Request.DateRange;
  date_range_updated?: CPublishedFile_GetUserFiles_Request.DateRange;
  excluded_content_descriptors?: EContentDescriptorID[];
  admin_query?: boolean;
  excluded_apps_with_content_descriptors?: EContentDescriptorID[];
  totalonly?: boolean;
  ids_only?: boolean;
  return_vote_data?: boolean;
  return_tags?: boolean;
  return_kv_tags?: boolean;
  return_previews?: boolean;
  return_children?: boolean;
  return_short_description?: boolean;
  return_for_sale_data?: boolean;
  return_metadata?: boolean;
  return_playtime_stats?: number;
  strip_description_bbcode?: boolean;
  return_reactions?: boolean;
  startindex_override?: number;
  desired_revision?: EPublishedFileRevision;
  return_apps?: boolean;
}

export namespace CPublishedFile_GetUserFiles_Request {
  export interface KVTag {
    key?: string;
    value?: string;
  }

  export interface TagGroup {
    tags?: string[];
  }

  export interface DateRange {
    timestamp_start?: number;
    timestamp_end?: number;
  }
}

export interface CPublishedFile_GetUserFiles_Response {
  total?: number;
  startindex?: number;
  publishedfiledetails?: PublishedFileDetails[];
  apps?: CPublishedFile_GetUserFiles_Response.App[];
}

export namespace CPublishedFile_GetUserFiles_Response {
  export interface App {
    appid?: number;
    name?: string;
    shortcutid?: number;
    private?: boolean;
  }
}

export interface CPublishedFile_AreFilesInSubscriptionList_Request {
  appid?: number;
  publishedfileids?: bigint[];
  listtype?: number;
  filetype?: number;
  workshopfiletype?: number;
}

export interface CPublishedFile_AreFilesInSubscriptionList_Response {
  files?: CPublishedFile_AreFilesInSubscriptionList_Response.InList[];
}

export namespace CPublishedFile_AreFilesInSubscriptionList_Response {
  export interface InList {
    publishedfileid?: bigint;
    inlist?: boolean;
  }
}

export interface CPublishedFile_Update_Request {
  appid?: number;
  publishedfileid?: bigint;
  title?: string;
  file_description?: string;
  visibility?: number;
  tags?: string[];
  filename?: string;
  preview_filename?: string;
  spoiler_tag?: boolean;
  collectiontype?: string;
  image_width?: number;
  image_height?: number;
  language?: number;
  update_tags?: boolean;
}

export type CPublishedFile_Update_Response = Record<string, never>;

export interface CPublishedFile_Delete_Request {
  publishedfileid?: bigint;
  appid?: number;
}

export type CPublishedFile_Delete_Response = Record<string, never>;

export interface CPublishedFile_GetChangeHistoryEntry_Request {
  publishedfileid?: bigint;
  timestamp?: number;
  language?: number;
}

export interface CPublishedFile_GetChangeHistoryEntry_Response {
  change_description?: string;
  language?: number;
  saved_snapshot?: boolean;
  snapshot_game_branch_min?: string;
  snapshot_game_branch_max?: string;
  manifest_id?: bigint;
  accountid?: number;
}

export interface CPublishedFile_GetChangeHistory_Request {
  publishedfileid?: bigint;
  total_only?: boolean;
  startindex?: number;
  count?: number;
  language?: number;
}

export interface CPublishedFile_GetChangeHistory_Response {
  changes?: CPublishedFile_GetChangeHistory_Response.ChangeLog[];
  total?: number;
}

export namespace CPublishedFile_GetChangeHistory_Response {
  export interface ChangeLog {
    timestamp?: number;
    change_description?: string;
    language?: number;
    saved_snapshot?: boolean;
    snapshot_game_branch_min?: string;
    snapshot_game_branch_max?: string;
    manifest_id?: bigint;
    accountid?: number;
  }
}

export interface CPublishedFile_RefreshVotingQueue_Request {
  appid?: number;
  matching_file_type?: number;
  tags?: string[];
  match_all_tags?: boolean;
  excluded_tags?: string[];
  desired_queue_size?: number;
  desired_revision?: EPublishedFileRevision;
}

export type CPublishedFile_RefreshVotingQueue_Response = Record<string, never>;

export interface CPublishedFile_QueryFiles_Request {
  query_type?: number;
  page?: number;
  cursor?: string;
  numperpage?: number;
  creator_appid?: number;
  appid?: number;
  requiredtags?: string[];
  excludedtags?: string[];
  match_all_tags?: boolean;
  required_flags?: string[];
  omitted_flags?: string[];
  search_text?: string;
  filetype?: number;
  child_publishedfileid?: bigint;
  days?: number;
  include_recent_votes_only?: boolean;
  cache_max_age_seconds?: number;
  language?: number;
  required_kv_tags?: CPublishedFile_QueryFiles_Request.KVTag[];
  taggroups?: CPublishedFile_QueryFiles_Request.TagGroup[];
  date_range_created?: CPublishedFile_QueryFiles_Request.DateRange;
  date_range_updated?: CPublishedFile_QueryFiles_Request.DateRange;
  excluded_content_descriptors?: EContentDescriptorID[];
  admin_query?: boolean;
  special_filter?: EQueryFilesSpecialFilter;
  appids_required_for_use?: number[];
  excluded_appids_required_for_use?: number[];
  search_text_target?: EQueryFilesSearchTextTarget;
  totalonly?: boolean;
  ids_only?: boolean;
  return_vote_data?: boolean;
  return_tags?: boolean;
  return_kv_tags?: boolean;
  return_previews?: boolean;
  return_children?: boolean;
  return_short_description?: boolean;
  return_for_sale_data?: boolean;
  return_metadata?: boolean;
  return_playtime_stats?: number;
  return_details?: boolean;
  strip_description_bbcode?: boolean;
  desired_revision?: EPublishedFileRevision;
  return_reactions?: boolean;
}

export namespace CPublishedFile_QueryFiles_Request {
  export interface KVTag {
    key?: string;
    value?: string;
  }

  export interface TagGroup {
    tags?: string[];
  }

  export interface DateRange {
    timestamp_start?: number;
    timestamp_end?: number;
  }
}

export interface CPublishedFile_QueryFiles_Response {
  total?: number;
  publishedfiledetails?: PublishedFileDetails[];
  next_cursor?: string;
}

export interface CPublishedFile_AddAppRelationship_Request {
  publishedfileid?: bigint;
  appid?: number;
  relationship?: number;
}

export type CPublishedFile_AddAppRelationship_Response = Record<string, never>;

export interface CPublishedFile_RemoveAppRelationship_Request {
  publishedfileid?: bigint;
  appid?: number;
  relationship?: number;
}

export type CPublishedFile_RemoveAppRelationship_Response = Record<string, never>;

export interface CPublishedFile_GetAppRelationships_Request {
  publishedfileid?: bigint;
}

export interface CPublishedFile_GetAppRelationships_Response {
  app_relationships?: CPublishedFile_GetAppRelationships_Response.AppRelationship[];
}

export namespace CPublishedFile_GetAppRelationships_Response {
  export interface AppRelationship {
    appid?: number;
    relationship?: number;
  }
}

export interface CPublishedFile_GetAppRelationshipsBatched_Request {
  publishedfileids?: bigint[];
  filter_relationship?: number;
}

export interface CPublishedFile_GetAppRelationshipsBatched_Response {
  relationships?: CPublishedFile_GetAppRelationshipsBatched_Response.PublishedFileAppRelationship[];
}

export namespace CPublishedFile_GetAppRelationshipsBatched_Response {
  export interface AppRelationship {
    appid?: number;
    relationship?: number;
  }

  export interface PublishedFileAppRelationship {
    publishedfileid?: bigint;
    result?: number;
    app_relationships?: CPublishedFile_GetAppRelationshipsBatched_Response.AppRelationship[];
  }
}

export interface CPublishedFile_StartPlaytimeTracking_Request {
  appid?: number;
  publishedfileids?: bigint[];
}

export type CPublishedFile_StartPlaytimeTracking_Response = Record<string, never>;

export interface CPublishedFile_StopPlaytimeTracking_Request {
  appid?: number;
  publishedfileids?: bigint[];
}

export type CPublishedFile_StopPlaytimeTracking_Response = Record<string, never>;

export interface CPublishedFile_StopPlaytimeTrackingForAllAppItems_Request {
  appid?: number;
}

export type CPublishedFile_StopPlaytimeTrackingForAllAppItems_Response = Record<string, never>;

export interface CPublishedFile_SetPlaytimeForControllerConfigs_Request {
  appid?: number;
  controller_config_usage?: CPublishedFile_SetPlaytimeForControllerConfigs_Request.ControllerConfigUsage[];
}

export namespace CPublishedFile_SetPlaytimeForControllerConfigs_Request {
  export interface ControllerConfigUsage {
    publishedfileid?: bigint;
    seconds_active?: number;
  }
}

export type CPublishedFile_SetPlaytimeForControllerConfigs_Response = Record<string, never>;

export interface CPublishedFile_AddChild_Request {
  publishedfileid?: bigint;
  child_publishedfileid?: bigint;
}

export type CPublishedFile_AddChild_Response = Record<string, never>;

export interface CPublishedFile_RemoveChild_Request {
  publishedfileid?: bigint;
  child_publishedfileid?: bigint;
}

export type CPublishedFile_RemoveChild_Response = Record<string, never>;

export interface CPublishedFile_SetCollectionChildren_Request {
  appid?: number;
  publishedfileid?: bigint;
  children?: bigint[];
}

export type CPublishedFile_SetCollectionChildren_Response = Record<string, never>;

export interface CPublishedFile_SetSubscriptionListFromCollection_Request {
  appid?: number;
  list_type?: number;
  publishedfileid?: bigint;
  add_only?: boolean;
}

export type CPublishedFile_SetSubscriptionListFromCollection_Response = Record<string, never>;

export interface CPublishedFile_GetUserVoteSummary_Request {
  publishedfileids?: bigint[];
}

export interface CPublishedFile_GetUserVoteSummary_Response {
  summaries?: CPublishedFile_GetUserVoteSummary_Response.VoteSummary[];
}

export namespace CPublishedFile_GetUserVoteSummary_Response {
  export interface VoteSummary {
    publishedfileid?: bigint;
    vote_for?: boolean;
    vote_against?: boolean;
    reported?: boolean;
    vote_later?: boolean;
  }
}

export interface CPublishedFile_GetItemChanges_Request {
  appid?: number;
  last_time_updated?: number;
  num_items_max?: number;
  desired_revision?: EPublishedFileRevision;
  include_legacy_items?: boolean;
}

export interface CPublishedFile_GetItemChanges_Response {
  update_time?: number;
  workshop_items?: CPublishedFile_GetItemChanges_Response.WorkshopItemInfo[];
  banned_items?: bigint[];
}

export namespace CPublishedFile_GetItemChanges_Response {
  export interface WorkshopItemInfo {
    published_file_id?: bigint;
    time_updated?: number;
    manifest_id?: bigint;
    author_snapshots?: PublishedFileAuthorSnapshot[];
    flags?: number;
  }
}

export interface CPublishedFile_GetContentDescriptors_Request {
  publishedfileid?: bigint;
}

export interface CPublishedFile_GetContentDescriptors_Response {
  content_descriptors?: CPublishedFile_GetContentDescriptors_Response.ContentDescriptor[];
}

export namespace CPublishedFile_GetContentDescriptors_Response {
  export interface ContentDescriptor {
    descriptorid?: EContentDescriptorID;
    accountid?: number;
    timestamp?: number;
    moderator_set?: boolean;
  }
}

export interface CPublishedFile_UpdateContentDescriptors_Request {
  publishedfileid?: bigint;
  descriptors_to_add?: EContentDescriptorID[];
  descriptors_to_remove?: EContentDescriptorID[];
}

export interface CPublishedFile_UpdateContentDescriptors_Response {
  timestamp_updated?: number;
}

export interface CPublishedFile_SanctionPublishedFile_Request {
  publishedfileid?: bigint;
  reason?: EContentReportReason;
  note?: string;
  resolved_by_automation?: EResolutionAutomation;
  sanctions?: CPublishedFile_SanctionPublishedFile_Request.Sanction[];
}

export namespace CPublishedFile_SanctionPublishedFile_Request {
  export interface Sanction {
    sanction?: EContentModerationSanction;
    days?: number;
    escalate_to?: EContentModeratorLevel;
  }
}

export interface CPublishedFile_SanctionPublishedFile_Response {
  force_unbanned?: boolean;
}

export interface CPublishedFile_AcquitPublishedFile_Request {
  publishedfileid?: bigint;
  resolved_by_automation?: EResolutionAutomation;
}

export type CPublishedFile_AcquitPublishedFile_Response = Record<string, never>;

export interface CPublishedFile_FileSubscribed_Notification {
  published_file_id?: bigint;
  app_id?: number;
  file_hcontent?: bigint;
  file_size?: number;
  rtime_subscribed?: number;
  is_depot_content?: boolean;
  rtime_updated?: number;
  revision?: EPublishedFileRevision;
  revisions?: CPublishedFile_FileSubscribed_Notification.RevisionData[];
}

export namespace CPublishedFile_FileSubscribed_Notification {
  export interface RevisionData {
    revision?: EPublishedFileRevision;
    file_hcontent?: bigint;
    rtime_updated?: number;
    game_branch_min?: string;
    game_branch_max?: string;
  }
}

export interface CPublishedFile_FileUnsubscribed_Notification {
  published_file_id?: bigint;
  app_id?: number;
}

export interface CPublishedFile_FileDeleted_Client_Notification {
  published_file_id?: bigint;
  app_id?: number;
}

export abstract class PublishedFileService {
  abstract Vote(request: CPublishedFile_Vote_Request): Promise<CPublishedFile_Vote_Response>;
  abstract Subscribe(
    request: CPublishedFile_Subscribe_Request,
  ): Promise<CPublishedFile_Subscribe_Response>;
  abstract Unsubscribe(
    request: CPublishedFile_Unsubscribe_Request,
  ): Promise<CPublishedFile_Unsubscribe_Response>;
  abstract CanSubscribe(
    request: CPublishedFile_CanSubscribe_Request,
  ): Promise<CPublishedFile_CanSubscribe_Response>;
  abstract GetSubSectionData(
    request: CPublishedFile_GetSubSectionData_Request,
  ): Promise<CPublishedFile_GetSubSectionData_Response>;
  abstract Publish(
    request: CPublishedFile_Publish_Request,
  ): Promise<CPublishedFile_Publish_Response>;
  abstract GetDetails(
    request: CPublishedFile_GetDetails_Request,
  ): Promise<CPublishedFile_GetDetails_Response>;
  abstract GetItemInfo(
    request: CPublishedFile_GetItemInfo_Request,
  ): Promise<CPublishedFile_GetItemInfo_Response>;
  abstract GetUserFiles(
    request: CPublishedFile_GetUserFiles_Request,
  ): Promise<CPublishedFile_GetUserFiles_Response>;
  abstract GetUserFileCount(
    request: CPublishedFile_GetUserFiles_Request,
  ): Promise<CPublishedFile_GetUserFiles_Response>;
  abstract AreFilesInSubscriptionList(
    request: CPublishedFile_AreFilesInSubscriptionList_Request,
  ): Promise<CPublishedFile_AreFilesInSubscriptionList_Response>;
  abstract Update(request: CPublishedFile_Update_Request): Promise<CPublishedFile_Update_Response>;
  abstract Delete(request: CPublishedFile_Delete_Request): Promise<CPublishedFile_Delete_Response>;
  abstract GetChangeHistoryEntry(
    request: CPublishedFile_GetChangeHistoryEntry_Request,
  ): Promise<CPublishedFile_GetChangeHistoryEntry_Response>;
  abstract GetChangeHistory(
    request: CPublishedFile_GetChangeHistory_Request,
  ): Promise<CPublishedFile_GetChangeHistory_Response>;
  abstract RefreshVotingQueue(
    request: CPublishedFile_RefreshVotingQueue_Request,
  ): Promise<CPublishedFile_RefreshVotingQueue_Response>;
  abstract QueryFiles(
    request: CPublishedFile_QueryFiles_Request,
  ): Promise<CPublishedFile_QueryFiles_Response>;
  abstract AddAppRelationship(
    request: CPublishedFile_AddAppRelationship_Request,
  ): Promise<CPublishedFile_AddAppRelationship_Response>;
  abstract RemoveAppRelationship(
    request: CPublishedFile_RemoveAppRelationship_Request,
  ): Promise<CPublishedFile_RemoveAppRelationship_Response>;
  abstract GetAppRelationships(
    request: CPublishedFile_GetAppRelationships_Request,
  ): Promise<CPublishedFile_GetAppRelationships_Response>;
  abstract GetAppRelationshipsBatched(
    request: CPublishedFile_GetAppRelationshipsBatched_Request,
  ): Promise<CPublishedFile_GetAppRelationshipsBatched_Response>;
  abstract StartPlaytimeTracking(
    request: CPublishedFile_StartPlaytimeTracking_Request,
  ): Promise<CPublishedFile_StartPlaytimeTracking_Response>;
  abstract StopPlaytimeTracking(
    request: CPublishedFile_StopPlaytimeTracking_Request,
  ): Promise<CPublishedFile_StopPlaytimeTracking_Response>;
  abstract StopPlaytimeTrackingForAllAppItems(
    request: CPublishedFile_StopPlaytimeTrackingForAllAppItems_Request,
  ): Promise<CPublishedFile_StopPlaytimeTrackingForAllAppItems_Response>;
  abstract SetPlaytimeForControllerConfigs(
    request: CPublishedFile_SetPlaytimeForControllerConfigs_Request,
  ): Promise<CPublishedFile_SetPlaytimeForControllerConfigs_Response>;
  abstract AddChild(
    request: CPublishedFile_AddChild_Request,
  ): Promise<CPublishedFile_AddChild_Response>;
  abstract RemoveChild(
    request: CPublishedFile_RemoveChild_Request,
  ): Promise<CPublishedFile_RemoveChild_Response>;
  abstract SetCollectionChildren(
    request: CPublishedFile_SetCollectionChildren_Request,
  ): Promise<CPublishedFile_SetCollectionChildren_Response>;
  abstract SetSubscriptionListFromCollection(
    request: CPublishedFile_SetSubscriptionListFromCollection_Request,
  ): Promise<CPublishedFile_SetSubscriptionListFromCollection_Response>;
  abstract GetUserVoteSummary(
    request: CPublishedFile_GetUserVoteSummary_Request,
  ): Promise<CPublishedFile_GetUserVoteSummary_Response>;
  abstract GetItemChanges(
    request: CPublishedFile_GetItemChanges_Request,
  ): Promise<CPublishedFile_GetItemChanges_Response>;
  abstract GetContentDescriptors(
    request: CPublishedFile_GetContentDescriptors_Request,
  ): Promise<CPublishedFile_GetContentDescriptors_Response>;
  abstract UpdateContentDescriptors(
    request: CPublishedFile_UpdateContentDescriptors_Request,
  ): Promise<CPublishedFile_UpdateContentDescriptors_Response>;
  abstract SanctionPublishedFile(
    request: CPublishedFile_SanctionPublishedFile_Request,
  ): Promise<CPublishedFile_SanctionPublishedFile_Response>;
  abstract AcquitPublishedFile(
    request: CPublishedFile_AcquitPublishedFile_Request,
  ): Promise<CPublishedFile_AcquitPublishedFile_Response>;
}

export abstract class PublishedFileClientService {
  abstract NotifyFileSubscribed(request: CPublishedFile_FileSubscribed_Notification): Promise<void>;
  abstract NotifyFileUnsubscribed(
    request: CPublishedFile_FileUnsubscribed_Notification,
  ): Promise<void>;
  abstract NotifyFileDeleted(
    request: CPublishedFile_FileDeleted_Client_Notification,
  ): Promise<void>;
}
