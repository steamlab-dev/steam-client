/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

import type {
  CCloud_Delete_Request,
  CCloud_Delete_Response,
  CCloud_EnumerateUserFiles_Request,
  CCloud_EnumerateUserFiles_Response,
  CCloud_GetFileDetails_Request,
  CCloud_GetFileDetails_Response,
  CCloud_GetUploadServerInfo_Request,
  CCloud_GetUploadServerInfo_Response,
  CHelpRequestLogs_UploadUserApplicationLog_Request,
  CHelpRequestLogs_UploadUserApplicationLog_Response,
  COAuthToken_ImplicitGrantNoPrompt_Request,
  COAuthToken_ImplicitGrantNoPrompt_Response,
  CPlayer_AcceptSSA_Request,
  CPlayer_AcceptSSA_Response,
  CPlayer_AddFriend_Request,
  CPlayer_AddFriend_Response,
  CPlayer_GetCommunityPreferences_Request,
  CPlayer_GetCommunityPreferences_Response,
  CPlayer_GetFriendsGameplayInfo_Request,
  CPlayer_GetFriendsGameplayInfo_Response,
  CPlayer_GetGameBadgeLevels_Request,
  CPlayer_GetGameBadgeLevels_Response,
  CPlayer_GetLastPlayedTimes_Request,
  CPlayer_GetLastPlayedTimes_Response,
  CPlayer_GetMutualFriendsForIncomingInvites_Request,
  CPlayer_GetMutualFriendsForIncomingInvites_Response,
  CPlayer_GetNewSteamAnnouncementState_Request,
  CPlayer_GetNewSteamAnnouncementState_Response,
  CPlayer_GetNicknameList_Request,
  CPlayer_GetNicknameList_Response,
  CPlayer_GetPerFriendPreferences_Request,
  CPlayer_GetPerFriendPreferences_Response,
  CPlayer_IgnoreFriend_Request,
  CPlayer_IgnoreFriend_Response,
  CPlayer_RemoveFriend_Request,
  CPlayer_RemoveFriend_Response,
  CPlayer_SetCommunityPreferences_Request,
  CPlayer_SetCommunityPreferences_Response,
  CPlayer_SetPerFriendPreferences_Request,
  CPlayer_SetPerFriendPreferences_Response,
  CPlayer_UpdateSteamAnnouncementLastRead_Request,
  CPlayer_UpdateSteamAnnouncementLastRead_Response,
  CPublishedFile_GetDetails_Request,
  CPublishedFile_GetDetails_Response,
  CPublishedFile_GetUserFiles_Request,
  CPublishedFile_GetUserFiles_Response,
  CPublishedFile_Publish_Request,
  CPublishedFile_Publish_Response,
  CPublishedFile_RefreshVotingQueue_Request,
  CPublishedFile_RefreshVotingQueue_Response,
  CPublishedFile_Subscribe_Request,
  CPublishedFile_Subscribe_Response,
  CPublishedFile_Unsubscribe_Request,
  CPublishedFile_Unsubscribe_Response,
  CPublishedFile_Update_Request,
  CPublishedFile_Update_Response,
} from "./protos";

export interface CloudService {
  GetUploadServerInfo(
    request: CCloud_GetUploadServerInfo_Request,
  ): Promise<CCloud_GetUploadServerInfo_Response>;
  GetFileDetails(request: CCloud_GetFileDetails_Request): Promise<CCloud_GetFileDetails_Response>;
  EnumerateUserFiles(
    request: CCloud_EnumerateUserFiles_Request,
  ): Promise<CCloud_EnumerateUserFiles_Response>;
  Delete(request: CCloud_Delete_Request): Promise<CCloud_Delete_Response>;
}

export interface HelpRequestLogsService {
  UploadUserApplicationLog(
    request: CHelpRequestLogs_UploadUserApplicationLog_Request,
  ): Promise<CHelpRequestLogs_UploadUserApplicationLog_Response>;
}

export interface OAuthTokenService {
  ImplicitGrantNoPrompt(
    request: COAuthToken_ImplicitGrantNoPrompt_Request,
  ): Promise<COAuthToken_ImplicitGrantNoPrompt_Response>;
}

export interface PlayerService {
  GetMutualFriendsForIncomingInvites(
    request: CPlayer_GetMutualFriendsForIncomingInvites_Request,
  ): Promise<CPlayer_GetMutualFriendsForIncomingInvites_Response>;
  GetFriendsGameplayInfo(
    request: CPlayer_GetFriendsGameplayInfo_Request,
  ): Promise<CPlayer_GetFriendsGameplayInfo_Response>;
  GetGameBadgeLevels(
    request: CPlayer_GetGameBadgeLevels_Request,
  ): Promise<CPlayer_GetGameBadgeLevels_Response>;
  ClientGetLastPlayedTimes(
    request: CPlayer_GetLastPlayedTimes_Request,
  ): Promise<CPlayer_GetLastPlayedTimes_Response>;
  AcceptSSA(request: CPlayer_AcceptSSA_Request): Promise<CPlayer_AcceptSSA_Response>;
  GetNicknameList(
    request: CPlayer_GetNicknameList_Request,
  ): Promise<CPlayer_GetNicknameList_Response>;
  GetPerFriendPreferences(
    request: CPlayer_GetPerFriendPreferences_Request,
  ): Promise<CPlayer_GetPerFriendPreferences_Response>;
  SetPerFriendPreferences(
    request: CPlayer_SetPerFriendPreferences_Request,
  ): Promise<CPlayer_SetPerFriendPreferences_Response>;
  AddFriend(request: CPlayer_AddFriend_Request): Promise<CPlayer_AddFriend_Response>;
  RemoveFriend(request: CPlayer_RemoveFriend_Request): Promise<CPlayer_RemoveFriend_Response>;
  IgnoreFriend(request: CPlayer_IgnoreFriend_Request): Promise<CPlayer_IgnoreFriend_Response>;
  GetCommunityPreferences(
    request: CPlayer_GetCommunityPreferences_Request,
  ): Promise<CPlayer_GetCommunityPreferences_Response>;
  SetCommunityPreferences(
    request: CPlayer_SetCommunityPreferences_Request,
  ): Promise<CPlayer_SetCommunityPreferences_Response>;
  GetNewSteamAnnouncementState(
    request: CPlayer_GetNewSteamAnnouncementState_Request,
  ): Promise<CPlayer_GetNewSteamAnnouncementState_Response>;
  UpdateSteamAnnouncementLastRead(
    request: CPlayer_UpdateSteamAnnouncementLastRead_Request,
  ): Promise<CPlayer_UpdateSteamAnnouncementLastRead_Response>;
}

export interface PublishedFileService {
  Subscribe(request: CPublishedFile_Subscribe_Request): Promise<CPublishedFile_Subscribe_Response>;
  Unsubscribe(
    request: CPublishedFile_Unsubscribe_Request,
  ): Promise<CPublishedFile_Unsubscribe_Response>;
  Publish(request: CPublishedFile_Publish_Request): Promise<CPublishedFile_Publish_Response>;
  GetDetails(
    request: CPublishedFile_GetDetails_Request,
  ): Promise<CPublishedFile_GetDetails_Response>;
  GetUserFiles(
    request: CPublishedFile_GetUserFiles_Request,
  ): Promise<CPublishedFile_GetUserFiles_Response>;
  Update(request: CPublishedFile_Update_Request): Promise<CPublishedFile_Update_Response>;
  RefreshVotingQueue(
    request: CPublishedFile_RefreshVotingQueue_Request,
  ): Promise<CPublishedFile_RefreshVotingQueue_Response>;
}

export interface CsgoServices {
  CloudService: CloudService;
  HelpRequestLogsService: HelpRequestLogsService;
  OAuthTokenService: OAuthTokenService;
  PlayerService: PlayerService;
  PublishedFileService: PublishedFileService;
}
