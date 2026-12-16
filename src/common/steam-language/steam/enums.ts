/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export const EAccessibilityContrastMode = {
  k_EBrowserContrastMode_NoPreference: 0,
  k_EBrowserContrastMode_More: 1,
  k_EBrowserContrastMode_Less: 2,
} as const;

export type EAccessibilityContrastMode =
  (typeof EAccessibilityContrastMode)[keyof typeof EAccessibilityContrastMode];

export const EAchievementProgressType = {
  k_EAchievementProgressType_Invalid: 0,
  k_EAchievementProgressType_Int: 1,
  k_EAchievementProgressType_Float: 2,
} as const;

export type EAchievementProgressType =
  (typeof EAchievementProgressType)[keyof typeof EAchievementProgressType];

export const EACState = {
  k_EACState_Unknown: 0,
  k_EACState_Disconnected: 1,
  k_EACState_Connected: 2,
  k_EACState_ConnectedSlow: 3,
} as const;

export type EACState = (typeof EACState)[keyof typeof EACState];

export const EAgencyRating = {
  k_EAgencyRating_Invalid: 0,
  k_EAgencyRating_ESRB_RP: 1,
  k_EAgencyRating_ESRB_EC: 2,
  k_EAgencyRating_ESRB_E: 3,
  k_EAgencyRating_ESRB_E10: 4,
  k_EAgencyRating_ESRB_T: 5,
  k_EAgencyRating_ESRB_M: 6,
  k_EAgencyRating_ESRB_AO: 7,
  k_EAgencyRating_ESRB_RPM: 8,
  k_EAgencyRating_PEGI_3: 20,
  k_EAgencyRating_PEGI_4: 21,
  k_EAgencyRating_PEGI_6: 22,
  k_EAgencyRating_PEGI_7: 23,
  k_EAgencyRating_PEGI_11: 24,
  k_EAgencyRating_PEGI_12: 25,
  k_EAgencyRating_PEGI_15: 26,
  k_EAgencyRating_PEGI_16: 27,
  k_EAgencyRating_PEGI_18: 28,
  k_EAgencyRating_BBFC_U: 40,
  k_EAgencyRating_BBFC_UC: 41,
  k_EAgencyRating_BBFC_PG: 42,
  k_EAgencyRating_BBFC_12: 43,
  k_EAgencyRating_BBFC_12A: 44,
  k_EAgencyRating_BBFC_15: 45,
  k_EAgencyRating_BBFC_18: 46,
  k_EAgencyRating_BBFC_R18: 47,
  k_EAgencyRating_USK_0: 60,
  k_EAgencyRating_USK_6: 61,
  k_EAgencyRating_USK_12: 62,
  k_EAgencyRating_USK_16: 63,
  k_EAgencyRating_USK_18: 64,
  k_EAgencyRating_OFLC_AU_G: 80,
  k_EAgencyRating_OFLC_AU_PG: 81,
  k_EAgencyRating_OFLC_AU_M: 82,
  k_EAgencyRating_OFLC_AU_MA15: 83,
  k_EAgencyRating_OFLC_AU_R18: 84,
  k_EAgencyRating_OFLC_AU_X18: 85,
  k_EAgencyRating_OFLC_AU_CTC: 86,
  k_EAgencyRating_OFLC_NZ_G: 100,
  k_EAgencyRating_OFLC_NZ_PG: 101,
  k_EAgencyRating_OFLC_NZ_R13: 102,
  k_EAgencyRating_OFLC_NZ_M: 103,
  k_EAgencyRating_OFLC_NZ_MA15: 104,
  k_EAgencyRating_OFLC_NZ_R15: 105,
  k_EAgencyRating_OFLC_NZ_R16: 106,
  k_EAgencyRating_OFLC_NZ_R18: 107,
  k_EAgencyRating_OFLC_NZ_X18: 108,
  k_EAgencyRating_OFLC_NZ_CTC: 109,
  k_EAgencyRating_CERO_A: 120,
  k_EAgencyRating_CERO_B: 121,
  k_EAgencyRating_CERO_C: 122,
  k_EAgencyRating_CERO_D: 123,
  k_EAgencyRating_CERO_Z: 124,
  k_EAgencyRating_CERO_STATS: 125,
  k_EAgencyRating_CERO_SAMPLER: 126,
  k_EAgencyRating_CERO_RP: 127,
  k_EAgencyRating_GRAC_ALL: 140,
  k_EAgencyRating_GRAC_12: 141,
  k_EAgencyRating_GRAC_15: 142,
  k_EAgencyRating_GRAC_18: 143,
  k_EAgencyRating_GRAC_19: 144,
  k_EAgencyRating_GMEDIA_3: 160,
  k_EAgencyRating_GMEDIA_7: 161,
  k_EAgencyRating_GMEDIA_12: 162,
  k_EAgencyRating_GMEDIA_16: 163,
  k_EAgencyRating_GMEDIA_18: 164,
  k_EAgencyRating_GMEDIA_21: 165,
  k_EAgencyRating_GMEDIA_TBC: 166,
  k_EAgencyRating_DEJUS_L: 180,
  k_EAgencyRating_DEJUS_6: 181,
  k_EAgencyRating_DEJUS_10: 182,
  k_EAgencyRating_DEJUS_12: 183,
  k_EAgencyRating_DEJUS_14: 184,
  k_EAgencyRating_DEJUS_16: 185,
  k_EAgencyRating_DEJUS_18: 186,
  k_EAgencyRating_IMDA_AA16: 200,
  k_EAgencyRating_IMDA_M18: 201,
  k_EAgencyRating_FPB_A: 220,
  k_EAgencyRating_FPB_PG: 221,
  k_EAgencyRating_FPB_7_9PG: 222,
  k_EAgencyRating_FPB_10_12PG: 223,
  k_EAgencyRating_FPB_13: 224,
  k_EAgencyRating_FPB_16: 225,
  k_EAgencyRating_FPB_18: 226,
  k_EAgencyRating_TESRI_G: 240,
  k_EAgencyRating_TESRI_P6: 241,
  k_EAgencyRating_TESRI_C12: 242,
  k_EAgencyRating_TESRI_C15: 243,
  k_EAgencyRating_TESRI_R: 244,
  k_EAgencyRating_RARS_0: 260,
  k_EAgencyRating_RARS_6: 261,
  k_EAgencyRating_RARS_12: 262,
  k_EAgencyRating_RARS_16: 263,
  k_EAgencyRating_RARS_18: 264,
  k_EAgencyRating_AGCOM_3: 280,
  k_EAgencyRating_AGCOM_4: 281,
  k_EAgencyRating_AGCOM_7: 282,
  k_EAgencyRating_AGCOM_12: 283,
  k_EAgencyRating_AGCOM_16: 284,
  k_EAgencyRating_AGCOM_18: 285,
  k_EAgencyRating_IGRS_3: 300,
  k_EAgencyRating_IGRS_7: 301,
  k_EAgencyRating_IGRS_13: 302,
  k_EAgencyRating_IGRS_15: 303,
  k_EAgencyRating_IGRS_18: 304,
  k_EAgencyRating_Steam_Germany_0: 320,
  k_EAgencyRating_Steam_Germany_6: 321,
  k_EAgencyRating_Steam_Germany_10: 322,
  k_EAgencyRating_Steam_Germany_12: 323,
  k_EAgencyRating_Steam_Germany_13: 324,
  k_EAgencyRating_Steam_Germany_14: 325,
  k_EAgencyRating_Steam_Germany_15: 326,
  k_EAgencyRating_Steam_Germany_16: 327,
  k_EAgencyRating_Steam_Germany_17: 328,
  k_EAgencyRating_Steam_Germany_18: 329,
  k_EAgencyRating_Steam_Australia_0: 340,
  k_EAgencyRating_Steam_Australia_PG: 341,
  k_EAgencyRating_Steam_Australia_M: 342,
  k_EAgencyRating_Steam_Australia_MA15: 343,
  k_EAgencyRating_Steam_Australia_R18: 344,
  k_EAgencyRating_CADPA_8: 360,
  k_EAgencyRating_CADPA_12: 361,
  k_EAgencyRating_CADPA_16: 362,
} as const;

export type EAgencyRating = (typeof EAgencyRating)[keyof typeof EAgencyRating];

export const EAgreementType = {
  k_EAgreementType_Invalid: -1,
  k_EAgreementType_GlobalSSA: 0,
  k_EAgreementType_ChinaSSA: 1,
} as const;

export type EAgreementType = (typeof EAgreementType)[keyof typeof EAgreementType];

export const EAppCloudStatus = {
  k_EAppCloudStatusInvalid: 0,
  k_EAppCloudStatusDisabled: 1,
  k_EAppCloudStatusUnknown: 2,
  k_EAppCloudStatusSynchronized: 3,
  k_EAppCloudStatusChecking: 4,
  k_EAppCloudStatusOutOfSync: 5,
  k_EAppCloudStatusUploading: 6,
  k_EAppCloudStatusDownloading: 7,
  k_EAppCloudStatusSyncFailed: 8,
  k_EAppCloudStatusConflict: 9,
  k_EAppCloudStatusPendingElsewhere: 10,
} as const;

export type EAppCloudStatus = (typeof EAppCloudStatus)[keyof typeof EAppCloudStatus];

export const EAppContentDetectionType = {
  k_EAppContentDetectionType_None: 0,
  k_EAppContentDetectionType_AntiCheat: 1,
  k_EAppContentDetectionType_GameEngine: 2,
} as const;

export type EAppContentDetectionType =
  (typeof EAppContentDetectionType)[keyof typeof EAppContentDetectionType];

export const EAppControllerSupportLevel = {
  k_EAppControllerSupportLevelUnknown: -1,
  k_EAppControllerSupportLevelNone: 0,
  k_EAppControllerSupportLevelPartial: 1,
  k_EAppControllerSupportLevelFull: 2,
} as const;

export type EAppControllerSupportLevel =
  (typeof EAppControllerSupportLevel)[keyof typeof EAppControllerSupportLevel];

export const EAppGamepadGyroTrackpadSupportLevel = {
  k_EAppGamepadGyroTrackpadSupportLevelUnknown: -1,
  k_EAppGamepadGyroTrackpadSupportLevelNoGamepad: 0,
  k_EAppGamepadGyroTrackpadSupportLevelGamepad: 1,
  k_EAppGamepadGyroTrackpadSupportLevelSimultaneous: 2,
} as const;

export type EAppGamepadGyroTrackpadSupportLevel =
  (typeof EAppGamepadGyroTrackpadSupportLevel)[keyof typeof EAppGamepadGyroTrackpadSupportLevel];

export const EAppHDRSupport = {
  k_EHDRSupport_Unknown: 0,
  k_EHDRSupport_SDR: 1,
  k_EHDRSupport_HDR: 2,
  k_EHDRSupport_HDR_Broken: 3,
  k_EHDRSupport_HDR_RequiresUserAction: 4,
} as const;

export type EAppHDRSupport = (typeof EAppHDRSupport)[keyof typeof EAppHDRSupport];

export const EAppRatingSource = {
  k_EAppRatingSource_Invalid: 0,
  k_EAppRatingSource_Official: 1,
  k_EAppRatingSource_Generated: 2,
} as const;

export type EAppRatingSource = (typeof EAppRatingSource)[keyof typeof EAppRatingSource];

export const EAppReportType = {
  k_EAppReportType_Invalid: 0,
  k_EAppReportType_Scam: 1,
  k_EAppReportType_Malware: 2,
  k_EAppReportType_HateSpeech: 3,
  k_EAppReportType_Pornography: 4,
  k_EAppReportType_NonLabeledAdultContent: 5,
  k_EAppReportType_Libelous: 6,
  k_EAppReportType_Offensive: 7,
  k_EAppReportType_ExploitsChildren: 8,
  k_EAppReportType_MtxWithNonSteamWalletPaymentMethods: 9,
  k_EAppReportType_CopyrightViolation: 10,
  k_EAppReportType_ViolatesLaws: 11,
  k_EAppReportType_Other: 12,
  k_EAppReportType_Broken: 13,
  k_EAppReportType_AIContentReport: 14,
} as const;

export type EAppReportType = (typeof EAppReportType)[keyof typeof EAppReportType];

export const EAppTestType = {
  k_EAppTestType_BuildReview: 0,
  k_EAppTestType_StorePageReview: 1,
  k_EAppTestType_SteamChina_BuildReview: 2,
  k_EAppTestType_SteamChina_StorePageReview: 3,
  k_EAppTestType_SteamChinaPlatformOperator_StorePageReview: 4,
  k_EAppTestType_SteamChinaPlatformOperator_BuildReview: 5,
  k_EAppTestType_SteamDeckCompatibilityReview: 6,
  k_EAppTestType_SteamFrameCompatibilityReview: 7,
} as const;

export type EAppTestType = (typeof EAppTestType)[keyof typeof EAppTestType];

export const EAssetPropertyType = {
  k_EAssetPropertyType_Unknown: 0,
  k_EAssetPropertyType_Float: 1,
  k_EAssetPropertyType_Int: 2,
  k_EAssetPropertyType_String: 3,
  k_EAssetPropertyType_MAX: 4,
} as const;

export type EAssetPropertyType = (typeof EAssetPropertyType)[keyof typeof EAssetPropertyType];

export const EAsyncGameSessionUserState = {
  k_EAsyncGameSessionUserStateUnknown: -1,
  k_EAsyncGameSessionUserStateWaitingForOthers: 0,
  k_EAsyncGameSessionUserStateReadyForAction: 1,
  k_EAsyncGameSessionUserStateDone: 2,
} as const;

export type EAsyncGameSessionUserState =
  (typeof EAsyncGameSessionUserState)[keyof typeof EAsyncGameSessionUserState];

export const EAsyncGameSessionUserVisibility = {
  k_EAsyncGameSessionUserVisibilityEnvelopeAndSessionList: 0,
  k_EAsyncGameSessionUserVisibilitySessionListOnly: 1,
  k_EAsyncGameSessionUserVisibilityDismissed: 2,
} as const;

export type EAsyncGameSessionUserVisibility =
  (typeof EAsyncGameSessionUserVisibility)[keyof typeof EAsyncGameSessionUserVisibility];

export const EAudioFormat = {
  k_EAudioFormatNone: 0,
  k_EAudioFormat16BitLittleEndian: 1,
  k_EAudioFormatFloat: 2,
} as const;

export type EAudioFormat = (typeof EAudioFormat)[keyof typeof EAudioFormat];

export const EAuthenticationType = {
  k_EAuthenticationType_Unknown: 0,
  k_EAuthenticationType_Password: 1,
  k_EAuthenticationType_QR: 2,
  k_EAuthenticationType_AccountCreation: 3,
  k_EAuthenticationType_GuestAccount: 4,
} as const;

export type EAuthenticationType = (typeof EAuthenticationType)[keyof typeof EAuthenticationType];

export const EAuthSessionGuardType = {
  k_EAuthSessionGuardType_Unknown: 0,
  k_EAuthSessionGuardType_None: 1,
  k_EAuthSessionGuardType_EmailCode: 2,
  k_EAuthSessionGuardType_DeviceCode: 3,
  k_EAuthSessionGuardType_DeviceConfirmation: 4,
  k_EAuthSessionGuardType_EmailConfirmation: 5,
  k_EAuthSessionGuardType_MachineToken: 6,
  k_EAuthSessionGuardType_LegacyMachineAuth: 7,
} as const;

export type EAuthSessionGuardType =
  (typeof EAuthSessionGuardType)[keyof typeof EAuthSessionGuardType];

export const EAuthSessionSecurityHistory = {
  k_EAuthSessionSecurityHistory_Invalid: 0,
  k_EAuthSessionSecurityHistory_UsedPreviously: 1,
  k_EAuthSessionSecurityHistory_NoPriorHistory: 2,
} as const;

export type EAuthSessionSecurityHistory =
  (typeof EAuthSessionSecurityHistory)[keyof typeof EAuthSessionSecurityHistory];

export const EAuthTokenAppType = {
  k_EAuthTokenAppType_Unknown: 0,
  k_EAuthTokenAppType_Mobile_SteamApp: 1,
  k_EAuthTokenAppType_Mobile_ChatApp: 2,
} as const;

export type EAuthTokenAppType = (typeof EAuthTokenAppType)[keyof typeof EAuthTokenAppType];

export const EAuthTokenPlatformType = {
  k_EAuthTokenPlatformType_Unknown: 0,
  k_EAuthTokenPlatformType_SteamClient: 1,
  k_EAuthTokenPlatformType_WebBrowser: 2,
  k_EAuthTokenPlatformType_MobileApp: 3,
  k_EAuthTokenPlatformType_PAT: 4,
} as const;

export type EAuthTokenPlatformType =
  (typeof EAuthTokenPlatformType)[keyof typeof EAuthTokenPlatformType];

export const EAuthTokenRevokeAction = {
  k_EAuthTokenRevokeLogout: 0,
  k_EAuthTokenRevokePermanent: 1,
  k_EAuthTokenRevokeReplaced: 2,
  k_EAuthTokenRevokeSupport: 3,
  k_EAuthTokenRevokeConsume: 4,
  k_EAuthTokenRevokeNonRememberedLogout: 5,
  k_EAuthTokenRevokeNonRememberedPermanent: 6,
  k_EAuthTokenRevokeAutomatic: 7,
} as const;

export type EAuthTokenRevokeAction =
  (typeof EAuthTokenRevokeAction)[keyof typeof EAuthTokenRevokeAction];

export const EAuthTokenState = {
  k_EAuthTokenState_Invalid: 0,
  k_EAuthTokenState_New: 1,
  k_EAuthTokenState_Confirmed: 2,
  k_EAuthTokenState_Issued: 3,
  k_EAuthTokenState_Denied: 4,
  k_EAuthTokenState_LoggedOut: 5,
  k_EAuthTokenState_Consumed: 6,
  k_EAuthTokenState_Revoked: 99,
} as const;

export type EAuthTokenState = (typeof EAuthTokenState)[keyof typeof EAuthTokenState];

export const EBanContentCheckResult = {
  k_EBanContentCheckResult_NotScanned: 0,
  k_EBanContentCheckResult_Reset: 1,
  k_EBanContentCheckResult_NeedsChecking: 2,
  k_EBanContentCheckResult_VeryUnlikely: 5,
  k_EBanContentCheckResult_Unlikely: 30,
  k_EBanContentCheckResult_Possible: 50,
  k_EBanContentCheckResult_Likely: 75,
  k_EBanContentCheckResult_VeryLikely: 100,
} as const;

export type EBanContentCheckResult =
  (typeof EBanContentCheckResult)[keyof typeof EBanContentCheckResult];

export const EBatteryState = {
  k_EBatteryState_Unknown: 0,
  k_EBatteryState_Discharging: 1,
  k_EBatteryState_Charging: 2,
  k_EBatteryState_Full: 3,
} as const;

export type EBatteryState = (typeof EBatteryState)[keyof typeof EBatteryState];

export const EBluetoothAudioPreference = {
  k_EBluetoothAudioPreference_Quality: 0,
  k_EBluetoothAudioPreference_Latency: 1,
} as const;

export type EBluetoothAudioPreference =
  (typeof EBluetoothAudioPreference)[keyof typeof EBluetoothAudioPreference];

export const EBluetoothDeviceType = {
  k_BluetoothDeviceType_Invalid: 0,
  k_BluetoothDeviceType_Unknown: 1,
  k_BluetoothDeviceType_Phone: 2,
  k_BluetoothDeviceType_Computer: 3,
  k_BluetoothDeviceType_Headset: 4,
  k_BluetoothDeviceType_Headphones: 5,
  k_BluetoothDeviceType_Speakers: 6,
  k_BluetoothDeviceType_OtherAudio: 7,
  k_BluetoothDeviceType_Mouse: 8,
  k_BluetoothDeviceType_Joystick: 9,
  k_BluetoothDeviceType_Gamepad: 10,
  k_BluetoothDeviceType_Keyboard: 11,
} as const;

export type EBluetoothDeviceType = (typeof EBluetoothDeviceType)[keyof typeof EBluetoothDeviceType];

export const EBroadcastChatPermission = {
  k_EBroadcastChatPermissionPublic: 0,
  k_EBroadcastChatPermissionOwnsApp: 1,
} as const;

export type EBroadcastChatPermission =
  (typeof EBroadcastChatPermission)[keyof typeof EBroadcastChatPermission];

export const EBroadcastEncoderSetting = {
  k_EBroadcastEncoderBestQuality: 0,
  k_EBroadcastEncoderBestPerformance: 1,
} as const;

export type EBroadcastEncoderSetting =
  (typeof EBroadcastEncoderSetting)[keyof typeof EBroadcastEncoderSetting];

export const EBroadcastImageType = {
  k_EBroadcastImageType_None: 0,
  k_EBroadcastImageType_Offline: 1,
  k_EBroadcastImageType_Standby: 2,
  k_EBroadcastImageType_Avatar: 3,
  k_EBroadcastImageType_Summary: 4,
  k_EBroadcastImageType_Background: 5,
  k_EBroadcastImageType_Emoticon: 6,
} as const;

export type EBroadcastImageType = (typeof EBroadcastImageType)[keyof typeof EBroadcastImageType];

export const EBroadcastPermission = {
  k_EBroadcastPermissionDisabled: 0,
  k_EBroadcastPermissionFriendsApprove: 1,
  k_EBroadcastPermissionFriendsAllowed: 2,
  k_EBroadcastPermissionPublic: 3,
  k_EBroadcastPermissionSubscribers: 4,
} as const;

export type EBroadcastPermission = (typeof EBroadcastPermission)[keyof typeof EBroadcastPermission];

export const EBroadcastWatchLocation = {
  k_EBroadcastWatchLocation_Invalid: 0,
  k_EBroadcastWatchLocation_SteamTV_Tab: 1,
  k_EBroadcastWatchLocation_SteamTV_WatchParty: 2,
  k_EBroadcastWatchLocation_Chat_Tab: 3,
  k_EBroadcastWatchLocation_Chat_WatchParty: 4,
  k_EBroadcastWatchLocation_CommunityPage: 5,
  k_EBroadcastWatchLocation_StoreAppPage: 6,
  k_EBroadcastWatchLocation_InGame: 7,
  k_EBroadcastWatchLocation_BigPicture: 8,
  k_EBroadcastWatchLocation_SalesPage: 9,
  k_EBroadcastWatchLocation_CuratorPage: 10,
  k_EBroadcastWatchLocation_DeveloperPage: 11,
  k_EBroadcastWatchLocation_Chat_Friends: 12,
  k_EBroadcastWatchLocation_SteamTV_Web: 13,
  k_EBroadcastWatchLocation_DesktopUI_Overlay: 14,
  k_EBroadcastWatchLocation_TrailerCarousel: 15,
} as const;

export type EBroadcastWatchLocation =
  (typeof EBroadcastWatchLocation)[keyof typeof EBroadcastWatchLocation];

export const EBrowserFeatureStatus = {
  k_EBrowserFeatureStatus_Invalid: 0,
  k_EBrowserFeatureStatus_NotFound: 1,
  k_EBrowserFeatureStatus_Unknown: 2,
  k_EBrowserFeatureStatus_DisabledSoftware: 3,
  k_EBrowserFeatureStatus_DisabledOff: 4,
  k_EBrowserFeatureStatus_DisabledOffOk: 5,
  k_EBrowserFeatureStatus_UnavailableSoftware: 6,
  k_EBrowserFeatureStatus_UnavailableOff: 7,
  k_EBrowserFeatureStatus_UnavailableOffOk: 8,
  k_EBrowserFeatureStatus_EnabledReadback: 9,
  k_EBrowserFeatureStatus_EnabledForce: 10,
  k_EBrowserFeatureStatus_Enabled: 11,
  k_EBrowserFeatureStatus_EnabledOn: 12,
  k_EBrowserFeatureStatus_EnabledForceOn: 13,
} as const;

export type EBrowserFeatureStatus =
  (typeof EBrowserFeatureStatus)[keyof typeof EBrowserFeatureStatus];

export const EBrowserGPUStatus = {
  k_EBrowserGPUStatus_Invalid: 0,
  k_EBrowserGPUStatus_Enabled: 1,
  k_EBrowserGPUStatus_DisabledUnknown: 2,
  k_EBrowserGPUStatus_DisabledCrashCount: 4,
  k_EBrowserGPUStatus_DisabledBlocklist: 5,
  k_EBrowserGPUStatus_DisabledJSRequest: 6,
  k_EBrowserGPUStatus_DisabledCommandLine: 7,
  k_EBrowserGPUStatus_DisabledRuntimeDetect: 8,
  k_EBrowserGPUStatus_DisabledChildCommandLine: 9,
  k_EBrowserGPUStatus_DisabledCompositingCommandLine: 10,
} as const;

export type EBrowserGPUStatus = (typeof EBrowserGPUStatus)[keyof typeof EBrowserGPUStatus];

export const ECaptureFailedReason = {
  k_ECaptureFailedReasonNone: 0,
  k_ECaptureFailedReasonUnknown: 1,
  k_ECaptureFailedReasonPipewireRequired: 2,
  k_ECaptureFailedReasonPipewirePermissions: 3,
  k_ECaptureFailedReasonMacOSPermissions: 4,
} as const;

export type ECaptureFailedReason = (typeof ECaptureFailedReason)[keyof typeof ECaptureFailedReason];

export const EChatRoomGroupRank = {
  k_EChatRoomGroupRank_Default: 0,
  k_EChatRoomGroupRank_Viewer: 10,
  k_EChatRoomGroupRank_Guest: 15,
  k_EChatRoomGroupRank_Member: 20,
  k_EChatRoomGroupRank_Moderator: 30,
  k_EChatRoomGroupRank_Officer: 40,
  k_EChatRoomGroupRank_Owner: 50,
  k_EChatRoomGroupRank_TestInvalid: 99,
} as const;

export type EChatRoomGroupRank = (typeof EChatRoomGroupRank)[keyof typeof EChatRoomGroupRank];

export const EChatRoomJoinState = {
  k_EChatRoomJoinState_Default: 0,
  k_EChatRoomJoinState_None: 1,
  k_EChatRoomJoinState_Joined: 2,
  k_EChatRoomJoinState_TestInvalid: 99,
} as const;

export type EChatRoomJoinState = (typeof EChatRoomJoinState)[keyof typeof EChatRoomJoinState];

export const EChatRoomMemberStateChange = {
  k_EChatRoomMemberStateChange_Invalid: 0,
  k_EChatRoomMemberStateChange_Joined: 1,
  k_EChatRoomMemberStateChange_Parted: 2,
  k_EChatRoomMemberStateChange_Kicked: 3,
  k_EChatRoomMemberStateChange_Invited: 4,
  k_EChatRoomMemberStateChange_RankChanged: 7,
  k_EChatRoomMemberStateChange_InviteDismissed: 8,
  k_EChatRoomMemberStateChange_Muted: 9,
  k_EChatRoomMemberStateChange_Banned: 10,
  k_EChatRoomMemberStateChange_RolesChanged: 12,
} as const;

export type EChatRoomMemberStateChange =
  (typeof EChatRoomMemberStateChange)[keyof typeof EChatRoomMemberStateChange];

export const EChatRoomMessageReactionType = {
  k_EChatRoomMessageReactionType_Invalid: 0,
  k_EChatRoomMessageReactionType_Emoticon: 1,
  k_EChatRoomMessageReactionType_Sticker: 2,
} as const;

export type EChatRoomMessageReactionType =
  (typeof EChatRoomMessageReactionType)[keyof typeof EChatRoomMessageReactionType];

export const EChatRoomNotice = {
  k_EChatRoomNotice_Invalid: 0,
  k_EChatRoomNotice_Suspicious: 1,
} as const;

export type EChatRoomNotice = (typeof EChatRoomNotice)[keyof typeof EChatRoomNotice];

export const EChatRoomNotificationLevel = {
  k_EChatroomNotificationLevel_Invalid: 0,
  k_EChatroomNotificationLevel_None: 1,
  k_EChatroomNotificationLevel_MentionMe: 2,
  k_EChatroomNotificationLevel_MentionAll: 3,
  k_EChatroomNotificationLevel_AllMessages: 4,
} as const;

export type EChatRoomNotificationLevel =
  (typeof EChatRoomNotificationLevel)[keyof typeof EChatRoomNotificationLevel];

export const EChatRoomServerMessage = {
  k_EChatRoomServerMsg_Invalid: 0,
  k_EChatRoomServerMsg_RenameChatRoom: 1,
  k_EChatRoomServerMsg_Joined: 2,
  k_EChatRoomServerMsg_Parted: 3,
  k_EChatRoomServerMsg_Kicked: 4,
  k_EChatRoomServerMsg_Invited: 5,
  k_EChatRoomServerMsg_InviteDismissed: 8,
  k_EChatRoomServerMsg_ChatRoomTaglineChanged: 9,
  k_EChatRoomServerMsg_ChatRoomAvatarChanged: 10,
  k_EChatRoomServerMsg_AppCustom: 11,
  k_EChatRoomServerMsg_JoinedMany: 12,
  k_EChatRoomServerMsg_PartedMany: 13,
  k_EChatRoomServerMsg_InvitedMany: 14,
} as const;

export type EChatRoomServerMessage =
  (typeof EChatRoomServerMessage)[keyof typeof EChatRoomServerMessage];

export const EChatSessionNotice = {
  k_EChatSessionNotice_Invalid: 0,
  k_EChatSessionNotice_Suspicious: 1,
} as const;

export type EChatSessionNotice = (typeof EChatSessionNotice)[keyof typeof EChatSessionNotice];

export const EChildProcessQueryCommand = {
  k_EChildProcessQueryCommand_Invalid: 0,
  k_EChildProcessQueryCommand_GpuTopology: 1,
  k_EChildProcessQueryCommand_EnumerateHostAppsLinux: 2,
  k_EChildProcessQueryCommand_GetHostAppLinux: 3,
  k_EChildProcessQueryCommand_Max: 4,
} as const;

export type EChildProcessQueryCommand =
  (typeof EChildProcessQueryCommand)[keyof typeof EChildProcessQueryCommand];

export const EChildProcessQueryExitCode = {
  k_EChildProcessQueryExitCode_Success: 0,
  k_EChildProcessQueryExitCode_ErrorCommandline: -1,
  k_EChildProcessQueryExitCode_ErrorOther: -2,
  k_EChildProcessQueryExitCode_ErrorUnimplemented: -3,
  k_EChildProcessQueryExitCode_ErrorFileSave: -4,
  k_EChildProcessQueryExitCode_ErrorNotSupportedByPlatform: -5,
} as const;

export type EChildProcessQueryExitCode =
  (typeof EChildProcessQueryExitCode)[keyof typeof EChildProcessQueryExitCode];

export const EClanImageFileType = {
  k_EClanImageFileType_Unknown: 0,
  k_EClanImageFileType_JPEG: 1,
  k_EClanImageFileType_GIF: 2,
  k_EClanImageFileType_PNG: 3,
  k_EClanImageFileType_MP4: 4,
  k_EClanImageFileType_WEBM: 5,
  k_EClanImageFileType_VTT: 6,
  k_EClanImageFileType_SRT: 7,
  k_EClanImageFileType_SVG: 8,
  k_EClanImageFileType_XML: 9,
  k_EClanImageFileType_WEBP: 10,
} as const;

export type EClanImageFileType = (typeof EClanImageFileType)[keyof typeof EClanImageFileType];

export const EClanImageGroup = {
  k_EClanImageGroup_None: 0,
  k_EClanImageGroup_Announcement: 1,
  k_EClanImageGroup_Curator: 2,
} as const;

export type EClanImageGroup = (typeof EClanImageGroup)[keyof typeof EClanImageGroup];

export const EClientExecutionSite = {
  k_EClientExecutionSiteInvalid: 0,
  k_EClientExecutionSiteSteamUI: 1,
  k_EClientExecutionSiteClientdll: 2,
  k_EClientExecutionSiteAny: 3,
} as const;

export type EClientExecutionSite = (typeof EClientExecutionSite)[keyof typeof EClientExecutionSite];

export const EClientNotificationType = {
  k_EClientNotificationType_Invalid: 0,
  k_EClientNotificationType_DownloadCompleted: 1,
  k_EClientNotificationType_FriendInvite: 2,
  k_EClientNotificationType_FriendInGame: 3,
  k_EClientNotificationType_FriendOnline: 4,
  k_EClientNotificationType_Achievement: 5,
  k_EClientNotificationType_LowBattery: 6,
  k_EClientNotificationType_SystemUpdate: 7,
  k_EClientNotificationType_FriendMessage: 8,
  k_EClientNotificationType_GroupChatMessage: 9,
  k_EClientNotificationType_FriendInviteRollup: 10,
  k_EClientNotificationType_FamilySharingStopPlaying: 12,
  k_EClientNotificationType_Screenshot: 14,
  k_EClientNotificationType_CloudSyncFailure: 15,
  k_EClientNotificationType_CloudSyncConflict: 16,
  k_EClientNotificationType_IncomingVoiceChat: 17,
  k_EClientNotificationType_ClaimSteamDeckRewards: 18,
  k_EClientNotificationType_GiftReceived: 19,
  k_EClientNotificationType_ItemAnnouncement: 20,
  k_EClientNotificationType_HardwareSurvey: 21,
  k_EClientNotificationType_LowDiskSpace: 22,
  k_EClientNotificationType_BatteryTemperature: 23,
  k_EClientNotificationType_DockUnsupportedFirmware: 24,
  k_EClientNotificationType_PeerContentUpload: 25,
  k_EClientNotificationType_CannotReadControllerGuideButton: 26,
  k_EClientNotificationType_Comment: 27,
  k_EClientNotificationType_Wishlist: 28,
  k_EClientNotificationType_TradeOffer: 29,
  k_EClientNotificationType_AsyncGame: 30,
  k_EClientNotificationType_General: 31,
  k_EClientNotificationType_HelpRequest: 32,
  k_EClientNotificationType_OverlaySplashScreen: 33,
  k_EClientNotificationType_BroadcastAvailableToWatch: 34,
  k_EClientNotificationType_TimedTrialRemaining: 35,
  k_EClientNotificationType_LoginRefresh: 36,
  k_EClientNotificationType_MajorSale: 37,
  k_EClientNotificationType_TimerExpired: 38,
  k_EClientNotificationType_ModeratorMsg: 39,
  k_EClientNotificationType_SteamInputActionSetChanged: 40,
  k_EClientNotificationType_RemoteClientConnection: 41,
  k_EClientNotificationType_RemoteClientStartStream: 42,
  k_EClientNotificationType_StreamingClientConnection: 43,
  k_EClientNotificationType_FamilyInvite: 44,
  k_EClientNotificationType_PlaytimeWarning: 45,
  k_EClientNotificationType_FamilyPurchaseRequest: 46,
  k_EClientNotificationType_FamilyPurchaseRequestResponse: 47,
  k_EClientNotificationType_ParentalFeatureRequest: 48,
  k_EClientNotificationType_ParentalPlaytimeRequest: 49,
  k_EClientNotificationType_GameRecordingError: 50,
  k_EClientNotificationType_ParentalFeatureResponse: 51,
  k_EClientNotificationType_ParentalPlaytimeResponse: 52,
  k_EClientNotificationType_RequestedGameAdded: 53,
  k_EClientNotificationType_ClipDownloaded: 54,
  k_EClientNotificationType_GameRecordingStart: 55,
  k_EClientNotificationType_GameRecordingStop: 56,
  k_EClientNotificationType_GameRecordingUserMarkerAdded: 57,
  k_EClientNotificationType_GameRecordingInstantClip: 58,
  k_EClientNotificationType_PlaytestInvite: 59,
  k_EClientNotificationType_TradeReversal: 60,
  k_EClientNotificationType_HardwareUpdateAvailable: 61,
  k_EClientNotificationType_ControllerLowBattery: 62,
  k_EClientNotificationType_ControllerConnected: 63,
  k_EClientNotificationType_ControllerDisconnected: 64,
  k_EClientNotificationType_LoggedInAsUser: 65,
  k_EClientNotificationType_RestartNeeded: 66,
  k_EClientNotificationType_RedeemFramePromo: 67,
} as const;

export type EClientNotificationType =
  (typeof EClientNotificationType)[keyof typeof EClientNotificationType];

export const EClientPersonaStateFlag = {
  k_EClientPersonaStateFlagStatus: 1,
  k_EClientPersonaStateFlagPlayerName: 2,
  k_EClientPersonaStateFlagQueryPort: 4,
  k_EClientPersonaStateFlagSourceID: 8,
  k_EClientPersonaStateFlagPresence: 16,
  k_EClientPersonaStateFlagLastSeen: 64,
  k_EClientPersonaStateFlagUserClanRank: 128,
  k_EClientPersonaStateGameExtraInfo: 256,
  k_EClientPersonaStateGameDataBlob: 512,
  k_EClientPersonaStateFlagClanData: 1024,
  k_EClientPersonaStateFlagRichPresence: 4096,
  k_EClientPersonaStateFlagBroadcast: 8192,
  k_EClientPersonaStateFlagWatching: 16384,
} as const;

export type EClientPersonaStateFlag =
  (typeof EClientPersonaStateFlag)[keyof typeof EClientPersonaStateFlag];

export const EClientSettingStore = {
  k_EClientSettingStore_Invalid: 0,
  k_EClientSettingStore_ConfigStore_Install: 1,
  k_EClientSettingStore_ConfigStore_UserRoaming: 2,
  k_EClientSettingStore_ConfigStore_UserLocal: 3,
  k_EClientSettingStore_Registry: 4,
  k_EClientSettingStore_CustomFunc: 5,
} as const;

export type EClientSettingStore = (typeof EClientSettingStore)[keyof typeof EClientSettingStore];

export const ECLientTaskListType = {
  k_EClientTask_DownloadClip: 1,
} as const;

export type ECLientTaskListType = (typeof ECLientTaskListType)[keyof typeof ECLientTaskListType];

export const EClipRangeMethod = {
  k_EClipRangeMethod_CreateClipButton: 1,
  k_EClipRangeMethod_Highlight: 2,
  k_EClipRangeMethod_BeginEndButtons: 3,
  k_EClipRangeMethod_ContextMenu: 4,
  k_EClipRangeMethod_Drag: 5,
  k_EClipRangeMethod_EntireClip: 6,
  k_EClipRangeMethod_PhaseRecording: 7,
} as const;

export type EClipRangeMethod = (typeof EClipRangeMethod)[keyof typeof EClipRangeMethod];

export const EClipShareMethod = {
  k_EClipShareMethod_Chat: 1,
  k_EClipShareMethod_Clipboard: 2,
  k_EClipShareMethod_File: 3,
  k_EClipShareMethod_SendClip: 4,
  k_EClipShareMethod_SaveToMedia: 5,
  k_EClipShareMethod_CreateLink: 6,
} as const;

export type EClipShareMethod = (typeof EClipShareMethod)[keyof typeof EClipShareMethod];

export const ECloudGamingPlatform = {
  k_ECloudGamingPlatformNone: 0,
  k_ECloudGamingPlatformValve: 1,
  k_ECloudGamingPlatformNVIDIA: 2,
} as const;

export type ECloudGamingPlatform = (typeof ECloudGamingPlatform)[keyof typeof ECloudGamingPlatform];

export const ECloudPendingRemoteOperation = {
  k_ECloudPendingRemoteOperationNone: 0,
  k_ECloudPendingRemoteOperationAppSessionActive: 1,
  k_ECloudPendingRemoteOperationUploadInProgress: 2,
  k_ECloudPendingRemoteOperationUploadPending: 3,
  k_ECloudPendingRemoteOperationAppSessionSuspended: 4,
} as const;

export type ECloudPendingRemoteOperation =
  (typeof ECloudPendingRemoteOperation)[keyof typeof ECloudPendingRemoteOperation];

export const ECloudStoragePersistState = {
  k_ECloudStoragePersistStatePersisted: 0,
  k_ECloudStoragePersistStateForgotten: 1,
  k_ECloudStoragePersistStateDeleted: 2,
} as const;

export type ECloudStoragePersistState =
  (typeof ECloudStoragePersistState)[keyof typeof ECloudStoragePersistState];

export const ECodecUsagePlatform = {
  k_ECodecUsagePlatformUnknown: 0,
  k_ECodecUsagePlatformWindows: 1,
  k_ECodecUsagePlatformMacOS: 2,
  k_ECodecUsagePlatformLinux: 3,
  k_ECodecUsagePlatformSteamHardware: 4,
} as const;

export type ECodecUsagePlatform = (typeof ECodecUsagePlatform)[keyof typeof ECodecUsagePlatform];

export const ECodecUsageReason = {
  k_ECodecUsageReasonUnknown: 0,
  k_ECodecUsageReasonRemotePlay: 1,
  k_ECodecUsageReasonBroadcasting: 2,
  k_ECodecUsageReasonGameVideo: 3,
  k_ECodecUsageReasonGameRecording: 4,
} as const;

export type ECodecUsageReason = (typeof ECodecUsageReason)[keyof typeof ECodecUsageReason];

export const EColorGamutLabelSet = {
  k_ColorGamutLabelSet_Default: 0,
  k_ColorGamutLabelSet_sRGB_Native: 1,
  k_ColorGamutLabelSet_Native_sRGB_Boosted: 2,
} as const;

export type EColorGamutLabelSet = (typeof EColorGamutLabelSet)[keyof typeof EColorGamutLabelSet];

export const ECommentDeleteReason = {
  k_ECommentDeleteReason_Invalid: 0,
  k_ECommentDeleteReason_User: 1,
  k_ECommentDeleteReason_ThreadOwner: 2,
  k_ECommentDeleteReason_Moderator: 3,
  k_ECommentDeleteReason_Support: 4,
  k_ECommentDeleteReason_Spam: 5,
  k_ECommentDeleteReason_AccountDeletion: 6,
} as const;

export type ECommentDeleteReason = (typeof ECommentDeleteReason)[keyof typeof ECommentDeleteReason];

export const ECommentReportAction = {
  k_ECommentReportAction_Invalid: 0,
  k_ECommentReportAction_NoAction: 1,
  k_ECommentReportAction_Deleted: 2,
  k_ECommentReportAction_Hidden: 3,
  k_ECommentReportAction_ExternalDelete: 4,
  k_ECommentReportAction_ThreadDeleted: 5,
} as const;

export type ECommentReportAction = (typeof ECommentReportAction)[keyof typeof ECommentReportAction];

export const ECommentThreadType = {
  k_ECommentThreadTypeInvalid: 0,
  k_ECommentThreadTypeScreenshot_Deprecated: 1,
  k_ECommentThreadTypeWorkshopAccount_Developer: 2,
  k_ECommentThreadTypeWorkshopAccount_Public: 3,
  k_ECommentThreadTypePublishedFile_Developer: 4,
  k_ECommentThreadTypePublishedFile_Public: 5,
  k_ECommentThreadTypeTest: 6,
  k_ECommentThreadTypeForumTopic: 7,
  k_ECommentThreadTypeRecommendation: 8,
  k_ECommentThreadTypeVideo_Deprecated: 9,
  k_ECommentThreadTypeProfile: 10,
  k_ECommentThreadTypeNewsPost: 11,
  k_ECommentThreadTypeClan: 12,
  k_ECommentThreadTypeClanAnnouncement: 13,
  k_ECommentThreadTypeClanEvent: 14,
  k_ECommentThreadTypeUserStatusPublished: 15,
  k_ECommentThreadTypeUserReceivedNewGame: 16,
  k_ECommentThreadTypePublishedFile_Announcement: 17,
  k_ECommentThreadTypeModeratorMessage: 18,
  k_ECommentThreadTypeClanCuratedApp: 19,
  k_ECommentThreadTypeQAndASession: 20,
  k_ECommentThreadTypeMax: 21,
} as const;

export type ECommentThreadType = (typeof ECommentThreadType)[keyof typeof ECommentThreadType];

export const ECommunityItemClass = {
  k_ECommunityItemClass_Invalid: 0,
  k_ECommunityItemClass_Badge: 1,
  k_ECommunityItemClass_GameCard: 2,
  k_ECommunityItemClass_ProfileBackground: 3,
  k_ECommunityItemClass_Emoticon: 4,
  k_ECommunityItemClass_BoosterPack: 5,
  k_ECommunityItemClass_Consumable: 6,
  k_ECommunityItemClass_GameGoo: 7,
  k_ECommunityItemClass_ProfileModifier: 8,
  k_ECommunityItemClass_Scene: 9,
  k_ECommunityItemClass_SalienItem: 10,
  k_ECommunityItemClass_Sticker: 11,
  k_ECommunityItemClass_ChatEffect: 12,
  k_ECommunityItemClass_MiniProfileBackground: 13,
  k_ECommunityItemClass_AvatarFrame: 14,
  k_ECommunityItemClass_AnimatedAvatar: 15,
  k_ECommunityItemClass_SteamDeckKeyboardSkin: 16,
  k_ECommunityItemClass_SteamDeckStartupMovie: 17,
} as const;

export type ECommunityItemClass = (typeof ECommunityItemClass)[keyof typeof ECommunityItemClass];

export const ECompromiseDetectionType = {
  k_ECompromiseDetectionType_None: 0,
  k_ECompromiseDetectionType_TradeEvent: 1,
  k_ECompromiseDetectionType_ApiCallRate: 2,
  k_ECompromiseDetectionType_Manual: 3,
  k_ECompromiseDetectionType_TicketAction: 4,
  k_ECompromiseDetectionType_MaliciousRefund: 5,
  k_ECompromiseDetectionType_Move2FA: 6,
  k_ECompromiseDetectionType_DeviceType: 7,
  k_ECompromiseDetectionType_LeakedCredentialList: 8,
} as const;

export type ECompromiseDetectionType =
  (typeof ECompromiseDetectionType)[keyof typeof ECompromiseDetectionType];

export const EContentCheckProvider = {
  k_EContentCheckProvider_Invalid: 0,
  k_EContentCheckProvider_Google_DEPRECATED: 1,
  k_EContentCheckProvider_Amazon: 2,
  k_EContentCheckProvider_Local: 3,
  k_EContentCheckProvider_GoogleVertexAI: 4,
  k_EContentCheckProvider_GoogleGemini: 5,
  k_EContentCheckProvider_SteamLearn: 6,
} as const;

export type EContentCheckProvider =
  (typeof EContentCheckProvider)[keyof typeof EContentCheckProvider];

export const EContentDeltaChunkDataLocation = {
  k_EContentDeltaChunkDataLocationInProtobuf: 0,
  k_EContentDeltaChunkDataLocationAfterProtobuf: 1,
} as const;

export type EContentDeltaChunkDataLocation =
  (typeof EContentDeltaChunkDataLocation)[keyof typeof EContentDeltaChunkDataLocation];

export const EContentDescriptorID = {
  k_EContentDescriptor_NudityOrSexualContent: 1,
  k_EContentDescriptor_FrequentViolenceOrGore: 2,
  k_EContentDescriptor_AdultOnlySexualContent: 3,
  k_EContentDescriptor_GratuitousSexualContent: 4,
  k_EContentDescriptor_AnyMatureContent: 5,
  k_EContentDescriptorMAX: 6,
} as const;

export type EContentDescriptorID = (typeof EContentDescriptorID)[keyof typeof EContentDescriptorID];

export const EContentHubDiscountFilterType = {
  k_EContentHubDiscountFilterType_None: 0,
  k_EContentHubDiscountFilterType_DiscountsOnly: 1,
  k_EContentHubDiscountFilterType_PrioritizeDiscounts: 2,
} as const;

export type EContentHubDiscountFilterType =
  (typeof EContentHubDiscountFilterType)[keyof typeof EContentHubDiscountFilterType];

export const EContentModerationSanction = {
  k_EContentModerationSanction_Invalid: 0,
  k_EContentModerationSanction_Deleted: 1,
  k_EContentModerationSanction_CommunityBanned: 2,
  k_EContentModerationSanction_HubBanned: 3,
  k_EContentModerationSanction_TradeBanned: 4,
  k_EContentModerationSanction_CommentHistoryDeleted: 5,
  k_EContentModerationSanction_Relabelled: 6,
  k_EContentModerationSanction_MarkAsSuspicious: 7,
  k_EContentModerationSanction_Warned: 8,
  k_EContentModerationSanction_KickedFromGroup: 9,
  k_EContentModerationSanction_HarassmentBanned: 10,
  k_EContentModerationSanction_HarassmentStrike: 11,
  k_EContentModerationSanction_Escalate: 12,
  k_EContentModerationSanction_MarkedIncompatible: 13,
  k_EContentModerationSanction_MAX: 14,
} as const;

export type EContentModerationSanction =
  (typeof EContentModerationSanction)[keyof typeof EContentModerationSanction];

export const EContentModeratorLevel = {
  k_EContentModeratorLevel_Any: 0,
  k_EContentModeratorLevel_Supervisor: 1,
  k_EContentModeratorLevel_Valve: 10,
  k_EContentModeratorLevel_MAX: 11,
} as const;

export type EContentModeratorLevel =
  (typeof EContentModeratorLevel)[keyof typeof EContentModeratorLevel];

export const EContentReportReason = {
  k_EContentReportReason_Invalid: 0,
  k_EContentReportReason_None: 1,
  k_EContentReportReason_Unknown: 2,
  k_EContentReportReason_Harassment: 3,
  k_EContentReportReason_BullyingAndIntimidation: 4,
  k_EContentReportReason_Stalking: 5,
  k_EContentReportReason_Doxxing: 6,
  k_EContentReportReason_OtherHarassment: 7,
  k_EContentReportReason_EncouragingViolence: 8,
  k_EContentReportReason_EncouragingSelfHarm: 9,
  k_EContentReportReason_EncouragingSuicide: 10,
  k_EContentReportReason_OtherViolenceOrSelfHarm: 11,
  k_EContentReportReason_PhishingOrAccountTheft: 12,
  k_EContentReportReason_AttemptedScamming: 13,
  k_EContentReportReason_LinkingToMaliciousContent: 14,
  k_EContentReportReason_Impersonation: 15,
  k_EContentReportReason_OtherScamsAndTheft: 16,
  k_EContentReportReason_EncouragingTerrorism: 17,
  k_EContentReportReason_OrganizingTerrorism: 18,
  k_EContentReportReason_OtherTerrorism: 19,
  k_EContentReportReason_TargetedAbuse: 20,
  k_EContentReportReason_NamingAndShaming: 21,
  k_EContentReportReason_Discrimination: 22,
  k_EContentReportReason_OtherAbuse: 23,
  k_EContentReportReason_Trolling: 24,
  k_EContentReportReason_Baiting: 25,
  k_EContentReportReason_Derailing: 26,
  k_EContentReportReason_OtherDisruptive: 27,
  k_EContentReportReason_Spam: 28,
  k_EContentReportReason_Begging: 29,
  k_EContentReportReason_Reposting: 30,
  k_EContentReportReason_OtherOffTopic: 31,
  k_EContentReportReason_CSAMSexualContent: 32,
  k_EContentReportReason_CSAMGroomingOrEnticement: 33,
  k_EContentReportReason_CSAMOther: 34,
  k_EContentReportReason_NudityOrSexualContent: 35,
  k_EContentReportReason_NonConsensualMaterial: 36,
  k_EContentReportReason_Advertising: 37,
  k_EContentReportReason_ReferralLinks: 38,
  k_EContentReportReason_Gambling: 39,
  k_EContentReportReason_Raffles: 40,
  k_EContentReportReason_OtherCommercialActivity: 41,
  k_EContentReportReason_InauthenticReview: 42,
  k_EContentReportReason_HiddenAdvertisementOrCommercialCommunication: 43,
  k_EContentReportReason_MisleadingInformationAboutGoodsOrServices: 44,
  k_EContentReportReason_MisleadingInformationAboutConsumerRights: 45,
  k_EContentReportReason_NoncomplianceWithPricingRegulations: 46,
  k_EContentReportReason_RightToBeForgottenViolation: 47,
  k_EContentReportReason_MissingProcessingGroundForData: 48,
  k_EContentReportReason_OtherDataProtectionAndPrivacyViolation: 49,
  k_EContentReportReason_GenderedHarassment: 50,
  k_EContentReportReason_GenderedBullyingAndIntimidation: 51,
  k_EContentReportReason_GenderedStalking: 52,
  k_EContentReportReason_GenderedDoxxing: 53,
  k_EContentReportReason_GenderedOtherHarassment: 54,
  k_EContentReportReason_GenderedEncouragingViolence: 55,
  k_EContentReportReason_GenderedTargetedAbuse: 56,
  k_EContentReportReason_CSAMFakedSexualContent: 57,
  k_EContentReportReason_GenderedNonConsensualMaterial: 58,
  k_EContentReportReason_FakedGenderedNonConsensualMaterial: 59,
  k_EContentReportReason_FakedNonConsensualMaterial: 60,
  k_EContentReportReason_NegativeEffectonDiscourseOrElections: 61,
  k_EContentReportReason_QuotesModeratedContent: 62,
  k_EContentReportReason_CredibleThreatOfViolence: 63,
  k_EContentReportReason_AutoCreatedOnModeration: 64,
  k_EContentReportReason_Piracy: 65,
  k_EContentReportReason_ToSViolation: 66,
  k_EContentReportReason_Miscategorized: 67,
  k_EContentReportReason_BypassingProfanityFilter: 68,
  k_EContentReportReason_BulkDeletion: 69,
  k_EContentReportReason_Malware: 70,
  k_EContentReportReason_MAX: 71,
} as const;

export type EContentReportReason = (typeof EContentReportReason)[keyof typeof EContentReportReason];

export const EContentReportResolution = {
  k_EContentReportResolution_Unresolved: 0,
  k_EContentReportResolution_Acquitted: 1,
  k_EContentReportResolution_Removed: 2,
  k_EContentReportResolution_Relabelled: 3,
  k_EContentReportResolution_Suspicious: 4,
  k_EContentReportResolution_HarassmentStrike: 5,
  k_EContentReportResolution_Purged: 6,
  k_EContentReportResolution_DisconnectedFromApp: 7,
  k_EContentReportResolution_SuspiciousIncludingUpvoters: 8,
  k_EContentReportResolution_VisibilityChanged: 9,
  k_EContentReportResolution_CountryRestrictionsChanged: 10,
  k_EContentReportResolution_RemoveAndWarn: 11,
  k_EContentReportResolution_RemoveAndBan: 12,
  k_EContentReportResolution_RemoveAndKick: 13,
  k_EContentReportResolution_Sanctioned: 14,
  k_EContentReportResolution_Sustained: 15,
  k_EContentReportResolution_Broken: 16,
  k_EContentReportResolution_MAX: 17,
} as const;

export type EContentReportResolution =
  (typeof EContentReportResolution)[keyof typeof EContentReportResolution];

export const EContentReportSubjectAction = {
  k_EContentReportSubjectAction_Invalid: 0,
  k_EContentReportSubjectAction_Unresolved: 1,
  k_EContentReportSubjectAction_Sanctioned: 2,
  k_EContentReportSubjectAction_Acquitted: 3,
  k_EContentReportSubjectAction_Cancelled: 4,
  k_EContentReportSubjectAction_Updated: 5,
  k_EContentReportSubjectAction_Escalated: 6,
  k_EContentReportSubjectAction_Disputed: 7,
  k_EContentReportSubjectAction_Sustained: 8,
  k_EContentReportSubjectAction_Locked: 9,
  k_EContentReportSubjectAction_Unlocked: 10,
  k_EContentReportSubjectAction_Deleted: 11,
  k_EContentReportSubjectAction_Warned: 12,
  k_EContentReportSubjectAction_BannedFromHub: 13,
  k_EContentReportSubjectAction_BannedFromCommunity: 14,
  k_EContentReportSubjectAction_TradeBanned: 15,
  k_EContentReportSubjectAction_MarkedAsSuspicious: 16,
  k_EContentReportSubjectAction_ResetContent: 17,
  k_EContentReportSubjectAction_EscalatedForCSAM: 18,
  k_EContentReportSubjectAction_EscalatedForTerrorism: 19,
  k_EContentReportSubjectAction_Claimed: 20,
  k_EContentReportSubjectAction_Released: 21,
  k_EContentReportSubjectAction_PrivateMessaged: 22,
  k_EContentReportSubjectAction_OwnerDisputed: 23,
} as const;

export type EContentReportSubjectAction =
  (typeof EContentReportSubjectAction)[keyof typeof EContentReportSubjectAction];

export const EContentReportSubjectType = {
  k_EContentReportSubjectType_Invalid: 0,
  k_EContentReportSubjectType_ForumPost: 1,
  k_EContentReportSubjectType_CommentThread: 2,
  k_EContentReportSubjectType_UGCFile: 3,
  k_EContentReportSubjectType_FriendChatMsg: 4,
  k_EContentReportSubjectType_ChatRoomMsg: 5,
  k_EContentReportSubjectType_ChatGroup: 6,
  k_EContentReportSubjectType_MAX: 7,
} as const;

export type EContentReportSubjectType =
  (typeof EContentReportSubjectType)[keyof typeof EContentReportSubjectType];

export const EControlledLegalCategoryStatus = {
  k_EControlledLegalCategoryStatus_None: 0,
  k_EControlledLegalCategoryStatus_Accused: 1,
  k_EControlledLegalCategoryStatus_Convicted: 2,
  k_EControlledLegalCategoryStatus_Acquitted: 3,
} as const;

export type EControlledLegalCategoryStatus =
  (typeof EControlledLegalCategoryStatus)[keyof typeof EControlledLegalCategoryStatus];

export const EControllerElementType = {
  k_EControllerElementTypeNone: -1,
  k_EControllerElementTypeThumb: 0,
  k_EControllerElementTypeButtonSteam: 1,
  k_EControllerElementTypeJoystickLeft: 2,
  k_EControllerElementTypeButtonJoystickLeft: 3,
  k_EControllerElementTypeJoystickRight: 4,
  k_EControllerElementTypeButtonJoystickRight: 5,
  k_EControllerElementTypeDPad: 6,
  k_EControllerElementTypeButtonA: 7,
  k_EControllerElementTypeButtonB: 8,
  k_EControllerElementTypeButtonX: 9,
  k_EControllerElementTypeButtonY: 10,
  k_EControllerElementTypeButtonSelect: 11,
  k_EControllerElementTypeButtonStart: 12,
  k_EControllerElementTypeButtonTriggerLeft: 13,
  k_EControllerElementTypeButtonTriggerRight: 14,
  k_EControllerElementTypeButtonBumperLeft: 15,
  k_EControllerElementTypeButtonBumperRight: 16,
  k_EControllerElementTypeButtonMacro0: 17,
  k_EControllerElementTypeButtonMacro1: 18,
  k_EControllerElementTypeButtonMacro2: 19,
  k_EControllerElementTypeButtonMacro3: 20,
  k_EControllerElementTypeButtonMacro4: 21,
  k_EControllerElementTypeButtonMacro5: 22,
  k_EControllerElementTypeButtonMacro6: 23,
  k_EControllerElementTypeButtonMacro7: 24,
  k_EControllerElementTypeTrackpadCenter: 25,
  k_EControllerElementTypeTrackpadLeft: 26,
  k_EControllerElementTypeTrackpadRight: 27,
  k_EControllerElementTypeKeyboard: 28,
  k_EControllerElementTypeMagnifyingGlass: 29,
  k_EControllerElementTypeButtonMacro1Finger: 30,
  k_EControllerElementTypeButtonMacro2Finger: 31,
  k_EControllerElementTypeRecordInput: 32,
  k_EControllerElementTypePlaybackInput: 33,
  k_EControllerElementTypePaste: 34,
  k_EControllerElementTypeMax: 35,
} as const;

export type EControllerElementType =
  (typeof EControllerElementType)[keyof typeof EControllerElementType];

export const ECPUGovernor = {
  k_ECPUGovernor_Invalid: 0,
  k_ECPUGovernor_Perf: 1,
  k_ECPUGovernor_Powersave: 2,
  k_ECPUGovernor_Manual: 3,
} as const;

export type ECPUGovernor = (typeof ECPUGovernor)[keyof typeof ECPUGovernor];

export const EDiskSpaceType = {
  k_eDiskSpaceType_Recording: 0,
  k_eDiskSpaceType_Clip: 1,
} as const;

export type EDiskSpaceType = (typeof EDiskSpaceType)[keyof typeof EDiskSpaceType];

export const EDisplayManagerRGBRange = {
  k_EDisplayManagerRGBRange_Automatic: 0,
  k_EDisplayManagerRGBRange_Full: 1,
  k_EDisplayManagerRGBRange_Limited: 2,
} as const;

export type EDisplayManagerRGBRange =
  (typeof EDisplayManagerRGBRange)[keyof typeof EDisplayManagerRGBRange];

export const EDisplayPowerState = {
  k_EDisplayPowerState_Invalid: 0,
  k_EDisplayPowerState_Off: 1,
  k_EDisplayPowerState_On: 2,
} as const;

export type EDisplayPowerState = (typeof EDisplayPowerState)[keyof typeof EDisplayPowerState];

export const EDisplayStatus = {
  k_EDisplayStatusInvalid: 0,
  k_EDisplayStatusLaunching: 1,
  k_EDisplayStatusUninstalling: 2,
  k_EDisplayStatusInstalling: 3,
  k_EDisplayStatusRunning: 4,
  k_EDisplayStatusValidating: 5,
  k_EDisplayStatusUpdating: 6,
  k_EDisplayStatusDownloading: 7,
  k_EDisplayStatusSynchronizing: 8,
  k_EDisplayStatusReadyToInstall: 9,
  k_EDisplayStatusReadyToPreload: 10,
  k_EDisplayStatusReadyToLaunch: 11,
  k_EDisplayStatusRegionRestricted: 12,
  k_EDisplayStatusPresaleOnly: 13,
  k_EDisplayStatusInvalidPlatform: 14,
  k_EDisplayStatusPreloadComplete: 16,
  k_EDisplayStatusBorrowerLocked: 17,
  k_EDisplayStatusUpdatePaused: 18,
  k_EDisplayStatusUpdateQueued: 19,
  k_EDisplayStatusUpdateRequired: 20,
  k_EDisplayStatusUpdateDisabled: 21,
  k_EDisplayStatusDownloadPaused: 22,
  k_EDisplayStatusDownloadQueued: 23,
  k_EDisplayStatusDownloadRequired: 24,
  k_EDisplayStatusDownloadDisabled: 25,
  k_EDisplayStatusLicensePending: 26,
  k_EDisplayStatusLicenseExpired: 27,
  k_EDisplayStatusAvailForFree: 28,
  k_EDisplayStatusAvailToBorrow: 29,
  k_EDisplayStatusAvailGuestPass: 30,
  k_EDisplayStatusPurchase: 31,
  k_EDisplayStatusUnavailable: 32,
  k_EDisplayStatusNotLaunchable: 33,
  k_EDisplayStatusCloudError: 34,
  k_EDisplayStatusCloudOutOfDate: 35,
  k_EDisplayStatusTerminating: 36,
  k_EDisplayStatusOwnerLocked: 37,
  k_EDisplayStatusDownloadFailed: 38,
  k_EDisplayStatusUpdateFailed: 39,
} as const;

export type EDisplayStatus = (typeof EDisplayStatus)[keyof typeof EDisplayStatus];

export const EDisplayStyle = {
  k_EDisplayStyleLetterbox: 0,
  k_EDisplayStyleStretch: 1,
  k_EDisplayStyleZoom: 2,
} as const;

export type EDisplayStyle = (typeof EDisplayStyle)[keyof typeof EDisplayStyle];

export const EDLCHighlightReason = {
  k_EDLCHighlightReason_None: 0,
  k_EDLCHighlightReason_New: 1,
  k_EDLCHighlightReason_ComingSoon: 2,
  k_EDLCHighlightReason_PlayerFavorite: 3,
  k_EDLCHighlightReason_Recommended: 4,
  k_EDLCHighlightReason_NewPlayers: 5,
} as const;

export type EDLCHighlightReason = (typeof EDLCHighlightReason)[keyof typeof EDLCHighlightReason];

export const EEnhancedMarketAppearanceStatus = {
  k_EnhancedMarketAppearanceStatus_None: 0,
  k_EnhancedMarketAppearanceStatus_Pending: 1,
  k_EnhancedMarketAppearanceStatus_InProgress: 2,
  k_EnhancedMarketAppearanceStatus_Completed: 3,
} as const;

export type EEnhancedMarketAppearanceStatus =
  (typeof EEnhancedMarketAppearanceStatus)[keyof typeof EEnhancedMarketAppearanceStatus];

export const EExportCodec = {
  k_EExportCodec_Default: 0,
  k_EExportCodec_H264: 1,
  k_EExportCodec_H265: 2,
} as const;

export type EExportCodec = (typeof EExportCodec)[keyof typeof EExportCodec];

export const EExternalSaleEventType = {
  k_EExternalSaleEventType_Unknown: 0,
  k_EExternalSaleEventType_Publisher: 1,
  k_EExternalSaleEventType_Showcase: 2,
  k_EExternalSaleEventType_Region: 3,
  k_EExternalSaleEventType_Theme: 4,
  k_EExternalSaleEventType_Franchise: 5,
  k_EExternalSaleEventType_LockedPublisher: 6,
  k_EExternalSaleEventType_LockedFranchise: 7,
} as const;

export type EExternalSaleEventType =
  (typeof EExternalSaleEventType)[keyof typeof EExternalSaleEventType];

export const EFamilyGroupChangeLogType = {
  k_InvalidChangeType: 0,
  k_FamilyGroupCreated: 1,
  k_FamilyGroupModified: 2,
  k_FamilyGroupDeleted: 3,
  k_AccountInvited: 4,
  k_InviteDeniedByGroupSize: 5,
  k_JoinedFamilyGroup: 6,
  k_JoinDeniedByRegionMismatch: 7,
  k_JoinDeniedByMissingIpAddress: 8,
  k_JoinDeniedByFamilyCooldown: 9,
  k_JoinDeniedByUserCooldown: 10,
  k_JoinDeniedByOtherGroup: 11,
  k_AccountRemoved: 12,
  k_InviteCanceled: 13,
  k_PurchaseRequested: 14,
  k_ParentalSettingsEnabled: 15,
  k_ParentalSettingsDisabled: 16,
  k_ParentalSettingsChanged: 17,
  k_FamilyCooldownOverridesChanged: 18,
  k_PurchaseRequestCanceled: 19,
  k_PurchaseRequestApproved: 20,
  k_PurchaseRequestDeclined: 21,
  k_CooldownSkipConsumed: 22,
  k_FamilyGroupRestored: 23,
  k_JoinDenied: 24,
  k_SupportForceAcceptedInvite: 25,
} as const;

export type EFamilyGroupChangeLogType =
  (typeof EFamilyGroupChangeLogType)[keyof typeof EFamilyGroupChangeLogType];

export const EFamilyGroupRole = {
  k_EFamilyGroupRole_None: 0,
  k_EFamilyGroupRole_Adult: 1,
  k_EFamilyGroupRole_Child: 2,
  k_EFamilyGroupRole_MAX: 3,
} as const;

export type EFamilyGroupRole = (typeof EFamilyGroupRole)[keyof typeof EFamilyGroupRole];

export const EFamilyGroupsTwoFactorMethod = {
  k_EFamilyGroupsTwoFactorMethodNone: 0,
  k_EFamilyGroupsTwoFactorMethodMobile: 1,
  k_EFamilyGroupsTwoFactorMethodEmail: 2,
} as const;

export type EFamilyGroupsTwoFactorMethod =
  (typeof EFamilyGroupsTwoFactorMethod)[keyof typeof EFamilyGroupsTwoFactorMethod];

export const EForumType = {
  k_EForumType_Invalid: 0,
  k_EForumType_General: 1,
  k_EForumType_ReportedPosts: 2,
  k_EForumType_Workshop: 3,
  k_EForumType_PublishedFile: 4,
  k_EForumType_Trading: 5,
  k_EForumType_PlayTest: 6,
  k_EForumType_Event: 7,
  k_EForumType_Max: 8,
} as const;

export type EForumType = (typeof EForumType)[keyof typeof EForumType];

export const EFrameAccumulatedStat = {
  k_EFrameStatFPS: 0,
  k_EFrameStatCaptureDurationMS: 1,
  k_EFrameStatConvertDurationMS: 2,
  k_EFrameStatEncodeDurationMS: 3,
  k_EFrameStatSteamDurationMS: 4,
  k_EFrameStatServerDurationMS: 5,
  k_EFrameStatNetworkDurationMS: 6,
  k_EFrameStatDecodeDurationMS: 7,
  k_EFrameStatDisplayDurationMS: 8,
  k_EFrameStatClientDurationMS: 9,
  k_EFrameStatFrameDurationMS: 10,
  k_EFrameStatInputLatencyMS: 11,
  k_EFrameStatGameLatencyMS: 12,
  k_EFrameStatRoundTripLatencyMS: 13,
  k_EFrameStatPingTimeMS: 14,
  k_EFrameStatServerBitrateKbitPerSec: 15,
  k_EFrameStatClientBitrateKbitPerSec: 16,
  k_EFrameStatLinkBandwidthKbitPerSec: 17,
  k_EFrameStatPacketLossPercentage: 18,
} as const;

export type EFrameAccumulatedStat =
  (typeof EFrameAccumulatedStat)[keyof typeof EFrameAccumulatedStat];

export const EFrameRateReportEnabled = {
  k_EFrameRateReportEnabled_Unset: 0,
  k_EFrameRateReportEnabled_Enabled: 1,
  k_EFrameRateReportEnabled_Disabled: 2,
} as const;

export type EFrameRateReportEnabled =
  (typeof EFrameRateReportEnabled)[keyof typeof EFrameRateReportEnabled];

export const EGameFrameRateReportingPreference = {
  k_EGameFrameRateReportingPreference_Unset: 0,
  k_EGameFrameRateReportingPreference_No: 1,
  k_EGameFrameRateReportingPreference_Yes_Anonymous: 2,
  k_EGameFrameRateReportingPreference_Yes_NonAnonymous: 3,
} as const;

export type EGameFrameRateReportingPreference =
  (typeof EGameFrameRateReportingPreference)[keyof typeof EGameFrameRateReportingPreference];

export const EGameRecordingErrorType = {
  k_EGameRecordingErrorGeneral: 1,
  k_EGameRecordingErrorLowDiskSpace: 2,
} as const;

export type EGameRecordingErrorType =
  (typeof EGameRecordingErrorType)[keyof typeof EGameRecordingErrorType];

export const EGameRecordingType = {
  k_EGameRecordingType_Unknown: 0,
  k_EGameRecordingType_NotRecording: 1,
  k_EGameRecordingType_ManualRecording: 2,
  k_EGameRecordingType_BackgroundRecording: 3,
  k_EGameRecordingType_Clip: 4,
} as const;

export type EGameRecordingType = (typeof EGameRecordingType)[keyof typeof EGameRecordingType];

export const EGamescopeBlurMode = {
  k_EGamescopeBlurMode_Disabled: 0,
  k_EGamescopeBlurMode_IfOccluded: 1,
  k_EGamescopeBlurMode_Always: 2,
} as const;

export type EGamescopeBlurMode = (typeof EGamescopeBlurMode)[keyof typeof EGamescopeBlurMode];

export const EGameSearchAction = {
  k_EGameSearchAction_None: 0,
  k_EGameSearchAction_Accept: 1,
  k_EGameSearchAction_Decline: 2,
  k_EGameSearchAction_Cancel: 3,
} as const;

export type EGameSearchAction = (typeof EGameSearchAction)[keyof typeof EGameSearchAction];

export const EGameSearchResult = {
  k_EGameSearchResult_Invalid: 0,
  k_EGameSearchResult_SearchInProgress: 1,
  k_EGameSearchResult_SearchFailedNoHosts: 2,
  k_EGameSearchResult_SearchGameFound: 3,
  k_EGameSearchResult_SearchCompleteAccepted: 4,
  k_EGameSearchResult_SearchCompleteDeclined: 5,
  k_EGameSearchResult_SearchCanceled: 6,
} as const;

export type EGameSearchResult = (typeof EGameSearchResult)[keyof typeof EGameSearchResult];

export const EGetChannelsAlgorithm = {
  k_EGetChannelsAlgorithm_Default: 1,
  k_EGetChannelsAlgorithm_Friends: 2,
  k_EGetChannelsAlgorithm_Featured: 3,
  k_EGetChannelsAlgorithm_Developer: 4,
  k_EGetChannelsAlgorithm_Following: 5,
} as const;

export type EGetChannelsAlgorithm =
  (typeof EGetChannelsAlgorithm)[keyof typeof EGetChannelsAlgorithm];

export const EGetGamesAlgorithm = {
  k_EGetGamesAlgorithm_Default: 1,
  k_EGetGamesAlgorithm_MostPlayed: 2,
  k_EGetGamesAlgorithm_PopularNew: 3,
} as const;

export type EGetGamesAlgorithm = (typeof EGetGamesAlgorithm)[keyof typeof EGetGamesAlgorithm];

export const EGpuDriverId = {
  k_EGpuDriverId_Invalid: 0,
  k_EGpuDriverId_Unknown: 1,
  k_EGpuDriverId_AmdProprietary: 2,
  k_EGpuDriverId_AmdOpenSource: 3,
  k_EGpuDriverId_MesaRadv: 4,
  k_EGpuDriverId_NvidiaProprietary: 5,
  k_EGpuDriverId_IntelPropietary: 6,
  k_EGpuDriverId_MesaIntel: 7,
  k_EGpuDriverId_QualcommProprietary: 8,
  k_EGpuDriverId_ArmProprietary: 9,
  k_EGpuDriverId_GoogleSwiftshader: 10,
  k_EGpuDriverId_BroadcomProprietary: 11,
  k_EGpuDriverId_MesaLLVMPipe: 12,
  k_EGpuDriverId_MoltenVK: 13,
  k_EGpuDriverId_MesaTurnip: 14,
  k_EGpuDriverId_MesaPanVK: 15,
  k_EGpuDriverId_MesaVenus: 16,
  k_EGpuDriverId_MesaDozen: 17,
  k_EGpuDriverId_MesaNVK: 18,
  k_EGpuDriverId_MesaHoneyKrisp: 19,
} as const;

export type EGpuDriverId = (typeof EGpuDriverId)[keyof typeof EGpuDriverId];

export const EGPUPerformanceLevel = {
  k_EGPUPerformanceLevel_Invalid: 0,
  k_EGPUPerformanceLevel_Auto: 1,
  k_EGPUPerformanceLevel_Manual: 2,
  k_EGPUPerformanceLevel_Low: 3,
  k_EGPUPerformanceLevel_High: 4,
  k_EGPUPerformanceLevel_Profiling: 5,
} as const;

export type EGPUPerformanceLevel = (typeof EGPUPerformanceLevel)[keyof typeof EGPUPerformanceLevel];

export const EGraphicsPerfOverlayLevel = {
  k_EGraphicsPerfOverlayLevel_Hidden: 0,
  k_EGraphicsPerfOverlayLevel_Basic: 1,
  k_EGraphicsPerfOverlayLevel_Medium: 2,
  k_EGraphicsPerfOverlayLevel_Full: 3,
  k_EGraphicsPerfOverlayLevel_Minimal: 4,
} as const;

export type EGraphicsPerfOverlayLevel =
  (typeof EGraphicsPerfOverlayLevel)[keyof typeof EGraphicsPerfOverlayLevel];

export const EGRAudio = {
  k_EGRAudio_Game: 0,
  k_EGRAudio_System: 1,
  k_EGRAudio_Select: 2,
} as const;

export type EGRAudio = (typeof EGRAudio)[keyof typeof EGRAudio];

export const EGRExportLimitType = {
  k_EGRExportLimitType_Native: 0,
  k_EGRExportLimitType_FileSize: 1,
  k_EGRExportLimitType_Advanced: 2,
} as const;

export type EGRExportLimitType = (typeof EGRExportLimitType)[keyof typeof EGRExportLimitType];

export const EGRMode = {
  k_EGRMode_Never: 0,
  k_EGRMode_Always: 1,
  k_EGRMode_Manual: 2,
} as const;

export type EGRMode = (typeof EGRMode)[keyof typeof EGRMode];

export const EHardwareCompatibilityFeedbackDetails = {
  k_EHardwareCompatibilityFeedbackDetails_Unset: 0,
  k_EHardwareCompatibilityFeedbackDetails_Performance: 1,
  k_EHardwareCompatibilityFeedbackDetails_Stability: 2,
  k_EHardwareCompatibilityFeedbackDetails_Legibility: 4,
  k_EHardwareCompatibilityFeedbackDetails_Input: 8,
  k_EHardwareCompatibilityFeedbackDetails_Other: 16,
} as const;

export type EHardwareCompatibilityFeedbackDetails =
  (typeof EHardwareCompatibilityFeedbackDetails)[keyof typeof EHardwareCompatibilityFeedbackDetails];

export const EHardwareUpdateDeviceType = {
  Triton_BL: 0,
  Proteus_BL: 1,
  Triton_USB: 2,
  Triton_BLE: 3,
  Triton_ESB: 4,
  Proteus_USB: 5,
  Nereid_USB: 6,
} as const;

export type EHardwareUpdateDeviceType =
  (typeof EHardwareUpdateDeviceType)[keyof typeof EHardwareUpdateDeviceType];

export const EHardwareUpdatePriority = {
  Low: 0,
  Normal: 1,
  Suggested: 2,
  Required: 3,
} as const;

export type EHardwareUpdatePriority =
  (typeof EHardwareUpdatePriority)[keyof typeof EHardwareUpdatePriority];

export const EHDRToneMapOperator = {
  k_EHDRToneMapOperator_Invalid: 0,
  k_EHDRToneMapOperator_Uncharted: 1,
  k_EHDRToneMapOperator_Reinhard: 2,
} as const;

export type EHDRToneMapOperator = (typeof EHDRToneMapOperator)[keyof typeof EHDRToneMapOperator];

export const EHDRVisualization = {
  k_EHDRVisualization_None: 0,
  k_EHDRVisualization_Heatmap: 1,
  k_EHDRVisualization_Analysis: 2,
  k_EHDRVisualization_HeatmapExtended: 3,
  k_EHDRVisualization_HeatmapClassic: 4,
} as const;

export type EHDRVisualization = (typeof EHDRVisualization)[keyof typeof EHDRVisualization];

export const EHIDDeviceDisconnectMethod = {
  k_EDeviceDisconnectMethodUnknown: 0,
  k_EDeviceDisconnectMethodBluetooth: 1,
  k_EDeviceDisconnectMethodFeatureReport: 2,
  k_EDeviceDisconnectMethodOutputReport: 3,
} as const;

export type EHIDDeviceDisconnectMethod =
  (typeof EHIDDeviceDisconnectMethod)[keyof typeof EHIDDeviceDisconnectMethod];

export const EHIDDeviceLocation = {
  k_EDeviceLocationLocal: 0,
  k_EDeviceLocationRemote: 2,
  k_EDeviceLocationAny: 3,
} as const;

export type EHIDDeviceLocation = (typeof EHIDDeviceLocation)[keyof typeof EHIDDeviceLocation];

export const EInputMode = {
  k_EInputModeUnknown: 0,
  k_EInputModeMouse: 1,
  k_EInputModeController: 2,
  k_EInputModeMouseAndController: 3,
} as const;

export type EInputMode = (typeof EInputMode)[keyof typeof EInputMode];

export const EInteractiveElement = {
  k_EInteractiveElement_Invalid: 0,
  k_EInteractiveElement_InGamePurchases: 1,
  k_EInteractiveElement_InGamePurchasesOfRandomizedItems: 2,
  k_EInteractiveElement_InGameChat: 3,
  k_EInteractiveElement_OnlineInteractivity: 4,
} as const;

export type EInteractiveElement = (typeof EInteractiveElement)[keyof typeof EInteractiveElement];

export const EJSRegisterMethodType = {
  k_EJSRegisterMethodType_Invalid: 0,
  k_EJSRegisterMethodType_Function: 1,
  k_EJSRegisterMethodType_Callback: 2,
  k_EJSRegisterMethodType_Promise: 3,
} as const;

export type EJSRegisterMethodType =
  (typeof EJSRegisterMethodType)[keyof typeof EJSRegisterMethodType];

export const EKeyEscrowUsage = {
  k_EKeyEscrowUsageStreamingDevice: 0,
} as const;

export type EKeyEscrowUsage = (typeof EKeyEscrowUsage)[keyof typeof EKeyEscrowUsage];

export const ELEDManagerMode = {
  k_ELEDManagerModeInvalid: 0,
  k_ELEDManagerModeLogon: 1,
  k_ELEDManagerModeIdle: 2,
  k_ELEDManagerModeDownload: 3,
  k_ELEDManagerModeCustomize: 4,
  k_ELEDManagerModeCustomizeStartup: 5,
} as const;

export type ELEDManagerMode = (typeof ELEDManagerMode)[keyof typeof ELEDManagerMode];

export const ELobbyStatus = {
  k_ELobbyStatusInvalid: 0,
  k_ELobbyStatusExists: 1,
  k_ELobbyStatusDoesNotExist: 2,
  k_ELobbyStatusNotAMember: 3,
} as const;

export type ELobbyStatus = (typeof ELobbyStatus)[keyof typeof ELobbyStatus];

export const ELogFileType = {
  k_ELogFileSystemBoot: 0,
  k_ELogFileSystemReset: 1,
  k_ELogFileSystemDebug: 2,
} as const;

export type ELogFileType = (typeof ELogFileType)[keyof typeof ELogFileType];

export const EMarketingMessageAssociationType = {
  k_EMarketingMessageNoAssociation: 0,
  k_EMarketingMessageAppAssociation: 1,
  k_EMarketingMessageSubscriptionAssociation: 2,
  k_EMarketingMessagePublisherAssociation: 3,
  k_EMarketingMessageGenreAssociation: 4,
  k_EMarketingMessageBundleAssociation: 5,
} as const;

export type EMarketingMessageAssociationType =
  (typeof EMarketingMessageAssociationType)[keyof typeof EMarketingMessageAssociationType];

export const EMarketingMessageClickLocation = {
  k_EMarketingMessageClickLocation_Unknown: 0,
  k_EMarketingMessageClickLocation_Image: 1,
  k_EMarketingMessageClickLocation_Button: 2,
  k_EMarketingMessageClickLocation_DlcCapsule: 3,
  k_EMarketingMessageClickLocation_HeaderArea: 4,
  k_EMarketingMessageClickLocation_GameCapsule: 5,
  k_EMarketingMessageClickLocation_PartnerEvent: 6,
} as const;

export type EMarketingMessageClickLocation =
  (typeof EMarketingMessageClickLocation)[keyof typeof EMarketingMessageClickLocation];

export const EMarketingMessageLookupType = {
  k_EMarketingMessageLookupInvalid: 0,
  k_EMarketingMessageLookupByGID: 1,
  k_EMarketingMessageLookupActive: 2,
  k_EMarketingMessageLookupByTitleWithType: 3,
  k_EMarketingMessageLookupByGIDList: 4,
  k_EMarketingMessageLookupByAssociatedID: 5,
} as const;

export type EMarketingMessageLookupType =
  (typeof EMarketingMessageLookupType)[keyof typeof EMarketingMessageLookupType];

export const EMarketingMessageTemplateType = {
  k_EMarketingMessageTemplate_Unknown: 0,
  k_EMarketingMessageTemplate_Image: 1,
  k_EMarketingMessageTemplate_Animated: 2,
  k_EMarketingMessageTemplate_Featured_Video: 3,
  k_EMarketingMessageTemplate_DLC_Override: 4,
  k_EMarketingMessageTemplate_Replay: 5,
  k_EMarketingMessageTemplate_Event: 6,
  k_EMarketingMessageTemplate_AutoRender: 7,
  k_EMarketingMessageTemplate_SaleItems: 8,
  k_EMarketingMessageTemplate_MAX: 9,
} as const;

export type EMarketingMessageTemplateType =
  (typeof EMarketingMessageTemplateType)[keyof typeof EMarketingMessageTemplateType];

export const EMarketingMessageType = {
  k_EMarketingMessageInvalid: 0,
  k_EMarketingMessageNowAvailable: 1,
  k_EMarketingMessageWeekendDeal: 2,
  k_EMarketingMessagePrePurchase: 3,
  k_EMarketingMessagePlayNow: 4,
  k_EMarketingMessagePreloadNow: 5,
  k_EMarketingMessageGeneral: 6,
  k_EMarketingMessageDemoQuit: 7,
  k_EMarketingMessageGifting: 8,
  k_EMarketingMessageEJsKorner: 9,
  k_EMarketingMessageUpdate: 10,
  k_EMarketingMessageMidweekDeal: 11,
  k_EMarketingMessageDailyDeal: 12,
  k_EMarketingMessageNewDLC: 13,
  k_EMarketingMessageFreeWeekend: 14,
  k_EMarketingMessageSalePages: 15,
  k_EMarketingMessagePlaytestAvailable: 16,
  k_EMarketingMessageNewGame: 17,
} as const;

export type EMarketingMessageType =
  (typeof EMarketingMessageType)[keyof typeof EMarketingMessageType];

export const EMarketingMessageVisibility = {
  k_EMarketingMessageVisibleBeta: 1,
  k_EMarketingMessageVisiblePublic: 2,
  k_EMarketingMessageVisibleApprovedForPublish: 3,
} as const;

export type EMarketingMessageVisibility =
  (typeof EMarketingMessageVisibility)[keyof typeof EMarketingMessageVisibility];

export const EMessageReactionType = {
  k_EMessageReactionType_Invalid: 0,
  k_EMessageReactionType_Emoticon: 1,
  k_EMessageReactionType_Sticker: 2,
} as const;

export type EMessageReactionType = (typeof EMessageReactionType)[keyof typeof EMessageReactionType];

export const EMMSLobbyStatus = {
  k_EMMSLobbyStatusInvalid: 0,
  k_EMMSLobbyStatusExists: 1,
  k_EMMSLobbyStatusDoesNotExist: 2,
  k_EMMSLobbyStatusNotAMember: 3,
} as const;

export type EMMSLobbyStatus = (typeof EMMSLobbyStatus)[keyof typeof EMMSLobbyStatus];

export const EMouseMode = {
  k_EMouseModeUnknown: 0,
  k_EMouseModeRelativeCursor_OBSOLETE: 1,
  k_EMouseModeAbsoluteCursor: 2,
  k_EMouseModeTouch: 3,
  k_EMouseModeRelative: 4,
} as const;

export type EMouseMode = (typeof EMouseMode)[keyof typeof EMouseMode];

export const EMsg = {
  k_EMsgInvalid: 0,
  k_EMsgMulti: 1,
  k_EMsgProtobufWrapped: 2,
  k_EMsgBaseGeneral: 100,
  k_EMsgGenericReply: 100,
  k_EMsgDestJobFailed: 113,
  k_EMsgAlert: 115,
  k_EMsgSCIDRequest: 120,
  k_EMsgSCIDResponse: 121,
  k_EMsgJobHeartbeat: 123,
  k_EMsgHubConnect: 124,
  k_EMsgSubscribe: 126,
  k_EMRouteMessage: 127,
  k_EMsgWGRequest: 130,
  k_EMsgWGResponse: 131,
  k_EMsgKeepAlive: 132,
  k_EMsgWebAPIJobRequest: 133,
  k_EMsgWebAPIJobResponse: 134,
  k_EMsgClientSessionStart: 135,
  k_EMsgClientSessionEnd: 136,
  k_EMsgClientSessionUpdate: 137,
  k_EMsgStatsDeprecated: 138,
  k_EMsgPing: 139,
  k_EMsgPingResponse: 140,
  k_EMsgStats: 141,
  k_EMsgRequestFullStatsBlock: 142,
  k_EMsgLoadDBOCacheItem: 143,
  k_EMsgLoadDBOCacheItemResponse: 144,
  k_EMsgInvalidateDBOCacheItems: 145,
  k_EMsgServiceMethod: 146,
  k_EMsgServiceMethodResponse: 147,
  k_EMsgClientPackageVersions: 148,
  k_EMsgTimestampRequest: 149,
  k_EMsgTimestampResponse: 150,
  k_EMsgServiceMethodCallFromClient: 151,
  k_EMsgServiceMethodSendToClient: 152,
  k_EMsgShellStatsToAggregator: 153,
  k_EMsgBaseShell: 200,
  k_EMsgAssignSysID: 200,
  k_EMsgExit: 201,
  k_EMsgDirRequest: 202,
  k_EMsgDirResponse: 203,
  k_EMsgZipRequest: 204,
  k_EMsgZipResponse: 205,
  k_EMsgUpdateRecordResponse: 215,
  k_EMsgUpdateCreditCardRequest: 221,
  k_EMsgUpdateUserBanResponse: 225,
  k_EMsgPrepareToExit: 226,
  k_EMsgContentDescriptionUpdate: 227,
  k_EMsgTestResetServer: 228,
  k_EMsgUniverseChanged: 229,
  k_EMsgShellConfigInfoUpdate: 230,
  k_EMsgRequestWindowsEventLogEntries: 233,
  k_EMsgProvideWindowsEventLogEntries: 234,
  k_EMsgShellSearchLogs: 235,
  k_EMsgShellSearchLogsResponse: 236,
  k_EMsgShellCheckWindowsUpdates: 237,
  k_EMsgShellCheckWindowsUpdatesResponse: 238,
  k_EMsgTestFlushDelayedSQL: 240,
  k_EMsgTestFlushDelayedSQLResponse: 241,
  k_EMsgEnsureExecuteScheduledTask_TEST: 242,
  k_EMsgEnsureExecuteScheduledTaskResponse_TEST: 243,
  k_EMsgUpdateScheduledTaskEnableState_TEST: 244,
  k_EMsgUpdateScheduledTaskEnableStateResponse_TEST: 245,
  k_EMsgContentDescriptionDeltaUpdate: 246,
  k_EMsgGMShellAndServerAddressUpdates: 247,
  k_EMsgGMDynamicRoutingUpdate: 248,
  k_EMsgEnsureBillingConfigReload_TEST: 249,
  k_EMsgEnsureBillingConfigReloadResponse_TEST: 250,
  k_EMsgHubShellHubSet: 251,
  k_EMsgBaseGM: 300,
  k_EMsgHeartbeat: 300,
  k_EMsgShellFailed: 301,
  k_EMsgExitShells: 307,
  k_EMsgExitShell: 308,
  k_EMsgGracefulExitShell: 309,
  k_EMsgLicenseProcessingComplete: 316,
  k_EMsgSetTestFlag: 317,
  k_EMsgQueuedEmailsComplete: 318,
  k_EMsgGMDRMSync: 320,
  k_EMsgPhysicalBoxInventory: 321,
  k_EMsgUpdateConfigFile: 322,
  k_EMsgTestInitDB: 323,
  k_EMsgGMWriteConfigToSQL: 324,
  k_EMsgGMLoadActivationCodes: 325,
  k_EMsgGMQueueForFBS: 326,
  k_EMsgGMSchemaConversionResults: 327,
  k_EMsgGMWriteShellFailureToSQL: 329,
  k_EMsgGMGetServiceMethodRouting: 331,
  k_EMsgGMGetServiceMethodRoutingResponse: 332,
  k_EMsgGMTestNextBuildSchemaConversion: 334,
  k_EMsgGMTestNextBuildSchemaConversionResponse: 335,
  k_EMsgExpectShellRestart: 336,
  k_EMsgHotFixProgress: 337,
  k_EMsgGMStatsForwardToAdminConnections: 338,
  k_EMsgGMGetModifiedConVars: 339,
  k_EMsgGMGetModifiedConVarsResponse: 340,
  k_EMsgGMNeedShellAndServerAddresses: 341,
  k_EMsgGMAdminStatsSubscribe: 342,
  k_EMsgGMAdminStatsTablesWanted: 343,
  k_EMsgGMHotfixDeployedToShells: 344,
  k_EMsgBaseAIS: 400,
  k_EMsgAISRequestContentDescription: 402,
  k_EMsgAISGetPackageChangeNumber: 405,
  k_EMsgAISGetPackageChangeNumberResponse: 406,
  k_EMsgAIGetAppGCFlags: 423,
  k_EMsgAIGetAppGCFlagsResponse: 424,
  k_EMsgAIGetAppList: 425,
  k_EMsgAIGetAppListResponse: 426,
  k_EMsgAISUpdateSubordinateContentDescription: 431,
  k_EMsgAISUpdateSubordinateContentDescriptionResponse: 432,
  k_EMsgAISBroadcastSubordinateContentDescription: 434,
  k_EMsgProductInfoChangedNotification: 435,
  k_EMsgProductInfoCacheStatus: 436,
  k_EMsgBaseAM: 500,
  k_EMsgAMUpdateUserBanRequest: 504,
  k_EMsgAMAddLicense: 505,
  k_EMsgAMSendSystemIMToUser: 508,
  k_EMsgAMExtendLicense: 509,
  k_EMsgAMAddMinutesToLicense: 510,
  k_EMsgAMCancelLicense: 511,
  k_EMsgAMInitPurchase: 512,
  k_EMsgAMPurchaseResponse: 513,
  k_EMsgAMGetLegacyGameKey: 516,
  k_EMsgAMGetLegacyGameKeyResponse: 517,
  k_EMsgAMFindHungTransactions: 518,
  k_EMsgAMSetAccountTrustedRequest: 519,
  k_EMsgAMCancelPurchase: 522,
  k_EMsgAMNewChallenge: 523,
  k_EMsgAMFixPendingPurchase: 525,
  k_EMsgAMFixPendingPurchaseResponse: 526,
  k_EMsgAMIsUserBanned: 527,
  k_EMsgAMRegisterKey: 528,
  k_EMsgAMLoadActivationCodes: 529,
  k_EMsgAMLoadActivationCodesResponse: 530,
  k_EMsgAMLookupKeyResponse: 531,
  k_EMsgAMLookupKey: 532,
  k_EMsgAMChatCleanup: 533,
  k_EMsgAMClanCleanup: 534,
  k_EMsgAMFixPendingRefund: 535,
  k_EMsgAMReverseChargeback: 536,
  k_EMsgAMReverseChargebackResponse: 537,
  k_EMsgAMClanCleanupList: 538,
  k_EMsgAMSendCartRepurchase: 541,
  k_EMsgAMSendCartRepurchaseResponse: 542,
  k_EMsgAllowUserToPlayQuery: 550,
  k_EMsgAllowUserToPlayResponse: 551,
  k_EMsgAMVerfiyUser: 552,
  k_EMsgAMClientNotPlaying: 553,
  k_EMsgAMClientRequestFriendship: 554,
  k_EMsgAMRelayPublishStatus: 555,
  k_EMsgAMInitPurchaseResponse: 560,
  k_EMsgAMRevokePurchaseResponse: 561,
  k_EMsgAMRefreshGuestPasses: 563,
  k_EMsgAMGrantGuestPasses: 566,
  k_EMsgAMClanDataUpdated: 567,
  k_EMsgAMReloadAccount: 568,
  k_EMsgAMClientChatMsgRelay: 569,
  k_EMsgAMChatMulti: 570,
  k_EMsgAMClientChatInviteRelay: 571,
  k_EMsgAMChatInvite: 572,
  k_EMsgAMClientJoinChatRelay: 573,
  k_EMsgAMClientChatMemberInfoRelay: 574,
  k_EMsgAMPublishChatMemberInfo: 575,
  k_EMsgAMClientAcceptFriendInvite: 576,
  k_EMsgAMChatEnter: 577,
  k_EMsgAMClientPublishRemovalFromSource: 578,
  k_EMsgAMChatActionResult: 579,
  k_EMsgAMFindAccounts: 580,
  k_EMsgAMFindAccountsResponse: 581,
  k_EMsgAMIsAccountNameInUse: 582,
  k_EMsgAMIsAccountNameInUseResponse: 583,
  k_EMsgAMSetAccountFlags: 584,
  k_EMsgAMCreateClan: 586,
  k_EMsgAMCreateClanResponse: 587,
  k_EMsgAMGetClanDetails: 588,
  k_EMsgAMGetClanDetailsResponse: 589,
  k_EMsgAMSetPersonaName: 590,
  k_EMsgAMSetAvatar: 591,
  k_EMsgAMAuthenticateUser: 592,
  k_EMsgAMAuthenticateUserResponse: 593,
  k_EMsgAMP2PIntroducerMessage: 596,
  k_EMsgClientChatAction: 597,
  k_EMsgAMClientChatActionRelay: 598,
  k_EMsgBaseVS: 600,
  k_EMsgReqChallenge: 600,
  k_EMsgVACResponse: 601,
  k_EMsgReqChallengeTest: 602,
  k_EMsgVSMarkCheat: 604,
  k_EMsgVSAddCheat: 605,
  k_EMsgVSPurgeCodeModDB: 606,
  k_EMsgVSGetChallengeResults: 607,
  k_EMsgVSChallengeResultText: 608,
  k_EMsgVSReportLingerer: 609,
  k_EMsgVSRequestManagedChallenge: 610,
  k_EMsgVSLoadDBFinished: 611,
  k_EMsgBaseDRMS: 625,
  k_EMsgDRMBuildBlobRequest: 628,
  k_EMsgDRMBuildBlobResponse: 629,
  k_EMsgDRMResolveGuidRequest: 630,
  k_EMsgDRMResolveGuidResponse: 631,
  k_EMsgDRMVariabilityReport: 633,
  k_EMsgDRMVariabilityReportResponse: 634,
  k_EMsgDRMStabilityReport: 635,
  k_EMsgDRMStabilityReportResponse: 636,
  k_EMsgDRMDetailsReportRequest: 637,
  k_EMsgDRMDetailsReportResponse: 638,
  k_EMsgDRMProcessFile: 639,
  k_EMsgDRMAdminUpdate: 640,
  k_EMsgDRMAdminUpdateResponse: 641,
  k_EMsgDRMSync: 642,
  k_EMsgDRMSyncResponse: 643,
  k_EMsgDRMProcessFileResponse: 644,
  k_EMsgDRMEmptyGuidCache: 645,
  k_EMsgDRMEmptyGuidCacheResponse: 646,
  k_EMsgBaseCS: 650,
  k_EMsgBaseClient: 700,
  k_EMsgClientLogOn_Deprecated: 701,
  k_EMsgClientAnonLogOn_Deprecated: 702,
  k_EMsgClientHeartBeat: 703,
  k_EMsgClientVACResponse: 704,
  k_EMsgClientGamesPlayed_obsolete: 705,
  k_EMsgClientLogOff: 706,
  k_EMsgClientNoUDPConnectivity: 707,
  k_EMsgClientConnectionStats: 710,
  k_EMsgClientPingResponse: 712,
  k_EMsgClientRemoveFriend: 714,
  k_EMsgClientGamesPlayedNoDataBlob: 715,
  k_EMsgClientChangeStatus: 716,
  k_EMsgClientFriendMsg: 718,
  k_EMsgClientGameConnect_obsolete: 719,
  k_EMsgClientGamesPlayed2_obsolete: 720,
  k_EMsgClientGameEnded_obsolete: 721,
  k_EMsgClientSystemIM: 726,
  k_EMsgClientSystemIMAck: 727,
  k_EMsgClientGetLegacyGameKey: 730,
  k_EMsgClientContentServerLogOn_Deprecated: 731,
  k_EMsgClientGamesPlayed3_obsolete: 738,
  k_EMsgClientAckGuestPass: 740,
  k_EMsgClientRedeemGuestPass: 741,
  k_EMsgClientGamesPlayed: 742,
  k_EMsgClientRegisterKey: 743,
  k_EMsgClientInviteUserToClan: 744,
  k_EMsgClientAcknowledgeClanInvite: 745,
  k_EMsgClientAppUsageEvent: 747,
  k_EMsgClientLogOnResponse: 751,
  k_EMsgClientSetHeartbeatRate: 755,
  k_EMsgClientNotLoggedOnDeprecated: 756,
  k_EMsgClientLoggedOff: 757,
  k_EMsgGSApprove: 758,
  k_EMsgGSDeny: 759,
  k_EMsgGSKick: 760,
  k_EMsgClientPurchaseResponse: 763,
  k_EMsgClientPing: 764,
  k_EMsgClientNOP: 765,
  k_EMsgClientPersonaState: 766,
  k_EMsgClientFriendsList: 767,
  k_EMsgClientAccountInfo: 768,
  k_EMsgClientNewsUpdate: 771,
  k_EMsgClientGameConnectDeny: 773,
  k_EMsgGSStatusReply: 774,
  k_EMsgClientGameConnectTokens: 779,
  k_EMsgClientLicenseList: 780,
  k_EMsgClientVACBanStatus: 782,
  k_EMsgClientGetLegacyGameKeyResponse: 785,
  k_EMsgClientAddFriend: 791,
  k_EMsgClientAddFriendResponse: 792,
  k_EMsgClientAckGuestPassResponse: 796,
  k_EMsgClientRedeemGuestPassResponse: 797,
  k_EMsgClientUpdateGuestPassesList: 798,
  k_EMsgClientChatMsg: 799,
  k_EMsgClientChatInvite: 800,
  k_EMsgClientJoinChat: 801,
  k_EMsgClientChatMemberInfo: 802,
  k_EMsgClientLogOnWithCredentials_Deprecated: 803,
  k_EMsgClientPasswordChangeResponse: 805,
  k_EMsgClientChatEnter: 807,
  k_EMsgClientFriendRemovedFromSource: 808,
  k_EMsgClientCreateChat: 809,
  k_EMsgClientCreateChatResponse: 810,
  k_EMsgClientP2PIntroducerMessage: 813,
  k_EMsgClientChatActionResult: 814,
  k_EMsgClientRequestFriendData: 815,
  k_EMsgClientGetUserStats: 818,
  k_EMsgClientGetUserStatsResponse: 819,
  k_EMsgClientStoreUserStats: 820,
  k_EMsgClientStoreUserStatsResponse: 821,
  k_EMsgClientClanState: 822,
  k_EMsgClientServiceModule: 830,
  k_EMsgClientServiceCall: 831,
  k_EMsgClientServiceCallResponse: 832,
  k_EMsgClientNatTraversalStatEvent: 839,
  k_EMsgClientSteamUsageEvent: 842,
  k_EMsgClientCheckPassword: 845,
  k_EMsgClientResetPassword: 846,
  k_EMsgClientCheckPasswordResponse: 848,
  k_EMsgClientResetPasswordResponse: 849,
  k_EMsgClientSessionToken: 850,
  k_EMsgClientDRMProblemReport: 851,
  k_EMsgClientSetIgnoreFriend: 855,
  k_EMsgClientSetIgnoreFriendResponse: 856,
  k_EMsgClientGetAppOwnershipTicket: 857,
  k_EMsgClientGetAppOwnershipTicketResponse: 858,
  k_EMsgClientGetLobbyListResponse: 860,
  k_EMsgClientServerList: 880,
  k_EMsgClientDRMBlobRequest: 896,
  k_EMsgClientDRMBlobResponse: 897,
  k_EMsgBaseGameServer: 900,
  k_EMsgGSDisconnectNotice: 901,
  k_EMsgGSStatus: 903,
  k_EMsgGSUserPlaying: 905,
  k_EMsgGSStatus2: 906,
  k_EMsgGSStatusUpdate_Unused: 907,
  k_EMsgGSServerType: 908,
  k_EMsgGSPlayerList: 909,
  k_EMsgGSGetPlayStats: 918,
  k_EMsgGSGetPlayStatsResponse: 919,
  k_EMsgGSGetUserGroupStatus: 920,
  k_EMsgAMGetUserGroupStatus: 921,
  k_EMsgAMGetUserGroupStatusResponse: 922,
  k_EMsgGSGetUserGroupStatusResponse: 923,
  k_EMsgGSGetReputation: 936,
  k_EMsgGSGetReputationResponse: 937,
  k_EMsgGSAssociateWithClan: 938,
  k_EMsgGSAssociateWithClanResponse: 939,
  k_EMsgGSComputeNewPlayerCompatibility: 940,
  k_EMsgGSComputeNewPlayerCompatibilityResponse: 941,
  k_EMsgBaseAdmin: 1000,
  k_EMsgAdminCmd: 1000,
  k_EMsgAdminCmdResponse: 1004,
  k_EMsgAdminLogListenRequest: 1005,
  k_EMsgAdminLogEvent: 1006,
  k_EMsgUniverseData: 1010,
  k_EMsgAdminSpew: 1019,
  k_EMsgAdminConsoleTitle: 1020,
  k_EMsgAdminGCSpew: 1023,
  k_EMsgAdminGCCommand: 1024,
  k_EMsgAdminGCGetCommandList: 1025,
  k_EMsgAdminGCGetCommandListResponse: 1026,
  k_EMsgFBSConnectionData: 1027,
  k_EMsgAdminMsgSpew: 1028,
  k_EMsgAdminClientInfo: 1029,
  k_EMsgBaseFBS: 1100,
  k_EMsgFBSReqVersion: 1100,
  k_EMsgFBSVersionInfo: 1101,
  k_EMsgFBSForceRefresh: 1102,
  k_EMsgFBSForceBounce: 1103,
  k_EMsgFBSDeployPackage: 1104,
  k_EMsgFBSDeployResponse: 1105,
  k_EMsgFBSUpdateBootstrapper: 1106,
  k_EMsgFBSSetState: 1107,
  k_EMsgFBSApplyOSUpdates: 1108,
  k_EMsgFBSRunCMDScript: 1109,
  k_EMsgFBSRebootBox: 1110,
  k_EMsgFBSSetBigBrotherMode: 1111,
  k_EMsgFBSMinidumpServer: 1112,
  k_EMsgFBSDeployHotFixPackage: 1114,
  k_EMsgFBSDeployHotFixResponse: 1115,
  k_EMsgFBSDownloadHotFix: 1116,
  k_EMsgFBSDownloadHotFixResponse: 1117,
  k_EMsgFBSUpdateTargetConfigFile: 1118,
  k_EMsgFBSApplyAccountCred: 1119,
  k_EMsgFBSApplyAccountCredResponse: 1120,
  k_EMsgFBSSetShellCount: 1121,
  k_EMsgFBSTerminateShell: 1122,
  k_EMsgFBSQueryGMForRequest: 1123,
  k_EMsgFBSQueryGMResponse: 1124,
  k_EMsgFBSTerminateZombies: 1125,
  k_EMsgFBSInfoFromBootstrapper: 1126,
  k_EMsgFBSRebootBoxResponse: 1127,
  k_EMsgFBSBootstrapperPackageRequest: 1128,
  k_EMsgFBSBootstrapperPackageResponse: 1129,
  k_EMsgFBSBootstrapperGetPackageChunk: 1130,
  k_EMsgFBSBootstrapperGetPackageChunkResponse: 1131,
  k_EMsgFBSBootstrapperPackageTransferProgress: 1132,
  k_EMsgFBSRestartBootstrapper: 1133,
  k_EMsgFBSPauseFrozenDumps: 1134,
  k_EMsgFBSDeployStoredHotFix: 1135,
  k_EMsgFBSQueryHotfixPackages: 1136,
  k_EMsgFBSQueryHotfixPackagesResponse: 1137,
  k_EMsgBaseFileXfer: 1200,
  k_EMsgFileXferRequest: 1200,
  k_EMsgFileXferResponse: 1201,
  k_EMsgFileXferData: 1202,
  k_EMsgFileXferEnd: 1203,
  k_EMsgFileXferDataAck: 1204,
  k_EMsgBaseChannelAuth: 1300,
  k_EMsgChannelAuthChallenge: 1300,
  k_EMsgChannelAuthResponse: 1301,
  k_EMsgChannelAuthResult: 1302,
  k_EMsgChannelEncryptRequest: 1303,
  k_EMsgChannelEncryptResponse: 1304,
  k_EMsgChannelEncryptResult: 1305,
  k_EMsgBaseBS: 1400,
  k_EMsgBSPurchaseStart: 1401,
  k_EMsgBSPurchaseResponse: 1402,
  k_EMsgBSAuthenticateCCTrans: 1403,
  k_EMsgBSAuthenticateCCTransResponse: 1404,
  k_EMsgBSSettleComplete: 1406,
  k_EMsgBSInitPayPalTxn: 1408,
  k_EMsgBSInitPayPalTxnResponse: 1409,
  k_EMsgBSGetPayPalUserInfo: 1410,
  k_EMsgBSGetPayPalUserInfoResponse: 1411,
  k_EMsgBSPaymentInstrBan: 1417,
  k_EMsgBSPaymentInstrBanResponse: 1418,
  k_EMsgBSInitGCBankXferTxn: 1421,
  k_EMsgBSInitGCBankXferTxnResponse: 1422,
  k_EMsgBSCommitGCTxn: 1425,
  k_EMsgBSQueryTransactionStatus: 1426,
  k_EMsgBSQueryTransactionStatusResponse: 1427,
  k_EMsgBSQueryTxnExtendedInfo: 1433,
  k_EMsgBSQueryTxnExtendedInfoResponse: 1434,
  k_EMsgBSUpdateConversionRates: 1435,
  k_EMsgBSPurchaseRunFraudChecks: 1437,
  k_EMsgBSPurchaseRunFraudChecksResponse: 1438,
  k_EMsgBSQueryBankInformation: 1440,
  k_EMsgBSQueryBankInformationResponse: 1441,
  k_EMsgBSValidateXsollaSignature: 1445,
  k_EMsgBSValidateXsollaSignatureResponse: 1446,
  k_EMsgBSQiwiWalletInvoice: 1448,
  k_EMsgBSQiwiWalletInvoiceResponse: 1449,
  k_EMsgBSUpdateInventoryFromProPack: 1450,
  k_EMsgBSUpdateInventoryFromProPackResponse: 1451,
  k_EMsgBSSendShippingRequest: 1452,
  k_EMsgBSSendShippingRequestResponse: 1453,
  k_EMsgBSGetProPackOrderStatus: 1454,
  k_EMsgBSGetProPackOrderStatusResponse: 1455,
  k_EMsgBSCheckJobRunning: 1456,
  k_EMsgBSCheckJobRunningResponse: 1457,
  k_EMsgBSResetPackagePurchaseRateLimit: 1458,
  k_EMsgBSResetPackagePurchaseRateLimitResponse: 1459,
  k_EMsgBSUpdatePaymentData: 1460,
  k_EMsgBSUpdatePaymentDataResponse: 1461,
  k_EMsgBSGetBillingAddress: 1462,
  k_EMsgBSGetBillingAddressResponse: 1463,
  k_EMsgBSGetCreditCardInfo: 1464,
  k_EMsgBSGetCreditCardInfoResponse: 1465,
  k_EMsgBSRemoveExpiredPaymentData: 1468,
  k_EMsgBSRemoveExpiredPaymentDataResponse: 1469,
  k_EMsgBSConvertToCurrentKeys: 1470,
  k_EMsgBSConvertToCurrentKeysResponse: 1471,
  k_EMsgBSInitPurchase: 1472,
  k_EMsgBSInitPurchaseResponse: 1473,
  k_EMsgBSCompletePurchase: 1474,
  k_EMsgBSCompletePurchaseResponse: 1475,
  k_EMsgBSPruneCardUsageStats: 1476,
  k_EMsgBSPruneCardUsageStatsResponse: 1477,
  k_EMsgBSStoreBankInformation: 1478,
  k_EMsgBSStoreBankInformationResponse: 1479,
  k_EMsgBSVerifyPOSAKey: 1480,
  k_EMsgBSVerifyPOSAKeyResponse: 1481,
  k_EMsgBSReverseRedeemPOSAKey: 1482,
  k_EMsgBSReverseRedeemPOSAKeyResponse: 1483,
  k_EMsgBSQueryFindCreditCard: 1484,
  k_EMsgBSQueryFindCreditCardResponse: 1485,
  k_EMsgBSStatusInquiryPOSAKey: 1486,
  k_EMsgBSStatusInquiryPOSAKeyResponse: 1487,
  k_EMsgBSBoaCompraConfirmProductDelivery: 1494,
  k_EMsgBSBoaCompraConfirmProductDeliveryResponse: 1495,
  k_EMsgBSGenerateBoaCompraMD5: 1496,
  k_EMsgBSGenerateBoaCompraMD5Response: 1497,
  k_EMsgBSCommitWPTxn: 1498,
  k_EMsgBSCommitAdyenTxn: 1499,
  k_EMsgBaseATS: 1500,
  k_EMsgATSStartStressTest: 1501,
  k_EMsgATSStopStressTest: 1502,
  k_EMsgATSRunFailServerTest: 1503,
  k_EMsgATSUFSPerfTestTask: 1504,
  k_EMsgATSUFSPerfTestResponse: 1505,
  k_EMsgATSCycleTCM: 1506,
  k_EMsgATSStartExternalStress: 1510,
  k_EMsgATSExternalStressJobStart: 1511,
  k_EMsgATSExternalStressJobQueued: 1512,
  k_EMsgATSExternalStressJobRunning: 1513,
  k_EMsgATSExternalStressJobStopped: 1514,
  k_EMsgATSExternalStressJobStopAll: 1515,
  k_EMsgATSExternalStressActionResult: 1516,
  k_EMsgATSStarted: 1517,
  k_EMsgATSCSPerfTestTask: 1518,
  k_EMsgATSCSPerfTestResponse: 1519,
  k_EMsgBaseDP: 1600,
  k_EMsgDPSetPublishingState: 1601,
  k_EMsgDPUniquePlayersStat: 1603,
  k_EMsgDPCloudStats: 1612,
  k_EMsgDPGetPlayerCount: 1615,
  k_EMsgDPGetPlayerCountResponse: 1616,
  k_EMsgDPGameServersPlayersStats: 1617,
  k_EMsgClientDPCheckSpecialSurvey: 1620,
  k_EMsgClientDPCheckSpecialSurveyResponse: 1621,
  k_EMsgClientDPSendSpecialSurveyResponse: 1622,
  k_EMsgClientDPSendSpecialSurveyResponseReply: 1623,
  k_EMsgDPStoreSaleStatistics: 1624,
  k_EMsgDPPartnerMicroTxns: 1628,
  k_EMsgDPPartnerMicroTxnsResponse: 1629,
  k_EMsgDPVRUniquePlayersStat: 1631,
  k_EMsgBaseCM: 1700,
  k_EMsgCMSetAllowState: 1701,
  k_EMsgCMSpewAllowState: 1702,
  k_EMsgCMSessionRejected: 1703,
  k_EMsgCMSetSecrets: 1704,
  k_EMsgCMGetSecrets: 1705,
  k_EMsgCMRemotePlayReplyPacket: 1706,
  k_EMsgCMRemotePlayOffline: 1707,
  k_EMsgBaseGC: 2200,
  k_EMsgGCCmdRevive: 2203,
  k_EMsgGCCmdDown: 2206,
  k_EMsgGCCmdDeploy: 2207,
  k_EMsgGCCmdDeployResponse: 2208,
  k_EMsgGCCmdSwitch: 2209,
  k_EMsgAMRefreshSessions: 2210,
  k_EMsgGCAchievementAwarded: 2212,
  k_EMsgGCCmdStatus: 2216,
  k_EMsgGCRegisterWebInterfaces_Deprecated: 2217,
  k_EMsgGCGetAccountDetails_DEPRECATED: 2218,
  k_EMsgGCInterAppMessage: 2219,
  k_EMsgGCGetEmailTemplate: 2220,
  k_EMsgGCGetEmailTemplateResponse: 2221,
  k_EMsgGCHRelay: 2222,
  k_EMsgGCHRelayToClient: 2223,
  k_EMsgGCHUpdateSession: 2224,
  k_EMsgGCHRequestUpdateSession: 2225,
  k_EMsgGCHRequestStatus: 2226,
  k_EMsgGCHRequestStatusResponse: 2227,
  k_EMsgGCHAccountVacStatusChange: 2228,
  k_EMsgGCHSpawnGC: 2229,
  k_EMsgGCHSpawnGCResponse: 2230,
  k_EMsgGCHKillGC: 2231,
  k_EMsgGCHKillGCResponse: 2232,
  k_EMsgGCHAccountTradeBanStatusChange: 2233,
  k_EMsgGCHAccountLockStatusChange: 2234,
  k_EMsgGCHVacVerificationChange: 2235,
  k_EMsgGCHAccountPhoneNumberChange: 2236,
  k_EMsgGCHAccountTwoFactorChange: 2237,
  k_EMsgGCHInviteUserToLobby: 2238,
  k_EMsgGCHUpdateMultipleSessions: 2239,
  k_EMsgGCHMarkAppSessionsAuthoritative: 2240,
  k_EMsgGCHRecurringSubscriptionStatusChange: 2241,
  k_EMsgGCHAppCheersReceived: 2242,
  k_EMsgGCHAppCheersGetAllowedTypes: 2243,
  k_EMsgGCHAppCheersGetAllowedTypesResponse: 2244,
  k_EMsgGCHRoutingRulesFromGCHtoGM: 2245,
  k_EMsgGCHRoutingRulesToGCHfromGM: 2246,
  k_EMsgUpdateCMMessageRateRules: 2247,
  k_EMsgBaseP2P: 2500,
  k_EMsgP2PIntroducerMessage: 2502,
  k_EMsgBaseSM: 2900,
  k_EMsgSMExpensiveReport: 2902,
  k_EMsgSMHourlyReport: 2903,
  k_EMsgSMPartitionRenames: 2905,
  k_EMsgSMTestNextBuildSchemaConversion: 2907,
  k_EMsgSMTestNextBuildSchemaConversionResponse: 2908,
  k_EMsgBaseTest: 3000,
  k_EMsgFailServer: 3000,
  k_EMsgJobHeartbeatTest: 3001,
  k_EMsgJobHeartbeatTestResponse: 3002,
  k_EMsgBaseFTSRange: 3100,
  k_EMsgBaseCCSRange: 3150,
  k_EMsgCCSDeleteAllCommentsByAuthor: 3161,
  k_EMsgCCSDeleteAllCommentsByAuthorResponse: 3162,
  k_EMsgBaseLBSRange: 3200,
  k_EMsgLBSSetScore: 3201,
  k_EMsgLBSSetScoreResponse: 3202,
  k_EMsgLBSFindOrCreateLB: 3203,
  k_EMsgLBSFindOrCreateLBResponse: 3204,
  k_EMsgLBSGetLBEntries: 3205,
  k_EMsgLBSGetLBEntriesResponse: 3206,
  k_EMsgLBSGetLBList: 3207,
  k_EMsgLBSGetLBListResponse: 3208,
  k_EMsgLBSSetLBDetails: 3209,
  k_EMsgLBSDeleteLB: 3210,
  k_EMsgLBSDeleteLBEntry: 3211,
  k_EMsgLBSResetLB: 3212,
  k_EMsgLBSResetLBResponse: 3213,
  k_EMsgLBSDeleteLBResponse: 3214,
  k_EMsgBaseOGS: 3400,
  k_EMsgOGSBeginSession: 3401,
  k_EMsgOGSBeginSessionResponse: 3402,
  k_EMsgOGSEndSession: 3403,
  k_EMsgOGSEndSessionResponse: 3404,
  k_EMsgOGSWriteAppSessionRow: 3406,
  k_EMsgBaseBRP: 3600,
  k_EMsgBaseAMRange2: 4000,
  k_EMsgAMCreateChat: 4001,
  k_EMsgAMCreateChatResponse: 4002,
  k_EMsgAMGetAccountEmailAddress: 4006,
  k_EMsgAMGetAccountEmailAddressResponse: 4007,
  k_EMsgAMRequestClanData: 4008,
  k_EMsgAMRouteToClients: 4009,
  k_EMsgAMLeaveClan: 4010,
  k_EMsgAMClanPermissions: 4011,
  k_EMsgAMClanPermissionsResponse: 4012,
  k_EMsgAMCreateClanEventDummyForRateLimiting: 4013,
  k_EMsgAMUpdateClanEventDummyForRateLimiting: 4015,
  k_EMsgAMSetClanPermissionSettings: 4021,
  k_EMsgAMSetClanPermissionSettingsResponse: 4022,
  k_EMsgAMGetClanPermissionSettings: 4023,
  k_EMsgAMGetClanPermissionSettingsResponse: 4024,
  k_EMsgAMPublishChatRoomInfo: 4025,
  k_EMsgClientChatRoomInfo: 4026,
  k_EMsgAMGetClanHistory: 4039,
  k_EMsgAMGetClanHistoryResponse: 4040,
  k_EMsgAMGetClanPermissionBits: 4041,
  k_EMsgAMGetClanPermissionBitsResponse: 4042,
  k_EMsgAMSetClanPermissionBits: 4043,
  k_EMsgAMSetClanPermissionBitsResponse: 4044,
  k_EMsgAMSessionInfoRequest: 4045,
  k_EMsgAMSessionInfoResponse: 4046,
  k_EMsgAMValidateWGToken: 4047,
  k_EMsgAMGetClanRank: 4050,
  k_EMsgAMGetClanRankResponse: 4051,
  k_EMsgAMSetClanRank: 4052,
  k_EMsgAMSetClanRankResponse: 4053,
  k_EMsgAMGetClanPOTW: 4054,
  k_EMsgAMGetClanPOTWResponse: 4055,
  k_EMsgAMSetClanPOTW: 4056,
  k_EMsgAMSetClanPOTWResponse: 4057,
  k_EMsgAMDumpUser: 4059,
  k_EMsgAMKickUserFromClan: 4060,
  k_EMsgAMAddFounderToClan: 4061,
  k_EMsgAMValidateWGTokenResponse: 4062,
  k_EMsgAMSetAccountDetails: 4064,
  k_EMsgAMGetChatBanList: 4065,
  k_EMsgAMGetChatBanListResponse: 4066,
  k_EMsgAMUnBanFromChat: 4067,
  k_EMsgAMSetClanDetails: 4068,
  k_EMsgUGSGetUserGameStats: 4073,
  k_EMsgUGSGetUserGameStatsResponse: 4074,
  k_EMsgAMCheckClanMembership: 4075,
  k_EMsgAMGetClanMembers: 4076,
  k_EMsgAMGetClanMembersResponse: 4077,
  k_EMsgAMNotifyChatOfClanChange: 4079,
  k_EMsgAMResubmitPurchase: 4080,
  k_EMsgAMAddFriend: 4081,
  k_EMsgAMAddFriendResponse: 4082,
  k_EMsgAMRemoveFriend: 4083,
  k_EMsgAMDumpClan: 4084,
  k_EMsgAMChangeClanOwner: 4085,
  k_EMsgAMCancelEasyCollect: 4086,
  k_EMsgAMCancelEasyCollectResponse: 4087,
  k_EMsgAMClansInCommon: 4090,
  k_EMsgAMClansInCommonResponse: 4091,
  k_EMsgAMIsValidAccountID: 4092,
  k_EMsgAMWipeFriendsList: 4095,
  k_EMsgAMSetIgnored: 4096,
  k_EMsgAMClansInCommonCountResponse: 4097,
  k_EMsgAMFriendsList: 4098,
  k_EMsgAMFriendsListResponse: 4099,
  k_EMsgAMFriendsInCommon: 4100,
  k_EMsgAMFriendsInCommonResponse: 4101,
  k_EMsgAMFriendsInCommonCountResponse: 4102,
  k_EMsgAMClansInCommonCount: 4103,
  k_EMsgAMChallengeVerdict: 4104,
  k_EMsgAMChallengeNotification: 4105,
  k_EMsgAMFindGSByIP: 4106,
  k_EMsgAMFoundGSByIP: 4107,
  k_EMsgAMGiftRevoked: 4108,
  k_EMsgAMUserClanList: 4110,
  k_EMsgAMUserClanListResponse: 4111,
  k_EMsgAMGetAccountDetails2: 4112,
  k_EMsgAMGetAccountDetailsResponse2: 4113,
  k_EMsgAMSetCommunityProfileSettings: 4114,
  k_EMsgAMSetCommunityProfileSettingsResponse: 4115,
  k_EMsgAMGetCommunityPrivacyState: 4116,
  k_EMsgAMGetCommunityPrivacyStateResponse: 4117,
  k_EMsgAMCheckClanInviteRateLimiting: 4118,
  k_EMsgAMGetIgnored: 4120,
  k_EMsgAMGetIgnoredResponse: 4121,
  k_EMsgAMSetIgnoredResponse: 4122,
  k_EMsgAMSetFriendRelationshipNone: 4123,
  k_EMsgAMGetFriendRelationship: 4124,
  k_EMsgAMGetFriendRelationshipResponse: 4125,
  k_EMsgAMServiceModulesCache: 4126,
  k_EMsgAMServiceModulesCall: 4127,
  k_EMsgAMServiceModulesCallResponse: 4128,
  k_EMsgCommunityAddFriendNews: 4140,
  k_EMsgAMFindClanUser: 4143,
  k_EMsgAMFindClanUserResponse: 4144,
  k_EMsgAMBanFromChat: 4145,
  k_EMsgAMGetUserNewsSubscriptions: 4147,
  k_EMsgAMGetUserNewsSubscriptionsResponse: 4148,
  k_EMsgAMSetUserNewsSubscriptions: 4149,
  k_EMsgAMSendQueuedEmails: 4152,
  k_EMsgAMSetLicenseFlags: 4153,
  k_EMsgAMGetAccountStatus: 4158,
  k_EMsgAMGetAccountStatusResponse: 4159,
  k_EMsgAMEditBanReason: 4160,
  k_EMsgAMCheckClanMembershipResponse: 4161,
  k_EMsgAMProbeClanMembershipList: 4162,
  k_EMsgAMProbeClanMembershipListResponse: 4163,
  k_EMsgAMGetFriendsLobbies: 4165,
  k_EMsgAMGetFriendsLobbiesResponse: 4166,
  k_EMsgAMGetUserFriendNewsResponse: 4172,
  k_EMsgCommunityGetUserFriendNews: 4173,
  k_EMsgAMGetUserClansNewsResponse: 4174,
  k_EMsgAMGetUserClansNews: 4175,
  k_EMsgAMGetPreviousCBAccount: 4184,
  k_EMsgAMGetPreviousCBAccountResponse: 4185,
  k_EMsgAMGetUserLicenseHistory: 4190,
  k_EMsgAMGetUserLicenseHistoryResponse: 4191,
  k_EMsgAMSupportChangePassword: 4194,
  k_EMsgAMSupportChangeEmail: 4195,
  k_EMsgAMResetUserVerificationGSByIP: 4197,
  k_EMsgAMUpdateGSPlayStats: 4198,
  k_EMsgAMSupportEnableOrDisable: 4199,
  k_EMsgAMGetPurchaseStatus: 4206,
  k_EMsgAMSupportIsAccountEnabled: 4209,
  k_EMsgAMSupportIsAccountEnabledResponse: 4210,
  k_EMsgUGSGetUserStats: 4211,
  k_EMsgAMGSSearch: 4213,
  k_EMsgChatServerRouteFriendMsg: 4219,
  k_EMsgAMTicketAuthRequestOrResponse: 4220,
  k_EMsgAMAddFreeLicense: 4224,
  k_EMsgAMValidateEmailLink: 4231,
  k_EMsgAMValidateEmailLinkResponse: 4232,
  k_EMsgUGSStoreUserStats: 4236,
  k_EMsgAMDeleteStoredCard: 4241,
  k_EMsgAMRevokeLegacyGameKeys: 4242,
  k_EMsgAMGetWalletDetails: 4244,
  k_EMsgAMGetWalletDetailsResponse: 4245,
  k_EMsgAMDeleteStoredPaymentInfo: 4246,
  k_EMsgAMGetStoredPaymentSummary: 4247,
  k_EMsgAMGetStoredPaymentSummaryResponse: 4248,
  k_EMsgAMGetWalletConversionRate: 4249,
  k_EMsgAMGetWalletConversionRateResponse: 4250,
  k_EMsgAMConvertWallet: 4251,
  k_EMsgAMConvertWalletResponse: 4252,
  k_EMsgAMSetPreApproval: 4255,
  k_EMsgAMSetPreApprovalResponse: 4256,
  k_EMsgAMCreateRefund: 4258,
  k_EMsgAMCreateChargeback: 4260,
  k_EMsgAMCreateDispute: 4262,
  k_EMsgAMClearDispute: 4264,
  k_EMsgAMCreateFinancialAdjustment: 4265,
  k_EMsgAMPlayerNicknameList: 4266,
  k_EMsgAMPlayerNicknameListResponse: 4267,
  k_EMsgAMGetUserCurrentGameInfo: 4269,
  k_EMsgAMGetUserCurrentGameInfoResponse: 4270,
  k_EMsgAMGetGSPlayerList: 4271,
  k_EMsgAMGetGSPlayerListResponse: 4272,
  k_EMsgAMGetSteamIDForMicroTxn: 4278,
  k_EMsgAMGetSteamIDForMicroTxnResponse: 4279,
  k_EMsgAMSetPartnerMember: 4280,
  k_EMsgAMRemovePublisherUser: 4281,
  k_EMsgAMGetUserLicenseList: 4282,
  k_EMsgAMGetUserLicenseListResponse: 4283,
  k_EMsgAMReloadGameGroupPolicy: 4284,
  k_EMsgAMAddFreeLicenseResponse: 4285,
  k_EMsgAMVACStatusUpdate: 4286,
  k_EMsgAMGetAccountDetails: 4287,
  k_EMsgAMGetAccountDetailsResponse: 4288,
  k_EMsgAMGetPlayerLinkDetails: 4289,
  k_EMsgAMGetPlayerLinkDetailsResponse: 4290,
  k_EMsgAMGetAccountFlagsForWGSpoofing: 4294,
  k_EMsgAMGetAccountFlagsForWGSpoofingResponse: 4295,
  k_EMsgAMGetClanOfficers: 4298,
  k_EMsgAMGetClanOfficersResponse: 4299,
  k_EMsgAMNameChange: 4300,
  k_EMsgAMGetNameHistory: 4301,
  k_EMsgAMGetNameHistoryResponse: 4302,
  k_EMsgAMSupportRemoveAccountSecurity: 4307,
  k_EMsgAMIsAccountInCaptchaGracePeriod: 4308,
  k_EMsgAMIsAccountInCaptchaGracePeriodResponse: 4309,
  k_EMsgAMAccountPS3Unlink: 4310,
  k_EMsgAMAccountPS3UnlinkResponse: 4311,
  k_EMsgUGSStoreUserStatsResponse: 4312,
  k_EMsgAMGetAccountPSNInfo: 4313,
  k_EMsgAMGetAccountPSNInfoResponse: 4314,
  k_EMsgAMAuthenticatedPlayerList: 4315,
  k_EMsgAMGetUserGifts: 4316,
  k_EMsgAMGetUserGiftsResponse: 4317,
  k_EMsgAMTransferLockedGifts: 4320,
  k_EMsgAMTransferLockedGiftsResponse: 4321,
  k_EMsgAMPlayerHostedOnGameServer: 4322,
  k_EMsgAMGetAccountBanInfo: 4323,
  k_EMsgAMGetAccountBanInfoResponse: 4324,
  k_EMsgAMRecordBanEnforcement: 4325,
  k_EMsgAMRollbackGiftTransfer: 4326,
  k_EMsgAMRollbackGiftTransferResponse: 4327,
  k_EMsgAMHandlePendingTransaction: 4328,
  k_EMsgAMRequestClanDetails: 4329,
  k_EMsgAMDeleteStoredPaypalAgreement: 4330,
  k_EMsgAMGameServerUpdate: 4331,
  k_EMsgAMGameServerRemove: 4332,
  k_EMsgAMGetPaypalAgreements: 4333,
  k_EMsgAMGetPaypalAgreementsResponse: 4334,
  k_EMsgAMGameServerPlayerCompatibilityCheck: 4335,
  k_EMsgAMGameServerPlayerCompatibilityCheckResponse: 4336,
  k_EMsgAMRenewLicense: 4337,
  k_EMsgAMGetAccountCommunityBanInfo: 4338,
  k_EMsgAMGetAccountCommunityBanInfoResponse: 4339,
  k_EMsgAMGameServerAccountChangePassword: 4340,
  k_EMsgAMGameServerAccountDeleteAccount: 4341,
  k_EMsgAMRenewAgreement: 4342,
  k_EMsgAMXsollaPayment: 4344,
  k_EMsgAMXsollaPaymentResponse: 4345,
  k_EMsgAMAcctAllowedToPurchase: 4346,
  k_EMsgAMAcctAllowedToPurchaseResponse: 4347,
  k_EMsgAMSwapKioskDeposit: 4348,
  k_EMsgAMSwapKioskDepositResponse: 4349,
  k_EMsgAMSetUserGiftUnowned: 4350,
  k_EMsgAMSetUserGiftUnownedResponse: 4351,
  k_EMsgAMClaimUnownedUserGift: 4352,
  k_EMsgAMClaimUnownedUserGiftResponse: 4353,
  k_EMsgAMSetClanName: 4354,
  k_EMsgAMSetClanNameResponse: 4355,
  k_EMsgAMGrantCoupon: 4356,
  k_EMsgAMGrantCouponResponse: 4357,
  k_EMsgAMIsPackageRestrictedInUserCountry: 4358,
  k_EMsgAMIsPackageRestrictedInUserCountryResponse: 4359,
  k_EMsgAMHandlePendingTransactionResponse: 4360,
  k_EMsgAMGrantGuestPasses2: 4361,
  k_EMsgAMGrantGuestPasses2Response: 4362,
  k_EMsgAMGetPlayerBanDetails: 4365,
  k_EMsgAMGetPlayerBanDetailsResponse: 4366,
  k_EMsgAMFinalizePurchase: 4367,
  k_EMsgAMFinalizePurchaseResponse: 4368,
  k_EMsgAMPersonaChangeResponse: 4372,
  k_EMsgAMGetClanDetailsForForumCreation: 4373,
  k_EMsgAMGetClanDetailsForForumCreationResponse: 4374,
  k_EMsgAMGetPendingNotificationCount: 4375,
  k_EMsgAMGetPendingNotificationCountResponse: 4376,
  k_EMsgAMPasswordHashUpgrade: 4377,
  k_EMsgAMBoaCompraPayment: 4380,
  k_EMsgAMBoaCompraPaymentResponse: 4381,
  k_EMsgAMCompleteExternalPurchase: 4383,
  k_EMsgAMCompleteExternalPurchaseResponse: 4384,
  k_EMsgAMResolveNegativeWalletCredits: 4385,
  k_EMsgAMResolveNegativeWalletCreditsResponse: 4386,
  k_EMsgAMPlayerGetClanBasicDetails: 4389,
  k_EMsgAMPlayerGetClanBasicDetailsResponse: 4390,
  k_EMsgAMMOLPayment: 4391,
  k_EMsgAMMOLPaymentResponse: 4392,
  k_EMsgGetUserIPCountry: 4393,
  k_EMsgGetUserIPCountryResponse: 4394,
  k_EMsgNotificationOfSuspiciousActivity: 4395,
  k_EMsgAMDegicaPayment: 4396,
  k_EMsgAMDegicaPaymentResponse: 4397,
  k_EMsgAMEClubPayment: 4398,
  k_EMsgAMEClubPaymentResponse: 4399,
  k_EMsgAMPayPalPaymentsHubPayment: 4400,
  k_EMsgAMPayPalPaymentsHubPaymentResponse: 4401,
  k_EMsgAMTwoFactorRecoverAuthenticatorRequest: 4402,
  k_EMsgAMTwoFactorRecoverAuthenticatorResponse: 4403,
  k_EMsgAMSmart2PayPayment: 4404,
  k_EMsgAMSmart2PayPaymentResponse: 4405,
  k_EMsgAMValidatePasswordResetCodeAndSendSmsRequest: 4406,
  k_EMsgAMValidatePasswordResetCodeAndSendSmsResponse: 4407,
  k_EMsgAMGetAccountResetDetailsRequest: 4408,
  k_EMsgAMGetAccountResetDetailsResponse: 4409,
  k_EMsgAMBitPayPayment: 4410,
  k_EMsgAMBitPayPaymentResponse: 4411,
  k_EMsgAMSendAccountInfoUpdate: 4412,
  k_EMsgAMSendScheduledGift: 4413,
  k_EMsgAMNodwinPayment: 4414,
  k_EMsgAMNodwinPaymentResponse: 4415,
  k_EMsgAMResolveWalletRevoke: 4416,
  k_EMsgAMResolveWalletReverseRevoke: 4417,
  k_EMsgAMFundedPayment: 4418,
  k_EMsgAMFundedPaymentResponse: 4419,
  k_EMsgAMRequestPersonaUpdateForChatServer: 4420,
  k_EMsgAMPerfectWorldPayment: 4421,
  k_EMsgAMPerfectWorldPaymentResponse: 4422,
  k_EMsgAMECommPayPayment: 4423,
  k_EMsgAMECommPayPaymentResponse: 4424,
  k_EMsgAMSetRemoteClientID: 4425,
  k_EMsgAMNuveiPayment: 4426,
  k_EMsgAMNuveiPaymentResponse: 4427,
  k_EMsgBasePSRange: 5000,
  k_EMsgPSIsValidShoppingCart: 5003,
  k_EMsgPSIsValidShoppingCartResponse: 5004,
  k_EMsgPSGetShoppingCartContents: 5009,
  k_EMsgPSGetShoppingCartContentsResponse: 5010,
  k_EMsgPSAddWalletCreditToShoppingCart: 5011,
  k_EMsgPSAddWalletCreditToShoppingCartResponse: 5012,
  k_EMsgPSGetAccountCartContents: 5013,
  k_EMsgPSGetAccountCartContentsResponse: 5014,
  k_EMsgBaseUFSRange: 5200,
  k_EMsgUFSReloadPartitionInfo: 5215,
  k_EMsgUFSSynchronizeFile: 5217,
  k_EMsgUFSSynchronizeFileResponse: 5218,
  k_EMsgClientUFSGetUGCDetails: 5226,
  k_EMsgClientUFSGetUGCDetailsResponse: 5227,
  k_EMsgUFSUpdateFileFlags: 5228,
  k_EMsgUFSUpdateFileFlagsResponse: 5229,
  k_EMsgClientUFSGetSingleFileInfo: 5230,
  k_EMsgClientUFSGetSingleFileInfoResponse: 5231,
  k_EMsgClientUFSShareFile: 5232,
  k_EMsgClientUFSShareFileResponse: 5233,
  k_EMsgUFSReloadAccount: 5234,
  k_EMsgUFSReloadAccountResponse: 5235,
  k_EMsgUFSUpdateRecordBatched: 5236,
  k_EMsgUFSUpdateRecordBatchedResponse: 5237,
  k_EMsgUFSMigrateFile: 5238,
  k_EMsgUFSMigrateFileResponse: 5239,
  k_EMsgUFSGetUGCURLs: 5240,
  k_EMsgUFSGetUGCURLsResponse: 5241,
  k_EMsgUFSHttpUploadFileFinishRequest: 5242,
  k_EMsgUFSHttpUploadFileFinishResponse: 5243,
  k_EMsgUFSDownloadStartRequest: 5244,
  k_EMsgUFSDownloadStartResponse: 5245,
  k_EMsgUFSDownloadChunkRequest: 5246,
  k_EMsgUFSDownloadChunkResponse: 5247,
  k_EMsgUFSDownloadFinishRequest: 5248,
  k_EMsgUFSDownloadFinishResponse: 5249,
  k_EMsgUFSFlushURLCache: 5250,
  k_EMsgUFSMigrateFileAppID: 5253,
  k_EMsgUFSMigrateFileAppIDResponse: 5254,
  k_EMsgBaseClient2: 5400,
  k_EMsgClientRequestForgottenPasswordEmail: 5401,
  k_EMsgClientRequestForgottenPasswordEmailResponse: 5402,
  k_EMsgClientCreateAccountResponse: 5403,
  k_EMsgClientResetForgottenPassword: 5404,
  k_EMsgClientResetForgottenPasswordResponse: 5405,
  k_EMsgClientInformOfResetForgottenPassword: 5407,
  k_EMsgClientInformOfResetForgottenPasswordResponse: 5408,
  k_EMsgClientAnonUserLogOn_Deprecated: 5409,
  k_EMsgClientGamesPlayedWithDataBlob: 5410,
  k_EMsgClientUpdateUserGameInfo: 5411,
  k_EMsgClientFileToDownload: 5412,
  k_EMsgClientFileToDownloadResponse: 5413,
  k_EMsgClientLBSSetScore: 5414,
  k_EMsgClientLBSSetScoreResponse: 5415,
  k_EMsgClientLBSFindOrCreateLB: 5416,
  k_EMsgClientLBSFindOrCreateLBResponse: 5417,
  k_EMsgClientLBSGetLBEntries: 5418,
  k_EMsgClientLBSGetLBEntriesResponse: 5419,
  k_EMsgClientChatDeclined: 5426,
  k_EMsgClientFriendMsgIncoming: 5427,
  k_EMsgClientAuthList_Deprecated: 5428,
  k_EMsgClientTicketAuthComplete: 5429,
  k_EMsgClientIsLimitedAccount: 5430,
  k_EMsgClientRequestAuthList: 5431,
  k_EMsgClientAuthList: 5432,
  k_EMsgClientStat_Deprecated: 5433,
  k_EMsgClientP2PConnectionInfo: 5434,
  k_EMsgClientP2PConnectionFailInfo: 5435,
  k_EMsgClientGetDepotDecryptionKey: 5438,
  k_EMsgClientGetDepotDecryptionKeyResponse: 5439,
  k_EMsgClientEnableTestLicense: 5443,
  k_EMsgClientEnableTestLicenseResponse: 5444,
  k_EMsgClientDisableTestLicense: 5445,
  k_EMsgClientDisableTestLicenseResponse: 5446,
  k_EMsgClientCheckAppBetaPassword: 5450,
  k_EMsgClientCheckAppBetaPasswordResponse: 5451,
  k_EMsgClientToGC: 5452,
  k_EMsgClientFromGC: 5453,
  k_EMsgClientEmailAddrInfo: 5456,
  k_EMsgClientPasswordChange3: 5457,
  k_EMsgClientEmailChange3: 5458,
  k_EMsgClientPersonalQAChange3: 5459,
  k_EMsgClientResetForgottenPassword3: 5460,
  k_EMsgClientRequestForgottenPasswordEmail3: 5461,
  k_EMsgClientNewLoginKey: 5463,
  k_EMsgClientNewLoginKeyAccepted_Deprecated: 5464,
  k_EMsgClientLogOnWithHash_Deprecated: 5465,
  k_EMsgClientStoreUserStats2: 5466,
  k_EMsgClientStatsUpdated: 5467,
  k_EMsgClientRequestedClientStats_Deprecated: 5480,
  k_EMsgClientStat2Int32_Deprecated: 5481,
  k_EMsgClientStat2_Deprecated: 5482,
  k_EMsgClientDRMDownloadRequest: 5485,
  k_EMsgClientDRMDownloadResponse: 5486,
  k_EMsgClientDRMFinalResult: 5487,
  k_EMsgClientGetFriendsWhoPlayGame: 5488,
  k_EMsgClientGetFriendsWhoPlayGameResponse: 5489,
  k_EMsgClientOGSBeginSession: 5490,
  k_EMsgClientOGSBeginSessionResponse: 5491,
  k_EMsgClientOGSEndSession: 5492,
  k_EMsgClientOGSEndSessionResponse: 5493,
  k_EMsgClientOGSWriteRow: 5494,
  k_EMsgClientGetPeerContentInfo: 5495,
  k_EMsgClientGetPeerContentInfoResponse: 5496,
  k_EMsgClientStartPeerContentServer: 5497,
  k_EMsgClientStartPeerContentServerResponse: 5498,
  k_EMsgClientServerUnavailable: 5500,
  k_EMsgClientServersAvailable: 5501,
  k_EMsgClientRegisterAuthTicketWithCM: 5502,
  k_EMsgClientGCMsgFailed: 5503,
  k_EMsgClientMicroTxnAuthRequest: 5504,
  k_EMsgClientMicroTxnAuthorize: 5505,
  k_EMsgClientMicroTxnAuthorizeResponse: 5506,
  k_EMsgClientGetMicroTxnInfo: 5508,
  k_EMsgClientGetMicroTxnInfoResponse: 5509,
  k_EMsgClientDeregisterWithServer: 5511,
  k_EMsgClientSubscribeToPersonaFeed: 5512,
  k_EMsgClientLogon: 5514,
  k_EMsgClientGetClientDetails: 5515,
  k_EMsgClientGetClientDetailsResponse: 5516,
  k_EMsgClientReportOverlayDetourFailure: 5517,
  k_EMsgClientGetClientAppList: 5518,
  k_EMsgClientGetClientAppListResponse: 5519,
  k_EMsgClientInstallClientApp: 5520,
  k_EMsgClientInstallClientAppResponse: 5521,
  k_EMsgClientUninstallClientApp: 5522,
  k_EMsgClientUninstallClientAppResponse: 5523,
  k_EMsgClientSetClientAppUpdateState: 5524,
  k_EMsgClientSetClientAppUpdateStateResponse: 5525,
  k_EMsgClientRequestEncryptedAppTicket: 5526,
  k_EMsgClientRequestEncryptedAppTicketResponse: 5527,
  k_EMsgClientWalletInfoUpdate: 5528,
  k_EMsgClientLBSSetUGC: 5529,
  k_EMsgClientLBSSetUGCResponse: 5530,
  k_EMsgClientAMGetClanOfficers: 5531,
  k_EMsgClientAMGetClanOfficersResponse: 5532,
  k_EMsgClientFriendProfileInfo: 5535,
  k_EMsgClientFriendProfileInfoResponse: 5536,
  k_EMsgClientScreenshotsChanged: 5543,
  k_EMsgClientLaunchClientApp: 5544,
  k_EMsgClientLaunchClientAppResponse: 5545,
  k_EMsgClientRequestAccountData: 5549,
  k_EMsgClientRequestAccountDataResponse: 5550,
  k_EMsgClientResetForgottenPassword4: 5551,
  k_EMsgClientHideFriend: 5552,
  k_EMsgClientFriendsGroupsList: 5553,
  k_EMsgClientGetClanActivityCounts: 5554,
  k_EMsgClientGetClanActivityCountsResponse: 5555,
  k_EMsgClientOGSReportString: 5556,
  k_EMsgClientOGSReportBug: 5557,
  k_EMsgClientSentLogs: 5558,
  k_EMsgClientLogonGameServer: 5559,
  k_EMsgAMClientCreateFriendsGroup: 5560,
  k_EMsgAMClientCreateFriendsGroupResponse: 5561,
  k_EMsgAMClientDeleteFriendsGroup: 5562,
  k_EMsgAMClientDeleteFriendsGroupResponse: 5563,
  k_EMsgAMClientManageFriendsGroup: 5564,
  k_EMsgAMClientManageFriendsGroupResponse: 5565,
  k_EMsgAMClientAddFriendToGroup: 5566,
  k_EMsgAMClientAddFriendToGroupResponse: 5567,
  k_EMsgAMClientRemoveFriendFromGroup: 5568,
  k_EMsgAMClientRemoveFriendFromGroupResponse: 5569,
  k_EMsgClientAMGetPersonaNameHistory: 5570,
  k_EMsgClientAMGetPersonaNameHistoryResponse: 5571,
  k_EMsgClientRequestFreeLicense: 5572,
  k_EMsgClientRequestFreeLicenseResponse: 5573,
  k_EMsgClientDRMDownloadRequestWithCrashData: 5574,
  k_EMsgClientAuthListAck: 5575,
  k_EMsgClientItemAnnouncements: 5576,
  k_EMsgClientRequestItemAnnouncements: 5577,
  k_EMsgClientFriendMsgEchoToSender: 5578,
  k_EMsgClientCommentNotifications: 5582,
  k_EMsgClientRequestCommentNotifications: 5583,
  k_EMsgClientPersonaChangeResponse: 5584,
  k_EMsgClientRequestWebAPIAuthenticateUserNonce_Deprecated: 5585,
  k_EMsgClientRequestWebAPIAuthenticateUserNonceResponse_Deprecated: 5586,
  k_EMsgClientPlayerNicknameList: 5587,
  k_EMsgAMClientSetPlayerNickname: 5588,
  k_EMsgAMClientSetPlayerNicknameResponse: 5589,
  k_EMsgClientGetNumberOfCurrentPlayersDP: 5592,
  k_EMsgClientGetNumberOfCurrentPlayersDPResponse: 5593,
  k_EMsgClientServiceMethodLegacy: 5594,
  k_EMsgClientServiceMethodLegacyResponse: 5595,
  k_EMsgClientFriendUserStatusPublished: 5596,
  k_EMsgClientCurrentUIMode: 5597,
  k_EMsgClientVanityURLChangedNotification: 5598,
  k_EMsgClientUserNotifications: 5599,
  k_EMsgBaseDFS: 5600,
  k_EMsgDFSGetFile: 5601,
  k_EMsgDFSInstallLocalFile: 5602,
  k_EMsgDFSConnection: 5603,
  k_EMsgDFSConnectionReply: 5604,
  k_EMsgClientDFSAuthenticateRequest: 5605,
  k_EMsgClientDFSAuthenticateResponse: 5606,
  k_EMsgClientDFSEndSession: 5607,
  k_EMsgDFSPurgeFile: 5608,
  k_EMsgDFSRouteFile: 5609,
  k_EMsgDFSGetFileFromServer: 5610,
  k_EMsgDFSAcceptedResponse: 5611,
  k_EMsgDFSRequestPingback: 5612,
  k_EMsgDFSRecvTransmitFile: 5613,
  k_EMsgDFSSendTransmitFile: 5614,
  k_EMsgDFSRequestPingback2: 5615,
  k_EMsgDFSResponsePingback2: 5616,
  k_EMsgClientDFSDownloadStatus: 5617,
  k_EMsgDFSStartTransfer: 5618,
  k_EMsgDFSTransferComplete: 5619,
  k_EMsgDFSRouteFileResponse: 5620,
  k_EMsgClientNetworkingCertRequest: 5621,
  k_EMsgClientNetworkingCertRequestResponse: 5622,
  k_EMsgClientChallengeRequest: 5623,
  k_EMsgClientChallengeResponse: 5624,
  k_EMsgBadgeCraftedNotification: 5625,
  k_EMsgClientNetworkingMobileCertRequest: 5626,
  k_EMsgClientNetworkingMobileCertRequestResponse: 5627,
  k_EMsgBaseMDS: 5800,
  k_EMsgMDSGetDepotDecryptionKey: 5812,
  k_EMsgMDSGetDepotDecryptionKeyResponse: 5813,
  k_EMsgMDSContentServerConfigRequest: 5827,
  k_EMsgMDSContentServerConfig: 5828,
  k_EMsgMDSGetDepotManifest: 5829,
  k_EMsgMDSGetDepotManifestResponse: 5830,
  k_EMsgMDSGetDepotManifestChunk: 5831,
  k_EMsgMDSToCSFlushChunk: 5844,
  k_EMsgMDSMigrateChunk: 5847,
  k_EMsgMDSMigrateChunkResponse: 5848,
  k_EMsgMDSToCSFlushManifest: 5849,
  k_EMsgCSBase: 6200,
  k_EMsgCSPing: 6201,
  k_EMsgCSPingResponse: 6202,
  k_EMsgGMSBase: 6400,
  k_EMsgGMSGameServerReplicate: 6401,
  k_EMsgClientGMSServerQuery: 6403,
  k_EMsgGMSClientServerQueryResponse: 6404,
  k_EMsgAMGMSGameServerUpdate: 6405,
  k_EMsgAMGMSGameServerRemove: 6406,
  k_EMsgGameServerOutOfDate: 6407,
  k_EMsgMMSBase: 6600,
  k_EMsgClientMMSCreateLobby: 6601,
  k_EMsgClientMMSCreateLobbyResponse: 6602,
  k_EMsgClientMMSJoinLobby: 6603,
  k_EMsgClientMMSJoinLobbyResponse: 6604,
  k_EMsgClientMMSLeaveLobby: 6605,
  k_EMsgClientMMSLeaveLobbyResponse: 6606,
  k_EMsgClientMMSGetLobbyList: 6607,
  k_EMsgClientMMSGetLobbyListResponse: 6608,
  k_EMsgClientMMSSetLobbyData: 6609,
  k_EMsgClientMMSSetLobbyDataResponse: 6610,
  k_EMsgClientMMSGetLobbyData: 6611,
  k_EMsgClientMMSLobbyData: 6612,
  k_EMsgClientMMSSendLobbyChatMsg: 6613,
  k_EMsgClientMMSLobbyChatMsg: 6614,
  k_EMsgClientMMSSetLobbyOwner: 6615,
  k_EMsgClientMMSSetLobbyOwnerResponse: 6616,
  k_EMsgClientMMSSetLobbyGameServer: 6617,
  k_EMsgClientMMSLobbyGameServerSet: 6618,
  k_EMsgClientMMSUserJoinedLobby: 6619,
  k_EMsgClientMMSUserLeftLobby: 6620,
  k_EMsgClientMMSInviteToLobby: 6621,
  k_EMsgClientMMSFlushFrenemyListCache: 6622,
  k_EMsgClientMMSFlushFrenemyListCacheResponse: 6623,
  k_EMsgClientMMSSetLobbyLinked: 6624,
  k_EMsgClientMMSSetRatelimitPolicyOnClient: 6625,
  k_EMsgClientMMSGetLobbyStatus: 6626,
  k_EMsgClientMMSGetLobbyStatusResponse: 6627,
  k_EMsgMMSGetLobbyList: 6628,
  k_EMsgMMSGetLobbyListResponse: 6629,
  k_EMsgMMSRoutingOverride: 6630,
  k_EMsgGameServerPolicyUpdate: 6631,
  k_EMsgNonStdMsgBase: 6800,
  k_EMsgNonStdMsgMemcached: 6801,
  k_EMsgNonStdMsgHTTPServer: 6802,
  k_EMsgNonStdMsgHTTPClient: 6803,
  k_EMsgNonStdMsgWGResponse: 6804,
  k_EMsgNonStdMsgPHPSimulator: 6805,
  k_EMsgNonStdMsgChase: 6806,
  k_EMsgNonStdMsgDFSTransfer: 6807,
  k_EMsgNonStdMsgTests: 6808,
  k_EMsgNonStdMsgUMQpipeAAPL: 6809,
  k_EMSgNonStdMsgSyslog: 6810,
  k_EMsgNonStdMsgSteam2Emulator: 6812,
  k_EMsgNonStdMsgRTMPServer: 6813,
  k_EMsgNonStdMsgWebSocket: 6814,
  k_EMsgNonStdMsgRedis: 6815,
  k_EMsgUDSBase: 7000,
  k_EMsgClientUDSP2PSessionStarted: 7001,
  k_EMsgClientUDSP2PSessionEnded: 7002,
  k_EMsgUDSRenderUserAuth: 7003,
  k_EMsgUDSRenderUserAuthResponse: 7004,
  k_EMsgClientInviteToGame: 7005,
  k_EMsgUDSHasSession: 7006,
  k_EMsgUDSHasSessionResponse: 7007,
  k_EMsgMPASBase: 7100,
  k_EMsgMPASVacBanReset: 7101,
  k_EMsgKGSBase: 7200,
  k_EMsgUCMBase: 7300,
  k_EMsgClientUCMAddScreenshot: 7301,
  k_EMsgClientUCMAddScreenshotResponse: 7302,
  k_EMsgUCMResetCommunityContent: 7307,
  k_EMsgUCMResetCommunityContentResponse: 7308,
  k_EMsgClientUCMDeleteScreenshot: 7309,
  k_EMsgClientUCMDeleteScreenshotResponse: 7310,
  k_EMsgClientUCMPublishFile: 7311,
  k_EMsgClientUCMPublishFileResponse: 7312,
  k_EMsgClientUCMDeletePublishedFile: 7315,
  k_EMsgClientUCMDeletePublishedFileResponse: 7316,
  k_EMsgClientUCMUpdatePublishedFile: 7325,
  k_EMsgClientUCMUpdatePublishedFileResponse: 7326,
  k_EMsgUCMUpdatePublishedFile: 7327,
  k_EMsgUCMUpdatePublishedFileResponse: 7328,
  k_EMsgUCMUpdatePublishedFileStat: 7331,
  k_EMsgUCMReloadPublishedFile: 7337,
  k_EMsgUCMReloadUserFileListCaches: 7338,
  k_EMsgUCMPublishedFileReported: 7339,
  k_EMsgUCMPublishedFilePreviewAdd: 7341,
  k_EMsgUCMPublishedFilePreviewAddResponse: 7342,
  k_EMsgUCMPublishedFilePreviewRemove: 7343,
  k_EMsgUCMPublishedFilePreviewRemoveResponse: 7344,
  k_EMsgUCMPublishedFileSubscribed: 7349,
  k_EMsgUCMPublishedFileUnsubscribed: 7350,
  k_EMsgUCMPublishFile: 7351,
  k_EMsgUCMPublishFileResponse: 7352,
  k_EMsgUCMPublishedFileChildAdd: 7353,
  k_EMsgUCMPublishedFileChildAddResponse: 7354,
  k_EMsgUCMPublishedFileChildRemove: 7355,
  k_EMsgUCMPublishedFileChildRemoveResponse: 7356,
  k_EMsgUCMPublishedFileParentChanged: 7359,
  k_EMsgClientUCMSetUserPublishedFileAction: 7364,
  k_EMsgClientUCMSetUserPublishedFileActionResponse: 7365,
  k_EMsgClientUCMEnumeratePublishedFilesByUserAction: 7366,
  k_EMsgClientUCMEnumeratePublishedFilesByUserActionResponse: 7367,
  k_EMsgUCMGetUserSubscribedFiles: 7369,
  k_EMsgUCMGetUserSubscribedFilesResponse: 7370,
  k_EMsgUCMFixStatsPublishedFile: 7371,
  k_EMsgClientUCMEnumerateUserSubscribedFilesWithUpdates: 7378,
  k_EMsgClientUCMEnumerateUserSubscribedFilesWithUpdatesResponse: 7379,
  k_EMsgUCMPublishedFileContentUpdated: 7380,
  k_EMsgClientUCMPublishedFileUpdated: 7381,
  k_EMsgFSBase: 7500,
  k_EMsgClientRichPresenceUpload: 7501,
  k_EMsgClientRichPresenceRequest: 7502,
  k_EMsgClientRichPresenceInfo: 7503,
  k_EMsgFSRichPresenceRequest: 7504,
  k_EMsgFSRichPresenceResponse: 7505,
  k_EMsgFSComputeFrenematrix: 7506,
  k_EMsgFSComputeFrenematrixResponse: 7507,
  k_EMsgFSPlayStatusNotification: 7508,
  k_EMsgFSAddOrRemoveFollower: 7510,
  k_EMsgFSAddOrRemoveFollowerResponse: 7511,
  k_EMsgFSUpdateFollowingList: 7512,
  k_EMsgFSCommentNotification: 7513,
  k_EMsgFSCommentNotificationViewed: 7514,
  k_EMsgClientFSGetFollowerCount: 7515,
  k_EMsgClientFSGetFollowerCountResponse: 7516,
  k_EMsgClientFSGetIsFollowing: 7517,
  k_EMsgClientFSGetIsFollowingResponse: 7518,
  k_EMsgClientFSEnumerateFollowingList: 7519,
  k_EMsgClientFSEnumerateFollowingListResponse: 7520,
  k_EMsgFSGetPendingNotificationCount: 7521,
  k_EMsgFSGetPendingNotificationCountResponse: 7522,
  k_EMsgClientChatOfflineMessageNotification: 7523,
  k_EMsgClientChatRequestOfflineMessageCount: 7524,
  k_EMsgClientChatGetFriendMessageHistory: 7525,
  k_EMsgClientChatGetFriendMessageHistoryResponse: 7526,
  k_EMsgClientChatGetFriendMessageHistoryForOfflineMessages: 7527,
  k_EMsgClientFSGetFriendsSteamLevels: 7528,
  k_EMsgClientFSGetFriendsSteamLevelsResponse: 7529,
  k_EMsgAMRequestFriendData: 7530,
  k_EMsgDRMRange2: 7600,
  k_EMsgCEGVersionSetEnableDisableRequest: 7600,
  k_EMsgCEGVersionSetEnableDisableResponse: 7601,
  k_EMsgCEGPropStatusDRMSRequest: 7602,
  k_EMsgCEGPropStatusDRMSResponse: 7603,
  k_EMsgCEGWhackFailureReportRequest: 7604,
  k_EMsgCEGWhackFailureReportResponse: 7605,
  k_EMsgDRMSFetchVersionSet: 7606,
  k_EMsgDRMSFetchVersionSetResponse: 7607,
  k_EMsgEconBase: 7700,
  k_EMsgEconTrading_InitiateTradeRequest: 7701,
  k_EMsgEconTrading_InitiateTradeProposed: 7702,
  k_EMsgEconTrading_InitiateTradeResponse: 7703,
  k_EMsgEconTrading_InitiateTradeResult: 7704,
  k_EMsgEconTrading_StartSession: 7705,
  k_EMsgEconTrading_CancelTradeRequest: 7706,
  k_EMsgEconFlushInventoryCache: 7707,
  k_EMsgEconFlushInventoryCacheResponse: 7708,
  k_EMsgEconCDKeyProcessTransaction: 7711,
  k_EMsgEconCDKeyProcessTransactionResponse: 7712,
  k_EMsgEconGetErrorLogs: 7713,
  k_EMsgEconGetErrorLogsResponse: 7714,
  k_EMsgRMRange: 7800,
  k_EMsgRMTestVerisignOTP: 7800,
  k_EMsgRMTestVerisignOTPResponse: 7801,
  k_EMsgRMDeleteMemcachedKeys: 7803,
  k_EMsgRMRemoteInvoke: 7804,
  k_EMsgBadLoginIPList: 7805,
  k_EMsgRMMsgTraceAddOrUpdateTrigger: 7806,
  k_EMsgRMMsgTraceRemoveTriggers: 7807,
  k_EMsgRMMsgTraceEvent: 7808,
  k_EMsgUGSBase: 7900,
  k_EMsgUGSUpdateGlobalStats: 7900,
  k_EMsgClientUGSGetGlobalStats: 7901,
  k_EMsgClientUGSGetGlobalStatsResponse: 7902,
  k_EMsgStoreBase: 8000,
  k_EMsgUMQBase: 8100,
  k_EMsgWorkshopBase: 8200,
  k_EMsgWebAPIBase: 8300,
  k_EMsgWebAPIValidateOAuth2Token: 8300,
  k_EMsgWebAPIValidateOAuth2TokenResponse: 8301,
  k_EMsgWebAPIRegisterGCInterfaces: 8303,
  k_EMsgWebAPIInvalidateOAuthClientCache: 8304,
  k_EMsgWebAPIInvalidateOAuthTokenCache: 8305,
  k_EMsgWebAPISetSecrets: 8306,
  k_EMsgBackpackBase: 8400,
  k_EMsgBackpackAddToCurrency: 8401,
  k_EMsgBackpackAddToCurrencyResponse: 8402,
  k_EMsgCREBase: 8500,
  k_EMsgCREItemVoteSummary: 8503,
  k_EMsgCREItemVoteSummaryResponse: 8504,
  k_EMsgCREUpdateUserPublishedItemVote: 8507,
  k_EMsgCREUpdateUserPublishedItemVoteResponse: 8508,
  k_EMsgCREGetUserPublishedItemVoteDetails: 8509,
  k_EMsgCREGetUserPublishedItemVoteDetailsResponse: 8510,
  k_EMsgSecretsBase: 8600,
  k_EMsgSecretsRequestCredentialPair: 8600,
  k_EMsgSecretsCredentialPairResponse: 8601,
  k_EMsgBoxMonitorBase: 8700,
  k_EMsgBoxMonitorReportRequest: 8700,
  k_EMsgBoxMonitorReportResponse: 8701,
  k_EMsgPICSBase: 8900,
  k_EMsgClientPICSChangesSinceRequest: 8901,
  k_EMsgClientPICSChangesSinceResponse: 8902,
  k_EMsgClientPICSProductInfoRequest: 8903,
  k_EMsgClientPICSProductInfoResponse: 8904,
  k_EMsgClientPICSAccessTokenRequest: 8905,
  k_EMsgClientPICSAccessTokenResponse: 8906,
  k_EMsgClientPICSPrivateBetaRequest: 8907,
  k_EMsgClientPICSPrivateBetaResponse: 8908,
  k_EMsgWorkerProcess: 9000,
  k_EMsgWorkerProcessPingRequest: 9000,
  k_EMsgWorkerProcessPingResponse: 9001,
  k_EMsgWorkerProcessShutdown: 9002,
  k_EMsgDRMWorkerProcess: 9100,
  k_EMsgDRMWorkerProcessDRMAndSign: 9100,
  k_EMsgDRMWorkerProcessDRMAndSignResponse: 9101,
  k_EMsgDRMWorkerProcessSteamworksInfoRequest: 9102,
  k_EMsgDRMWorkerProcessSteamworksInfoResponse: 9103,
  k_EMsgDRMWorkerProcessInstallDRMDLLRequest: 9104,
  k_EMsgDRMWorkerProcessInstallDRMDLLResponse: 9105,
  k_EMsgDRMWorkerProcessSecretIdStringRequest: 9106,
  k_EMsgDRMWorkerProcessSecretIdStringResponse: 9107,
  k_EMsgDRMWorkerProcessInstallProcessedFilesRequest: 9110,
  k_EMsgDRMWorkerProcessInstallProcessedFilesResponse: 9111,
  k_EMsgDRMWorkerProcessExamineBlobRequest: 9112,
  k_EMsgDRMWorkerProcessExamineBlobResponse: 9113,
  k_EMsgDRMWorkerProcessDescribeSecretRequest: 9114,
  k_EMsgDRMWorkerProcessDescribeSecretResponse: 9115,
  k_EMsgDRMWorkerProcessBackfillOriginalRequest: 9116,
  k_EMsgDRMWorkerProcessBackfillOriginalResponse: 9117,
  k_EMsgDRMWorkerProcessValidateDRMDLLRequest: 9118,
  k_EMsgDRMWorkerProcessValidateDRMDLLResponse: 9119,
  k_EMsgDRMWorkerProcessValidateFileRequest: 9120,
  k_EMsgDRMWorkerProcessValidateFileResponse: 9121,
  k_EMsgDRMWorkerProcessSplitAndInstallRequest: 9122,
  k_EMsgDRMWorkerProcessSplitAndInstallResponse: 9123,
  k_EMsgDRMWorkerProcessGetBlobRequest: 9124,
  k_EMsgDRMWorkerProcessGetBlobResponse: 9125,
  k_EMsgDRMWorkerProcessEvaluateCrashRequest: 9126,
  k_EMsgDRMWorkerProcessEvaluateCrashResponse: 9127,
  k_EMsgDRMWorkerProcessAnalyzeFileRequest: 9128,
  k_EMsgDRMWorkerProcessAnalyzeFileResponse: 9129,
  k_EMsgDRMWorkerProcessUnpackBlobRequest: 9130,
  k_EMsgDRMWorkerProcessUnpackBlobResponse: 9131,
  k_EMsgDRMWorkerProcessInstallAllRequest: 9132,
  k_EMsgDRMWorkerProcessInstallAllResponse: 9133,
  k_EMsgDRMWorkerProcessSignFile: 9134,
  k_EMsgDRMWorkerProcessSignFileResponse: 9135,
  k_EMsgTestWorkerProcess: 9200,
  k_EMsgTestWorkerProcessLoadUnloadModuleRequest: 9200,
  k_EMsgTestWorkerProcessLoadUnloadModuleResponse: 9201,
  k_EMsgTestWorkerProcessServiceModuleCallRequest: 9202,
  k_EMsgTestWorkerProcessServiceModuleCallResponse: 9203,
  k_EMsgQuestServerBase: 9300,
  k_EMsgClientGetEmoticonList: 9330,
  k_EMsgClientEmoticonList: 9331,
  k_EMsgSLCBase: 9400,
  k_EMsgClientSharedLibraryStopPlaying: 9406,
  k_EMsgRemoteClientBase: 9500,
  k_EMsgRemoteClientAuth_OBSOLETE: 9500,
  k_EMsgRemoteClientAuthResponse_OBSOLETE: 9501,
  k_EMsgRemoteClientAppStatus: 9502,
  k_EMsgRemoteClientStartStream: 9503,
  k_EMsgRemoteClientStartStreamResponse: 9504,
  k_EMsgRemoteClientPing: 9505,
  k_EMsgRemoteClientPingResponse: 9506,
  k_EMsgClientUnlockH264: 9507,
  k_EMsgClientUnlockH264Response: 9508,
  k_EMsgRemoteClientAcceptEULA: 9509,
  k_EMsgRemoteClientGetControllerConfig: 9510,
  k_EMsgRemoteClientGetControllerConfigResponse: 9511,
  k_EMsgRemoteClientStreamingEnabled: 9512,
  k_EMsgClientUnlockHEVC_OBSOLETE: 9513,
  k_EMsgClientUnlockHEVCResponse_OBSOLETE: 9514,
  k_EMsgRemoteClientStatusRequest: 9515,
  k_EMsgRemoteClientStatusResponse: 9516,
  k_EMsgRemoteClientAuthorizationRequest: 9517,
  k_EMsgRemoteClientAuthorizationResponse: 9518,
  k_EMsgRemoteClientAuthorizationCancelRequest: 9519,
  k_EMsgRemoteClientAuthorizationConfirmed: 9520,
  k_EMsgRemoteClientProofRequest: 9521,
  k_EMsgRemoteClientProofResponse: 9522,
  k_EMsgRemoteClientWifiAPStatus: 9523,
  k_EMsgRemoteClientPairWifiAP: 9524,
  k_EMsgRemoteClientPairWifiAPResponse: 9525,
  k_EMsgRemoteClientDownloadScheduleChanged: 9526,
  k_EMsgRemoteClientDownloadItemScheduleChanged: 9527,
  k_EMsgRemoteClientAppUpdateStopped: 9528,
  k_EMsgRemoteClientAppDownloadStats: 9529,
  k_EMsgRemoteClientAppUploadStats: 9530,
  k_EMsgRemoteClientAppInfoUpdateComplete: 9531,
  k_eMsgRemoteClientDownloadsManagement: 9532,
  k_eMsgRemoteClientDownloadingAppID: 9533,
  k_eMsgRemoteClientPeerContentServerChanged: 9534,
  k_eMsgRemoteClientRestrictAutoUpdatesChanged: 9535,
  k_eMsgRemoteClientSuspendLanPeerContent: 9536,
  k_eMsgRemoteClientUpdateDownloadsController: 9537,
  k_EMsgRemoteClientAcceptAllEULAs: 9538,
  k_EMsgRemoteClientInstallApp: 9539,
  k_EMsgRemoteClientInstallAppResponse: 9540,
  k_EMsgClientConcurrentSessionsBase: 9600,
  k_EMsgClientPlayingSessionState: 9600,
  k_EMsgClientKickPlayingSession: 9601,
  k_EMsgClientBroadcastBase: 9700,
  k_EMsgClientBroadcastInit: 9700,
  k_EMsgClientBroadcastFrames: 9701,
  k_EMsgClientBroadcastDisconnect: 9702,
  k_EMsgClientBroadcastUploadConfig: 9704,
  k_EMsgBaseClient3: 9800,
  k_EMsgClientVoiceCallPreAuthorize: 9800,
  k_EMsgClientVoiceCallPreAuthorizeResponse: 9801,
  k_EMsgClientServerTimestampRequest: 9802,
  k_EMsgClientServerTimestampResponse: 9803,
  k_EMsgServiceMethodCallFromClientNonAuthed: 9804,
  k_EMsgClientHello: 9805,
  k_EMsgClientEnableOrDisableDownloads: 9806,
  k_EMsgClientEnableOrDisableDownloadsResponse: 9807,
  k_EMsgClientFeatureGroupInfo: 9808,
  k_EMsgClientLANP2PBase: 9900,
  k_EMsgClientLANP2PRequestChunk: 9900,
  k_EMsgClientLANP2PRequestChunkResponse: 9901,
  k_EMsgClientPeerChunkRequest: 9902,
  k_EMsgClientPeerChunkResponse: 9903,
  k_EMsgClientLANP2PMax: 9999,
  k_EMsgBaseWatchdogServer: 10000,
  k_EMsgNotifyWatchdog: 10000,
  k_EMsgClientSiteLicenseBase: 10100,
  k_EMsgClientSiteLicenseSiteInfoNotification: 10100,
  k_EMsgClientSiteLicenseCheckout: 10101,
  k_EMsgClientSiteLicenseCheckoutResponse: 10102,
  k_EMsgClientSiteLicenseGetAvailableSeats: 10103,
  k_EMsgClientSiteLicenseGetAvailableSeatsResponse: 10104,
  k_EMsgClientSiteLicenseGetContentCacheInfo: 10105,
  k_EMsgClientSiteLicenseGetContentCacheInfoResponse: 10106,
  k_EMsgBaseChatServer: 12000,
  k_EMsgChatServerGetPendingNotificationCount: 12000,
  k_EMsgChatServerGetPendingNotificationCountResponse: 12001,
  k_EMsgBaseSecretServer: 12100,
  k_EMsgServerSecretChanged: 12100,
  k_EMsgBaseWG: 12200,
  k_EMsgWGConnectionProtocolError: 12200,
  k_EMsgWGConnectionValidateUserToken: 12201,
  k_EMsgWGConnectionValidateUserTokenResponse: 12202,
  k_EMsgWGConnectionLegacyWGRequest: 12203,
  k_EMsgWGConnectionLegacyWGResponse: 12204,
  k_EMsgClientPendingGameLaunch: 12300,
  k_EMsgClientPendingGameLaunchResponse: 12301,
} as const;

export type EMsg = (typeof EMsg)[keyof typeof EMsg];

export const EMsgClanAccountFlags = {
  k_EMsgClanAccountFlagPublic: 1,
  k_EMsgClanAccountFlagLarge: 2,
  k_EMsgClanAccountFlagLocked: 4,
  k_EMsgClanAccountFlagDisabled: 8,
  k_EMsgClanAccountFlagOGG: 16,
} as const;

export type EMsgClanAccountFlags = (typeof EMsgClanAccountFlags)[keyof typeof EMsgClanAccountFlags];

export const ENewSteamAnnouncementState = {
  k_ENewSteamAnnouncementState_Invalid: 0,
  k_ENewSteamAnnouncementState_AllRead: 1,
  k_ENewSteamAnnouncementState_NewAnnouncement: 2,
  k_ENewSteamAnnouncementState_FeaturedAnnouncement: 3,
} as const;

export type ENewSteamAnnouncementState =
  (typeof ENewSteamAnnouncementState)[keyof typeof ENewSteamAnnouncementState];

export const ENotificationSetting = {
  k_ENotificationSettingNotifyUseDefault: 0,
  k_ENotificationSettingAlways: 1,
  k_ENotificationSettingNever: 2,
} as const;

export type ENotificationSetting = (typeof ENotificationSetting)[keyof typeof ENotificationSetting];

export const EOSBranch = {
  k_EOSBranch_Unknown: 0,
  k_EOSBranch_Release: 1,
  k_EOSBranch_ReleaseCandidate: 2,
  k_EOSBranch_Beta: 3,
  k_EOSBranch_BetaCandidate: 4,
  k_EOSBranch_Preview: 5,
  k_EOSBranch_PreviewCandidate: 6,
  k_EOSBranch_Main: 7,
  k_EOSBranch_Staging: 8,
} as const;

export type EOSBranch = (typeof EOSBranch)[keyof typeof EOSBranch];

export const EOverlayToggleBarLocation = {
  k_EOverlayToggleBarLocation_Bottom: 0,
  k_EOverlayToggleBarLocation_Left: 1,
  k_EOverlayToggleBarLocation_Right: 2,
  k_EOverlayToggleBarLocation_Top: 3,
} as const;

export type EOverlayToggleBarLocation =
  (typeof EOverlayToggleBarLocation)[keyof typeof EOverlayToggleBarLocation];

export const EPartnerEventDisplayLocation = {
  k_EPartnerEventDisplayLocation_Invalid: 0,
  k_EPartnerEventDisplayLocation_AppDetailsSpotlight: 1,
  k_EPartnerEventDisplayLocation_LibraryOverview: 2,
  k_EPartnerEventDisplayLocation_StoreAppPage: 3,
  k_EPartnerEventDisplayLocation_EventScroller: 4,
  k_EPartnerEventDisplayLocation_AppDetailsActivity: 5,
  k_EPartnerEventDisplayLocation_CommunityHub: 6,
  k_EPartnerEventDisplayLocation_StoreFrontPage: 7,
  k_EPartnerEventDisplayLocation_NewsHub: 8,
  k_EPartnerEventDisplayLocation_GamepadHome: 9,
  k_EPartnerEventDisplayLocation_StoreHub: 10,
} as const;

export type EPartnerEventDisplayLocation =
  (typeof EPartnerEventDisplayLocation)[keyof typeof EPartnerEventDisplayLocation];

export const EPartnerLinkTrackingBackfillSource = {
  k_EPartnerLinkTrackingBackfillSource_None: 0,
  k_EPartnerLinkTrackingBackfillSource_Web: 1,
  k_EPartnerLinkTrackingBackfillSource_Mobile: 2,
  k_EPartnerLinkTrackingBackfillSource_Desktop: 3,
} as const;

export type EPartnerLinkTrackingBackfillSource =
  (typeof EPartnerLinkTrackingBackfillSource)[keyof typeof EPartnerLinkTrackingBackfillSource];

export const EPersonaStateFlag = {
  k_EPersonaStateFlag_HasRichPresence: 1,
  k_EPersonaStateFlag_InJoinableGame: 2,
  k_EPersonaStateFlag_Golden: 4,
  k_EPersonaStateFlag_RemotePlayTogether: 8,
  k_EPersonaStateFlag_ClientTypeWeb: 256,
  k_EPersonaStateFlag_ClientTypeMobile: 512,
  k_EPersonaStateFlag_ClientTypeTenfoot: 1024,
  k_EPersonaStateFlag_ClientTypeVR: 2048,
  k_EPersonaStateFlag_LaunchTypeGamepad: 4096,
  k_EPersonaStateFlag_LaunchTypeCompatTool: 8192,
} as const;

export type EPersonaStateFlag = (typeof EPersonaStateFlag)[keyof typeof EPersonaStateFlag];

export const EPhaseResultType = {
  k_EPhaseResultType_Automatic: 1,
  k_EPhaseResultType_Blank: 2,
  k_EPhaseResultType_API: 3,
} as const;

export type EPhaseResultType = (typeof EPhaseResultType)[keyof typeof EPhaseResultType];

export const EPlaytestStatus = {
  k_ETesterStatusNone: 0,
  k_ETesterStatusPending: 1,
  k_ETesterStatusInvited: 2,
  k_ETesterStatusGranted: 3,
  k_ETesterStatusExpired: 4,
} as const;

export type EPlaytestStatus = (typeof EPlaytestStatus)[keyof typeof EPlaytestStatus];

export const EPressOutletAction = {
  k_EPressOutletAction_Invalid: 0,
  k_EPressOutletAction_Granted: 1,
  k_EPressOutletAction_Removed: 2,
  k_EPressOutletAction_Created: 3,
  k_EPressOutletAction_Updated: 4,
  k_EPressOutletAction_Deleted: 5,
  k_EPressOutletAction_Undeleted: 6,
  k_EPressOutletAction_StagedAdd: 7,
  k_EPressOutletAction_StagedDelete: 8,
  k_EPressOutletAction_EnterStaging: 9,
  k_EPressOutletAction_ExitStaging: 10,
  k_EPressOutletAction_ReverseStagedAdd: 11,
  k_EPressOutletAction_ReverseStagedDelete: 12,
  k_EPressOutletAction_MAX: 13,
} as const;

export type EPressOutletAction = (typeof EPressOutletAction)[keyof typeof EPressOutletAction];

export const EPressOutletMemberPendingState = {
  k_EPressOutletMemberPendingState_Member: 0,
  k_EPressOutletMemberPendingState_StagedDelete: 1,
  k_EPressOutletMemberPendingState_StagedAdd: 2,
  k_EPressOutletMemberPendingState_MAX: 3,
} as const;

export type EPressOutletMemberPendingState =
  (typeof EPressOutletMemberPendingState)[keyof typeof EPressOutletMemberPendingState];

export const EProfileCustomizationStyle = {
  k_EProfileCustomizationStyleDefault: 0,
  k_EProfileCustomizationStyleSelected: 1,
  k_EProfileCustomizationStyleRarest: 2,
  k_EProfileCustomizationStyleMostRecent: 3,
  k_EProfileCustomizationStyleRandom: 4,
  k_EProfileCustomizationStyleHighestRated: 5,
} as const;

export type EProfileCustomizationStyle =
  (typeof EProfileCustomizationStyle)[keyof typeof EProfileCustomizationStyle];

export const EProfileCustomizationType = {
  k_EProfileCustomizationTypeInvalid: 0,
  k_EProfileCustomizationTypeRareAchievementShowcase: 1,
  k_EProfileCustomizationTypeGameCollector: 2,
  k_EProfileCustomizationTypeItemShowcase: 3,
  k_EProfileCustomizationTypeTradeShowcase: 4,
  k_EProfileCustomizationTypeBadges: 5,
  k_EProfileCustomizationTypeFavoriteGame: 6,
  k_EProfileCustomizationTypeScreenshotShowcase: 7,
  k_EProfileCustomizationTypeCustomText: 8,
  k_EProfileCustomizationTypeFavoriteGroup: 9,
  k_EProfileCustomizationTypeRecommendation: 10,
  k_EProfileCustomizationTypeWorkshopItem: 11,
  k_EProfileCustomizationTypeMyWorkshop: 12,
  k_EProfileCustomizationTypeArtworkShowcase: 13,
  k_EProfileCustomizationTypeVideoShowcase: 14,
  k_EProfileCustomizationTypeGuides: 15,
  k_EProfileCustomizationTypeMyGuides: 16,
  k_EProfileCustomizationTypeAchievements: 17,
  k_EProfileCustomizationTypeGreenlight: 18,
  k_EProfileCustomizationTypeMyGreenlight: 19,
  k_EProfileCustomizationTypeSalien: 20,
  k_EProfileCustomizationTypeLoyaltyRewardReactions: 21,
  k_EProfileCustomizationTypeSingleArtworkShowcase: 22,
  k_EProfileCustomizationTypeAchievementsCompletionist: 23,
  k_EProfileCustomizationTypeReplay: 24,
} as const;

export type EProfileCustomizationType =
  (typeof EProfileCustomizationType)[keyof typeof EProfileCustomizationType];

export const EProtoAppType = {
  k_EAppTypeInvalid: 0,
  k_EAppTypeGame: 1,
  k_EAppTypeApplication: 2,
  k_EAppTypeTool: 4,
  k_EAppTypeDemo: 8,
  k_EAppTypeDeprected: 16,
  k_EAppTypeDLC: 32,
  k_EAppTypeGuide: 64,
  k_EAppTypeDriver: 128,
  k_EAppTypeConfig: 256,
  k_EAppTypeHardware: 512,
  k_EAppTypeFranchise: 1024,
  k_EAppTypeVideo: 2048,
  k_EAppTypePlugin: 4096,
  k_EAppTypeMusicAlbum: 8192,
  k_EAppTypeSeries: 16384,
  k_EAppTypeComic: 32768,
  k_EAppTypeBeta: 65536,
  k_EAppTypeShortcut: 1073741824,
  k_EAppTypeDepotOnly: -2147483648,
} as const;

export type EProtoAppType = (typeof EProtoAppType)[keyof typeof EProtoAppType];

export const EProtoClanEventType = {
  k_EClanOtherEvent: 1,
  k_EClanGameEvent: 2,
  k_EClanPartyEvent: 3,
  k_EClanMeetingEvent: 4,
  k_EClanSpecialCauseEvent: 5,
  k_EClanMusicAndArtsEvent: 6,
  k_EClanSportsEvent: 7,
  k_EClanTripEvent: 8,
  k_EClanChatEvent: 9,
  k_EClanGameReleaseEvent: 10,
  k_EClanBroadcastEvent: 11,
  k_EClanSmallUpdateEvent: 12,
  k_EClanPreAnnounceMajorUpdateEvent: 13,
  k_EClanMajorUpdateEvent: 14,
  k_EClanDLCReleaseEvent: 15,
  k_EClanFutureReleaseEvent: 16,
  k_EClanESportTournamentStreamEvent: 17,
  k_EClanDevStreamEvent: 18,
  k_EClanFamousStreamEvent: 19,
  k_EClanGameSalesEvent: 20,
  k_EClanGameItemSalesEvent: 21,
  k_EClanInGameBonusXPEvent: 22,
  k_EClanInGameLootEvent: 23,
  k_EClanInGamePerksEvent: 24,
  k_EClanInGameChallengeEvent: 25,
  k_EClanInGameContestEvent: 26,
  k_EClanIRLEvent: 27,
  k_EClanNewsEvent: 28,
  k_EClanBetaReleaseEvent: 29,
  k_EClanInGameContentReleaseEvent: 30,
  k_EClanFreeTrial: 31,
  k_EClanSeasonRelease: 32,
  k_EClanSeasonUpdate: 33,
  k_EClanCrosspostEvent: 34,
  k_EClanInGameEventGeneral: 35,
  k_EClanCreatorHome: 36,
} as const;

export type EProtoClanEventType = (typeof EProtoClanEventType)[keyof typeof EProtoClanEventType];

export const EProtoExecutionSite = {
  k_EProtoExecutionSiteUnknown: 0,
  k_EProtoExecutionSiteSteamClient: 2,
} as const;

export type EProtoExecutionSite = (typeof EProtoExecutionSite)[keyof typeof EProtoExecutionSite];

export const EProtoServiceType = {
  k_EProtoServiceTypeSteamMessages: 0,
  k_EProtoServiceTypeVRGamepadUIMessages: 1,
} as const;

export type EProtoServiceType = (typeof EProtoServiceType)[keyof typeof EProtoServiceType];

export const EProvideDeckFeedbackPreference = {
  k_EProvideDeckFeedbackPreference_Unset: 0,
  k_EProvideDeckFeedbackPreference_Yes: 1,
  k_EProvideDeckFeedbackPreference_No: 2,
} as const;

export type EProvideDeckFeedbackPreference =
  (typeof EProvideDeckFeedbackPreference)[keyof typeof EProvideDeckFeedbackPreference];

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

export const EPublishedFileInappropriateProvider = {
  k_EPublishedFileInappropriateProvider_Invalid: 0,
  k_EPublishedFileInappropriateProvider_Google: 1,
  k_EPublishedFileInappropriateProvider_Amazon: 2,
} as const;

export type EPublishedFileInappropriateProvider =
  (typeof EPublishedFileInappropriateProvider)[keyof typeof EPublishedFileInappropriateProvider];

export const EPublishedFileInappropriateResult = {
  k_EPublishedFileInappropriateResult_NotScanned: 0,
  k_EPublishedFileInappropriateResult_VeryUnlikely: 1,
  k_EPublishedFileInappropriateResult_Unlikely: 30,
  k_EPublishedFileInappropriateResult_Possible: 50,
  k_EPublishedFileInappropriateResult_Likely: 75,
  k_EPublishedFileInappropriateResult_VeryLikely: 100,
} as const;

export type EPublishedFileInappropriateResult =
  (typeof EPublishedFileInappropriateResult)[keyof typeof EPublishedFileInappropriateResult];

export const EPublishedFileQueryType = {
  k_PublishedFileQueryType_RankedByVote: 0,
  k_PublishedFileQueryType_RankedByPublicationDate: 1,
  k_PublishedFileQueryType_AcceptedForGameRankedByAcceptanceDate: 2,
  k_PublishedFileQueryType_RankedByTrend: 3,
  k_PublishedFileQueryType_FavoritedByFriendsRankedByPublicationDate: 4,
  k_PublishedFileQueryType_CreatedByFriendsRankedByPublicationDate: 5,
  k_PublishedFileQueryType_RankedByNumTimesReported: 6,
  k_PublishedFileQueryType_CreatedByFollowedUsersRankedByPublicationDate: 7,
  k_PublishedFileQueryType_NotYetRated: 8,
  k_PublishedFileQueryType_RankedByTotalUniqueSubscriptions: 9,
  k_PublishedFileQueryType_RankedByTotalVotesAsc: 10,
  k_PublishedFileQueryType_RankedByVotesUp: 11,
  k_PublishedFileQueryType_RankedByTextSearch: 12,
  k_PublishedFileQueryType_RankedByPlaytimeTrend: 13,
  k_PublishedFileQueryType_RankedByTotalPlaytime: 14,
  k_PublishedFileQueryType_RankedByAveragePlaytimeTrend: 15,
  k_PublishedFileQueryType_RankedByLifetimeAveragePlaytime: 16,
  k_PublishedFileQueryType_RankedByPlaytimeSessionsTrend: 17,
  k_PublishedFileQueryType_RankedByLifetimePlaytimeSessions: 18,
  k_PublishedFileQueryType_RankedByInappropriateContentRating: 19,
  k_PublishedFileQueryType_RankedByBanContentCheck: 20,
  k_PublishedFileQueryType_RankedByLastUpdatedDate: 21,
  k_PublishedFileQueryType_RankedByNumParentItems: 22,
  k_PublishedFileQueryType_RankedByNumParentCollections: 23,
} as const;

export type EPublishedFileQueryType =
  (typeof EPublishedFileQueryType)[keyof typeof EPublishedFileQueryType];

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

export const EPublishedFileStorageSystem = {
  k_EPublishedFileStorageSystemInvalid: 0,
  k_EPublishedFileStorageSystemLegacyCloud: 1,
  k_EPublishedFileStorageSystemDepot: 2,
  k_EPublishedFileStorageSystemUGCCloud: 3,
} as const;

export type EPublishedFileStorageSystem =
  (typeof EPublishedFileStorageSystem)[keyof typeof EPublishedFileStorageSystem];

export const EPurchaseRequestAction = {
  k_EPurchaseRequestAction_None: 0,
  k_EPurchaseRequestAction_Decline: 1,
  k_EPurchaseRequestAction_Purchased: 2,
  k_EPurchaseRequestAction_Abandoned: 3,
  k_EPurchaseRequestAction_Cancel: 4,
  k_EPurchaseRequestAction_MAX: 5,
} as const;

export type EPurchaseRequestAction =
  (typeof EPurchaseRequestAction)[keyof typeof EPurchaseRequestAction];

export const EQueryCache = {
  k_eQueryCacheInvalid: 0,
  k_eQueryCacheAchievements: 1,
  k_eQueryCacheStoreItems: 2,
} as const;

export type EQueryCache = (typeof EQueryCache)[keyof typeof EQueryCache];

export const EQueryFilesSearchTextTarget = {
  k_EQueryFilesSearchTextTarget_AllText: 0,
  k_EQueryFilesSearchTextTarget_Title: 1,
  k_EQueryFilesSearchTextTarget_Description: 2,
} as const;

export type EQueryFilesSearchTextTarget =
  (typeof EQueryFilesSearchTextTarget)[keyof typeof EQueryFilesSearchTextTarget];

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

export const ERatingAgency = {
  k_ERatingAgency_Invalid: 0,
  k_ERatingAgency_ESRB: 1,
  k_ERatingAgency_PEGI: 2,
  k_ERatingAgency_BBFC: 3,
  k_ERatingAgency_USK: 4,
  k_ERatingAgency_OFLC_AU: 5,
  k_ERatingAgency_OFLC_NZ: 6,
  k_ERatingAgency_CERO: 7,
  k_ERatingAgency_GRAC: 8,
  k_ERatingAgency_GMEDIA: 9,
  k_ERatingAgency_DEJUS: 10,
  k_ERatingAgency_IMDA: 11,
  k_ERatingAgency_FPB: 12,
  k_ERatingAgency_TESRI: 13,
  k_ERatingAgency_RARS: 14,
  k_ERatingAgency_AGCOM: 15,
  k_ERatingAgency_IGRS: 16,
  k_ERatingAgency_Steam_Germany: 17,
  k_ERatingAgency_Steam_Australia: 18,
  k_ERatingAgency_CADPA: 19,
} as const;

export type ERatingAgency = (typeof ERatingAgency)[keyof typeof ERatingAgency];

export const ERatingDescriptorImage = {
  k_ERatingDescriptorImage_Invalid: 0,
  k_ERatingDescriptorImage_CERO_Love: 1,
  k_ERatingDescriptorImage_CERO_SexualContent: 2,
  k_ERatingDescriptorImage_CERO_Violence: 3,
  k_ERatingDescriptorImage_CERO_Horror: 4,
  k_ERatingDescriptorImage_CERO_DrinkingSmoking: 5,
  k_ERatingDescriptorImage_CERO_Gambling: 6,
  k_ERatingDescriptorImage_CERO_Crime: 7,
  k_ERatingDescriptorImage_CERO_Drugs: 8,
  k_ERatingDescriptorImage_CERO_Language: 9,
} as const;

export type ERatingDescriptorImage =
  (typeof ERatingDescriptorImage)[keyof typeof ERatingDescriptorImage];

export const ERecordingSessionChangeNotificationType = {
  k_ERecordingSessionChangeNotificationType_Started: 1,
  k_ERecordingSessionChangeNotificationType_Stopped: 2,
  k_ERecordingSessionChangeNotificationType_Deleted: 3,
  k_ERecordingSessionChangeNotificationType_Updated: 4,
} as const;

export type ERecordingSessionChangeNotificationType =
  (typeof ERecordingSessionChangeNotificationType)[keyof typeof ERecordingSessionChangeNotificationType];

export const ERemoteClientBroadcastMsg = {
  k_ERemoteClientBroadcastMsgDiscovery: 0,
  k_ERemoteClientBroadcastMsgStatus: 1,
  k_ERemoteClientBroadcastMsgOffline: 2,
  k_ERemoteDeviceAuthorizationRequest: 3,
  k_ERemoteDeviceAuthorizationResponse: 4,
  k_ERemoteDeviceStreamingRequest: 5,
  k_ERemoteDeviceStreamingResponse: 6,
  k_ERemoteDeviceProofRequest: 7,
  k_ERemoteDeviceProofResponse: 8,
  k_ERemoteDeviceAuthorizationCancelRequest: 9,
  k_ERemoteDeviceStreamingCancelRequest: 10,
  k_ERemoteClientBroadcastMsgClientIDDeconflict: 11,
  k_ERemoteDeviceStreamTransportSignal: 12,
  k_ERemoteDeviceStreamingProgress: 13,
  k_ERemoteDeviceAuthorizationConfirmed: 14,
  k_ERemoteClientBroadcastMsgPairingState: 15,
  k_ERemoteClientBroadcastMsgPairingExclusivity: 16,
} as const;

export type ERemoteClientBroadcastMsg =
  (typeof ERemoteClientBroadcastMsg)[keyof typeof ERemoteClientBroadcastMsg];

export const ERemoteClientPairWifiAPResult = {
  k_ERemoteClientPairWifiAPOK: 1,
  k_ERemoteClientPairWifiAPFail: 2,
  k_ERemoteClientPairWifiAPNetworkError: 3,
  k_ERemoteClientPairWifiAPUnauthorized: 4,
  k_ERemoteClientPairWifiAPNoDonglePresent: 5,
  k_ERemoteClientPairWifiAPTimeout: 6,
  k_ERemoteClientPairWifiAPCanceled: 7,
  k_ERemoteClientPairWifiAPProgress: 8,
  k_ERemoteClientPairWifiAPConnectFailed: 9,
  k_ERemoteClientPairWifiAPPINTimeout: 10,
} as const;

export type ERemoteClientPairWifiAPResult =
  (typeof ERemoteClientPairWifiAPResult)[keyof typeof ERemoteClientPairWifiAPResult];

export const ERemoteClientService = {
  k_ERemoteClientServiceNone: 0,
  k_ERemoteClientServiceRemoteControl: 1,
  k_ERemoteClientServiceGameStreaming: 2,
  k_ERemoteClientServiceSiteLicense: 4,
  k_ERemoteClientServiceContentCache: 8,
  k_ERemoteClientServiceContentServer: 16,
  k_ERemoteClientServiceManageDownloads: 32,
  k_ERemoteClientServiceRemoteInstallWithoutPin: 64,
  k_ERemoteClientServiceMultipleConnections: 128,
} as const;

export type ERemoteClientService = (typeof ERemoteClientService)[keyof typeof ERemoteClientService];

export const ERemoteDeviceAuthorizationResult = {
  k_ERemoteDeviceAuthorizationSuccess: 0,
  k_ERemoteDeviceAuthorizationDenied: 1,
  k_ERemoteDeviceAuthorizationNotLoggedIn: 2,
  k_ERemoteDeviceAuthorizationOffline: 3,
  k_ERemoteDeviceAuthorizationBusy: 4,
  k_ERemoteDeviceAuthorizationInProgress: 5,
  k_ERemoteDeviceAuthorizationTimedOut: 6,
  k_ERemoteDeviceAuthorizationFailed: 7,
  k_ERemoteDeviceAuthorizationCanceled: 8,
} as const;

export type ERemoteDeviceAuthorizationResult =
  (typeof ERemoteDeviceAuthorizationResult)[keyof typeof ERemoteDeviceAuthorizationResult];

export const ERemoteDeviceStreamingResult = {
  k_ERemoteDeviceStreamingSuccess: 0,
  k_ERemoteDeviceStreamingUnauthorized: 1,
  k_ERemoteDeviceStreamingScreenLocked: 2,
  k_ERemoteDeviceStreamingFailed: 3,
  k_ERemoteDeviceStreamingBusy: 4,
  k_ERemoteDeviceStreamingInProgress: 5,
  k_ERemoteDeviceStreamingCanceled: 6,
  k_ERemoteDeviceStreamingDriversNotInstalled: 7,
  k_ERemoteDeviceStreamingDisabled: 8,
  k_ERemoteDeviceStreamingBroadcastingActive: 9,
  k_ERemoteDeviceStreamingVRActive: 10,
  k_ERemoteDeviceStreamingPINRequired: 11,
  k_ERemoteDeviceStreamingTransportUnavailable: 12,
  k_ERemoteDeviceStreamingInvisible: 13,
  k_ERemoteDeviceStreamingGameLaunchFailed: 14,
  k_ERemoteDeviceStreamingSteamVRNotInstalled: 15,
} as const;

export type ERemoteDeviceStreamingResult =
  (typeof ERemoteDeviceStreamingResult)[keyof typeof ERemoteDeviceStreamingResult];

export const EResolutionAutomation = {
  k_EResolutionAutomation_Manual: 0,
  k_EResolutionAutomation_PartiallyAutomated: 1,
  k_EResolutionAutomation_FullyAutomated: 2,
  k_EResolutionAutomation_MAX: 3,
} as const;

export type EResolutionAutomation =
  (typeof EResolutionAutomation)[keyof typeof EResolutionAutomation];

export const EScreenshotCategory = {
  k_EScreenshotCategory_Invalid: 0,
  k_EScreenshotCategory_Gameplay: 1,
  k_EScreenshotCategory_GameMenu: 2,
  k_EScreenshotCategory_Cinematic: 3,
  k_EScreenshotCategory_ConceptArt: 4,
} as const;

export type EScreenshotCategory = (typeof EScreenshotCategory)[keyof typeof EScreenshotCategory];

export const ESDCardFormatStage = {
  k_ESDCardFormatStage_Invalid: 0,
  k_ESDCardFormatStage_Starting: 1,
  k_ESDCardFormatStage_Testing: 2,
  k_ESDCardFormatStage_Rescuing: 3,
  k_ESDCardFormatStage_Formatting: 4,
  k_ESDCardFormatStage_Finalizing: 5,
} as const;

export type ESDCardFormatStage = (typeof ESDCardFormatStage)[keyof typeof ESDCardFormatStage];

export const ESessionPersistence = {
  k_ESessionPersistence_Invalid: -1,
  k_ESessionPersistence_Ephemeral: 0,
  k_ESessionPersistence_Persistent: 1,
} as const;

export type ESessionPersistence = (typeof ESessionPersistence)[keyof typeof ESessionPersistence];

export const ESettingProfileMode = {
  k_ESettingProfileMode_None: 0,
  k_ESettingProfileMode_PerGame: 1,
  k_ESettingProfileMode_PerGamePerDisplay: 2,
  k_ESettingProfileMode_PerDisplay: 3,
} as const;

export type ESettingProfileMode = (typeof ESettingProfileMode)[keyof typeof ESettingProfileMode];

export const ESharedLibraryExcludeReason = {
  k_ESharedLibrary_Included: 0,
  k_ESharedLibrary_AppExcluded_ByPartner: 1,
  k_ESharedLibrary_LicenseExcluded: 2,
  k_ESharedLibrary_FreeGame: 3,
  k_ESharedLibrary_LicensePrivate: 4,
  k_ESharedLibrary_AppExcluded_WrongAppType: 6,
  k_ESharedLibrary_AppExcluded_NonrefundableDLC: 7,
  k_ESharedLibrary_AppExcluded_UnreleasedApp: 8,
  k_ESharedLibrary_AppExcluded_ParentAppExcluded: 9,
  k_ESharedLibrary_PackageExcluded_ByPartner: 10,
  k_ESharedLibrary_PackageExcluded_Special: 11,
  k_ESharedLibrary_PackageExcluded_Dev: 12,
  k_ESharedLibrary_PackageExcluded_FreeWeekend: 13,
  k_ESharedLibrary_PackageExcluded_Invalid: 15,
  k_ESharedLibrary_PackageExcluded_RecurringLicense: 16,
  k_ESharedLibrary_PackageExcluded_WrongLicenseType: 17,
  k_ESharedLibrary_PackageExcluded_MasterSub: 18,
  k_ESharedLibrary_PackageExcluded_NoShareableApps: 19,
  k_ESharedLibrary_LicenseExcluded_PaymentMasterSub: 20,
  k_ESharedLibrary_LicenseExcluded_PaymentFamilyGroup: 21,
  k_ESharedLibrary_LicenseExcluded_PaymentAuthorizedDevice: 22,
  k_ESharedLibrary_LicenseExcluded_PaymentAutoGrant: 23,
  k_ESharedLibrary_LicenseExcluded_FlagPending: 24,
  k_ESharedLibrary_LicenseExcluded_FlagPendingRefund: 25,
  k_ESharedLibrary_LicenseExcluded_FlagBorrowed: 26,
  k_ESharedLibrary_LicenseExcluded_FlagAutoGrant: 27,
  k_ESharedLibrary_LicenseExcluded_FlagTimedTrial: 28,
  k_ESharedLibrary_LicenseExcluded_FreeSub: 29,
  k_ESharedLibrary_LicenseExcluded_Inactive: 30,
} as const;

export type ESharedLibraryExcludeReason =
  (typeof ESharedLibraryExcludeReason)[keyof typeof ESharedLibraryExcludeReason];

export const ESLSHelper = {
  k_ESLSHelper_Invalid: 0,
  k_ESLSHelper_Minidump: 1,
  k_ESLSHelper_Kdump: 2,
  k_ESLSHelper_Journal: 3,
  k_ESLSHelper_Gpu: 4,
  k_ESLSHelper_SystemInfo: 5,
  k_ESLSHelper_Devcoredump: 6,
} as const;

export type ESLSHelper = (typeof ESLSHelper)[keyof typeof ESLSHelper];

export const ESpeakerConfiguration = {
  k_ESpeakerConfiguration_Other: 0,
  k_ESpeakerConfiguration_Stereo: 1,
  k_ESpeakerConfiguration_51: 2,
  k_ESpeakerConfiguration_71: 3,
  k_ESpeakerConfiguration_51_Ac3: 4,
} as const;

export type ESpeakerConfiguration =
  (typeof ESpeakerConfiguration)[keyof typeof ESpeakerConfiguration];

export const ESplitScalingFilter = {
  k_ESplitScalingFilter_Invalid: 0,
  k_ESplitScalingFilter_Linear: 1,
  k_ESplitScalingFilter_Nearest: 2,
  k_ESplitScalingFilter_Sharp: 3,
  k_ESplitScalingFilter_NIS_Deprecated: 4,
} as const;

export type ESplitScalingFilter = (typeof ESplitScalingFilter)[keyof typeof ESplitScalingFilter];

export const ESplitScalingScaler = {
  k_ESplitScalingScaler_Invalid: 0,
  k_ESplitScalingScaler_Auto: 1,
  k_ESplitScalingScaler_Integer: 2,
  k_ESplitScalingScaler_Fit: 3,
  k_ESplitScalingScaler_Fill: 4,
  k_ESplitScalingScaler_Stretch: 5,
} as const;

export type ESplitScalingScaler = (typeof ESplitScalingScaler)[keyof typeof ESplitScalingScaler];

export const ESteamDatagramMsgID = {
  k_ESteamDatagramMsg_Invalid: 0,
  k_ESteamDatagramMsg_RouterPingRequest: 1,
  k_ESteamDatagramMsg_RouterPingReply: 2,
  k_ESteamDatagramMsg_GameserverPingRequest: 3,
  k_ESteamDatagramMsg_GameserverSessionRequest: 5,
  k_ESteamDatagramMsg_GameserverSessionEstablished: 6,
  k_ESteamDatagramMsg_NoSession: 7,
  k_ESteamDatagramMsg_Diagnostic: 8,
  k_ESteamDatagramMsg_DataClientToRouter: 9,
  k_ESteamDatagramMsg_DataRouterToServer: 10,
  k_ESteamDatagramMsg_DataServerToRouter: 11,
  k_ESteamDatagramMsg_DataRouterToClient: 12,
  k_ESteamDatagramMsg_Stats: 13,
  k_ESteamDatagramMsg_ClientPingSampleRequest: 14,
  k_ESteamDatagramMsg_ClientPingSampleReply: 15,
  k_ESteamDatagramMsg_ClientToRouterSwitchedPrimary: 16,
  k_ESteamDatagramMsg_RelayHealth: 17,
  k_ESteamDatagramMsg_ConnectRequest: 18,
  k_ESteamDatagramMsg_ConnectOK: 19,
  k_ESteamDatagramMsg_ConnectionClosed: 20,
  k_ESteamDatagramMsg_NoConnection: 21,
  k_ESteamDatagramMsg_TicketDecryptRequest: 22,
  k_ESteamDatagramMsg_TicketDecryptReply: 23,
  k_ESteamDatagramMsg_P2PSessionRequest: 24,
  k_ESteamDatagramMsg_P2PSessionEstablished: 25,
  k_ESteamDatagramMsg_P2PStatsClient: 26,
  k_ESteamDatagramMsg_P2PStatsRelay: 27,
  k_ESteamDatagramMsg_P2PBadRoute: 28,
  k_ESteamDatagramMsg_GameserverPingReply: 29,
  k_ESteamDatagramMsg_LegacyGameserverRegistration: 30,
  k_ESteamDatagramMsg_SetSecondaryAddressRequest: 31,
  k_ESteamDatagramMsg_SetSecondaryAddressResult: 32,
  k_ESteamDatagramMsg_RelayToRelayPingRequest: 33,
  k_ESteamDatagramMsg_RelayToRelayPingReply: 34,
} as const;

export type ESteamDatagramMsgID = (typeof ESteamDatagramMsgID)[keyof typeof ESteamDatagramMsgID];

export const ESteamDeckCompatibilityCategory = {
  k_ESteamDeckCompatibilityCategory_Unknown: 0,
  k_ESteamDeckCompatibilityCategory_Unsupported: 1,
  k_ESteamDeckCompatibilityCategory_Playable: 2,
  k_ESteamDeckCompatibilityCategory_Verified: 3,
} as const;

export type ESteamDeckCompatibilityCategory =
  (typeof ESteamDeckCompatibilityCategory)[keyof typeof ESteamDeckCompatibilityCategory];

export const ESteamDeckCompatibilityFeedback = {
  k_ESteamDeckCompatibilityFeedback_Unset: 0,
  k_ESteamDeckCompatibilityFeedback_Agree: 1,
  k_ESteamDeckCompatibilityFeedback_Disagree: 2,
  k_ESteamDeckCompatibilityFeedback_Ignore: 3,
} as const;

export type ESteamDeckCompatibilityFeedback =
  (typeof ESteamDeckCompatibilityFeedback)[keyof typeof ESteamDeckCompatibilityFeedback];

export const ESteamDeckCompatibilityResultDisplayType = {
  k_ESteamDeckCompatibilityResultDisplayType_Invisible: 0,
  k_ESteamDeckCompatibilityResultDisplayType_Informational: 1,
  k_ESteamDeckCompatibilityResultDisplayType_Unsupported: 2,
  k_ESteamDeckCompatibilityResultDisplayType_Playable: 3,
  k_ESteamDeckCompatibilityResultDisplayType_Verified: 4,
} as const;

export type ESteamDeckCompatibilityResultDisplayType =
  (typeof ESteamDeckCompatibilityResultDisplayType)[keyof typeof ESteamDeckCompatibilityResultDisplayType];

export const ESteamDeckCompatibilityTestResult = {
  k_ESteamDeckCompatibilityTestResult_Invalid: 0,
  k_ESteamDeckCompatibilityTestResult_NotApplicable: 1,
  k_ESteamDeckCompatibilityTestResult_Pass: 2,
  k_ESteamDeckCompatibilityTestResult_Fail: 3,
  k_ESteamDeckCompatibilityTestResult_FailMinor: 4,
} as const;

export type ESteamDeckCompatibilityTestResult =
  (typeof ESteamDeckCompatibilityTestResult)[keyof typeof ESteamDeckCompatibilityTestResult];

export const ESteamDeckKeyboardLayout = {
  k_ESteamDeckKeyboardLayout_QWERTY: 0,
  k_ESteamDeckKeyboardLayout_Bulgarian: 1,
  k_ESteamDeckKeyboardLayout_Chinese_Simplified: 2,
  k_ESteamDeckKeyboardLayout_Chinese_Traditional: 3,
  k_ESteamDeckKeyboardLayout_Czech: 4,
  k_ESteamDeckKeyboardLayout_Danish: 5,
  k_ESteamDeckKeyboardLayout_Finnish: 6,
  k_ESteamDeckKeyboardLayout_French: 7,
  k_ESteamDeckKeyboardLayout_German: 8,
  k_ESteamDeckKeyboardLayout_Greek: 9,
  k_ESteamDeckKeyboardLayout_Hungarian: 10,
  k_ESteamDeckKeyboardLayout_Italian: 11,
  k_ESteamDeckKeyboardLayout_Japanese: 12,
  k_ESteamDeckKeyboardLayout_Korean: 13,
  k_ESteamDeckKeyboardLayout_Norwegian: 14,
  k_ESteamDeckKeyboardLayout_Polish: 15,
  k_ESteamDeckKeyboardLayout_Portuguese: 16,
  k_ESteamDeckKeyboardLayout_Romanian: 17,
  k_ESteamDeckKeyboardLayout_Russian: 18,
  k_ESteamDeckKeyboardLayout_Spanish: 19,
  k_ESteamDeckKeyboardLayout_Swedish: 20,
  k_ESteamDeckKeyboardLayout_Thai: 21,
  k_ESteamDeckKeyboardLayout_Turkish_F: 22,
  k_ESteamDeckKeyboardLayout_Turkish_Q: 23,
  k_ESteamDeckKeyboardLayout_Ukrainian: 24,
  k_ESteamDeckKeyboardLayout_Vietnamese: 25,
  k_ESteamDeckKeyboardLayout_QWERTY_International: 26,
  k_ESteamDeckKeyboardLayout_Dvorak: 27,
  k_ESteamDeckKeyboardLayout_Colemak: 28,
  k_ESteamDeckKeyboardLayout_Bulgarian_Phonetic_Traditional: 29,
  k_ESteamDeckKeyboardLayout_Bulgarian_Phonetic: 30,
  k_ESteamDeckKeyboardLayout_Chinese_Traditional_Bopomofo: 31,
  k_ESteamDeckKeyboardLayout_Chinese_Traditional_Cangjie: 32,
  k_ESteamDeckKeyboardLayout_Japanese_Kana: 33,
  k_ESteamDeckKeyboardLayout_Chinese_Traditional_Quick: 34,
  k_ESteamDeckKeyboardLayout_Indonesian: 35,
} as const;

export type ESteamDeckKeyboardLayout =
  (typeof ESteamDeckKeyboardLayout)[keyof typeof ESteamDeckKeyboardLayout];

export const ESteamNetworkingSocketsCipher = {
  k_ESteamNetworkingSocketsCipher_INVALID: 0,
  k_ESteamNetworkingSocketsCipher_NULL: 1,
  k_ESteamNetworkingSocketsCipher_AES_256_GCM: 2,
} as const;

export type ESteamNetworkingSocketsCipher =
  (typeof ESteamNetworkingSocketsCipher)[keyof typeof ESteamNetworkingSocketsCipher];

export const ESteamNetworkingUDPMsgID = {
  k_ESteamNetworkingUDPMsg_ChallengeRequest: 32,
  k_ESteamNetworkingUDPMsg_ChallengeReply: 33,
  k_ESteamNetworkingUDPMsg_ConnectRequest: 34,
  k_ESteamNetworkingUDPMsg_ConnectOK: 35,
  k_ESteamNetworkingUDPMsg_ConnectionClosed: 36,
  k_ESteamNetworkingUDPMsg_NoConnection: 37,
} as const;

export type ESteamNetworkingUDPMsgID =
  (typeof ESteamNetworkingUDPMsgID)[keyof typeof ESteamNetworkingUDPMsgID];

export const ESteamNotificationType = {
  k_ESteamNotificationType_Invalid: 0,
  k_ESteamNotificationType_Test: 1,
  k_ESteamNotificationType_Gift: 2,
  k_ESteamNotificationType_Comment: 3,
  k_ESteamNotificationType_Item: 4,
  k_ESteamNotificationType_FriendInvite: 5,
  k_ESteamNotificationType_MajorSale: 6,
  k_ESteamNotificationType_PreloadAvailable: 7,
  k_ESteamNotificationType_Wishlist: 8,
  k_ESteamNotificationType_TradeOffer: 9,
  k_ESteamNotificationType_General: 10,
  k_ESteamNotificationType_HelpRequest: 11,
  k_ESteamNotificationType_AsyncGame: 12,
  k_ESteamNotificationType_ChatMsg: 13,
  k_ESteamNotificationType_ModeratorMsg: 14,
  k_ESteamNotificationType_ParentalFeatureAccessRequest: 15,
  k_ESteamNotificationType_FamilyInvite: 16,
  k_ESteamNotificationType_FamilyPurchaseRequest: 17,
  k_ESteamNotificationType_ParentalPlaytimeRequest: 18,
  k_ESteamNotificationType_FamilyPurchaseRequestResponse: 19,
  k_ESteamNotificationType_ParentalFeatureAccessResponse: 20,
  k_ESteamNotificationType_ParentalPlaytimeResponse: 21,
  k_ESteamNotificationType_RequestedGameAdded: 22,
  k_ESteamNotificationType_SendToPhone: 23,
  k_ESteamNotificationType_ClipDownloaded: 24,
  k_ESteamNotificationType_2FAPrompt: 25,
  k_ESteamNotificationType_MobileConfirmation: 26,
  k_ESteamNotificationType_PartnerEvent: 27,
  k_ESteamNotificationType_PlaytestInvite: 28,
  k_ESteamNotificationType_TradeReversal: 29,
  k_ESteamNotificationType_ReportedContentAction: 30,
} as const;

export type ESteamNotificationType =
  (typeof ESteamNotificationType)[keyof typeof ESteamNotificationType];

export const ESteamOSCompatibilityCategory = {
  k_ESteamOSCompatibilityCategory_Unknown: 0,
  k_ESteamOSCompatibilityCategory_Unsupported: 1,
  k_ESteamOSCompatibilityCategory_Compatible: 2,
} as const;

export type ESteamOSCompatibilityCategory =
  (typeof ESteamOSCompatibilityCategory)[keyof typeof ESteamOSCompatibilityCategory];

export const ESteamOSCompatibilityResultDisplayType = {
  k_ESteamOSCompatibilityResultDisplayType_Invisible: 0,
  k_ESteamOSCompatibilityResultDisplayType_Informational: 1,
  k_ESteamOSCompatibilityResultDisplayType_Unsupported: 2,
  k_ESteamOSCompatibilityResultDisplayType_Compatible: 3,
} as const;

export type ESteamOSCompatibilityResultDisplayType =
  (typeof ESteamOSCompatibilityResultDisplayType)[keyof typeof ESteamOSCompatibilityResultDisplayType];

export const ESteamPipeOperationType = {
  k_ESteamPipeOperationType_Invalid: 0,
  k_ESteamPipeOperationType_DecryptCPU: 1,
  k_ESteamPipeOperationType_DiskRead: 2,
  k_ESteamPipeOperationType_DiskWrite: 3,
} as const;

export type ESteamPipeOperationType =
  (typeof ESteamPipeOperationType)[keyof typeof ESteamPipeOperationType];

export const ESteamPipeWorkType = {
  k_ESteamPipeClientWorkType_Invalid: 0,
  k_ESteamPipeClientWorkType_StageFromChunkStores: 1,
} as const;

export type ESteamPipeWorkType = (typeof ESteamPipeWorkType)[keyof typeof ESteamPipeWorkType];

export const ESteamReviewScore = {
  k_ESteamReviewScore_OverwhelminglyPositive: 9,
  k_ESteamReviewScore_VeryPositive: 8,
  k_ESteamReviewScore_Positive: 7,
  k_ESteamReviewScore_MostlyPositive: 6,
  k_ESteamReviewScore_Mixed: 5,
  k_ESteamReviewScore_MostlyNegative: 4,
  k_ESteamReviewScore_Negative: 3,
  k_ESteamReviewScore_VeryNegative: 2,
  k_ESteamReviewScore_OverwhelminglyNegative: 1,
  k_ESteamReviewScore_None: 0,
} as const;

export type ESteamReviewScore = (typeof ESteamReviewScore)[keyof typeof ESteamReviewScore];

export const ESteamTVContentTemplate = {
  k_ESteamTVContentTemplate_Invalid: 0,
  k_ESteamTVContentTemplate_Takeover: 1,
  k_ESteamTVContentTemplate_SingleGame: 2,
  k_ESteamTVContentTemplate_GameList: 3,
  k_ESteamTVContentTemplate_QuickExplore: 4,
  k_ESteamTVContentTemplate_ConveyorBelt: 5,
  k_ESteamTVContentTemplate_WatchParty: 6,
  k_ESteamTVContentTemplate_Developer: 7,
  k_ESteamTVContentTemplate_Event: 8,
} as const;

export type ESteamTVContentTemplate =
  (typeof ESteamTVContentTemplate)[keyof typeof ESteamTVContentTemplate];

export const EStorageBlockContentType = {
  k_EStorageBlockContentType_Invalid: 0,
  k_EStorageBlockContentType_Unknown: 1,
  k_EStorageBlockContentType_FileSystem: 2,
  k_EStorageBlockContentType_Crypto: 3,
  k_EStorageBlockContentType_Raid: 4,
} as const;

export type EStorageBlockContentType =
  (typeof EStorageBlockContentType)[keyof typeof EStorageBlockContentType];

export const EStorageBlockFileSystemType = {
  k_EStorageBlockFileSystemType_Invalid: 0,
  k_EStorageBlockFileSystemType_Unknown: 1,
  k_EStorageBlockFileSystemType_VFat: 2,
  k_EStorageBlockFileSystemType_Ext4: 3,
} as const;

export type EStorageBlockFileSystemType =
  (typeof EStorageBlockFileSystemType)[keyof typeof EStorageBlockFileSystemType];

export const EStorageDriveMediaType = {
  k_EStorageDriveMediaType_Invalid: 0,
  k_EStorageDriveMediaType_Unknown: 1,
  k_EStorageDriveMediaType_HDD: 2,
  k_EStorageDriveMediaType_SSD: 3,
  k_EStorageDriveMediaType_Removable: 4,
} as const;

export type EStorageDriveMediaType =
  (typeof EStorageDriveMediaType)[keyof typeof EStorageDriveMediaType];

export const EStorageFormatStage = {
  k_EStorageFormatStage_Invalid: 0,
  k_EStorageFormatStage_NotRunning: 1,
  k_EStorageFormatStage_Starting: 2,
  k_EStorageFormatStage_Testing: 3,
  k_EStorageFormatStage_Rescuing: 4,
  k_EStorageFormatStage_Formatting: 5,
  k_EStorageFormatStage_Finalizing: 6,
} as const;

export type EStorageFormatStage = (typeof EStorageFormatStage)[keyof typeof EStorageFormatStage];

export const EStoreAppDocumentType = {
  k_EStoreAppDocumentType_None: 0,
  k_EStoreAppDocumentType_Manual: 1,
  k_EStoreAppDocumentType_QuickRef: 2,
  k_EStoreAppDocumentType_Map: 3,
  k_EStoreAppDocumentType_GettingStarted: 4,
  k_EStoreAppDocumentType_ReadMe: 5,
  k_EStoreAppDocumentType_TechTree: 6,
  k_EStoreAppDocumentType_Keybindings: 7,
  k_EStoreAppDocumentType_Warranty: 8,
  k_EStoreAppDocumentType_MAX: 9,
} as const;

export type EStoreAppDocumentType =
  (typeof EStoreAppDocumentType)[keyof typeof EStoreAppDocumentType];

export const EStoreAppType = {
  k_EStoreAppType_Game: 0,
  k_EStoreAppType_Demo: 1,
  k_EStoreAppType_Mod: 2,
  k_EStoreAppType_Movie: 3,
  k_EStoreAppType_DLC: 4,
  k_EStoreAppType_Guide: 5,
  k_EStoreAppType_Software: 6,
  k_EStoreAppType_Video: 7,
  k_EStoreAppType_Series: 8,
  k_EStoreAppType_Episode: 9,
  k_EStoreAppType_Hardware: 10,
  k_EStoreAppType_Music: 11,
  k_EStoreAppType_Beta: 12,
  k_EStoreAppType_Tool: 13,
  k_EStoreAppType_Advertising: 14,
} as const;

export type EStoreAppType = (typeof EStoreAppType)[keyof typeof EStoreAppType];

export const EStoreBrowseFilterFailure = {
  k_EStoreBrowseFilterFailure_None: 0,
  k_EStoreBrowseFilterFailure_Redundant: 10,
  k_EStoreBrowseFilterFailure_NotPreferred: 20,
  k_EStoreBrowseFilterFailure_NotInterested: 30,
  k_EStoreBrowseFilterFailure_UnwantedContent: 40,
  k_EStoreBrowseFilterFailure_Unavailable: 50,
} as const;

export type EStoreBrowseFilterFailure =
  (typeof EStoreBrowseFilterFailure)[keyof typeof EStoreBrowseFilterFailure];

export const EStoreCategoryType = {
  k_EStoreCategoryType_Category: 0,
  k_EStoreCategoryType_SupportedPlayers: 1,
  k_EStoreCategoryType_Feature: 2,
  k_EStoreCategoryType_ControllerSupport: 3,
  k_EStoreCategoryType_CloudGaming: 4,
  k_EStoreCategoryType_MAX: 5,
} as const;

export type EStoreCategoryType = (typeof EStoreCategoryType)[keyof typeof EStoreCategoryType];

export const EStoreDiscoveryQueueType = {
  k_EStoreDiscoveryQueueTypeNew: 0,
  k_EStoreDiscoveryQueueTypeComingSoon: 1,
  k_EStoreDiscoveryQueueTypeRecommended: 2,
  k_EStoreDiscoveryQueueTypeEveryNewRelease: 3,
  k_EStoreDiscoveryQueueTypeMLRecommender: 5,
  k_EStoreDiscoveryQueueTypeWishlistOnSale: 6,
  k_EStoreDiscoveryQueueTypeDLC: 7,
  k_EStoreDiscoveryQueueTypeDLCOnSale: 8,
  k_EStoreDiscoveryQueueTypeRecommendedComingSoon: 9,
  k_EStoreDiscoveryQueueTypeRecommendedFree: 10,
  k_EStoreDiscoveryQueueTypeRecommendedOnSale: 11,
  k_EStoreDiscoveryQueueTypeRecommendedDemos: 12,
  k_EStoreDiscoveryQueueTypeDLCNewReleases: 13,
  k_EStoreDiscoveryQueueTypeDLCTopSellers: 14,
  k_EStoreDiscoveryQueueTypeDLCUpcoming: 15,
  k_EStoreDiscoveryQueueTypeMAX: 16,
} as const;

export type EStoreDiscoveryQueueType =
  (typeof EStoreDiscoveryQueueType)[keyof typeof EStoreDiscoveryQueueType];

export const EStoreItemType = {
  k_EStoreItemType_Invalid: -1,
  k_EStoreItemType_App: 0,
  k_EStoreItemType_Package: 1,
  k_EStoreItemType_Bundle: 2,
  k_EStoreItemType_Mtx: 3,
  k_EStoreItemType_Tag: 4,
  k_EStoreItemType_Creator: 5,
  k_EStoreItemType_HubCategory: 6,
  k_EStoreItemType_SalePage: 7,
} as const;

export type EStoreItemType = (typeof EStoreItemType)[keyof typeof EStoreItemType];

export const EStoreLinkType = {
  k_EStoreLinkType_None: 0,
  k_EStoreLinkType_YouTube: 1,
  k_EStoreLinkType_Facebook: 2,
  k_EStoreLinkType_Twitter: 3,
  k_EStoreLinkType_Twitch: 4,
  k_EStoreLinkType_Discord: 5,
  k_EStoreLinkType_QQ: 6,
  k_EStoreLinkType_VK: 7,
  k_EStoreLinkType_Bilibili: 8,
  k_EStoreLinkType_Weibo: 9,
  k_EStoreLinkType_Reddit: 10,
  k_EStoreLinkType_Instagram: 11,
  k_EStoreLinkType_Tumblr: 12,
  k_EStoreLinkType_Tieba: 13,
  k_EStoreLinkType_Tiktok: 14,
  k_EStoreLinkType_Telegram: 15,
  k_EStoreLinkType_LinkedIn: 16,
  k_EStoreLinkType_WeChat: 17,
  k_EStoreLinkType_QQLink: 18,
  k_EStoreLinkType_Douyin: 19,
  k_EStoreLinkType_Bluesky: 20,
  k_EStoreLinkType_Mastodon: 21,
  k_EStoreLinkType_Threads: 22,
  k_EStoreLinkType_QQChannel: 23,
  k_EStoreLinkType_RedNote: 24,
  k_EStoreLinkType_MAX: 25,
} as const;

export type EStoreLinkType = (typeof EStoreLinkType)[keyof typeof EStoreLinkType];

export const EStreamActivity = {
  k_EStreamActivityIdle: 1,
  k_EStreamActivityGame: 2,
  k_EStreamActivityDesktop: 3,
  k_EStreamActivitySecureDesktop: 4,
  k_EStreamActivityMusic: 5,
} as const;

export type EStreamActivity = (typeof EStreamActivity)[keyof typeof EStreamActivity];

export const EStreamAudioCodec = {
  k_EStreamAudioCodecNone: 0,
  k_EStreamAudioCodecRaw: 1,
  k_EStreamAudioCodecVorbis: 2,
  k_EStreamAudioCodecOpus: 3,
  k_EStreamAudioCodecMP3: 4,
  k_EStreamAudioCodecAAC: 5,
} as const;

export type EStreamAudioCodec = (typeof EStreamAudioCodec)[keyof typeof EStreamAudioCodec];

export const EStreamBitrate = {
  k_EStreamBitrateAutomatic: -1,
  k_EStreamBitrateUnlimited: 0,
} as const;

export type EStreamBitrate = (typeof EStreamBitrate)[keyof typeof EStreamBitrate];

export const EStreamChannel = {
  k_EStreamChannelInvalid: -1,
  k_EStreamChannelDiscovery: 0,
  k_EStreamChannelControl: 1,
  k_EStreamChannelStats: 2,
  k_EStreamChannelDataChannelStart: 3,
} as const;

export type EStreamChannel = (typeof EStreamChannel)[keyof typeof EStreamChannel];

export const EStreamColorspace = {
  k_EStreamColorspace_Unknown: 0,
  k_EStreamColorspace_BT601: 1,
  k_EStreamColorspace_BT601_Full: 2,
  k_EStreamColorspace_BT709: 3,
  k_EStreamColorspace_BT709_Full: 4,
  k_EStreamColorspace_HDR10: 5,
} as const;

export type EStreamColorspace = (typeof EStreamColorspace)[keyof typeof EStreamColorspace];

export const EStreamControllerConfigMsg = {
  k_EStreamControllerConfigMsg_RequestConfigsForApp: 0,
  k_EStreamControllerConfigMsg_ConfigResponse: 1,
  k_EStreamControllerConfigMsg_PersonalizationResponse: 2,
  k_EStreamControllerConfigMsg_ActiveConfigChange: 3,
  k_EStreamControllerConfigMsg_RequestActiveConfig: 4,
} as const;

export type EStreamControllerConfigMsg =
  (typeof EStreamControllerConfigMsg)[keyof typeof EStreamControllerConfigMsg];

export const EStreamControlMessage = {
  k_EStreamControlAuthenticationRequest: 1,
  k_EStreamControlAuthenticationResponse: 2,
  k_EStreamControlNegotiationInit: 3,
  k_EStreamControlNegotiationSetConfig: 4,
  k_EStreamControlNegotiationComplete: 5,
  k_EStreamControlClientHandshake: 6,
  k_EStreamControlServerHandshake: 7,
  k_EStreamControlStartNetworkTest: 8,
  k_EStreamControlKeepAlive: 9,
  k_EStreamControl_LAST_SETUP_MESSAGE: 15,
  k_EStreamControlStartAudioData: 50,
  k_EStreamControlStopAudioData: 51,
  k_EStreamControlStartVideoData: 52,
  k_EStreamControlStopVideoData: 53,
  k_EStreamControlInputMouseMotion: 54,
  k_EStreamControlInputMouseWheel: 55,
  k_EStreamControlInputMouseDown: 56,
  k_EStreamControlInputMouseUp: 57,
  k_EStreamControlInputKeyDown: 58,
  k_EStreamControlInputKeyUp: 59,
  k_EStreamControlInputGamepadAttached_OBSOLETE: 60,
  k_EStreamControlInputGamepadEvent_OBSOLETE: 61,
  k_EStreamControlInputGamepadDetached_OBSOLETE: 62,
  k_EStreamControlShowCursor: 63,
  k_EStreamControlHideCursor: 64,
  k_EStreamControlSetCursor: 65,
  k_EStreamControlGetCursorImage: 66,
  k_EStreamControlSetCursorImage: 67,
  k_EStreamControlDeleteCursor: 68,
  k_EStreamControlSetTargetFramerate: 69,
  k_EStreamControlInputLatencyTest_OBSOLETE: 70,
  k_EStreamControlGamepadRumble_OBSOLETE: 71,
  k_EStreamControlOverlayEnabled: 74,
  k_EStreamControlInputControllerAttached_OBSOLETE: 75,
  k_EStreamControlInputControllerState_OBSOLETE: 76,
  k_EStreamControlTriggerHapticPulse_OBSOLETE: 77,
  k_EStreamControlInputControllerDetached_OBSOLETE: 78,
  k_EStreamControlVideoDecoderInfo: 80,
  k_EStreamControlSetTitle: 81,
  k_EStreamControlSetIcon: 82,
  k_EStreamControlQuitRequest: 83,
  k_EStreamControlSetQoS: 87,
  k_EStreamControlInputControllerWirelessPresence_OBSOLETE: 88,
  k_EStreamControlSetGammaRamp: 89,
  k_EStreamControlVideoEncoderInfo: 90,
  k_EStreamControlInputControllerStateHID_OBSOLETE: 93,
  k_EStreamControlSetTargetBitrate: 94,
  k_EStreamControlSetControllerPairingEnabled_OBSOLETE: 95,
  k_EStreamControlSetControllerPairingResult_OBSOLETE: 96,
  k_EStreamControlTriggerControllerDisconnect_OBSOLETE: 97,
  k_EStreamControlSetActivity: 98,
  k_EStreamControlSetStreamingClientConfig: 99,
  k_EStreamControlSystemSuspend: 100,
  k_EStreamControlSetControllerSettings_OBSOLETE: 101,
  k_EStreamControlVirtualHereRequest: 102,
  k_EStreamControlVirtualHereReady: 103,
  k_EStreamControlVirtualHereShareDevice: 104,
  k_EStreamControlSetSpectatorMode: 105,
  k_EStreamControlRemoteHID: 106,
  k_EStreamControlStartMicrophoneData: 107,
  k_EStreamControlStopMicrophoneData: 108,
  k_EStreamControlInputText: 109,
  k_EStreamControlTouchConfigActive: 110,
  k_EStreamControlGetTouchConfigData: 111,
  k_EStreamControlSetTouchConfigData: 112,
  k_EStreamControlSaveTouchConfigLayout: 113,
  k_EStreamControlTouchActionSetActive: 114,
  k_EStreamControlGetTouchIconData: 115,
  k_EStreamControlSetTouchIconData: 116,
  k_EStreamControlInputTouchFingerDown: 117,
  k_EStreamControlInputTouchFingerMotion: 118,
  k_EStreamControlInputTouchFingerUp: 119,
  k_EStreamControlSetCaptureSize: 120,
  k_EStreamControlSetFlashState: 121,
  k_EStreamControlPause: 122,
  k_EStreamControlResume: 123,
  k_EStreamControlEnableHighResCapture: 124,
  k_EStreamControlDisableHighResCapture: 125,
  k_EStreamControlToggleMagnification: 126,
  k_EStreamControlSetCapslock: 127,
  k_EStreamControlSetKeymap: 128,
  k_EStreamControlStopRequest: 129,
  k_EStreamControlTouchActionSetLayerAdded: 130,
  k_EStreamControlTouchActionSetLayerRemoved: 131,
  k_EStreamControlRemotePlayTogetherGroupUpdate: 132,
  k_EStreamControlSetInputTemporarilyDisabled: 133,
  k_EStreamControlSetQualityOverride: 134,
  k_EStreamControlSetBitrateOverride: 135,
  k_EStreamControlShowOnScreenKeyboard: 136,
  k_EStreamControlControllerConfigMsg: 137,
  k_EStreamControlControllerPersonalizationUpdate: 138,
  k_EStreamControlEnableNeptuneData_OBSOLETE: 139,
  k_EStreamControlDisableNeptuneData_OBSOLETE: 140,
  k_EStreamControlStartNeptuneData_OBSOLETE: 141,
  k_EStreamControlStopNeptuneData_OBSOLETE: 142,
  k_EStreamControlPauseControllerInput: 143,
  k_EStreamControlResumeControllerInput: 144,
  k_EStreamControlVRConnectionReady: 145,
  k_EStreamControlSetCursorScale: 146,
  k_EStreamControlCaptureFailed: 147,
  k_EStreamControlVideoOverflow: 148,
  k_EStreamControlSetSupportedColorspaces: 149,
} as const;

export type EStreamControlMessage =
  (typeof EStreamControlMessage)[keyof typeof EStreamControlMessage];

export const EStreamDataMessage = {
  k_EStreamDataPacket: 1,
  k_EStreamDataLost: 2,
} as const;

export type EStreamDataMessage = (typeof EStreamDataMessage)[keyof typeof EStreamDataMessage];

export const EStreamDeviceFormFactor = {
  k_EStreamDeviceFormFactorUnknown: 0,
  k_EStreamDeviceFormFactorPhone: 1,
  k_EStreamDeviceFormFactorTablet: 2,
  k_EStreamDeviceFormFactorComputer: 3,
  k_EStreamDeviceFormFactorTV: 4,
  k_EStreamDeviceFormFactorVRHeadset: 5,
} as const;

export type EStreamDeviceFormFactor =
  (typeof EStreamDeviceFormFactor)[keyof typeof EStreamDeviceFormFactor];

export const EStreamDiscoveryMessage = {
  k_EStreamDiscoveryPingRequest: 1,
  k_EStreamDiscoveryPingResponse: 2,
} as const;

export type EStreamDiscoveryMessage =
  (typeof EStreamDiscoveryMessage)[keyof typeof EStreamDiscoveryMessage];

export const EStreamFrameEvent = {
  k_EStreamInputEventStart: 0,
  k_EStreamInputEventSend: 1,
  k_EStreamInputEventRecv: 2,
  k_EStreamInputEventQueued: 3,
  k_EStreamInputEventHandled: 4,
  k_EStreamFrameEventStart: 5,
  k_EStreamFrameEventCaptureBegin: 6,
  k_EStreamFrameEventCaptureEnd: 7,
  k_EStreamFrameEventConvertBegin: 8,
  k_EStreamFrameEventConvertEnd: 9,
  k_EStreamFrameEventEncodeBegin: 10,
  k_EStreamFrameEventEncodeEnd: 11,
  k_EStreamFrameEventSend: 12,
  k_EStreamFrameEventRecv: 13,
  k_EStreamFrameEventDecodeBegin: 14,
  k_EStreamFrameEventDecodeEnd: 15,
  k_EStreamFrameEventUploadBegin: 16,
  k_EStreamFrameEventUploadEnd: 17,
  k_EStreamFrameEventComplete: 18,
} as const;

export type EStreamFrameEvent = (typeof EStreamFrameEvent)[keyof typeof EStreamFrameEvent];

export const EStreamFramerateLimiter = {
  k_EStreamFramerateSlowCapture: 1,
  k_EStreamFramerateSlowConvert: 2,
  k_EStreamFramerateSlowEncode: 4,
  k_EStreamFramerateSlowNetwork: 8,
  k_EStreamFramerateSlowDecode: 16,
  k_EStreamFramerateSlowGame: 32,
  k_EStreamFramerateSlowDisplay: 64,
} as const;

export type EStreamFramerateLimiter =
  (typeof EStreamFramerateLimiter)[keyof typeof EStreamFramerateLimiter];

export const EStreamFrameResult = {
  k_EStreamFrameResultPending: 0,
  k_EStreamFrameResultDisplayed: 1,
  k_EStreamFrameResultDroppedNetworkSlow: 2,
  k_EStreamFrameResultDroppedNetworkLost: 3,
  k_EStreamFrameResultDroppedDecodeSlow: 4,
  k_EStreamFrameResultDroppedDecodeCorrupt: 5,
  k_EStreamFrameResultDroppedLate: 6,
  k_EStreamFrameResultDroppedReset: 7,
} as const;

export type EStreamFrameResult = (typeof EStreamFrameResult)[keyof typeof EStreamFrameResult];

export const EStreamHDRMode = {
  k_EStreamHDRModeAuto: 0,
  k_EStreamHDRModeOn: 1,
  k_EStreamHDRModeOff: 2,
} as const;

export type EStreamHDRMode = (typeof EStreamHDRMode)[keyof typeof EStreamHDRMode];

export const EStreamHostDisplaySetting = {
  k_EStreamHostDisplaySettingNone: 0,
  k_EStreamHostDisplaySettingClient: 1,
  k_EStreamHostDisplaySettingCustom: 2,
} as const;

export type EStreamHostDisplaySetting =
  (typeof EStreamHostDisplaySetting)[keyof typeof EStreamHostDisplaySetting];

export const EStreamHostPlayAudioPreference = {
  k_EStreamHostPlayAudioDefault: 0,
  k_EStreamHostPlayAudioAlways: 1,
} as const;

export type EStreamHostPlayAudioPreference =
  (typeof EStreamHostPlayAudioPreference)[keyof typeof EStreamHostPlayAudioPreference];

export const EStreamingDataType = {
  k_EStreamingAudioData: 0,
  k_EStreamingVideoData: 1,
  k_EStreamingMicrophoneData: 2,
  k_EStreamingNeptuneData_OBSOLETE: 3,
} as const;

export type EStreamingDataType = (typeof EStreamingDataType)[keyof typeof EStreamingDataType];

export const EStreamingDongleFixResult = {
  k_EStreamingDongleFixResultSuccess: 1,
  k_EStreamingDongleFixResultFailure: 2,
} as const;

export type EStreamingDongleFixResult =
  (typeof EStreamingDongleFixResult)[keyof typeof EStreamingDongleFixResult];

export const EStreamInterface = {
  k_EStreamInterfaceDefault: 0,
  k_EStreamInterfaceRecentGames: 1,
  k_EStreamInterfaceBigPicture: 2,
  k_EStreamInterfaceDesktop: 3,
  k_EStreamInterfaceSteamVR: 4,
} as const;

export type EStreamInterface = (typeof EStreamInterface)[keyof typeof EStreamInterface];

export const EStreamMouseButton = {
  k_EStreamMouseButtonLeft: 1,
  k_EStreamMouseButtonRight: 2,
  k_EStreamMouseButtonMiddle: 16,
  k_EStreamMouseButtonX1: 32,
  k_EStreamMouseButtonX2: 64,
  k_EStreamMouseButtonUnknown: 4096,
} as const;

export type EStreamMouseButton = (typeof EStreamMouseButton)[keyof typeof EStreamMouseButton];

export const EStreamMouseWheelDirection = {
  k_EStreamMouseWheelUp: 120,
  k_EStreamMouseWheelDown: -120,
  k_EStreamMouseWheelLeft: 3,
  k_EStreamMouseWheelRight: 4,
} as const;

export type EStreamMouseWheelDirection =
  (typeof EStreamMouseWheelDirection)[keyof typeof EStreamMouseWheelDirection];

export const EStreamP2PScope = {
  k_EStreamP2PScopeAutomatic: 0,
  k_EStreamP2PScopeDisabled: 1,
  k_EStreamP2PScopeOnlyMe: 2,
  k_EStreamP2PScopeFriends: 3,
  k_EStreamP2PScopeEveryone: 4,
} as const;

export type EStreamP2PScope = (typeof EStreamP2PScope)[keyof typeof EStreamP2PScope];

export const EStreamQualityPreference = {
  k_EStreamQualityAutomatic: -1,
  k_EStreamQualityFast: 1,
  k_EStreamQualityBalanced: 2,
  k_EStreamQualityBeautiful: 3,
} as const;

export type EStreamQualityPreference =
  (typeof EStreamQualityPreference)[keyof typeof EStreamQualityPreference];

export const EStreamStatsMessage = {
  k_EStreamStatsFrameEvents: 1,
  k_EStreamStatsDebugDump: 2,
  k_EStreamStatsLogMessage: 3,
  k_EStreamStatsLogUploadBegin: 4,
  k_EStreamStatsLogUploadData: 5,
  k_EStreamStatsLogUploadComplete: 6,
} as const;

export type EStreamStatsMessage = (typeof EStreamStatsMessage)[keyof typeof EStreamStatsMessage];

export const EStreamTransport = {
  k_EStreamTransportNone: 0,
  k_EStreamTransportUDP: 1,
  k_EStreamTransportUDPRelay_OBSOLETE: 2,
  k_EStreamTransportWebRTC_OBSOLETE: 3,
  k_EStreamTransportSDR: 4,
  k_EStreamTransportUDP_SNS: 5,
  k_EStreamTransportUDPRelay_SNS_OBSOLETE: 6,
} as const;

export type EStreamTransport = (typeof EStreamTransport)[keyof typeof EStreamTransport];

export const EStreamVersion = {
  k_EStreamVersionNone: 0,
  k_EStreamVersionCurrent: 1,
} as const;

export type EStreamVersion = (typeof EStreamVersion)[keyof typeof EStreamVersion];

export const EStreamVideoCodec = {
  k_EStreamVideoCodecNone: 0,
  k_EStreamVideoCodecRaw: 1,
  k_EStreamVideoCodecH264: 4,
  k_EStreamVideoCodecHEVC: 5,
  k_EStreamVideoCodecAV1: 8,
  k_EStreamVideoCodecPyrowave: 9,
} as const;

export type EStreamVideoCodec = (typeof EStreamVideoCodec)[keyof typeof EStreamVideoCodec];

export const ESystemAudioChannel = {
  k_SystemAudioChannel_Invalid: 0,
  k_SystemAudioChannel_Aggregated: 1,
  k_SystemAudioChannel_FrontLeft: 2,
  k_SystemAudioChannel_FrontRight: 3,
  k_SystemAudioChannel_LFE: 4,
  k_SystemAudioChannel_BackLeft: 5,
  k_SystemAudioChannel_BackRight: 6,
  k_SystemAudioChannel_FrontCenter: 7,
  k_SystemAudioChannel_Unknown: 8,
  k_SystemAudioChannel_Mono: 9,
} as const;

export type ESystemAudioChannel = (typeof ESystemAudioChannel)[keyof typeof ESystemAudioChannel];

export const ESystemAudioDirection = {
  k_SystemAudioDirection_Invalid: 0,
  k_SystemAudioDirection_Input: 1,
  k_SystemAudioDirection_Output: 2,
} as const;

export type ESystemAudioDirection =
  (typeof ESystemAudioDirection)[keyof typeof ESystemAudioDirection];

export const ESystemAudioPortDirection = {
  k_SystemAudioPortDirection_Invalid: 0,
  k_SystemAudioPortDirection_Input: 1,
  k_SystemAudioPortDirection_Output: 2,
} as const;

export type ESystemAudioPortDirection =
  (typeof ESystemAudioPortDirection)[keyof typeof ESystemAudioPortDirection];

export const ESystemAudioPortType = {
  k_SystemAudioPortType_Invalid: 0,
  k_SystemAudioPortType_Unknown: 1,
  k_SystemAudioPortType_Audio32f: 2,
  k_SystemAudioPortType_Midi8b: 3,
  k_SystemAudioPortType_Video32RGBA: 4,
} as const;

export type ESystemAudioPortType = (typeof ESystemAudioPortType)[keyof typeof ESystemAudioPortType];

export const ESystemDisplayCompatibilityMode = {
  k_ESystemDisplayCompatibilityMode_Invalid: 0,
  k_ESystemDisplayCompatibilityMode_None: 1,
  k_ESystemDisplayCompatibilityMode_MinimalBandwith: 2,
} as const;

export type ESystemDisplayCompatibilityMode =
  (typeof ESystemDisplayCompatibilityMode)[keyof typeof ESystemDisplayCompatibilityMode];

export const ESystemFanControlMode = {
  k_SystemFanControlMode_Invalid: 0,
  k_SystemFanControlMode_Disabled: 1,
  k_SystemFanControlMode_Default: 2,
} as const;

export type ESystemFanControlMode =
  (typeof ESystemFanControlMode)[keyof typeof ESystemFanControlMode];

export const ESystemPowerState = {
  k_ESystemPowerState_Invalid: 0,
  k_ESystemPowerState_Normal: 1,
  k_ESystemPowerState_LowPowerDownloads: 2,
  k_ESystemPowerState_Sleep: 3,
} as const;

export type ESystemPowerState = (typeof ESystemPowerState)[keyof typeof ESystemPowerState];

export const ESystemServiceState = {
  k_ESystemServiceState_Unavailable: 0,
  k_ESystemServiceState_Disabled: 1,
  k_ESystemServiceState_Enabled: 2,
} as const;

export type ESystemServiceState = (typeof ESystemServiceState)[keyof typeof ESystemServiceState];

export const ESystemUpdateNotificationType = {
  k_ESystemUpdateNotificationType_Invalid: 0,
  k_ESystemUpdateNotificationType_Available: 1,
  k_ESystemUpdateNotificationType_NeedsRestart: 2,
} as const;

export type ESystemUpdateNotificationType =
  (typeof ESystemUpdateNotificationType)[keyof typeof ESystemUpdateNotificationType];

export const ETextFilterSetting = {
  k_ETextFilterSettingSteamLabOptedOut: 0,
  k_ETextFilterSettingEnabled: 1,
  k_ETextFilterSettingEnabledAllowProfanity: 2,
  k_ETextFilterSettingDisabled: 3,
} as const;

export type ETextFilterSetting = (typeof ETextFilterSetting)[keyof typeof ETextFilterSetting];

export const EThumbnailFormat = {
  k_eJPEG: 1,
  k_eRGB: 2,
} as const;

export type EThumbnailFormat = (typeof EThumbnailFormat)[keyof typeof EThumbnailFormat];

export const EThumbnailTimePrecision = {
  k_ePrecise: 0,
  k_eLoose: 1,
} as const;

export type EThumbnailTimePrecision =
  (typeof EThumbnailTimePrecision)[keyof typeof EThumbnailTimePrecision];

export const ETimelineChangeNotificationType = {
  k_ETimelineChangeNotificationType_Started: 1,
  k_ETimelineChangeNotificationType_Stopped: 2,
  k_ETimelineChangeNotificationType_Deleted: 3,
  k_ETimelineChangeNotificationType_RecordingStarted: 4,
  k_ETimelineChangeNotificationType_RecordingStopped: 5,
  k_ETimelineChangeNotificationType_RecordingUpdated: 6,
} as const;

export type ETimelineChangeNotificationType =
  (typeof ETimelineChangeNotificationType)[keyof typeof ETimelineChangeNotificationType];

export const ETimelineEntryType = {
  k_ETimelineEntryType_Invalid: 0,
  k_ETimelineEntryType_GameMode: 1,
  k_ETimelineEntryType_Event: 2,
  k_ETimelineEntryType_StateDescription: 3,
  k_ETimelineEntryType_Achievement: 4,
  k_ETimelineEntryType_UserMarker: 5,
  k_ETimelineEntryType_Screenshot: 6,
  k_ETimelineEntryType_Error: 7,
  k_ETimelineEntryType_Tag: 8,
  k_ETimelineEntryType_GamePhase: 9,
} as const;

export type ETimelineEntryType = (typeof ETimelineEntryType)[keyof typeof ETimelineEntryType];

export const ETokenRenewalType = {
  k_ETokenRenewalType_None: 0,
  k_ETokenRenewalType_Allow: 1,
} as const;

export type ETokenRenewalType = (typeof ETokenRenewalType)[keyof typeof ETokenRenewalType];

export const ETouchGesture = {
  k_ETouchGestureNone: 0,
  k_ETouchGestureTouch: 1,
  k_ETouchGestureTap: 2,
  k_ETouchGestureDoubleTap: 3,
  k_ETouchGestureShortPress: 4,
  k_ETouchGestureLongPress: 5,
  k_ETouchGestureLongTap: 6,
  k_ETouchGestureTwoFingerTap: 7,
  k_ETouchGestureTapCancelled: 8,
  k_ETouchGesturePinchBegin: 9,
  k_ETouchGesturePinchUpdate: 10,
  k_ETouchGesturePinchEnd: 11,
  k_ETouchGestureFlingStart: 12,
  k_ETouchGestureFlingCancelled: 13,
} as const;

export type ETouchGesture = (typeof ETouchGesture)[keyof typeof ETouchGesture];

export const ETrailerCategory = {
  k_ETrailerCategory_Invalid: 0,
  k_ETrailerCategory_Gameplay: 1,
  k_ETrailerCategory_Teaser: 2,
  k_ETrailerCategory_Cinematic: 3,
  k_ETrailerCategory_Update: 4,
  k_ETrailerCategory_Accolades: 5,
  k_ETrailerCategory_Interview: 6,
} as const;

export type ETrailerCategory = (typeof ETrailerCategory)[keyof typeof ETrailerCategory];

export const ETritonConnectionType = {
  k_ETritonConnectionType_Unknown: 0,
  k_ETritonConnectionType_Puck: 1,
  k_ETritonConnectionType_Machine: 2,
  k_ETritonConnectionType_USB: 3,
  k_ETritonConnectionType_BT: 4,
} as const;

export type ETritonConnectionType =
  (typeof ETritonConnectionType)[keyof typeof ETritonConnectionType];

export const ETritonPairType = {
  k_ETritonPairType_None: 0,
  k_ETritonPairType_Wired: 1,
  k_ETritonPairType_Wireless: 2,
} as const;

export type ETritonPairType = (typeof ETritonPairType)[keyof typeof ETritonPairType];

export const ETwoFactorNextStep = {
  k_ETwoFactorNextStep_Invalid: 0,
  k_ETwoFactorNextStep_None: 1,
  k_ETwoFactorNextStep_EnterSMSCode: 2,
  k_ETwoFactorNextStep_EnterEmailCode: 3,
  k_ETwoFactorNextStep_ConfirmPhoneEmail: 4,
  k_ETwoFactorNextStep_Retry: 5,
  k_ETwoFactorNextStep_StartOver: 6,
  k_ETwoFactorNextStep_Blocked: 7,
} as const;

export type ETwoFactorNextStep = (typeof ETwoFactorNextStep)[keyof typeof ETwoFactorNextStep];

export const ETwoFactorStatusFieldFlag = {
  k_ETwoFactorStatusFieldFlag_None: 0,
  k_ETwoFactorStatusFieldFlag_LastUsage: 1,
} as const;

export type ETwoFactorStatusFieldFlag =
  (typeof ETwoFactorStatusFieldFlag)[keyof typeof ETwoFactorStatusFieldFlag];

export const ETwoFactorUsageType = {
  k_ETwoFactorUsageType_Unknown: 0,
  k_ETwoFactorUsageType_None: 1,
  k_ETwoFactorUsageType_MobileConfirmation: 2,
  k_ETwoFactorUsageType_Login: 3,
} as const;

export type ETwoFactorUsageType = (typeof ETwoFactorUsageType)[keyof typeof ETwoFactorUsageType];

export const EUpdaterState = {
  k_EUpdaterState_Invalid: 0,
  k_EUpdaterState_UpToDate: 2,
  k_EUpdaterState_Checking: 3,
  k_EUpdaterState_Available: 4,
  k_EUpdaterState_Applying: 5,
  k_EUpdaterState_ClientRestartPending: 6,
  k_EUpdaterState_SystemRestartPending: 7,
  k_EUpdaterState_RollBack: 8,
} as const;

export type EUpdaterState = (typeof EUpdaterState)[keyof typeof EUpdaterState];

export const EUpdaterType = {
  k_EUpdaterType_Invalid: 0,
  k_EUpdaterType_Client: 1,
  k_EUpdaterType_OS: 2,
  k_EUpdaterType_BIOS: 3,
  k_EUpdaterType_Aggregated: 4,
  k_EUpdaterType_Test1: 5,
  k_EUpdaterType_Test2: 6,
  k_EUpdaterType_Dummy: 7,
} as const;

export type EUpdaterType = (typeof EUpdaterType)[keyof typeof EUpdaterType];

export const EUserReviewScore = {
  k_EUserReviewScore_None: 0,
  k_EUserReviewScore_OverwhelminglyNegative: 1,
  k_EUserReviewScore_VeryNegative: 2,
  k_EUserReviewScore_Negative: 3,
  k_EUserReviewScore_MostlyNegative: 4,
  k_EUserReviewScore_Mixed: 5,
  k_EUserReviewScore_MostlyPositive: 6,
  k_EUserReviewScore_Positive: 7,
  k_EUserReviewScore_VeryPositive: 8,
  k_EUserReviewScore_OverwhelminglyPositive: 9,
} as const;

export type EUserReviewScore = (typeof EUserReviewScore)[keyof typeof EUserReviewScore];

export const EUserReviewScorePreference = {
  k_EUserReviewScorePreference_Unset: 0,
  k_EUserReviewScorePreference_IncludeAll: 1,
  k_EUserReviewScorePreference_ExcludeBombs: 2,
} as const;

export type EUserReviewScorePreference =
  (typeof EUserReviewScorePreference)[keyof typeof EUserReviewScorePreference];

export const EValveIndexComponent = {
  k_EValveIndexComponentUnknown: 0,
  k_EValveIndexComponentHMD: 1,
  k_EValveIndexComponentLeftKnuckle: 2,
  k_EValveIndexComponentRightKnuckle: 3,
  k_EValveIndexComponentSteamFrameHMD: 4,
  k_EValveIndexComponentSteamFrameLeftController: 5,
  k_EValveIndexComponentSteamFrameRightController: 6,
  k_EValveIndexComponentSteamFrameWirelessAdapter: 7,
} as const;

export type EValveIndexComponent = (typeof EValveIndexComponent)[keyof typeof EValveIndexComponent];

export const EVRLinkCaps = {
  k_EVRLinkCapsUnknown: 0,
  k_EVRLinkCapsAvailable: 1,
  k_EVRLinkCapsUnimplemented: 2,
  k_EVRLinkCapsMissingHardwareEncoding: 3,
} as const;

export type EVRLinkCaps = (typeof EVRLinkCaps)[keyof typeof EVRLinkCaps];

export const EWindowStackingOrder = {
  k_EWindowStackingOrder_Invalid: 0,
  k_EWindowStackingOrder_Top: 1,
  k_EWindowStackingOrder_Bottom: 2,
} as const;

export type EWindowStackingOrder = (typeof EWindowStackingOrder)[keyof typeof EWindowStackingOrder];

export const EWindowsUpdateInstallationImpact = {
  k_EWindowsUpdateInstallationImpact_Unknown: -1,
  k_EWindowsUpdateInstallationImpact_Normal: 0,
  k_EWindowsUpdateInstallationImpact_Minor: 1,
  k_EWindowsUpdateInstallationImpact_ExclusiveHandling: 2,
} as const;

export type EWindowsUpdateInstallationImpact =
  (typeof EWindowsUpdateInstallationImpact)[keyof typeof EWindowsUpdateInstallationImpact];

export const EWindowsUpdateOperationResult = {
  k_EWindowsUpdateOperationResult_Unknown: -1,
  k_EWindowsUpdateOperationResult_NotStarted: 0,
  k_EWindowsUpdateOperationResult_InProgress: 1,
  k_EWindowsUpdateOperationResult_Succeeded: 2,
  k_EWindowsUpdateOperationResult_SucceededWithErrors: 3,
  k_EWindowsUpdateOperationResult_Failed: 4,
  k_EWindowsUpdateOperationResult_Aborted: 5,
} as const;

export type EWindowsUpdateOperationResult =
  (typeof EWindowsUpdateOperationResult)[keyof typeof EWindowsUpdateOperationResult];

export const EWindowsUpdateRebootBehavior = {
  k_EWindowsUpdateRebootBehavior_Unknown: -1,
  k_EWindowsUpdateRebootBehavior_NeverNeedsReboot: 0,
  k_EWindowsUpdateRebootBehavior_AlwaysNeedsReboot: 1,
  k_EWindowsUpdateRebootBehavior_MightNeedReboot: 2,
} as const;

export type EWindowsUpdateRebootBehavior =
  (typeof EWindowsUpdateRebootBehavior)[keyof typeof EWindowsUpdateRebootBehavior];

export const PartnerEventNotificationType = {
  k_EEventStart: 0,
  k_EEventBroadcastStart: 1,
  k_EEventMatchStart: 2,
  k_EEventPartnerMaxType: 3,
} as const;

export type PartnerEventNotificationType =
  (typeof PartnerEventNotificationType)[keyof typeof PartnerEventNotificationType];

export const steamEnums = {
  EAccessibilityContrastMode,
  EAchievementProgressType,
  EACState,
  EAgencyRating,
  EAgreementType,
  EAppCloudStatus,
  EAppContentDetectionType,
  EAppControllerSupportLevel,
  EAppGamepadGyroTrackpadSupportLevel,
  EAppHDRSupport,
  EAppRatingSource,
  EAppReportType,
  EAppTestType,
  EAssetPropertyType,
  EAsyncGameSessionUserState,
  EAsyncGameSessionUserVisibility,
  EAudioFormat,
  EAuthenticationType,
  EAuthSessionGuardType,
  EAuthSessionSecurityHistory,
  EAuthTokenAppType,
  EAuthTokenPlatformType,
  EAuthTokenRevokeAction,
  EAuthTokenState,
  EBanContentCheckResult,
  EBatteryState,
  EBluetoothAudioPreference,
  EBluetoothDeviceType,
  EBroadcastChatPermission,
  EBroadcastEncoderSetting,
  EBroadcastImageType,
  EBroadcastPermission,
  EBroadcastWatchLocation,
  EBrowserFeatureStatus,
  EBrowserGPUStatus,
  ECaptureFailedReason,
  EChatRoomGroupRank,
  EChatRoomJoinState,
  EChatRoomMemberStateChange,
  EChatRoomMessageReactionType,
  EChatRoomNotice,
  EChatRoomNotificationLevel,
  EChatRoomServerMessage,
  EChatSessionNotice,
  EChildProcessQueryCommand,
  EChildProcessQueryExitCode,
  EClanImageFileType,
  EClanImageGroup,
  EClientExecutionSite,
  EClientNotificationType,
  EClientPersonaStateFlag,
  EClientSettingStore,
  ECLientTaskListType,
  EClipRangeMethod,
  EClipShareMethod,
  ECloudGamingPlatform,
  ECloudPendingRemoteOperation,
  ECloudStoragePersistState,
  ECodecUsagePlatform,
  ECodecUsageReason,
  EColorGamutLabelSet,
  ECommentDeleteReason,
  ECommentReportAction,
  ECommentThreadType,
  ECommunityItemClass,
  ECompromiseDetectionType,
  EContentCheckProvider,
  EContentDeltaChunkDataLocation,
  EContentDescriptorID,
  EContentHubDiscountFilterType,
  EContentModerationSanction,
  EContentModeratorLevel,
  EContentReportReason,
  EContentReportResolution,
  EContentReportSubjectAction,
  EContentReportSubjectType,
  EControlledLegalCategoryStatus,
  EControllerElementType,
  ECPUGovernor,
  EDiskSpaceType,
  EDisplayManagerRGBRange,
  EDisplayPowerState,
  EDisplayStatus,
  EDisplayStyle,
  EDLCHighlightReason,
  EEnhancedMarketAppearanceStatus,
  EExportCodec,
  EExternalSaleEventType,
  EFamilyGroupChangeLogType,
  EFamilyGroupRole,
  EFamilyGroupsTwoFactorMethod,
  EForumType,
  EFrameAccumulatedStat,
  EFrameRateReportEnabled,
  EGameFrameRateReportingPreference,
  EGameRecordingErrorType,
  EGameRecordingType,
  EGamescopeBlurMode,
  EGameSearchAction,
  EGameSearchResult,
  EGetChannelsAlgorithm,
  EGetGamesAlgorithm,
  EGpuDriverId,
  EGPUPerformanceLevel,
  EGraphicsPerfOverlayLevel,
  EGRAudio,
  EGRExportLimitType,
  EGRMode,
  EHardwareCompatibilityFeedbackDetails,
  EHardwareUpdateDeviceType,
  EHardwareUpdatePriority,
  EHDRToneMapOperator,
  EHDRVisualization,
  EHIDDeviceDisconnectMethod,
  EHIDDeviceLocation,
  EInputMode,
  EInteractiveElement,
  EJSRegisterMethodType,
  EKeyEscrowUsage,
  ELEDManagerMode,
  ELobbyStatus,
  ELogFileType,
  EMarketingMessageAssociationType,
  EMarketingMessageClickLocation,
  EMarketingMessageLookupType,
  EMarketingMessageTemplateType,
  EMarketingMessageType,
  EMarketingMessageVisibility,
  EMessageReactionType,
  EMMSLobbyStatus,
  EMouseMode,
  EMsg,
  EMsgClanAccountFlags,
  ENewSteamAnnouncementState,
  ENotificationSetting,
  EOSBranch,
  EOverlayToggleBarLocation,
  EPartnerEventDisplayLocation,
  EPartnerLinkTrackingBackfillSource,
  EPersonaStateFlag,
  EPhaseResultType,
  EPlaytestStatus,
  EPressOutletAction,
  EPressOutletMemberPendingState,
  EProfileCustomizationStyle,
  EProfileCustomizationType,
  EProtoAppType,
  EProtoClanEventType,
  EProtoExecutionSite,
  EProtoServiceType,
  EProvideDeckFeedbackPreference,
  EPublishedFileForSaleStatus,
  EPublishedFileInappropriateProvider,
  EPublishedFileInappropriateResult,
  EPublishedFileQueryType,
  EPublishedFileRevision,
  EPublishedFileStorageSystem,
  EPurchaseRequestAction,
  EQueryCache,
  EQueryFilesSearchTextTarget,
  EQueryFilesSpecialFilter,
  ERatingAgency,
  ERatingDescriptorImage,
  ERecordingSessionChangeNotificationType,
  ERemoteClientBroadcastMsg,
  ERemoteClientPairWifiAPResult,
  ERemoteClientService,
  ERemoteDeviceAuthorizationResult,
  ERemoteDeviceStreamingResult,
  EResolutionAutomation,
  EScreenshotCategory,
  ESDCardFormatStage,
  ESessionPersistence,
  ESettingProfileMode,
  ESharedLibraryExcludeReason,
  ESLSHelper,
  ESpeakerConfiguration,
  ESplitScalingFilter,
  ESplitScalingScaler,
  ESteamDatagramMsgID,
  ESteamDeckCompatibilityCategory,
  ESteamDeckCompatibilityFeedback,
  ESteamDeckCompatibilityResultDisplayType,
  ESteamDeckCompatibilityTestResult,
  ESteamDeckKeyboardLayout,
  ESteamNetworkingSocketsCipher,
  ESteamNetworkingUDPMsgID,
  ESteamNotificationType,
  ESteamOSCompatibilityCategory,
  ESteamOSCompatibilityResultDisplayType,
  ESteamPipeOperationType,
  ESteamPipeWorkType,
  ESteamReviewScore,
  ESteamTVContentTemplate,
  EStorageBlockContentType,
  EStorageBlockFileSystemType,
  EStorageDriveMediaType,
  EStorageFormatStage,
  EStoreAppDocumentType,
  EStoreAppType,
  EStoreBrowseFilterFailure,
  EStoreCategoryType,
  EStoreDiscoveryQueueType,
  EStoreItemType,
  EStoreLinkType,
  EStreamActivity,
  EStreamAudioCodec,
  EStreamBitrate,
  EStreamChannel,
  EStreamColorspace,
  EStreamControllerConfigMsg,
  EStreamControlMessage,
  EStreamDataMessage,
  EStreamDeviceFormFactor,
  EStreamDiscoveryMessage,
  EStreamFrameEvent,
  EStreamFramerateLimiter,
  EStreamFrameResult,
  EStreamHDRMode,
  EStreamHostDisplaySetting,
  EStreamHostPlayAudioPreference,
  EStreamingDataType,
  EStreamingDongleFixResult,
  EStreamInterface,
  EStreamMouseButton,
  EStreamMouseWheelDirection,
  EStreamP2PScope,
  EStreamQualityPreference,
  EStreamStatsMessage,
  EStreamTransport,
  EStreamVersion,
  EStreamVideoCodec,
  ESystemAudioChannel,
  ESystemAudioDirection,
  ESystemAudioPortDirection,
  ESystemAudioPortType,
  ESystemDisplayCompatibilityMode,
  ESystemFanControlMode,
  ESystemPowerState,
  ESystemServiceState,
  ESystemUpdateNotificationType,
  ETextFilterSetting,
  EThumbnailFormat,
  EThumbnailTimePrecision,
  ETimelineChangeNotificationType,
  ETimelineEntryType,
  ETokenRenewalType,
  ETouchGesture,
  ETrailerCategory,
  ETritonConnectionType,
  ETritonPairType,
  ETwoFactorNextStep,
  ETwoFactorStatusFieldFlag,
  ETwoFactorUsageType,
  EUpdaterState,
  EUpdaterType,
  EUserReviewScore,
  EUserReviewScorePreference,
  EValveIndexComponent,
  EVRLinkCaps,
  EWindowStackingOrder,
  EWindowsUpdateInstallationImpact,
  EWindowsUpdateOperationResult,
  EWindowsUpdateRebootBehavior,
  PartnerEventNotificationType,
} as const;
