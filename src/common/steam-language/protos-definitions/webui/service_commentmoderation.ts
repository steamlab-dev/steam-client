/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CCommentModeration_UpdateCommentReportState_Request {
  resolve?: boolean;
  reportid?: bigint;
  report_action?: number;
  gidcomment?: bigint;
  commentthreadtype?: string;
  steamid?: bigint;
  gidfeature?: bigint;
  gidfeature2?: bigint;
  classification?: CommentClassification;
  reason?: number;
  comment_thread_id?: bigint;
  sanctions?: CCommentModeration_UpdateCommentReportState_Request_Sanction[];
  note?: string;
  skip_lock?: boolean;
}

export interface CCommentModeration_UpdateCommentReportState_Request_Sanction {
  sanction?: number;
  days?: number;
  escalate_to?: number;
}

export type CCommentModeration_UpdateCommentReportState_Response = Record<string, never>;

export interface CommentClassification {
  explicit?: boolean;
  adult?: boolean;
  toxic?: boolean;
  spam?: boolean;
  malicious?: boolean;
  commercial?: boolean;
}

export abstract class CommentModerationService {
  abstract UpdateCommentReportState(
    request: CCommentModeration_UpdateCommentReportState_Request,
  ): Promise<CCommentModeration_UpdateCommentReportState_Response>;
}
