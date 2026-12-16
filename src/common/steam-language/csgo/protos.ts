/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

import type * as Enums from "./enums";

export interface AccountActivity {
  activity?: number;
  mode?: number;
  map?: number;
  matchid?: bigint;
}

export interface C2S_CONNECT_Message {
  host_version?: number;
  auth_protocol?: number;
  challenge_number?: number;
  reservation_cookie?: bigint;
  low_violence?: boolean;
  encrypted_password?: Buffer;
  splitplayers?: CCLCMsg_SplitPlayerConnect[];
  auth_steam?: Buffer;
  challenge_context?: string;
  localhost_same_process_check?: C2S_CONNECT_SameProcessCheck;
}

export interface C2S_CONNECT_SameProcessCheck {
  localhost_process_id?: bigint;
  key?: bigint;
}

export interface C2S_CONNECTION_Message {
  addon_name?: string;
  localhost_same_process_check?: C2S_CONNECT_SameProcessCheck;
}

export interface CAttribute_String {
  value?: string;
}

export interface CBaseUserCmdExecutionNotes {
  ignored_reason?: string;
}

export interface CBaseUserCmdPB {
  legacy_command_number?: number;
  client_tick?: number;
  prediction_offset_ticks_x256?: number;
  buttons_pb?: CInButtonStatePB;
  viewangles?: CMsgQAngle;
  forwardmove?: number;
  leftmove?: number;
  upmove?: number;
  impulse?: number;
  weaponselect?: number;
  random_seed?: number;
  mousedx?: number;
  mousedy?: number;
  pawn_entity_handle?: number;
  subtick_moves?: CSubtickMoveStep[];
  move_crc?: Buffer;
  consumed_server_angle_changes?: number;
  cmd_flags?: number;
  execution_notes?: CBaseUserCmdExecutionNotes;
}

export interface CBidirMsg_PredictionEvent {
  event_id?: number;
  event_data?: Buffer;
  sync_type?: number;
  sync_val_uint32?: number;
}

export namespace CBidirMsg_PredictionEvent {
  export const ESyncType = {
    ST_Tick: 0,
    ST_UserCmdNum: 1,
  } as const;

  export type ESyncType = (typeof ESyncType)[keyof typeof ESyncType];
}

export interface CBidirMsg_RebroadcastGameEvent {
  posttoserver?: boolean;
  buftype?: number;
  clientbitcount?: number;
  receivingclients?: bigint;
}

export interface CBidirMsg_RebroadcastSource {
  eventsource?: number;
}

export interface CChinaAgreementSessions_StartAgreementSessionInGame_Request {
  appid?: number;
  steamid?: bigint;
  client_ipaddress?: string;
}

export interface CChinaAgreementSessions_StartAgreementSessionInGame_Response {
  agreement_url?: string;
}

export interface CCLCMsg_BaselineAck {
  baseline_tick?: number;
  baseline_nr?: number;
}

export interface CCLCMsg_ClientInfo {
  send_table_crc?: number;
  server_count?: number;
  is_hltv?: boolean;
  friends_id?: number;
  friends_name?: string;
}

export interface CCLCMsg_CmdKeyValues {
  data?: Buffer;
}

export interface CCLCMsg_Diagnostic {
  system_specs?: CMsgSource2SystemSpecs;
  vprof_report?: CMsgSource2VProfLiteReport;
  downstream_flow?: CMsgSource2NetworkFlowQuality;
  upstream_flow?: CMsgSource2NetworkFlowQuality;
  perf_samples?: CMsgSource2PerfIntervalSample[];
}

export interface CCLCMsg_HltvFixupOperatorTick {
  tick?: number;
  props_data?: Buffer;
  origin?: CMsgVector;
  eye_angles?: CMsgQAngle;
  observer_mode?: number;
  cameraman_scoreboard?: boolean;
  observer_target?: number;
  view_offset?: CMsgVector;
}

export interface CCLCMsg_HltvReplay {
  request?: number;
  slowdown_length?: number;
  slowdown_rate?: number;
  primary_target?: number;
  event_time?: number;
}

export interface CCLCMsg_ListenEvents {
  event_mask?: number[];
}

export interface CCLCMsg_LoadingProgress {
  progress?: number;
}

export interface CCLCMsg_Move {
  data?: Buffer;
  last_command_number?: number;
}

export interface CCLCMsg_RconServerDetails {
  token?: Buffer;
}

export interface CCLCMsg_RequestPause {
  pause_type?: Enums.RequestPause_t;
  pause_group?: number;
}

export interface CCLCMsg_RespondCvarValue {
  cookie?: number;
  status_code?: number;
  name?: string;
  value?: string;
}

export interface CCLCMsg_ServerStatus {
  simplified?: boolean;
}

export interface CCLCMsg_SplitPlayerConnect {
  playername?: string;
}

export interface CCLCMsg_SplitPlayerDisconnect {
  slot?: number;
}

export interface CCLCMsg_VoiceData {
  audio?: CMsgVoiceAudio;
  xuid?: bigint;
  tick?: number;
}

export interface CClientHeaderOverwatchEvidence {
  accountid?: number;
  caseid?: bigint;
}

export interface CClientMsg_ClientUIEvent {
  event?: Enums.EClientUIEvent;
  ent_ehandle?: number;
  client_ehandle?: number;
  data1?: string;
  data2?: string;
}

export interface CClientMsg_CustomGameEvent {
  event_name?: string;
  data?: Buffer;
}

export interface CClientMsg_CustomGameEventBounce {
  event_name?: string;
  data?: Buffer;
  player_slot?: number;
}

export interface CClientMsg_DevPaletteVisibilityChangedEvent {
  visible?: boolean;
}

export interface CClientMsg_RotateAnchor {
  angle?: number;
}

export interface CClientMsg_WorldUIControllerHasPanelChangedEvent {
  has_panel?: boolean;
  client_ehandle?: number;
  literal_hand_type?: number;
}

export interface CCloud_Delete_Request {
  filename?: string;
  appid?: number;
}

export type CCloud_Delete_Response = Record<string, never>;

export interface CCloud_EnumerateUserFiles_Request {
  appid?: number;
  extended_details?: boolean;
  count?: number;
  start_index?: number;
}

export interface CCloud_EnumerateUserFiles_Response {
  files?: CCloud_UserFile[];
  total_files?: number;
}

export interface CCloud_GetFileDetails_Request {
  ugcid?: bigint;
  appid?: number;
}

export interface CCloud_GetFileDetails_Response {
  details?: CCloud_UserFile;
}

export interface CCloud_GetUploadServerInfo_Request {
  appid?: number;
}

export interface CCloud_GetUploadServerInfo_Response {
  server_url?: string;
}

export interface CCloud_UserFile {
  appid?: number;
  ugcid?: bigint;
  filename?: string;
  timestamp?: bigint;
  file_size?: number;
  url?: string;
  steamid_creator?: bigint;
}

export interface CCommunity_GamePersonalDataCategoryInfo {
  type?: string;
  localization_token?: string;
  template_file?: string;
}

export interface CCommunity_GetGamePersonalDataCategories_Request {
  appid?: number;
}

export interface CCommunity_GetGamePersonalDataCategories_Response {
  categories?: CCommunity_GamePersonalDataCategoryInfo[];
  app_assets_basename?: string;
}

export interface CCommunity_GetGamePersonalDataEntries_Request {
  appid?: number;
  steamid?: bigint;
  type?: string;
  continue_token?: string;
}

export interface CCommunity_GetGamePersonalDataEntries_Response {
  gceresult?: number;
  entries?: string[];
  continue_token?: string;
  continue_text?: string;
}

export interface CCommunity_TerminateGamePersonalDataEntries_Request {
  appid?: number;
  steamid?: bigint;
}

export interface CCommunity_TerminateGamePersonalDataEntries_Response {
  gceresult?: number;
}

export interface CCSPredictionEvent_DamageTag {
  flinch_mod_small?: number;
  flinch_mod_large?: number;
  friendly_fire_damage_reduction_ratio?: number;
}

export interface CCSPredictionEvent_PlayerTeleport {
  relative?: boolean;
  origin?: CMsgVector;
  angles?: CMsgQAngle;
  velocity?: CMsgVector;
}

export interface CCSUsrMsg_AchievementEvent {
  achievement?: number;
  count?: number;
  user_id?: number;
}

export interface CCSUsrMsg_AdjustMoney {
  amount?: number;
}

export interface CCSUsrMsg_AmmoDenied {
  ammoidx?: number;
}

export interface CCSUsrMsg_BarTime {
  time?: string;
}

export interface CCSUsrMsg_CallVoteFailed {
  reason?: number;
  time?: number;
}

export interface CCSUsrMsg_ClientInfo {
  dummy?: number;
}

export interface CCSUsrMsg_CloseCaption {
  hash?: number;
  duration?: number;
  from_player?: boolean;
  cctoken?: string;
}

export interface CCSUsrMsg_CloseCaptionDirect {
  hash?: number;
  duration?: number;
  from_player?: boolean;
}

export interface CCSUsrMsg_CounterStrafe {
  press_to_release_ns?: number;
  total_keys_down?: number;
}

export interface CCSUsrMsg_CurrentRoundOdds {
  odds?: number;
}

export interface CCSUsrMsg_CurrentTimescale {
  cur_timescale?: number;
}

export interface CCSUsrMsg_CustomHudClicked {
  custom_hud_layout?: number;
  button_id?: string;
}

export interface CCSUsrMsg_Damage {
  amount?: number;
  inflictor_world_pos?: CMsgVector;
  victim_entindex?: number;
}

export interface CCSUsrMsg_DamagePrediction {
  command_num?: number;
  pellet_idx?: number;
  victim_slot?: number;
  victim_starting_health?: number;
  victim_damage?: number;
  shoot_pos?: CMsgVector;
  shoot_dir?: CMsgQAngle;
  aim_punch?: CMsgQAngle;
}

export interface CCSUsrMsg_DeepStats {
  stats?: CMsgGCCStrike15_ClientDeepStats;
}

export interface CCSUsrMsg_DesiredTimescale {
  desired_timescale?: number;
  duration_realtime_sec?: number;
  interpolator_type?: number;
  start_blend_time?: number;
}

export interface CCSUsrMsg_DisconnectToLobby {
  dummy?: number;
}

export interface CCSUsrMsg_EndOfMatchAllPlayersData {
  allplayerdata?: CCSUsrMsg_EndOfMatchAllPlayersData.PlayerData[];
  scene?: number;
}

export namespace CCSUsrMsg_EndOfMatchAllPlayersData {
  export interface Accolade {
    eaccolade?: number;
    value?: number;
    position?: number;
  }

  export interface PlayerData {
    slot?: number;
    xuid?: bigint;
    name?: string;
    teamnumber?: number;
    nomination?: CCSUsrMsg_EndOfMatchAllPlayersData.Accolade;
    items?: CEconItemPreviewDataBlock[];
    playercolor?: number;
    isbot?: boolean;
  }
}

export interface CCSUsrMsg_EntityOutlineHighlight {
  entidx?: number;
  removehighlight?: boolean;
}

export interface CCSUsrMsg_Fade {
  duration?: number;
  hold_time?: number;
  flags?: number;
  clr?: CMsgRGBA;
}

export interface CCSUsrMsg_GameTitle {
  dummy?: number;
}

export interface CCSUsrMsg_Geiger {
  range?: number;
}

export interface CCSUsrMsg_HintText {
  message?: string;
}

export interface CCSUsrMsg_HudMsg {
  channel?: number;
  pos?: CMsgVector2D;
  clr1?: CMsgRGBA;
  clr2?: CMsgRGBA;
  effect?: number;
  fade_in_time?: number;
  fade_out_time?: number;
  hold_time?: number;
  fx_time?: number;
  text?: string;
}

export interface CCSUsrMsg_HudText {
  text?: string;
}

export interface CCSUsrMsg_ItemDrop {
  itemid?: bigint;
  death?: boolean;
}

export interface CCSUsrMsg_ItemPickup {
  item?: string;
}

export interface CCSUsrMsg_KeyHintText {
  messages?: string[];
}

export interface CCSUsrMsg_KillCam {
  obs_mode?: number;
  first_target?: number;
  second_target?: number;
}

export interface CCSUsrMsg_MarkAchievement {
  achievement?: string;
}

export interface CCSUsrMsg_MatchEndConditions {
  fraglimit?: number;
  mp_maxrounds?: number;
  mp_winlimit?: number;
  mp_timelimit?: number;
}

export interface CCSUsrMsg_MatchStatsUpdate {
  update?: string;
}

export interface CCSUsrMsg_PlayerDecalDigitalSignature {
  data?: PlayerDecalDigitalSignature;
}

export interface CCSUsrMsg_PlayerStatsUpdate {
  version?: number;
  stats?: CCSUsrMsg_PlayerStatsUpdate.Stat[];
  ehandle?: number;
  crc?: number;
}

export namespace CCSUsrMsg_PlayerStatsUpdate {
  export interface Stat {
    idx?: number;
    delta?: number;
  }
}

export interface CCSUsrMsg_PostRoundDamageReport {
  other_xuid?: bigint;
  given_kill_type?: number;
  given_health_removed?: number;
  given_num_hits?: number;
  taken_kill_type?: number;
  taken_health_removed?: number;
  taken_num_hits?: number;
}

export interface CCSUsrMsg_ProcessSpottedEntityUpdate {
  new_update?: boolean;
  entity_updates?: CCSUsrMsg_ProcessSpottedEntityUpdate.SpottedEntityUpdate[];
}

export namespace CCSUsrMsg_ProcessSpottedEntityUpdate {
  export interface SpottedEntityUpdate {
    entity_idx?: number;
    class_id?: number;
    origin_x?: number;
    origin_y?: number;
    origin_z?: number;
    angle_y?: number;
    defuser?: boolean;
    player_has_defuser?: boolean;
    player_has_c4?: boolean;
  }
}

export interface CCSUsrMsg_QuestProgress {
  quest_id?: number;
  normal_points?: number;
  bonus_points?: number;
  is_event_quest?: boolean;
}

export interface CCSUsrMsg_RadioText {
  msg_dst?: number;
  client?: number;
  msg_name?: string;
  params?: string[];
}

export interface CCSUsrMsg_RawAudio {
  pitch?: number;
  entidx?: number;
  duration?: number;
  voice_filename?: string;
}

export interface CCSUsrMsg_RecurringMissionSchema {
  period?: number;
  mission_schema?: Buffer;
}

export interface CCSUsrMsg_ReloadEffect {
  entidx?: number;
  actanim?: number;
  origin_x?: number;
  origin_y?: number;
  origin_z?: number;
}

export interface CCSUsrMsg_ReportHit {
  pos_x?: number;
  pos_y?: number;
  timestamp?: number;
  pos_z?: number;
}

export interface CCSUsrMsg_RequestState {
  dummy?: number;
}

export interface CCSUsrMsg_ResetHud {
  reset?: boolean;
}

export interface CCSUsrMsg_RoundBackupFilenames {
  count?: number;
  index?: number;
  filename?: string;
  nicename?: string;
}

export interface CCSUsrMsg_RoundEndReportData {
  init_conditions?: CCSUsrMsg_RoundEndReportData.InitialConditions;
  all_rer_event_data?: CCSUsrMsg_RoundEndReportData.RerEvent[];
}

export namespace CCSUsrMsg_RoundEndReportData {
  export interface RerEvent {
    timestamp?: number;
    terrorist_odds?: number;
    ct_alive?: number;
    t_alive?: number;
    victim_data?: CCSUsrMsg_RoundEndReportData.RerEvent.Victim;
    objective_data?: CCSUsrMsg_RoundEndReportData.RerEvent.Objective;
    all_damage_data?: CCSUsrMsg_RoundEndReportData.RerEvent.Damage[];
  }

  export namespace RerEvent {
    export interface Victim {
      team_number?: number;
      playerslot?: number;
      xuid?: bigint;
      color?: number;
      is_bot?: boolean;
      is_dead?: boolean;
    }

    export interface Objective {
      type?: number;
    }

    export interface Damage {
      other_playerslot?: number;
      other_xuid?: bigint;
      health_removed?: number;
      num_hits?: number;
      return_health_removed?: number;
      return_num_hits?: number;
    }
  }

  export interface InitialConditions {
    ct_equip_value?: number;
    t_equip_value?: number;
    terrorist_odds?: number;
  }
}

export interface CCSUsrMsg_Rumble {
  index?: number;
  data?: number;
  flags?: number;
}

export interface CCSUsrMsg_ScoreLeaderboardData {
  data?: ScoreLeaderboardData;
}

export interface CCSUsrMsg_SendAudio {
  radio_sound?: string;
}

export interface CCSUsrMsg_SendLastKillerDamageToClient {
  num_hits_given?: number;
  damage_given?: number;
  num_hits_taken?: number;
  damage_taken?: number;
  actual_damage_given?: number;
  actual_damage_taken?: number;
}

export interface CCSUsrMsg_SendPlayerItemDrops {
  entity_updates?: CEconItemPreviewDataBlock[];
}

export interface CCSUsrMsg_SendPlayerItemFound {
  iteminfo?: CEconItemPreviewDataBlock;
  playerslot?: number;
}

export interface CCSUsrMsg_SendPlayerLoadout {
  loadout?: CCSUsrMsg_SendPlayerLoadout.LoadoutItem[];
  playerslot?: number;
}

export namespace CCSUsrMsg_SendPlayerLoadout {
  export interface LoadoutItem {
    econ_item?: CEconItemPreviewDataBlock;
    team?: number;
    slot?: number;
  }
}

export interface CCSUsrMsg_ServerRankRevealAll {
  seconds_till_shutdown?: number;
  reservation?: CMsgGCCStrike15_v2_MatchmakingGC2ServerReserve;
}

export interface CCSUsrMsg_ServerRankUpdate {
  rank_update?: CCSUsrMsg_ServerRankUpdate.RankUpdate[];
}

export namespace CCSUsrMsg_ServerRankUpdate {
  export interface RankUpdate {
    account_id?: number;
    rank_old?: number;
    rank_new?: number;
    num_wins?: number;
    rank_change?: number;
    rank_type_id?: number;
  }
}

export interface CCSUsrMsg_Shake {
  command?: number;
  local_amplitude?: number;
  frequency?: number;
  duration?: number;
}

export interface CCSUsrMsg_ShootInfo {
  frame_number?: number;
  hitbox_transforms?: CMsgTransform[];
  shoot_pos?: CMsgVector;
  shoot_dir?: CMsgQAngle;
}

export interface CCSUsrMsg_ShowMenu {
  bits_valid_slots?: number;
  display_time?: number;
  menu_string?: string;
}

export interface CCSUsrMsg_SSUI {
  show?: boolean;
  start_time?: number;
  end_time?: number;
}

export interface CCSUsrMsg_StopSpectatorMode {
  dummy?: number;
}

export interface CCSUsrMsg_SurvivalStats {
  xuid?: bigint;
  facts?: CCSUsrMsg_SurvivalStats.Fact[];
  users?: CCSUsrMsg_SurvivalStats.Placement[];
  damages?: CCSUsrMsg_SurvivalStats.Damage[];
  ticknumber?: number;
}

export namespace CCSUsrMsg_SurvivalStats {
  export interface Fact {
    type?: number;
    display?: number;
    value?: number;
    interestingness?: number;
  }

  export interface Placement {
    xuid?: bigint;
    teamnumber?: number;
    placement?: number;
  }

  export interface Damage {
    xuid?: bigint;
    to?: number;
    to_hits?: number;
    from?: number;
    from_hits?: number;
  }
}

export interface CCSUsrMsg_Train {
  train?: number;
}

export interface CCSUsrMsg_UpdateScreenHealthBar {
  entidx?: number;
  healthratio_old?: number;
  healthratio_new?: number;
  style?: number;
}

export interface CCSUsrMsg_VGUIMenu {
  name?: string;
  show?: boolean;
  keys?: CCSUsrMsg_VGUIMenu.Keys[];
}

export namespace CCSUsrMsg_VGUIMenu {
  export interface Keys {
    name?: string;
    value?: string;
  }
}

export interface CCSUsrMsg_VoiceMask {
  player_masks?: CCSUsrMsg_VoiceMask.PlayerMask[];
  player_mod_enable?: boolean;
}

export namespace CCSUsrMsg_VoiceMask {
  export interface PlayerMask {
    game_rules_mask?: number;
    ban_masks?: number;
  }
}

export interface CCSUsrMsg_VoteFailed {
  team?: number;
  reason?: number;
}

export interface CCSUsrMsg_VotePass {
  team?: number;
  vote_type?: number;
  disp_str?: string;
  details_str?: string;
}

export interface CCSUsrMsg_VoteSetup {
  potential_issues?: string[];
}

export interface CCSUsrMsg_VoteStart {
  team?: number;
  player_slot?: number;
  vote_type?: number;
  disp_str?: string;
  details_str?: string;
  other_team_str?: string;
  is_yes_no_vote?: boolean;
  player_slot_target?: number;
}

export interface CCSUsrMsg_WeaponMagDrop {
  entidx?: number;
  secondary_data?: number;
  server_event?: boolean;
}

export interface CCSUsrMsg_WeaponSound {
  entidx?: number;
  origin_x?: number;
  origin_y?: number;
  origin_z?: number;
  sound?: string;
  game_timestamp?: number;
  source_soundscapeid?: number;
}

export interface CCSUsrMsg_XpUpdate {
  data?: CMsgGCCstrike15_v2_GC2ServerNotifyXPRewarded;
}

export interface CCSUsrMsg_XRankGet {
  mode_idx?: number;
  controller?: number;
}

export interface CCSUsrMsg_XRankUpd {
  mode_idx?: number;
  controller?: number;
  ranking?: number;
}

export interface CCSUsrMsgPreMatchSayText {
  account_id?: number;
  text?: string;
  all_chat?: boolean;
}

export interface CDataGCCStrike15_v2_MatchInfo {
  matchid?: bigint;
  matchtime?: number;
  watchablematchinfo?: WatchableMatchInfo;
  roundstats_legacy?: CMsgGCCStrike15_v2_MatchmakingServerRoundStats;
  roundstatsall?: CMsgGCCStrike15_v2_MatchmakingServerRoundStats[];
}

export interface CDataGCCStrike15_v2_TournamentGroup {
  groupid?: number;
  name?: string;
  desc?: string;
  picks__deprecated?: number;
  teams?: CDataGCCStrike15_v2_TournamentGroupTeam[];
  stage_ids?: number[];
  picklockuntiltime?: number;
  pickableteams?: number;
  points_per_pick?: number;
  picks?: CDataGCCStrike15_v2_TournamentGroup.Picks[];
}

export namespace CDataGCCStrike15_v2_TournamentGroup {
  export interface Picks {
    pickids?: number[];
  }
}

export interface CDataGCCStrike15_v2_TournamentGroupTeam {
  team_id?: number;
  score?: number;
  correctpick?: boolean;
}

export interface CDataGCCStrike15_v2_TournamentInfo {
  sections?: CDataGCCStrike15_v2_TournamentSection[];
  tournament_event?: TournamentEvent;
  tournament_teams?: TournamentTeam[];
}

export interface CDataGCCStrike15_v2_TournamentMatchDraft {
  event_id?: number;
  event_stage_id?: number;
  team_id_0?: number;
  team_id_1?: number;
  maps_count?: number;
  maps_current?: number;
  team_id_start?: number;
  team_id_veto1?: number;
  team_id_pickn?: number;
  drafts?: CDataGCCStrike15_v2_TournamentMatchDraft.Entry[];
  vote_mapid_0?: number[];
  vote_mapid_1?: number[];
  vote_mapid_2?: number[];
  vote_mapid_3?: number[];
  vote_mapid_4?: number[];
  vote_mapid_5?: number[];
  vote_starting_side?: number[];
  vote_phase?: number;
  vote_phase_start?: number;
  vote_phase_length?: number;
}

export namespace CDataGCCStrike15_v2_TournamentMatchDraft {
  export interface Entry {
    mapid?: number;
    team_id_ct?: number;
  }
}

export interface CDataGCCStrike15_v2_TournamentSection {
  sectionid?: number;
  name?: string;
  desc?: string;
  groups?: CDataGCCStrike15_v2_TournamentGroup[];
}

export interface CDemoAnimationData {
  entity_id?: number;
  start_tick?: number;
  end_tick?: number;
  data?: Buffer;
  data_checksum?: bigint;
}

export interface CDemoAnimationHeader {
  entity_id?: number;
  tick?: number;
  data?: Buffer;
}

export interface CDemoClassInfo {
  classes?: CDemoClassInfo.class_t[];
}

export namespace CDemoClassInfo {
  export interface class_t {
    class_id?: number;
    network_name?: string;
    table_name?: string;
  }
}

export interface CDemoConsoleCmd {
  cmdstring?: string;
}

export interface CDemoCustomData {
  callback_index?: number;
  data?: Buffer;
}

export interface CDemoCustomDataCallbacks {
  save_id?: string[];
}

export interface CDemoFileHeader {
  demo_file_stamp: string;
  patch_version?: number;
  server_name?: string;
  client_name?: string;
  map_name?: string;
  game_directory?: string;
  fullpackets_version?: number;
  allow_clientside_entities?: boolean;
  allow_clientside_particles?: boolean;
  addons?: string;
  demo_version_name?: string;
  demo_version_guid?: string;
  build_num?: number;
  game?: string;
  server_start_tick?: number;
}

export interface CDemoFileInfo {
  playback_time?: number;
  playback_ticks?: number;
  playback_frames?: number;
  game_info?: CGameInfo;
}

export interface CDemoFullPacket {
  string_table?: CDemoStringTables;
  packet?: CDemoPacket;
}

export interface CDemoPacket {
  data?: Buffer;
}

export interface CDemoRecovery {
  initial_spawn_group?: CDemoRecovery.DemoInitialSpawnGroupEntry;
  spawn_group_message?: Buffer;
}

export namespace CDemoRecovery {
  export interface DemoInitialSpawnGroupEntry {
    spawngrouphandle?: number;
    was_created?: boolean;
  }
}

export interface CDemoSaveGame {
  data?: Buffer;
  steam_id?: bigint;
  signature?: bigint;
  version?: number;
}

export interface CDemoSendTables {
  data?: Buffer;
}

export interface CDemoSpawnGroups {
  msgs?: Buffer[];
}

export interface CDemoSpawnGroupsHLTVBroadcast {
  data?: Buffer;
}

export type CDemoStop = Record<string, never>;

export interface CDemoStringTables {
  tables?: CDemoStringTables.table_t[];
}

export namespace CDemoStringTables {
  export interface items_t {
    str?: string;
    data?: Buffer;
  }

  export interface table_t {
    table_name?: string;
    items?: CDemoStringTables.items_t[];
    items_clientside?: CDemoStringTables.items_t[];
    table_flags?: number;
  }
}

export type CDemoSyncTick = Record<string, never>;

export interface CDemoUserCmd {
  cmd_number?: number;
  data?: Buffer;
}

export interface CEconItemPreviewDataBlock {
  accountid?: number;
  itemid?: bigint;
  defindex?: number;
  paintindex?: number;
  rarity?: number;
  quality?: number;
  paintwear?: number;
  paintseed?: number;
  killeaterscoretype?: number;
  killeatervalue?: number;
  customnames?: string[];
  stickers?: CEconItemPreviewDataBlock.Sticker[];
  inventory?: number;
  origin?: number;
  questid?: number;
  dropreason?: number;
  musicindex?: number;
  entindex?: number;
  petindex?: number;
  keychains?: CEconItemPreviewDataBlock.Sticker[];
  style?: number;
  variations?: CEconItemPreviewDataBlock.Sticker[];
  upgrade_level?: number;
  pet_food_expiration_date?: number;
  blobdata?: Buffer;
}

export namespace CEconItemPreviewDataBlock {
  export interface Sticker {
    slot?: number;
    sticker_id?: number;
    wear?: number;
    scale?: number;
    rotation?: number;
    tint_id?: number;
    offset_x?: number;
    offset_y?: number;
    offset_z?: number;
    pattern?: number;
    highlight_reel?: number;
    wrapped_sticker?: number;
  }
}

export interface CEngineGotvSyncPacket {
  match_id?: bigint;
  instance_id?: number;
  signupfragment?: number;
  currentfragment?: number;
  tickrate?: number;
  tick?: number;
  rtdelay?: number;
  rcvage?: number;
  keyframe_interval?: number;
  cdndelay?: number;
}

export interface CEntityMessageDoSpark {
  origin?: CMsgVector;
  entityindex?: number;
  radius?: number;
  color?: number;
  beams?: number;
  thick?: number;
  duration?: number;
  entity_msg?: CEntityMsg;
}

export interface CEntityMessageFixAngle {
  relative?: boolean;
  angle?: CMsgQAngle;
  entity_msg?: CEntityMsg;
}

export interface CEntityMessagePlayJingle {
  entity_msg?: CEntityMsg;
}

export interface CEntityMessagePropagateForce {
  impulse?: CMsgVector;
  entity_msg?: CEntityMsg;
}

export interface CEntityMessageScreenOverlay {
  start_effect?: boolean;
  entity_msg?: CEntityMsg;
}

export interface CEntityMsg {
  target_entity?: number;
}

export interface CGameInfo {
  dota?: CGameInfo.CDotaGameInfo;
  cs?: CGameInfo.CCSGameInfo;
}

export namespace CGameInfo {
  export interface CDotaGameInfo {
    match_id?: bigint;
    game_mode?: number;
    game_winner?: number;
    player_info?: CGameInfo.CDotaGameInfo.CPlayerInfo[];
    leagueid?: number;
    picks_bans?: CGameInfo.CDotaGameInfo.CHeroSelectEvent[];
    radiant_team_id?: number;
    dire_team_id?: number;
    radiant_team_tag?: string;
    dire_team_tag?: string;
    end_time?: number;
  }

  export namespace CDotaGameInfo {
    export interface CPlayerInfo {
      hero_name?: string;
      player_name?: string;
      is_fake_client?: boolean;
      steamid?: bigint;
      game_team?: number;
    }

    export interface CHeroSelectEvent {
      is_pick?: boolean;
      team?: number;
      hero_id?: number;
    }
  }

  export interface CCSGameInfo {
    round_start_ticks?: number[];
  }
}

export interface CGameNetworkingUI_AppSummary {
  appid?: number;
  ip_was_shared_with_friend?: boolean;
  ip_was_shared_with_nonfriend?: boolean;
  active_connections?: number;
  main_cxn?: CGameNetworkingUI_ConnectionSummary;
}

export interface CGameNetworkingUI_ConnectionState {
  connection_key?: string;
  appid?: number;
  connection_id_local?: number;
  identity_local?: string;
  identity_remote?: string;
  connection_state?: number;
  start_time?: number;
  close_time?: number;
  close_reason?: number;
  close_message?: string;
  status_loc_token?: string;
  transport_kind?: number;
  sdrpopid_local?: string;
  sdrpopid_remote?: string;
  address_remote?: string;
  p2p_routing?: CMsgSteamDatagramP2PRoutingSummary;
  ping_interior?: number;
  ping_remote_front?: number;
  ping_default_internet_route?: number;
  e2e_quality_local?: CMsgSteamDatagramConnectionQuality;
  e2e_quality_remote?: CMsgSteamDatagramConnectionQuality;
  e2e_quality_remote_instantaneous_time?: bigint;
  e2e_quality_remote_lifetime_time?: bigint;
  front_quality_local?: CMsgSteamDatagramConnectionQuality;
  front_quality_remote?: CMsgSteamDatagramConnectionQuality;
  front_quality_remote_instantaneous_time?: bigint;
  front_quality_remote_lifetime_time?: bigint;
}

export interface CGameNetworkingUI_ConnectionSummary {
  transport_kind?: number;
  connection_state?: number;
  sdrpop_local?: string;
  sdrpop_remote?: string;
  ping_ms?: number;
  packet_loss?: number;
  ping_default_internet_route?: number;
  ip_was_shared?: boolean;
}

export type CGameNetworkingUI_GlobalState = Record<string, never>;

export interface CGameNetworkingUI_Message {
  connection_state?: CGameNetworkingUI_ConnectionState[];
}

export interface CGameServers_AggregationQuery_Request {
  filter?: string;
  group_fields?: string[];
}

export interface CGameServers_AggregationQuery_Response {
  groups?: CGameServers_AggregationQuery_Response.Group[];
}

export namespace CGameServers_AggregationQuery_Response {
  export interface Group {
    group_values?: string[];
    servers_empty?: number;
    servers_full?: number;
    servers_total?: number;
    players_humans?: number;
    players_bots?: number;
    player_capacity?: number;
  }
}

export interface CGCStorePurchaseInit_LineItem {
  item_def_id?: number;
  quantity?: number;
  cost_in_local_currency?: bigint;
  purchase_type?: number;
  supplemental_data?: bigint;
}

export interface CGCToGCMsgMasterAck {
  dir_index?: number;
  gc_type?: number;
}

export interface CGCToGCMsgMasterAck_Response {
  eresult?: number;
}

export type CGCToGCMsgMasterStartupComplete = Record<string, never>;

export interface CGCToGCMsgRouted {
  msg_type?: number;
  sender_id?: bigint;
  net_message?: Buffer;
  ip?: number;
}

export interface CGCToGCMsgRoutedReply {
  msg_type?: number;
  net_message?: Buffer;
}

export interface CHelpRequestLogs_UploadUserApplicationLog_Request {
  appid?: number;
  log_type?: string;
  version_string?: string;
  log_contents?: string;
}

export interface CHelpRequestLogs_UploadUserApplicationLog_Response {
  id?: bigint;
}

export interface CInButtonStatePB {
  buttonstate1?: bigint;
  buttonstate2?: bigint;
  buttonstate3?: bigint;
}

export interface CMsg_CVars {
  cvars?: CMsg_CVars.CVar[];
}

export namespace CMsg_CVars {
  export interface CVar {
    name?: string;
    value?: string;
  }
}

export interface CMsgAccountDetails {
  valid?: boolean;
  account_name?: string;
  public_profile?: boolean;
  public_inventory?: boolean;
  vac_banned?: boolean;
  cyber_cafe?: boolean;
  school_account?: boolean;
  free_trial_account?: boolean;
  subscribed?: boolean;
  low_violence?: boolean;
  limited?: boolean;
  trusted?: boolean;
  package?: number;
  time_cached?: number;
  account_locked?: boolean;
  community_banned?: boolean;
  trade_banned?: boolean;
  eligible_for_community_market?: boolean;
}

export interface CMsgAcknowledgeRentalExpiration {
  crate_item_id?: bigint;
}

export interface CMsgAckPetEvent {
  pet_item_id?: bigint;
}

export interface CMsgAdjustEquipSlot {
  class_id?: number;
  slot_id?: number;
  item_id?: bigint;
}

export interface CMsgAdjustEquipSlots {
  slots?: CMsgAdjustEquipSlot[];
  change_num?: number;
}

export interface CMsgApplyStatTrakSwap {
  tool_item_id?: bigint;
  item_1_item_id?: bigint;
  item_2_item_id?: bigint;
}

export interface CMsgApplySticker {
  sticker_item_id?: bigint;
  item_item_id?: bigint;
  sticker_slot?: number;
  baseitem_defidx?: number;
  sticker_wear?: number;
  sticker_rotation?: number;
  sticker_scale?: number;
  sticker_offset_x?: number;
  sticker_offset_y?: number;
  sticker_offset_z?: number;
  sticker_wear_target?: number;
}

export interface CMsgCasketItem {
  casket_item_id?: bigint;
  item_item_id?: bigint;
}

export interface CMsgClearDecalsForEntityEvent {
  flagstoclear?: number;
  entityhandle?: number;
}

export interface CMsgClearEntityDecalsEvent {
  flagstoclear?: number;
}

export interface CMsgClearWorldDecalsEvent {
  flagstoclear?: number;
}

export interface CMsgClientHello {
  version?: number;
  socache_have_versions?: CMsgSOCacheHaveVersion[];
  client_session_need?: number;
  client_launcher?: number;
  partner_srcid?: number;
  partner_accountid?: number;
  partner_accountflags?: number;
  partner_accountbalance?: number;
  steam_launcher?: number;
}

export interface CMsgClientWelcome {
  version?: number;
  game_data?: Buffer;
  outofdate_subscribed_caches?: CMsgSOCacheSubscribed[];
  uptodate_subscribed_caches?: CMsgSOCacheSubscriptionCheck[];
  location?: CMsgClientWelcome.Location;
  game_data2?: Buffer;
  rtime32_gc_welcome_timestamp?: number;
  currency?: number;
  balance?: number;
  balance_url?: string;
  txn_country_code?: string;
}

export namespace CMsgClientWelcome {
  export interface Location {
    latitude?: number;
    longitude?: number;
    country?: string;
  }
}

export interface CMsgClothEffectAnimEvent {
  source_entity_index?: number;
  effect_name_hash?: number;
  operation?: number;
  flags?: number;
  tags?: string;
  pte?: CMsgVector;
}

export interface CMsgClothStiffenAnimEvent {
  source_entity_index?: number;
  vertex_set_hash?: number;
  intensity?: number;
  length?: number;
  speed_in?: number;
  speed_out?: number;
}

export interface CMsgConnectionStatus {
  status?: Enums.GCConnectionStatus;
  client_session_need?: number;
  queue_position?: number;
  queue_size?: number;
  wait_seconds?: number;
  estimated_wait_seconds_remaining?: number;
}

export interface CMsgConsumableExhausted {
  item_def_id?: number;
}

export interface CMsgCraftItemsRequest {
  recipe_def?: number;
  craft_items?: bigint[];
}

export interface CMsgCsgoSteamUserStatChange {
  ecsgosteamuserstat?: number;
  delta?: number;
  absolute?: boolean;
}

export interface CMsgCStrike15Welcome {
  store_item_hash?: number;
  timeplayedconsecutively?: number;
  time_first_played?: number;
  last_time_played?: number;
  last_ip_address?: number;
  gscookieid?: bigint;
  uniqueid?: bigint;
}

export interface CMsgDeleteItem {
  item_id?: bigint;
}

export interface CMsgDevNewItemRequest {
  receiver?: bigint;
  criteria?: CSOItemCriteria;
}

export interface CMsgEffectData {
  origin?: CMsgVector;
  start?: CMsgVector;
  normal?: CMsgVector;
  angles?: CMsgQAngle;
  entity?: number;
  otherentity?: number;
  scale?: number;
  magnitude?: number;
  radius?: number;
  surfaceprop?: number;
  effectindex?: bigint;
  damagetype?: number;
  material?: number;
  hitbox?: number;
  color?: number;
  flags?: number;
  attachmentindex?: number;
  effectname?: number;
  attachmentname?: number;
}

export interface CMsgGameServerInfo {
  server_public_ip_addr?: number;
  server_private_ip_addr?: number;
  server_port?: number;
  server_tv_port?: number;
  server_key?: string;
  server_hibernation?: boolean;
  server_type?: CMsgGameServerInfo.ServerType;
  server_region?: number;
  server_loadavg?: number;
  server_tv_broadcast_time?: number;
  server_game_time?: number;
  server_relay_connected_steam_id?: bigint;
  relay_slots_max?: number;
  relays_connected?: number;
  relay_clients_connected?: number;
  relayed_game_server_steam_id?: bigint;
  parent_relay_count?: number;
  tv_secret_code?: bigint;
}

export namespace CMsgGameServerInfo {
  export const ServerType = {
    UNSPECIFIED: 0,
    GAME: 1,
    PROXY: 2,
  } as const;

  export type ServerType = (typeof ServerType)[keyof typeof ServerType];
}

export interface CMsgGC_GlobalGame_Play {
  ticket?: bigint;
  gametimems?: number;
  msperpoint?: number;
}

export interface CMsgGC_GlobalGame_Subscribe {
  ticket?: bigint;
}

export interface CMsgGC_GlobalGame_Unsubscribe {
  timeleft?: number;
}

export interface CMsgGC_ServerQuestUpdateData {
  player_quest_data?: PlayerQuestData[];
  binary_data?: Buffer;
  mm_game_mode?: number;
  missionlbsdata?: ScoreLeaderboardData;
  flags?: number;
}

export interface CMsgGCBannedWord {
  word_id?: number;
  word_type?: Enums.GC_BannedWordType;
  word?: string;
}

export interface CMsgGCBannedWordListRequest {
  ban_list_group_id?: number;
  word_id?: number;
}

export interface CMsgGCBannedWordListResponse {
  ban_list_group_id?: number;
  word_list?: CMsgGCBannedWord[];
}

export interface CMsgGCClientVersionUpdated {
  client_version?: number;
}

export interface CMsgGCCStrike15_ClientDeepStats {
  account_id?: number;
  range?: CMsgGCCStrike15_ClientDeepStats.DeepStatsRange;
  matches?: CMsgGCCStrike15_ClientDeepStats.DeepStatsMatch[];
}

export namespace CMsgGCCStrike15_ClientDeepStats {
  export interface DeepStatsRange {
    begin?: number;
    end?: number;
    frozen?: boolean;
  }

  export interface DeepStatsMatch {
    player?: DeepPlayerStatsEntry;
    events?: DeepPlayerMatchEvent[];
  }
}

export interface CMsgGCCStrike15_GotvSyncPacket {
  data?: CEngineGotvSyncPacket;
}

export interface CMsgGCCStrike15_v2_Account_RequestCoPlays {
  players?: CMsgGCCStrike15_v2_Account_RequestCoPlays.Player[];
  servertime?: number;
}

export namespace CMsgGCCStrike15_v2_Account_RequestCoPlays {
  export interface Player {
    accountid?: number;
    rtcoplay?: number;
    online?: boolean;
  }
}

export interface CMsgGCCStrike15_v2_AccountPrivacySettings {
  settings?: CMsgGCCStrike15_v2_AccountPrivacySettings.Setting[];
}

export namespace CMsgGCCStrike15_v2_AccountPrivacySettings {
  export interface Setting {
    setting_type?: number;
    setting_value?: number;
  }
}

export interface CMsgGCCStrike15_v2_AcknowledgePenalty {
  acknowledged?: number;
}

export interface CMsgGCCStrike15_v2_BetaEnrollment {
  eresult?: number;
}

export type CMsgGCCStrike15_v2_Client2GcAckXPShopTracks = Record<string, never>;

export interface CMsgGCCStrike15_v2_Client2GCEconPreviewDataBlockRequest {
  param_s?: bigint;
  param_a?: bigint;
  param_d?: bigint;
  param_m?: bigint;
}

export interface CMsgGCCStrike15_v2_Client2GCEconPreviewDataBlockResponse {
  iteminfo?: CEconItemPreviewDataBlock;
}

export interface CMsgGCCStrike15_v2_Client2GCRequestPrestigeCoin {
  defindex?: number;
  upgradeid?: bigint;
  hours?: number;
  prestigetime?: number;
}

export interface CMsgGCCStrike15_v2_Client2GCStreamUnlock {
  ticket?: bigint;
  os?: number;
}

export interface CMsgGCCStrike15_v2_Client2GCTextMsg {
  id?: number;
  args?: Buffer[];
}

export interface CMsgGCCStrike15_v2_ClientAccountBalance {
  amount?: bigint;
  url?: string;
}

export interface CMsgGCCStrike15_v2_ClientAuthKeyCode {
  eventid?: number;
  code?: string;
}

export interface CMsgGCCStrike15_v2_ClientCommendPlayer {
  account_id?: number;
  match_id?: bigint;
  commendation?: PlayerCommendationInfo;
  tokens?: number;
}

export interface CMsgGCCStrike15_v2_ClientGCRankUpdate {
  rankings?: PlayerRankingInfo[];
}

export interface CMsgGCCStrike15_v2_ClientLogonFatalError {
  errorcode?: number;
  message?: string;
  country?: string;
}

export interface CMsgGCCStrike15_v2_ClientNetworkConfig {
  data?: Buffer;
}

export interface CMsgGCCStrike15_v2_ClientPartyJoinRelay {
  accountid?: number;
  lobbyid?: bigint;
}

export interface CMsgGCCStrike15_v2_ClientPartyWarning {
  entries?: CMsgGCCStrike15_v2_ClientPartyWarning.Entry[];
}

export namespace CMsgGCCStrike15_v2_ClientPartyWarning {
  export interface Entry {
    accountid?: number;
    warntype?: number;
  }
}

export interface CMsgGCCStrike15_v2_ClientPerfReport {
  entries?: CMsgGCCStrike15_v2_ClientPerfReport.Entry[];
}

export namespace CMsgGCCStrike15_v2_ClientPerfReport {
  export interface Entry {
    perfcounter?: number;
    length?: number;
    reference?: Buffer;
    actual?: Buffer;
    sourceid?: number;
    status?: number;
  }
}

export interface CMsgGCCStrike15_v2_ClientPlayerDecalSign {
  data?: PlayerDecalDigitalSignature;
  itemid?: bigint;
}

export interface CMsgGCCStrike15_v2_ClientPollState {
  pollid?: number;
  names?: string[];
  values?: number[];
}

export interface CMsgGCCstrike15_v2_ClientRedeemFreeReward {
  generation_time?: number;
  redeemable_balance?: number;
  items?: bigint[];
}

export interface CMsgGCCstrike15_v2_ClientRedeemMissionReward {
  campaign_id?: number;
  redeem_id?: number;
  redeemable_balance?: number;
  expected_cost?: number;
  bid_control?: number;
  volatile_shop?: bigint[];
  souvenir_matchid?: bigint;
}

export interface CMsgGCCStrike15_v2_ClientReportPlayer {
  account_id?: number;
  rpt_aimbot?: number;
  rpt_wallhack?: number;
  rpt_speedhack?: number;
  rpt_teamharm?: number;
  rpt_textabuse?: number;
  rpt_voiceabuse?: number;
  match_id?: bigint;
  report_from_demo?: boolean;
}

export interface CMsgGCCStrike15_v2_ClientReportResponse {
  confirmation_id?: bigint;
  account_id?: number;
  server_ip?: number;
  response_type?: number;
  response_result?: number;
  tokens?: number;
}

export interface CMsgGCCStrike15_v2_ClientReportServer {
  rpt_poorperf?: number;
  rpt_abusivemodels?: number;
  rpt_badmotd?: number;
  rpt_listingabuse?: number;
  rpt_inventoryabuse?: number;
  match_id?: bigint;
}

export interface CMsgGCCStrike15_v2_ClientRequestJoinFriendData {
  version?: number;
  account_id?: number;
  join_token?: number;
  join_ipp?: number;
  res?: CMsgGCCStrike15_v2_MatchmakingGC2ClientReserve;
  errormsg?: string;
  is_local_server?: boolean;
}

export interface CMsgGCCStrike15_v2_ClientRequestJoinServerData {
  version?: number;
  account_id?: number;
  serverid?: bigint;
  server_ip?: number;
  server_port?: number;
  res?: CMsgGCCStrike15_v2_MatchmakingGC2ClientReserve;
  errormsg?: string;
}

export type CMsgGCCStrike15_v2_ClientRequestOffers = Record<string, never>;

export interface CMsgGCCStrike15_v2_ClientRequestPlayersProfile {
  request_id__deprecated?: number;
  account_ids__deprecated?: number[];
  account_id?: number;
  request_level?: number;
}

export interface CMsgGCCStrike15_v2_ClientRequestSouvenir {
  itemid?: bigint;
  matchid?: bigint;
  eventid?: number;
}

export interface CMsgGCCStrike15_v2_ClientRequestWatchInfoFriends {
  request_id?: number;
  account_ids?: number[];
  serverid?: bigint;
  matchid?: bigint;
  client_launcher?: number;
  data_center_pings?: DataCenterPing[];
}

export interface CMsgGCCStrike15_v2_ClientSubmitSurveyVote {
  survey_id?: number;
  vote?: number;
}

export interface CMsgGCCStrike15_v2_ClientToGCChat {
  match_id?: bigint;
  text?: string;
}

export interface CMsgGCCStrike15_v2_ClientToGCRequestElevate {
  stage?: number;
}

export interface CMsgGCCStrike15_v2_ClientToGCRequestTicket {
  authorized_steam_id?: bigint;
  authorized_public_ip?: number;
  gameserver_steam_id?: bigint;
  gameserver_sdr_routing?: string;
}

export interface CMsgGCCStrike15_v2_ClientVarValueNotificationInfo {
  value_name?: string;
  value_int?: number;
  server_addr?: number;
  server_port?: number;
  choked_blocks?: string[];
}

export interface CMsgGCCStrike15_v2_Fantasy {
  event_id?: number;
  teams?: CMsgGCCStrike15_v2_Fantasy.FantasyTeam[];
}

export namespace CMsgGCCStrike15_v2_Fantasy {
  export interface FantasySlot {
    type?: number;
    pick?: number;
    itemid?: bigint;
  }

  export interface FantasyTeam {
    sectionid?: number;
    slots?: CMsgGCCStrike15_v2_Fantasy.FantasySlot[];
  }
}

export interface CMsgGCCStrike15_v2_GC2ClientNotifyXPShop {
  prematch?: CSOAccountXpShop;
  postmatch?: CSOAccountXpShop;
  current_xp?: number;
  current_level?: number;
}

export interface CMsgGCCStrike15_v2_GC2ClientTextMsg {
  id?: number;
  type?: number;
  payload?: Buffer;
}

export interface CMsgGCCStrike15_v2_GC2ClientTournamentInfo {
  eventid?: number;
  stageid?: number;
  game_type?: number;
  teamids?: number[];
}

export interface CMsgGCCstrike15_v2_GC2ServerNotifyXPRewarded {
  xp_progress_data?: XpProgressData[];
  account_id?: number;
  current_xp?: number;
  current_level?: number;
  upgraded_defidx?: number;
  operation_points_awarded?: number;
  free_rewards?: number;
  xp_trail_remaining?: number;
  xp_trail_xp_needed?: number;
  xp_trail_level?: number;
}

export interface CMsgGCCStrike15_v2_GC2ServerReservationUpdate {
  viewers_external_total?: number;
  viewers_external_steam?: number;
}

export interface CMsgGCCStrike15_v2_GCToClientChat {
  account_id?: number;
  text?: string;
}

export interface CMsgGCCStrike15_v2_GetEventFavorites_Request {
  all_events?: boolean;
}

export interface CMsgGCCStrike15_v2_GetEventFavorites_Response {
  all_events?: boolean;
  json_favorites?: string;
  json_featured?: string;
}

export type CMsgGCCStrike15_v2_GiftsLeaderboardRequest = Record<string, never>;

export interface CMsgGCCStrike15_v2_GiftsLeaderboardResponse {
  servertime?: number;
  time_period_seconds?: number;
  total_gifts_given?: number;
  total_givers?: number;
  entries?: CMsgGCCStrike15_v2_GiftsLeaderboardResponse.GiftLeaderboardEntry[];
}

export namespace CMsgGCCStrike15_v2_GiftsLeaderboardResponse {
  export interface GiftLeaderboardEntry {
    accountid?: number;
    gifts?: number;
  }
}

export interface CMsgGCCStrike15_v2_MatchEndRewardDropsNotification {
  iteminfo?: CEconItemPreviewDataBlock;
}

export interface CMsgGCCStrike15_v2_MatchEndRunRewardDrops {
  serverinfo?: CMsgGCCStrike15_v2_MatchmakingServerReservationResponse;
  match_end_quest_data?: CMsgGC_ServerQuestUpdateData;
}

export interface CMsgGCCStrike15_v2_MatchList {
  msgrequestid?: number;
  accountid?: number;
  servertime?: number;
  matches?: CDataGCCStrike15_v2_MatchInfo[];
  streams?: TournamentTeam[];
  tournamentinfo?: CDataGCCStrike15_v2_TournamentInfo;
}

export type CMsgGCCStrike15_v2_MatchListRequestCurrentLiveGames = Record<string, never>;

export interface CMsgGCCStrike15_v2_MatchListRequestFullGameInfo {
  matchid?: bigint;
  outcomeid?: bigint;
  token?: number;
}

export interface CMsgGCCStrike15_v2_MatchListRequestLiveGameForUser {
  accountid?: number;
}

export interface CMsgGCCStrike15_v2_MatchListRequestRecentUserGames {
  accountid?: number;
}

export interface CMsgGCCStrike15_v2_MatchListRequestTournamentGames {
  eventid?: number;
}

export interface CMsgGCCStrike15_v2_MatchListTournamentOperatorMgmt {
  eventid?: number;
  matches?: CDataGCCStrike15_v2_MatchInfo[];
  accountid?: number;
}

export type CMsgGCCStrike15_v2_MatchmakingClient2GCHello = Record<string, never>;

export interface CMsgGCCStrike15_v2_MatchmakingClient2ServerPing {
  gameserverpings?: GameServerPing[];
  offset_index?: number;
  final_batch?: number;
  data_center_pings?: DataCenterPing[];
  max_ping?: number;
  test_token?: number;
  search_key?: Buffer;
  notes?: CMsgGCCStrike15_v2_MatchmakingGC2ClientUpdate_Note[];
  debug_message?: string;
}

export interface CMsgGCCStrike15_v2_MatchmakingGC2ClientAbandon {
  account_id?: number;
  abandoned_match?: CMsgGCCStrike15_v2_MatchmakingGC2ClientReserve;
  penalty_seconds?: number;
  penalty_reason?: number;
}

export interface CMsgGCCStrike15_v2_MatchmakingGC2ClientHello {
  account_id?: number;
  ongoingmatch?: CMsgGCCStrike15_v2_MatchmakingGC2ClientReserve;
  global_stats?: GlobalStatistics;
  penalty_seconds?: number;
  penalty_reason?: number;
  vac_banned?: number;
  ranking?: PlayerRankingInfo;
  commendation?: PlayerCommendationInfo;
  medals?: PlayerMedalsInfo;
  my_current_event?: TournamentEvent;
  my_current_event_teams?: TournamentTeam[];
  my_current_team?: TournamentTeam;
  my_current_event_stages?: TournamentEvent[];
  survey_vote?: number;
  activity?: AccountActivity;
  player_level?: number;
  player_cur_xp?: number;
  player_xp_bonus_flags?: number;
  rankings?: PlayerRankingInfo[];
  owcaseid?: bigint;
}

export interface CMsgGCCStrike15_v2_MatchmakingGC2ClientReserve {
  serverid?: bigint;
  direct_udp_ip?: number;
  direct_udp_port?: number;
  reservationid?: bigint;
  reservation?: CMsgGCCStrike15_v2_MatchmakingGC2ServerReserve;
  map?: string;
  server_address?: string;
  gs_ping?: DataCenterPing;
  gs_location_id?: number;
}

export interface CMsgGCCStrike15_v2_MatchmakingGC2ClientSearchStats {
  gs_location_id?: number;
  data_center_id?: number;
  num_locked_in?: number;
  num_found_nearby?: number;
  note_level?: number;
}

export interface CMsgGCCStrike15_v2_MatchmakingGC2ClientUpdate {
  matchmaking?: number;
  waiting_account_id_sessions?: number[];
  error?: string;
  ongoingmatch_account_id_sessions?: number[];
  global_stats?: GlobalStatistics;
  failping_account_id_sessions?: number[];
  penalty_account_id_sessions?: number[];
  failready_account_id_sessions?: number[];
  vacbanned_account_id_sessions?: number[];
  server_ipaddress_mask?: IpAddressMask;
  notes?: CMsgGCCStrike15_v2_MatchmakingGC2ClientUpdate_Note[];
  penalty_account_id_sessions_green?: number[];
  insufficientlevel_sessions?: number[];
  vsncheck_account_id_sessions?: number[];
  launcher_mismatch_sessions?: number[];
  insecure_account_id_sessions?: number[];
}

export interface CMsgGCCStrike15_v2_MatchmakingGC2ClientUpdate_Note {
  type?: number;
  region_id?: number;
  region_r?: number;
  distance?: number;
}

export interface CMsgGCCStrike15_v2_MatchmakingGC2ServerConfirm {
  token?: number;
  stamp?: number;
  exchange?: bigint;
  retry?: number;
}

export interface CMsgGCCStrike15_v2_MatchmakingGC2ServerReserve {
  account_ids?: number[];
  game_type?: number;
  match_id?: bigint;
  server_version?: number;
  flags?: number;
  rankings?: PlayerRankingInfo[];
  encryption_key?: bigint;
  encryption_key_pub?: bigint;
  party_ids?: number[];
  whitelist?: IpAddressMask[];
  tv_master_steamid?: bigint;
  tournament_event?: TournamentEvent;
  tournament_teams?: TournamentTeam[];
  tournament_casters_account_ids?: number[];
  tv_relay_steamid?: bigint;
  pre_match_data?: CPreMatchInfoData;
  tv_control?: number;
  op_var_values?: OperationalVarValue[];
  socache_control?: number;
  teammate_colors?: number[];
  match_id_additional?: number;
  clan_tags?: string[];
}

export interface CMsgGCCStrike15_v2_MatchmakingOperator2GCBlogUpdate {
  main_post_url?: string;
}

export interface CMsgGCCStrike15_v2_MatchmakingServerReservationResponse {
  reservationid?: bigint;
  reservation?: CMsgGCCStrike15_v2_MatchmakingGC2ServerReserve;
  map?: string;
  gc_reservation_sent?: bigint;
  server_version?: number;
  tv_info?: ServerHltvInfo;
  reward_player_accounts?: number[];
  idle_player_accounts?: number[];
  reward_item_attr_def_idx?: number;
  reward_item_attr_value?: number;
  reward_item_attr_reward_idx?: number;
  reward_drop_list?: number;
  tournament_tag?: string;
  legacy_steamdatagram_port?: number;
  steamdatagram_routing?: number;
  test_token?: number;
  flags?: number;
  system_load?: number;
  cpus_online?: number;
}

export interface CMsgGCCStrike15_v2_MatchmakingServerRoundStats {
  reservationid?: bigint;
  reservation?: CMsgGCCStrike15_v2_MatchmakingGC2ServerReserve;
  map?: string;
  round?: number;
  kills?: number[];
  assists?: number[];
  deaths?: number[];
  scores?: number[];
  pings?: number[];
  round_result?: number;
  match_result?: number;
  team_scores?: number[];
  confirm?: CMsgGCCStrike15_v2_MatchmakingGC2ServerConfirm;
  reservation_stage?: number;
  match_duration?: number;
  enemy_kills?: number[];
  enemy_headshots?: number[];
  enemy_3ks?: number[];
  enemy_4ks?: number[];
  enemy_5ks?: number[];
  mvps?: number[];
  spectators_count?: number;
  spectators_count_tv?: number;
  spectators_count_lnk?: number;
  enemy_kills_agg?: number[];
  drop_info?: CMsgGCCStrike15_v2_MatchmakingServerRoundStats.DropInfo;
  b_switched_teams?: boolean;
  enemy_2ks?: number[];
  player_spawned?: number[];
  team_spawn_count?: number[];
  max_rounds?: number;
  map_id?: number;
}

export namespace CMsgGCCStrike15_v2_MatchmakingServerRoundStats {
  export interface DropInfo {
    account_mvp?: number;
  }
}

export interface CMsgGCCStrike15_v2_MatchmakingStart {
  account_ids?: number[];
  game_type?: number;
  ticket_data?: string;
  client_version?: number;
  tournament_match?: TournamentMatchSetup;
  prime_only?: boolean;
  tv_control?: number;
  lobby_id?: bigint;
}

export interface CMsgGCCStrike15_v2_MatchmakingStop {
  abandon?: number;
}

export interface CMsgGCCStrike15_v2_Party_Invite {
  accountid?: number;
  lobbyid?: number;
}

export interface CMsgGCCStrike15_v2_Party_Register {
  id?: number;
  ver?: number;
  apr?: number;
  ark?: number;
  nby?: number;
  grp?: number;
  slots?: number;
  launcher?: number;
  game_type?: number;
}

export interface CMsgGCCStrike15_v2_Party_Search {
  ver?: number;
  apr?: number;
  ark?: number;
  grps?: number[];
  launcher?: number;
  game_type?: number;
}

export interface CMsgGCCStrike15_v2_Party_SearchResults {
  entries?: CMsgGCCStrike15_v2_Party_SearchResults.Entry[];
}

export namespace CMsgGCCStrike15_v2_Party_SearchResults {
  export interface Entry {
    id?: number;
    grp?: number;
    game_type?: number;
    apr?: number;
    ark?: number;
    loc?: number;
    accountid?: number;
  }
}

export interface CMsgGCCStrike15_v2_PlayerOverwatchCaseAssignment {
  caseid?: bigint;
  caseurl?: string;
  verdict?: number;
  timestamp?: number;
  throttleseconds?: number;
  suspectid?: number;
  fractionid?: number;
  numrounds?: number;
  fractionrounds?: number;
  streakconvictions?: number;
  reason?: number;
}

export interface CMsgGCCStrike15_v2_PlayerOverwatchCaseStatus {
  caseid?: bigint;
  statusid?: number;
}

export interface CMsgGCCStrike15_v2_PlayerOverwatchCaseUpdate {
  caseid?: bigint;
  suspectid?: number;
  fractionid?: number;
  rpt_aimbot?: number;
  rpt_wallhack?: number;
  rpt_speedhack?: number;
  rpt_teamharm?: number;
  reason?: number;
}

export interface CMsgGCCStrike15_v2_PlayersProfile {
  request_id?: number;
  account_profiles?: CMsgGCCStrike15_v2_MatchmakingGC2ClientHello[];
}

export interface CMsgGCCStrike15_v2_Predictions {
  event_id?: number;
  group_match_team_picks?: CMsgGCCStrike15_v2_Predictions.GroupMatchTeamPick[];
}

export namespace CMsgGCCStrike15_v2_Predictions {
  export interface GroupMatchTeamPick {
    sectionid?: number;
    groupid?: number;
    index?: number;
    teamid?: number;
    itemid?: bigint;
  }
}

export interface CMsgGCCStrike15_v2_PremierSeasonSummary {
  account_id?: number;
  season_id?: number;
  data_per_week?: CMsgGCCStrike15_v2_PremierSeasonSummary.DataPerWeek[];
  data_per_map?: CMsgGCCStrike15_v2_PremierSeasonSummary.DataPerMap[];
}

export namespace CMsgGCCStrike15_v2_PremierSeasonSummary {
  export interface DataPerWeek {
    week_id?: bigint;
    rank_id?: number;
    matches_played?: number;
  }

  export interface DataPerMap {
    map_id?: number;
    wins?: number;
    ties?: number;
    losses?: number;
    rounds?: number;
    kills?: number;
    headshots?: number;
    assists?: number;
    deaths?: number;
    mvps?: number;
    rounds_3k?: number;
    rounds_4k?: number;
    rounds_5k?: number;
  }
}

export interface CMsgGCCStrike15_v2_Server2GCClientValidate {
  accountid?: number;
}

export interface CMsgGCCStrike15_v2_ServerNotificationForUserPenalty {
  account_id?: number;
  reason?: number;
  seconds?: number;
  communication_cooldown?: boolean;
  cheating_penalty_level?: number;
}

export interface CMsgGCCStrike15_v2_ServerVarValueNotificationInfo {
  accountid?: number;
  viewangles?: number[];
  type?: number;
  userdata?: number[];
}

export interface CMsgGCCStrike15_v2_SetClanId {
  clan_id?: number;
}

export interface CMsgGCCStrike15_v2_SetEventFavorite {
  eventid?: bigint;
  is_favorite?: boolean;
}

export interface CMsgGCCStrike15_v2_SetPlayerLeaderboardSafeName {
  leaderboard_safe_name?: string;
}

export interface CMsgGCCStrike15_v2_VolatileShopSubscribe {
  defidx?: number;
  psid?: bigint;
  upnext?: number;
  gctime?: number;
  payload?: Buffer;
}

export interface CMsgGCCStrike15_v2_WatchInfoUsers {
  request_id?: number;
  account_ids?: number[];
  watchable_match_infos?: WatchableMatchInfo[];
  extended_timeout?: number;
}

export interface CMsgGCDev_SchemaReservationRequest {
  schema_typename?: string;
  instance_name?: string;
  context?: bigint;
  id?: bigint;
}

export interface CMsgGCError {
  error_text?: string;
}

export interface CMsgGCGiftedItems {
  accountid?: number;
  giftdefindex?: number;
  max_gifts_possible?: number;
  num_eligible_recipients?: number;
  recipients_accountids?: number[];
}

export interface CMsgGCHAccountPhoneNumberChange {
  steamid?: bigint;
  appid?: number;
  phone_id?: bigint;
  is_verified?: boolean;
  is_identifying?: boolean;
}

export interface CMsgGCHInviteUserToLobby {
  steamid?: bigint;
  appid?: number;
  steamid_invited?: bigint;
  steamid_lobby?: bigint;
}

export interface CMsgGCHRecurringSubscriptionStatusChange {
  steamid?: bigint;
  appid?: number;
  agreementid?: bigint;
  active?: boolean;
}

export interface CMsgGCHVacVerificationChange {
  steamid?: bigint;
  appid?: number;
  is_verified?: boolean;
}

export interface CMsgGCIncrementKillCountResponse {
  killer_account_id?: number;
  num_kills?: number;
  item_def?: number;
  level_type?: number;
}

export interface CMsgGCItemCustomizationNotification {
  item_id?: bigint[];
  request?: number;
  extra_data?: bigint[];
}

export interface CMsgGCMultiplexMessage {
  msgtype?: number;
  payload?: Buffer;
  steamids?: bigint[];
  replytogc?: boolean;
}

export interface CMsgGCMultiplexMessage_Response {
  msgtype?: number;
}

export interface CMsgGCNameItemNotification {
  player_steamid?: bigint;
  item_def_index?: number;
  item_name_custom?: string;
}

export interface CMsgGCReportAbuse {
  target_steam_id?: bigint;
  description?: string;
  gid?: bigint;
  abuse_type?: number;
  content_type?: number;
  target_game_server_ip?: number;
  target_game_server_port?: number;
}

export interface CMsgGCReportAbuseResponse {
  target_steam_id?: bigint;
  result?: number;
  error_message?: string;
}

export type CMsgGCRequestAnnouncements = Record<string, never>;

export interface CMsgGCRequestAnnouncementsResponse {
  announcement_title?: string;
  announcement?: string;
  nextmatch_title?: string;
  nextmatch?: string;
}

export interface CMsgGCRequestSessionIP {
  steamid?: bigint;
}

export interface CMsgGCRequestSessionIPResponse {
  ip?: number;
}

export interface CMsgGCServerVersionUpdated {
  server_version?: number;
}

export interface CMsgGCShowItemsPickedUp {
  player_steamid?: bigint;
}

export interface CMsgGCStorePurchaseCancel {
  txn_id?: bigint;
}

export interface CMsgGCStorePurchaseCancelResponse {
  result?: number;
}

export interface CMsgGCStorePurchaseFinalize {
  txn_id?: bigint;
}

export interface CMsgGCStorePurchaseFinalizeResponse {
  result?: number;
  item_ids?: bigint[];
}

export interface CMsgGCStorePurchaseInit {
  country?: string;
  language?: number;
  currency?: number;
  line_items?: CGCStorePurchaseInit_LineItem[];
}

export interface CMsgGCStorePurchaseInitResponse {
  result?: number;
  txn_id?: bigint;
  url?: string;
  item_ids?: bigint[];
}

export interface CMsgGCToClientSteamDatagramTicket {
  serialized_ticket?: Buffer;
}

export interface CMsgGCToGCBannedWordListBroadcast {
  broadcast?: CMsgGCBannedWordListResponse;
}

export interface CMsgGCToGCBannedWordListUpdated {
  group_id?: number;
}

export interface CMsgGCToGCBroadcastConsoleCommand {
  con_command?: string;
}

export interface CMsgGCToGCDirtyMultipleSDOCache {
  sdo_type?: number;
  key_uint64?: bigint[];
}

export interface CMsgGCToGCDirtySDOCache {
  sdo_type?: number;
  key_uint64?: bigint;
}

export interface CMsgGCToGCIsTrustedServer {
  steam_id?: bigint;
}

export interface CMsgGCToGCIsTrustedServerResponse {
  is_trusted?: boolean;
}

export interface CMsgGCToGCRequestPassportItemGrant {
  steam_id?: bigint;
  league_id?: number;
  reward_flag?: number;
}

export interface CMsgGCToGCUpdateSQLKeyValue {
  key_name?: string;
}

export type CMsgGCToGCWebAPIAccountChanged = Record<string, never>;

export interface CMsgGCUpdateSessionIP {
  steamid?: bigint;
  ip?: number;
}

export interface CMsgGCUserTrackTimePlayedConsecutively {
  state?: number;
}

export interface CMsgICECandidate {
  candidate?: string;
}

export interface CMsgICERendezvous {
  auth?: CMsgICERendezvous.Auth;
  add_candidate?: CMsgICECandidate;
}

export namespace CMsgICERendezvous {
  export interface Auth {
    pwd_frag?: string;
  }
}

export interface CMsgIncrementKillCountAttribute {
  killer_account_id?: number;
  victim_account_id?: number;
  item_id?: bigint;
  event_type?: number;
  amount?: number;
}

export interface CMsgInvitationCreated {
  group_id?: bigint;
  steam_id?: bigint;
}

export interface CMsgInviteToParty {
  steam_id?: bigint;
  client_version?: number;
  team_invite?: number;
}

export interface CMsgIPCAddress {
  computer_guid?: bigint;
  process_id?: number;
}

export interface CMsgItemAcknowledged {
  iteminfo?: CEconItemPreviewDataBlock;
}

export interface CMsgItemAcknowledged__DEPRECATED {
  account_id?: number;
  inventory?: number;
  def_index?: number;
  quality?: number;
  rarity?: number;
  origin?: number;
  item_id?: bigint;
}

export interface CMsgKickFromParty {
  steam_id?: bigint;
}

export interface CMsgLANServerAvailable {
  lobby_id?: bigint;
}

export type CMsgLeaveParty = Record<string, never>;

export interface CMsgLegacySource1ClientWelcome {
  version?: number;
  game_data?: Buffer;
  outofdate_subscribed_caches?: CMsgSOCacheSubscribed[];
  uptodate_subscribed_caches?: CMsgSOCacheSubscriptionCheck[];
  location?: CMsgLegacySource1ClientWelcome.Location;
  game_data2?: Buffer;
  rtime32_gc_welcome_timestamp?: number;
  currency?: number;
  balance?: number;
  balance_url?: string;
  txn_country_code?: string;
}

export namespace CMsgLegacySource1ClientWelcome {
  export interface Location {
    latitude?: number;
    longitude?: number;
    country?: string;
  }
}

export interface CMsgModifyItemAttribute {
  item_id?: bigint;
  attr_defidx?: number;
  attr_value?: number;
}

export interface CMsgModifyItemStringAttr {
  tool_item_id?: bigint;
  subject_item_id?: bigint;
  attr_def?: number;
  attr_value?: string;
}

export interface CMsgOpenCrate {
  tool_item_id?: bigint;
  subject_item_id?: bigint;
  for_rental?: boolean;
  points_remaining?: number;
  volatile_limit?: number;
}

export interface CMsgPartyInviteResponse {
  party_id?: bigint;
  accept?: boolean;
  client_version?: number;
  team_invite?: number;
}

export interface CMsgPlaceDecalEvent {
  position?: CMsgVector;
  normal?: CMsgVector;
  saxis?: CMsgVector;
  boneindex?: number;
  triangleindex?: number;
  flags?: number;
  color?: number;
  random_seed?: number;
  decal_group_name?: number;
  size_override?: number;
  entityhandle?: number;
  material_id?: bigint;
  sequence_name?: number;
  position_objectspace?: CMsgVector;
  normal_objectspace?: CMsgVector;
}

export interface CMsgPlayerBulletHit {
  attacker_slot?: number;
  victim_slot?: number;
  victim_pos?: CMsgVector;
  hit_group?: number;
  damage?: number;
  penetration_count?: number;
  is_kill?: boolean;
  through_smoke?: boolean;
}

export interface CMsgPlayerInfo {
  name?: string;
  xuid?: bigint;
  userid?: number;
  steamid?: bigint;
  fakeplayer?: boolean;
  ishltv?: boolean;
  clan_member?: boolean;
  clan_officer?: boolean;
}

export interface CMsgProtoBufHeader {
  client_steam_id?: bigint;
  client_session_id?: number;
  source_app_id?: number;
  job_id_source?: bigint;
  job_id_target?: bigint;
  target_job_name?: string;
  eresult?: number;
  error_message?: string;
  ip?: number;
  gc_msg_src?: Enums.GCProtoBufMsgSrc;
  gc_dir_index_source?: number;
}

export interface CMsgQAngle {
  x?: number;
  y?: number;
  z?: number;
}

export interface CMsgQuaternion {
  x?: number;
  y?: number;
  z?: number;
  w?: number;
}

export interface CMsgRecurringMissionSchema {
  missions?: CMsgRecurringMissionSchema.MissionTemplateList[];
}

export namespace CMsgRecurringMissionSchema {
  export interface MissionTemplateList {
    period?: number;
    mission_templates?: Buffer[];
  }
}

export interface CMsgReplayUploadedToYouTube {
  youtube_url?: string;
  youtube_account_name?: string;
  session_id?: bigint;
}

export type CMsgRequestInventoryRefresh = Record<string, never>;

export type CMsgRequestRecurringMissionSchedule = Record<string, never>;

export interface CMsgRGBA {
  r?: number;
  g?: number;
  b?: number;
  a?: number;
}

export type CMsgSDONoMemcached = Record<string, never>;

export interface CMsgSerializedSOCache {
  file_version?: number;
  caches?: CMsgSerializedSOCache.Cache[];
  gc_socache_file_version?: number;
}

export namespace CMsgSerializedSOCache {
  export interface TypeCache {
    type?: number;
    objects?: Buffer[];
    service_id?: number;
  }

  export interface Cache {
    type?: number;
    id?: bigint;
    versions?: CMsgSerializedSOCache.Cache.Version[];
    type_caches?: CMsgSerializedSOCache.TypeCache[];
  }

  export namespace Cache {
    export interface Version {
      service?: number;
      version?: bigint;
    }
  }
}

export type CMsgServerAvailable = Record<string, never>;

export interface CMsgServerHello {
  version?: number;
  socache_have_versions?: CMsgSOCacheHaveVersion[];
  legacy_client_session_need?: number;
  client_launcher?: number;
  legacy_steamdatagram_routing?: Buffer;
  required_internal_addr?: number;
  steamdatagram_login?: Buffer;
  socache_control?: number;
}

export interface CMsgServerNetworkStats {
  dedicated?: boolean;
  cpu_usage?: number;
  memory_used_mb?: number;
  memory_free_mb?: number;
  uptime?: number;
  spawn_count?: number;
  num_clients?: number;
  num_bots?: number;
  num_spectators?: number;
  num_tv_relays?: number;
  fps?: number;
  ports?: CMsgServerNetworkStats.Port[];
  avg_ping_ms?: number;
  avg_engine_latency_out?: number;
  avg_packets_out?: number;
  avg_packets_in?: number;
  avg_loss_out?: number;
  avg_loss_in?: number;
  avg_data_out?: number;
  avg_data_in?: number;
  total_data_in?: bigint;
  total_packets_in?: bigint;
  total_data_out?: bigint;
  total_packets_out?: bigint;
  players?: CMsgServerNetworkStats.Player[];
}

export namespace CMsgServerNetworkStats {
  export interface Port {
    port?: number;
    name?: string;
  }

  export interface Player {
    steamid?: bigint;
    remote_addr?: string;
    ping_avg_ms?: number;
    packet_loss_pct?: number;
    is_bot?: boolean;
    loss_in?: number;
    loss_out?: number;
    engine_latency_ms?: number;
  }
}

export interface CMsgServerPeer {
  player_slot?: number;
  steamid?: bigint;
  ipc?: CMsgIPCAddress;
  they_hear_you?: boolean;
  you_hear_them?: boolean;
  is_listenserver_host?: boolean;
}

export interface CMsgServerUserCmd {
  data?: Buffer;
  cmd_number?: number;
  player_slot?: number;
  server_tick_executed?: number;
  client_tick?: number;
  delta_data?: Buffer;
  delta_processed?: boolean;
}

export interface CMsgSetItemPositions {
  item_positions?: CMsgSetItemPositions.ItemPosition[];
}

export namespace CMsgSetItemPositions {
  export interface ItemPosition {
    legacy_item_id?: number;
    position?: number;
    item_id?: bigint;
  }
}

export interface CMsgSOCacheHaveVersion {
  soid?: CMsgSOIDOwner;
  version?: bigint;
}

export interface CMsgSOCacheSubscribed {
  objects?: CMsgSOCacheSubscribed.SubscribedType[];
  version?: bigint;
  owner_soid?: CMsgSOIDOwner;
}

export namespace CMsgSOCacheSubscribed {
  export interface SubscribedType {
    type_id?: number;
    object_data?: Buffer[];
  }
}

export interface CMsgSOCacheSubscriptionCheck {
  version?: bigint;
  owner_soid?: CMsgSOIDOwner;
}

export interface CMsgSOCacheSubscriptionRefresh {
  owner_soid?: CMsgSOIDOwner;
}

export interface CMsgSOCacheUnsubscribed {
  owner_soid?: CMsgSOIDOwner;
}

export interface CMsgSOCacheVersion {
  version?: bigint;
}

export interface CMsgSOIDOwner {
  type?: number;
  id?: bigint;
}

export interface CMsgSOMultipleObjects {
  objects_modified?: CMsgSOMultipleObjects.SingleObject[];
  version?: bigint;
  owner_soid?: CMsgSOIDOwner;
}

export namespace CMsgSOMultipleObjects {
  export interface SingleObject {
    type_id?: number;
    object_data?: Buffer;
  }
}

export interface CMsgSortItems {
  sort_type?: number;
}

export interface CMsgSOSingleObject {
  type_id?: number;
  object_data?: Buffer;
  version?: bigint;
  owner_soid?: CMsgSOIDOwner;
}

export interface CMsgSosSetLibraryStackFields {
  stack_hash?: number;
  packed_fields?: Buffer;
}

export interface CMsgSosSetSoundEventParams {
  soundevent_guid?: number;
  packed_params?: Buffer;
}

export interface CMsgSosStartSoundEvent {
  soundevent_guid?: number;
  soundevent_hash?: number;
  source_entity_index?: number;
  seed?: number;
  packed_params?: Buffer;
  start_time?: number;
}

export interface CMsgSosStopSoundEvent {
  soundevent_guid?: number;
}

export interface CMsgSosStopSoundEventHash {
  soundevent_hash?: number;
  source_entity_index?: number;
}

export interface CMsgSource1LegacyGameEvent {
  event_name?: string;
  eventid?: number;
  keys?: CMsgSource1LegacyGameEvent.key_t[];
  server_tick?: number;
  passthrough?: number;
}

export namespace CMsgSource1LegacyGameEvent {
  export interface key_t {
    type?: number;
    val_string?: string;
    val_float?: number;
    val_long?: number;
    val_short?: number;
    val_byte?: number;
    val_bool?: boolean;
    val_uint64?: bigint;
  }
}

export interface CMsgSource1LegacyGameEventList {
  descriptors?: CMsgSource1LegacyGameEventList.descriptor_t[];
}

export namespace CMsgSource1LegacyGameEventList {
  export interface key_t {
    type?: number;
    name?: string;
  }

  export interface descriptor_t {
    eventid?: number;
    name?: string;
    keys?: CMsgSource1LegacyGameEventList.key_t[];
  }
}

export interface CMsgSource1LegacyListenEvents {
  playerslot?: number;
  eventarraybits?: number[];
}

export interface CMsgSource2NetworkFlowQuality {
  duration?: number;
  bytes_total?: bigint;
  bytes_total_reliable?: bigint;
  bytes_total_voice?: bigint;
  bytes_sec_p95?: number;
  bytes_sec_p99?: number;
  enginemsgs_total?: number;
  enginemsgs_sec_p95?: number;
  enginemsgs_sec_p99?: number;
  netframes_total?: number;
  netframes_dropped?: number;
  netframes_outoforder?: number;
  netframes_size_exceeds_mtu?: number;
  netframes_size_p95?: number;
  netframes_size_p99?: number;
  netframes_size_uncompressed_p50?: number;
  netframes_size_uncompressed_p95?: number;
  netframes_size_uncompressed_p99?: number;
  netframes_size_uncompressed_max?: number;
  netframes_msgs_p50?: number;
  netframes_msgs_p95?: number;
  netframes_msgs_p99?: number;
  netframes_msgs_max?: number;
  ticks_total?: number;
  ticks_good?: number;
  ticks_good_almost_late?: number;
  ticks_fixed_dropped?: number;
  ticks_fixed_late?: number;
  ticks_bad_dropped?: number;
  ticks_bad_late?: number;
  ticks_bad_other?: number;
  tick_missrate_samples_total?: number;
  tick_missrate_samples_perfect?: number;
  tick_missrate_samples_perfectnet?: number;
  tick_missratenet_p75_x10?: number;
  tick_missratenet_p95_x10?: number;
  tick_missratenet_p99_x10?: number;
  recvmargin_p1?: number;
  recvmargin_p5?: number;
  recvmargin_p25?: number;
  recvmargin_p50?: number;
  recvmargin_p75?: number;
  recvmargin_p95?: number;
  netframe_jitter_p50?: number;
  netframe_jitter_p99?: number;
  interval_peakjitter_p50?: number;
  interval_peakjitter_p95?: number;
  packet_misdelivery_rate_p50_x4?: number;
  packet_misdelivery_rate_p95_x4?: number;
  net_ping_p5?: number;
  net_ping_p50?: number;
  net_ping_p95?: number;
  msgproc_usec_p50?: number;
  msgproc_usec_p95?: number;
  msgproc_usec_p99?: number;
  msgproc_usec_max?: number;
  msgproc_usec_avg_p50?: number;
  msgproc_usec_avg_p95?: number;
  msgproc_usec_avg_p99?: number;
  msgproc_usec_avg_max?: number;
  queuedmsgs_p50?: number;
  queuedmsgs_p95?: number;
  queuedmsgs_p99?: number;
  queuedmsgs_max?: number;
}

export interface CMsgSource2PerfIntervalSample {
  frame_time_max_ms?: number;
  frame_time_avg_ms?: number;
  frame_time_min_ms?: number;
  frame_count?: number;
  frame_time_total_ms?: number;
  tags?: CMsgSource2PerfIntervalSample.Tag[];
}

export namespace CMsgSource2PerfIntervalSample {
  export interface Tag {
    tag?: string;
    max_value?: number;
  }
}

export interface CMsgSource2PlayStatsPackedRecordList {
  record_name?: string;
  field_defs?: CMsgSource2PlayStatsPackedRecordList.FieldDef[];
  record_count?: number;
  uint64_vals?: bigint[];
  uint32_vals?: number[];
  uint16_vals?: number[];
  uint8_vals?: number[];
  int64_vals?: bigint[];
  int32_vals?: number[];
  int16_vals?: number[];
  int8_vals?: number[];
  float64_vals?: number[];
  float32_vals?: number[];
  bool_vals?: boolean[];
  string_vals?: string[];
  low_cardinality_string_vals?: string[];
  utcdatetime_vals?: number[];
  steamidtrustbucket_vals?: bigint[];
  trustbucket_vals?: CMsgSource2PlayStatsPackedRecordList.SteamIDList[];
  steamid_vals?: bigint[];
}

export namespace CMsgSource2PlayStatsPackedRecordList {
  export interface FieldDef {
    field_name?: string;
    field_type?: Enums.ESource2PlayStatsFieldType;
  }

  export interface SteamIDList {
    steamid?: bigint[];
  }
}

export interface CMsgSource2SystemSpecs {
  cpu_id?: string;
  cpu_brand?: string;
  cpu_model?: number;
  cpu_num_physical?: number;
  cpu_num_logical?: number;
  cpu_num_performance?: number;
  cpu_num_efficiency?: number;
  ram_physical_total_mb?: number;
  gpu_rendersystem_dll_name?: string;
  gpu_vendor_id?: number;
  gpu_driver_name?: string;
  gpu_driver_version_high?: number;
  gpu_driver_version_low?: number;
  gpu_dx_support_level?: number;
  gpu_texture_memory_size_mb?: number;
  backbuffer_width?: number;
  backbuffer_height?: number;
  thread_pool_workers?: number;
}

export interface CMsgSource2VProfLiteReport {
  total?: CMsgSource2VProfLiteReportItem;
  items?: CMsgSource2VProfLiteReportItem[];
  discarded_frames?: number;
}

export interface CMsgSource2VProfLiteReportItem {
  name?: string;
  active_samples?: number;
  active_samples_1secmax?: number;
  usec_max?: number;
  usec_avg_active?: number;
  usec_p50_active?: number;
  usec_p99_active?: number;
  usec_avg_all?: number;
  usec_p50_all?: number;
  usec_p99_all?: number;
  usec_1secmax_avg_active?: number;
  usec_1secmax_p50_active?: number;
  usec_1secmax_p95_active?: number;
  usec_1secmax_p99_active?: number;
  usec_1secmax_avg_all?: number;
  usec_1secmax_p50_all?: number;
  usec_1secmax_p95_all?: number;
  usec_1secmax_p99_all?: number;
}

export interface CMsgSteamDatagramCachedCredentialsForApp {
  private_key?: Buffer;
  cert?: Buffer;
  relay_tickets?: Buffer[];
}

export interface CMsgSteamDatagramCertificate {
  key_type?: CMsgSteamDatagramCertificate.EKeyType;
  key_data?: Buffer;
  legacy_steam_id?: bigint;
  legacy_identity_binary?: CMsgSteamNetworkingIdentityLegacyBinary;
  identity_string?: string;
  gameserver_datacenter_ids?: number[];
  time_created?: number;
  time_expiry?: number;
  app_ids?: number[];
  ip_addresses?: string[];
}

export namespace CMsgSteamDatagramCertificate {
  export const EKeyType = {
    INVALID: 0,
    ED25519: 1,
  } as const;

  export type EKeyType = (typeof EKeyType)[keyof typeof EKeyType];
}

export interface CMsgSteamDatagramCertificateRequest {
  cert?: CMsgSteamDatagramCertificate;
}

export interface CMsgSteamDatagramCertificateSigned {
  cert?: Buffer;
  ca_key_id?: bigint;
  ca_signature?: Buffer;
  private_key_data?: Buffer;
}

export interface CMsgSteamDatagramClientPingSampleReply {
  connection_id?: number;
  relay_override_active?: boolean;
  tos?: CMsgTOSTreatment;
  pops?: CMsgSteamDatagramClientPingSampleReply.POP[];
  legacy_data_centers?: CMsgSteamDatagramClientPingSampleReply.LegacyDataCenter[];
}

export namespace CMsgSteamDatagramClientPingSampleReply {
  export interface POP {
    pop_id?: number;
    default_front_ping_ms?: number;
    cluster_penalty?: number;
    alt_addresses?: CMsgSteamDatagramClientPingSampleReply.POP.AltAddress[];
    default_e2e_ping_ms?: number;
    default_e2e_score?: number;
    p2p_via_peer_relay_pop_id?: number;
    best_dc_ping_ms?: number;
    best_dc_score?: number;
    best_dc_via_relay_pop_id?: number;
    default_dc_ping_ms?: number;
    default_dc_score?: number;
    default_dc_via_relay_pop_id?: number;
    test_dc_ping_ms?: number;
    test_dc_score?: number;
    test_dc_via_relay_pop_id?: number;
  }

  export namespace POP {
    export interface AltAddress {
      id?: string;
      front_ping_ms?: number;
      penalty?: number;
    }
  }

  export interface LegacyDataCenter {
    data_center_id?: number;
    best_dc_via_relay_pop_id?: number;
    best_dc_ping_ms?: number;
  }
}

export interface CMsgSteamDatagramClientPingSampleRequest {
  connection_id?: number;
}

export interface CMsgSteamDatagramClientSwitchedPrimary {
  connection_id?: number;
  from_ip?: number;
  from_port?: number;
  from_router_cluster?: number;
  from_active_time?: number;
  from_active_packets_recv?: number;
  from_dropped_reason?: string;
  gap_ms?: number;
  from_quality_now?: CMsgSteamDatagramClientSwitchedPrimary.RouterQuality;
  to_quality_now?: CMsgSteamDatagramClientSwitchedPrimary.RouterQuality;
  from_quality_then?: CMsgSteamDatagramClientSwitchedPrimary.RouterQuality;
  to_quality_then?: CMsgSteamDatagramClientSwitchedPrimary.RouterQuality;
}

export namespace CMsgSteamDatagramClientSwitchedPrimary {
  export interface RouterQuality {
    score?: number;
    front_ping?: number;
    back_ping?: number;
    seconds_until_down?: number;
  }
}

export interface CMsgSteamDatagramConnectionClosed {
  to_connection_id?: number;
  from_connection_id?: number;
  from_identity_string?: string;
  legacy_from_identity_binary?: CMsgSteamNetworkingIdentityLegacyBinary;
  legacy_from_steam_id?: bigint;
  legacy_gameserver_relay_session_id?: number;
  to_relay_session_id?: number;
  from_relay_session_id?: number;
  forward_target_relay_routing_token?: Buffer;
  forward_target_revision?: number;
  relay_mode?: CMsgSteamDatagramConnectionClosed.ERelayMode;
  debug?: string;
  reason_code?: number;
  routing_secret?: bigint;
  not_primary_session?: boolean;
  not_primary_transport?: boolean;
  relay_override_active?: boolean;
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  p2p_routing_summary?: CMsgSteamDatagramP2PRoutingSummary;
}

export namespace CMsgSteamDatagramConnectionClosed {
  export const ERelayMode = {
    None: 0,
    EndToEnd: 1,
    ClosedByPeer: 2,
  } as const;

  export type ERelayMode = (typeof ERelayMode)[keyof typeof ERelayMode];
}

export interface CMsgSteamDatagramConnectionQuality {
  instantaneous?: CMsgSteamDatagramLinkInstantaneousStats;
  lifetime?: CMsgSteamDatagramLinkLifetimeStats;
}

export interface CMsgSteamDatagramConnectionStatsClientToRouter {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  client_connection_id?: number;
  seq_num_c2r?: number;
  seq_num_e2e?: number;
}

export namespace CMsgSteamDatagramConnectionStatsClientToRouter {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
    NOT_PRIMARY_SESSION: 8,
    CLIENT_RELAY_OVERRIDE: 32,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectionStatsP2PClientToRouter {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  p2p_routing_summary?: CMsgSteamDatagramP2PRoutingSummary;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  forward_target_relay_routing_token?: Buffer;
  forward_target_revision?: number;
  routes?: Buffer;
  ack_peer_routes_revision?: number;
  connection_id?: number;
  seq_num_c2r?: number;
  seq_num_e2e?: number;
}

export namespace CMsgSteamDatagramConnectionStatsP2PClientToRouter {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
    NOT_PRIMARY_SESSION: 8,
    NOT_PRIMARY_TRANSPORT_E2E: 16,
    CLIENT_RELAY_OVERRIDE: 32,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectionStatsP2PRouterToClient {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  seconds_until_shutdown?: number;
  migrate_request_ip?: number;
  migrate_request_port?: number;
  scoring_penalty_relay_cluster?: number;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  ack_forward_target_revision?: number;
  routes?: Buffer;
  ack_peer_routes_revision?: number;
  connection_id?: number;
  seq_num_r2c?: number;
  seq_num_e2e?: number;
}

export namespace CMsgSteamDatagramConnectionStatsP2PRouterToClient {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
    NOT_PRIMARY_TRANSPORT_E2E: 16,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectionStatsRouterToClient {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  seconds_until_shutdown?: number;
  migrate_request_ip?: number;
  migrate_request_port?: number;
  scoring_penalty_relay_cluster?: number;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  client_connection_id?: number;
  seq_num_r2c?: number;
  seq_num_e2e?: number;
}

export namespace CMsgSteamDatagramConnectionStatsRouterToClient {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectionStatsRouterToServer {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  seq_num_r2s?: number;
  seq_num_e2e?: number;
  client_identity_string?: string;
  legacy_client_steam_id?: bigint;
  relay_session_id?: number;
  client_connection_id?: number;
  server_connection_id?: number;
  routing_secret?: bigint;
}

export namespace CMsgSteamDatagramConnectionStatsRouterToServer {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectionStatsServerToRouter {
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  ack_relay?: number[];
  legacy_ack_e2e?: number[];
  flags?: number;
  seq_num_s2r?: number;
  seq_num_e2e?: number;
  relay_session_id?: number;
  client_connection_id?: number;
  server_connection_id?: number;
}

export namespace CMsgSteamDatagramConnectionStatsServerToRouter {
  export const Flags = {
    ACK_REQUEST_RELAY: 1,
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgSteamDatagramConnectOK {
  client_connection_id?: number;
  server_connection_id?: number;
  your_timestamp?: bigint;
  delay_time_usec?: number;
  gameserver_relay_session_id?: number;
  crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
  cert?: CMsgSteamDatagramCertificateSigned;
}

export interface CMsgSteamDatagramConnectRequest {
  connection_id?: number;
  my_timestamp?: bigint;
  ping_est_ms?: number;
  virtual_port?: number;
  gameserver_relay_session_id?: number;
  crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
  cert?: CMsgSteamDatagramCertificateSigned;
  routing_secret?: bigint;
  legacy_client_steam_id?: bigint;
}

export interface CMsgSteamDatagramDiagnostic {
  severity?: number;
  text?: string;
}

export interface CMsgSteamDatagramGameCoordinatorServerLogin {
  time_generated?: number;
  appid?: number;
  routing?: Buffer;
  appdata?: Buffer;
  legacy_identity_binary?: Buffer;
  identity_string?: string;
  dummy_steam_id?: bigint;
}

export interface CMsgSteamDatagramGameserverPingReplyData {
  echo_relay_unix_time?: number;
  echo?: Buffer;
  legacy_challenge?: bigint;
  legacy_router_timestamp?: number;
  data_center_id?: number;
  appid?: number;
  protocol_version?: number;
  build?: string;
  network_config_version?: bigint;
  my_unix_time?: number;
  routing_blob?: Buffer;
}

export interface CMsgSteamDatagramGameserverPingRequestBody {
  relay_popid?: number;
  your_public_ip?: CMsgSteamNetworkingIPAddress;
  your_public_port?: number;
  relay_unix_time?: bigint;
  routing_secret?: bigint;
  my_ips?: CMsgSteamNetworkingIPAddress[];
  echo?: Buffer;
}

export interface CMsgSteamDatagramGameserverPingRequestEnvelope {
  cert?: CMsgSteamDatagramCertificateSigned;
  signed_data?: Buffer;
  signature?: Buffer;
  legacy_your_public_ip?: number;
  legacy_your_public_port?: number;
  legacy_relay_unix_time?: number;
  legacy_challenge?: bigint;
  legacy_router_timestamp?: number;
  dummy_pad?: Buffer;
}

export interface CMsgSteamDatagramGameserverSessionEstablished {
  connection_id?: number;
  gameserver_identity_string?: string;
  seconds_until_shutdown?: number;
  seq_num_r2c?: number;
  dummy_legacy_identity_binary?: Buffer;
  legacy_gameserver_steamid?: bigint;
}

export interface CMsgSteamDatagramGameserverSessionRequest {
  ticket?: Buffer;
  challenge_time?: number;
  challenge?: bigint;
  client_connection_id?: number;
  server_connection_id?: number;
  network_config_version?: bigint;
  protocol_version?: number;
  platform?: string;
  build?: string;
  dev_gameserver_identity?: string;
  dev_client_cert?: CMsgSteamDatagramCertificateSigned;
}

export interface CMsgSteamDatagramHostedServerAddressPlaintext {
  ipv4?: number;
  ipv6?: Buffer;
  port?: number;
  routing_secret?: bigint;
  protocol_version?: number;
}

export interface CMsgSteamDatagramLinkInstantaneousStats {
  out_packets_per_sec_x10?: number;
  out_bytes_per_sec?: number;
  in_packets_per_sec_x10?: number;
  in_bytes_per_sec?: number;
  ping_ms?: number;
  packets_dropped_pct?: number;
  packets_weird_sequence_pct?: number;
  peak_jitter_usec?: number;
}

export interface CMsgSteamDatagramLinkLifetimeStats {
  connected_seconds?: number;
  packets_sent?: bigint;
  kb_sent?: bigint;
  packets_recv?: bigint;
  kb_recv?: bigint;
  packets_recv_sequenced?: bigint;
  packets_recv_dropped?: bigint;
  packets_recv_out_of_order?: bigint;
  packets_recv_out_of_order_corrected?: bigint;
  packets_recv_duplicate?: bigint;
  packets_recv_lurch?: bigint;
  multipath_packets_recv_sequenced?: bigint[];
  multipath_packets_recv_later?: bigint[];
  multipath_send_enabled?: number;
  quality_histogram_100?: number;
  quality_histogram_99?: number;
  quality_histogram_97?: number;
  quality_histogram_95?: number;
  quality_histogram_90?: number;
  quality_histogram_75?: number;
  quality_histogram_50?: number;
  quality_histogram_1?: number;
  quality_histogram_dead?: number;
  quality_ntile_2nd?: number;
  quality_ntile_5th?: number;
  quality_ntile_25th?: number;
  quality_ntile_50th?: number;
  ping_histogram_25?: number;
  ping_histogram_50?: number;
  ping_histogram_75?: number;
  ping_histogram_100?: number;
  ping_histogram_125?: number;
  ping_histogram_150?: number;
  ping_histogram_200?: number;
  ping_histogram_300?: number;
  ping_histogram_max?: number;
  ping_ntile_5th?: number;
  ping_ntile_50th?: number;
  ping_ntile_75th?: number;
  ping_ntile_95th?: number;
  ping_ntile_98th?: number;
  jitter_histogram_negligible?: number;
  jitter_histogram_1?: number;
  jitter_histogram_2?: number;
  jitter_histogram_5?: number;
  jitter_histogram_10?: number;
  jitter_histogram_20?: number;
}

export interface CMsgSteamDatagramNoConnection {
  to_connection_id?: number;
  from_connection_id?: number;
  legacy_gameserver_relay_session_id?: number;
  to_relay_session_id?: number;
  from_relay_session_id?: number;
  from_identity_string?: string;
  legacy_from_steam_id?: bigint;
  end_to_end?: boolean;
  not_primary_session?: boolean;
  not_primary_transport?: boolean;
  relay_override_active?: boolean;
  quality_relay?: CMsgSteamDatagramConnectionQuality;
  quality_e2e?: CMsgSteamDatagramConnectionQuality;
  p2p_routing_summary?: CMsgSteamDatagramP2PRoutingSummary;
  routing_secret?: bigint;
  dummy_pad?: number;
}

export interface CMsgSteamDatagramNoSessionRelayToClient {
  connection_id?: number;
  your_public_ip?: number;
  your_public_port?: number;
  server_time?: number;
  challenge?: bigint;
  seconds_until_shutdown?: number;
}

export interface CMsgSteamDatagramNoSessionRelayToPeer {
  legacy_relay_session_id?: number;
  from_relay_session_id?: number;
  from_connection_id?: number;
  kludge_pad?: bigint;
}

export interface CMsgSteamDatagramP2PBadRouteRouterToClient {
  connection_id?: number;
  failed_relay_routing_token?: Buffer;
  ack_forward_target_revision?: number;
  kludge_pad?: bigint;
}

export interface CMsgSteamDatagramP2PRoutes {
  relay_clusters?: CMsgSteamDatagramP2PRoutes.RelayCluster[];
  routes?: CMsgSteamDatagramP2PRoutes.Route[];
  revision?: number;
}

export namespace CMsgSteamDatagramP2PRoutes {
  export interface RelayCluster {
    pop_id?: number;
    ping_ms?: number;
    score_penalty?: number;
    session_relay_routing_token?: Buffer;
  }

  export interface Route {
    my_pop_id?: number;
    your_pop_id?: number;
    legacy_score?: number;
    interior_score?: number;
  }
}

export interface CMsgSteamDatagramP2PRoutingSummary {
  ice?: CMsgSteamNetworkingICESessionSummary;
  sdr?: CMsgSteamNetworkingP2PSDRRoutingSummary;
}

export interface CMsgSteamDatagramP2PSessionEstablished {
  connection_id?: number;
  seconds_until_shutdown?: number;
  relay_routing_token?: Buffer;
  seq_num_r2c?: number;
}

export interface CMsgSteamDatagramP2PSessionRequest {
  cert?: CMsgSteamDatagramCertificateSigned;
  body?: Buffer;
  signature?: Buffer;
}

export interface CMsgSteamDatagramP2PSessionRequestBody {
  challenge_time?: number;
  challenge?: bigint;
  client_connection_id?: number;
  legacy_peer_steam_id?: bigint;
  peer_identity_string?: string;
  peer_connection_id?: number;
  encrypted_data?: Buffer;
  encryption_your_public_key_lead_byte?: number;
  encryption_my_ephemeral_public_key?: Buffer;
  protocol_version?: number;
  network_config_version?: bigint;
  platform?: string;
  build?: string;
}

export namespace CMsgSteamDatagramP2PSessionRequestBody {
  export interface EncryptedData {
    peer_identity_string?: string;
  }
}

export interface CMsgSteamDatagramRelayAuthTicket {
  time_expiry?: number;
  authorized_client_identity_string?: string;
  gameserver_identity_string?: string;
  authorized_public_ip?: number;
  gameserver_address?: Buffer;
  app_id?: number;
  virtual_port?: number;
  extra_fields?: CMsgSteamDatagramRelayAuthTicket.ExtraField[];
  legacy_authorized_steam_id?: bigint;
  legacy_gameserver_steam_id?: bigint;
  legacy_gameserver_pop_id?: number;
  legacy_authorized_client_identity_binary?: Buffer;
  legacy_gameserver_identity_binary?: Buffer;
}

export namespace CMsgSteamDatagramRelayAuthTicket {
  export interface ExtraField {
    name?: string;
    string_value?: string;
    int64_value?: bigint;
    fixed64_value?: bigint;
  }
}

export interface CMsgSteamDatagramRouterPingReply {
  client_timestamp?: number;
  latency_datacenter_ids?: number[];
  latency_ping_ms?: number[];
  latency_datacenter_ids_p2p?: number[];
  latency_ping_ms_p2p?: number[];
  your_public_ip?: number;
  your_public_port?: number;
  server_time?: number;
  challenge?: bigint;
  seconds_until_shutdown?: number;
  client_cookie?: number;
  recv_tos?: number;
  echo_sent_tos?: number;
  sent_tos?: number;
  echo_request_reply_tos?: number;
  scoring_penalty_relay_cluster?: number;
  flags?: number;
  route_exceptions?: CMsgSteamDatagramRouterPingReply.RouteException[];
  alt_addresses?: CMsgSteamDatagramRouterPingReply.AltAddress[];
  dummy_pad?: Buffer;
  dummy_varint?: bigint;
}

export namespace CMsgSteamDatagramRouterPingReply {
  export const Flags = {
    FLAG_MAYBE_MORE_DATA_CENTERS: 1,
    FLAG_MAYBE_MORE_ALT_ADDRESSES: 2,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];

  export interface RouteException {
    data_center_id?: number;
    flags?: number;
    penalty?: number;
  }

  export interface AltAddress {
    ipv4?: number;
    port?: number;
    penalty?: number;
    protocol?: CMsgSteamDatagramRouterPingReply.AltAddress.Protocol;
    id?: string;
  }

  export namespace AltAddress {
    export const Protocol = {
      DefaultProtocol: 0,
    } as const;

    export type Protocol = (typeof Protocol)[keyof typeof Protocol];
  }
}

export interface CMsgSteamDatagramSessionCryptInfo {
  key_type?: CMsgSteamDatagramSessionCryptInfo.EKeyType;
  key_data?: Buffer;
  nonce?: bigint;
  protocol_version?: number;
  ciphers?: Enums.ESteamNetworkingSocketsCipher[];
}

export namespace CMsgSteamDatagramSessionCryptInfo {
  export const EKeyType = {
    INVALID: 0,
    CURVE25519: 1,
  } as const;

  export type EKeyType = (typeof EKeyType)[keyof typeof EKeyType];
}

export interface CMsgSteamDatagramSessionCryptInfoSigned {
  info?: Buffer;
  signature?: Buffer;
}

export interface CMsgSteamDatagramSetSecondaryAddressRequest {
  client_main_ip?: number;
  client_main_port?: number;
  client_connection_id?: number;
  client_identity?: string;
  request_send_duplication?: boolean;
  kludge_pad?: Buffer;
}

export interface CMsgSteamDatagramSetSecondaryAddressResult {
  success?: boolean;
  message?: string;
}

export interface CMsgSteamDatagramSignedGameCoordinatorServerLogin {
  cert?: CMsgSteamDatagramCertificateSigned;
  login?: Buffer;
  signature?: Buffer;
}

export interface CMsgSteamDatagramSignedMessageGeneric {
  cert?: CMsgSteamDatagramCertificateSigned;
  signed_data?: Buffer;
  signature?: Buffer;
  dummy_pad?: Buffer;
}

export interface CMsgSteamDatagramSignedRelayAuthTicket {
  reserved_do_not_use?: bigint;
  ticket?: Buffer;
  signature?: Buffer;
  key_id?: bigint;
  certs?: CMsgSteamDatagramCertificateSigned[];
}

export interface CMsgSteamNetworkingICESessionSummary {
  failure_reason_code?: number;
  local_candidate_types?: number;
  remote_candidate_types?: number;
  initial_route_kind?: number;
  initial_ping?: number;
  initial_score?: number;
  negotiation_ms?: number;
  best_route_kind?: number;
  best_ping?: number;
  best_score?: number;
  best_time?: number;
  selected_seconds?: number;
  user_settings?: number;
  ice_enable_var?: number;
  local_candidate_types_allowed?: number;
}

export interface CMsgSteamNetworkingIdentityLegacyBinary {
  steam_id?: bigint;
  generic_bytes?: Buffer;
  generic_string?: string;
  ipv6_and_port?: Buffer;
}

export interface CMsgSteamNetworkingIPAddress {
  v4?: number;
  v6?: Buffer;
}

export interface CMsgSteamNetworkingP2PRendezvous {
  from_identity?: string;
  from_connection_id?: number;
  to_identity?: string;
  to_connection_id?: number;
  sdr_routes?: Buffer;
  ack_peer_routes_revision?: number;
  ice_enabled?: boolean;
  hosted_server_ticket?: Buffer;
  connect_request?: CMsgSteamNetworkingP2PRendezvous.ConnectRequest;
  connect_ok?: CMsgSteamNetworkingP2PRendezvous.ConnectOK;
  connection_closed?: CMsgSteamNetworkingP2PRendezvous.ConnectionClosed;
  ack_reliable_msg?: number;
  first_reliable_msg?: number;
  reliable_messages?: CMsgSteamNetworkingP2PRendezvous.ReliableMessage[];
  application_messages?: CMsgSteamNetworkingP2PRendezvous.ApplicationMessage[];
}

export namespace CMsgSteamNetworkingP2PRendezvous {
  export interface ConnectRequest {
    crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
    cert?: CMsgSteamDatagramCertificateSigned;
    to_virtual_port?: number;
    from_virtual_port?: number;
    from_fakeip?: string;
  }

  export interface ConnectOK {
    crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
    cert?: CMsgSteamDatagramCertificateSigned;
  }

  export interface ConnectionClosed {
    debug?: string;
    reason_code?: number;
  }

  export interface ReliableMessage {
    ice?: CMsgICERendezvous;
  }

  export interface ApplicationMessage {
    data?: Buffer;
    msg_num?: bigint;
    flags?: number;
    lane_idx?: number;
  }
}

export interface CMsgSteamNetworkingP2PSDRRoutingSummary {
  initial_ping?: number;
  initial_ping_front_local?: number;
  initial_ping_front_remote?: number;
  initial_score?: number;
  initial_pop_local?: number;
  initial_pop_remote?: number;
  best_ping?: number;
  best_ping_front_local?: number;
  best_ping_front_remote?: number;
  best_score?: number;
  best_pop_local?: number;
  best_pop_remote?: number;
  best_time?: number;
  negotiation_ms?: number;
  selected_seconds?: number;
}

export interface CMsgSteamSockets_UDP_ChallengeReply {
  connection_id?: number;
  challenge?: bigint;
  your_timestamp?: bigint;
  protocol_version?: number;
}

export interface CMsgSteamSockets_UDP_ChallengeRequest {
  connection_id?: number;
  my_timestamp?: bigint;
  protocol_version?: number;
}

export interface CMsgSteamSockets_UDP_ConnectionClosed {
  to_connection_id?: number;
  from_connection_id?: number;
  debug?: string;
  reason_code?: number;
}

export interface CMsgSteamSockets_UDP_ConnectOK {
  client_connection_id?: number;
  server_connection_id?: number;
  your_timestamp?: bigint;
  delay_time_usec?: number;
  crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
  cert?: CMsgSteamDatagramCertificateSigned;
  identity_string?: string;
  legacy_server_steam_id?: bigint;
  legacy_identity_binary?: CMsgSteamNetworkingIdentityLegacyBinary;
}

export interface CMsgSteamSockets_UDP_ConnectRequest {
  client_connection_id?: number;
  challenge?: bigint;
  my_timestamp?: bigint;
  ping_est_ms?: number;
  crypt?: CMsgSteamDatagramSessionCryptInfoSigned;
  cert?: CMsgSteamDatagramCertificateSigned;
  legacy_protocol_version?: number;
  identity_string?: string;
  legacy_client_steam_id?: bigint;
  legacy_identity_binary?: CMsgSteamNetworkingIdentityLegacyBinary;
}

export interface CMsgSteamSockets_UDP_NoConnection {
  from_connection_id?: number;
  to_connection_id?: number;
}

export interface CMsgSteamSockets_UDP_Stats {
  stats?: CMsgSteamDatagramConnectionQuality;
  flags?: number;
}

export namespace CMsgSteamSockets_UDP_Stats {
  export const Flags = {
    ACK_REQUEST_E2E: 2,
    ACK_REQUEST_IMMEDIATE: 4,
    NOT_PRIMARY_TRANSPORT_E2E: 16,
  } as const;

  export type Flags = (typeof Flags)[keyof typeof Flags];
}

export interface CMsgStoreGetUserData {
  price_sheet_version?: number;
  currency?: number;
}

export interface CMsgStoreGetUserDataResponse {
  result?: number;
  currency_deprecated?: number;
  country_deprecated?: string;
  price_sheet_version?: number;
  price_sheet?: Buffer;
}

export interface CMsgSystemBroadcast {
  message?: string;
}

export interface CMsgTEArmorRicochet {
  pos?: CMsgVector;
  dir?: CMsgVector;
}

export interface CMsgTEBaseBeam {
  modelindex?: bigint;
  haloindex?: bigint;
  startframe?: number;
  framerate?: number;
  life?: number;
  width?: number;
  endwidth?: number;
  fadelength?: number;
  amplitude?: number;
  color?: number;
  speed?: number;
  flags?: number;
}

export interface CMsgTEBeamEntPoint {
  base?: CMsgTEBaseBeam;
  startentity?: number;
  endentity?: number;
  start?: CMsgVector;
  end?: CMsgVector;
}

export interface CMsgTEBeamEnts {
  base?: CMsgTEBaseBeam;
  startentity?: number;
  endentity?: number;
}

export interface CMsgTEBeamPoints {
  base?: CMsgTEBaseBeam;
  start?: CMsgVector;
  end?: CMsgVector;
}

export interface CMsgTEBeamRing {
  base?: CMsgTEBaseBeam;
  startentity?: number;
  endentity?: number;
}

export interface CMsgTEBloodStream {
  origin?: CMsgVector;
  direction?: CMsgVector;
  color?: number;
  amount?: number;
}

export interface CMsgTEBubbles {
  mins?: CMsgVector;
  maxs?: CMsgVector;
  height?: number;
  count?: number;
  speed?: number;
}

export interface CMsgTEBubbleTrail {
  mins?: CMsgVector;
  maxs?: CMsgVector;
  waterz?: number;
  count?: number;
  speed?: number;
}

export interface CMsgTEDecal {
  origin?: CMsgVector;
  start?: CMsgVector;
  entity?: number;
  hitbox?: number;
  index?: number;
}

export interface CMsgTEDust {
  origin?: CMsgVector;
  size?: number;
  speed?: number;
  direction?: CMsgVector;
}

export interface CMsgTEEffectDispatch {
  effectdata?: CMsgEffectData;
}

export interface CMsgTEEnergySplash {
  pos?: CMsgVector;
  dir?: CMsgVector;
  explosive?: boolean;
}

export interface CMsgTEExplosion {
  origin?: CMsgVector;
  flags?: number;
  normal?: CMsgVector;
  radius?: number;
  magnitude?: number;
  affect_ragdolls?: boolean;
  sound_name?: string;
  explosion_type?: number;
  explosion_type_name?: number;
  create_debris?: boolean;
  debris_origin?: CMsgVector;
  debris_surfaceprop?: number;
}

export interface CMsgTEFireBullets {
  origin?: CMsgVector;
  angles?: CMsgQAngle;
  weapon_id?: number;
  mode?: number;
  seed?: number;
  player?: number;
  inaccuracy?: number;
  recoil_index?: number;
  spread?: number;
  sound_type?: number;
  item_def_index?: number;
  sound_dsp_effect?: number;
  ent_origin?: CMsgVector;
  num_bullets_remaining?: number;
  attack_type?: number;
  player_inair?: boolean;
  player_scoped?: boolean;
  tick?: number;
  extra?: CMsgTEFireBullets.Extra;
}

export namespace CMsgTEFireBullets {
  export interface Extra {
    aim_punch?: CMsgQAngle;
    attack_tick_count?: number;
    attack_tick_frac?: number;
    render_tick_count?: number;
    render_tick_frac?: number;
    inaccuracy_move?: number;
    inaccuracy_air?: number;
    type?: number;
  }
}

export interface CMsgTEFizz {
  entity?: number;
  density?: number;
  current?: number;
}

export interface CMsgTEGlowSprite {
  origin?: CMsgVector;
  scale?: number;
  life?: number;
  brightness?: number;
}

export interface CMsgTEImpact {
  origin?: CMsgVector;
  normal?: CMsgVector;
  type?: number;
}

export interface CMsgTELargeFunnel {
  origin?: CMsgVector;
  reversed?: number;
}

export interface CMsgTEMuzzleFlash {
  origin?: CMsgVector;
  angles?: CMsgQAngle;
  scale?: number;
  type?: number;
}

export interface CMsgTEPhysicsProp {
  origin?: CMsgVector;
  velocity?: CMsgVector;
  angles?: CMsgQAngle;
  skin?: number;
  flags?: number;
  effects?: number;
  color?: number;
  modelindex?: bigint;
  unused_breakmodelsnottomake?: number;
  scale?: number;
  dmgpos?: CMsgVector;
  dmgdir?: CMsgVector;
  dmgtype?: number;
}

export interface CMsgTEPlayerAnimEvent {
  player?: number;
  event?: number;
  data?: number;
}

export interface CMsgTERadioIcon {
  player?: number;
}

export interface CMsgTEShatterSurface {
  origin?: CMsgVector;
  angles?: CMsgQAngle;
  force?: CMsgVector;
  forcepos?: CMsgVector;
  width?: number;
  height?: number;
  shardsize?: number;
  surfacetype?: number;
  frontcolor?: number;
  backcolor?: number;
}

export interface CMsgTESmoke {
  origin?: CMsgVector;
  scale?: number;
}

export interface CMsgTESparks {
  origin?: CMsgVector;
  magnitude?: number;
  length?: number;
  direction?: CMsgVector;
}

export interface CMsgTEWorldDecal {
  origin?: CMsgVector;
  normal?: CMsgVector;
  index?: number;
}

export interface CMsgTOSTreatment {
  l4s_detect?: string;
  up_ecn1?: string;
  down_dscp45?: string;
}

export interface CMsgTransform {
  position?: CMsgVector;
  scale?: number;
  orientation?: CMsgQuaternion;
}

export interface CMsgUpdateItemSchema {
  items_game?: Buffer;
  item_schema_version?: number;
  items_game_url?: string;
}

export interface CMsgUseItem {
  item_id?: bigint;
  target_steam_id?: bigint;
  gift__potential_targets?: number[];
  initiator_steam_id?: bigint;
}

export interface CMsgVDebugGameSessionIDEvent {
  clientid?: number;
  gamesessionid?: string;
}

export interface CMsgVector {
  x?: number;
  y?: number;
  z?: number;
  w?: number;
}

export interface CMsgVector2D {
  x?: number;
  y?: number;
}

export interface CMsgVoiceAudio {
  format?: Enums.VoiceDataFormat_t;
  voice_data?: Buffer;
  sequence_bytes?: number;
  section_number?: number;
  sample_rate?: number;
  uncompressed_sample_offset?: number;
  num_packets?: number;
  packet_offsets?: number[];
  voice_level?: number;
}

export interface CMsgVolatileContainerPricesheet {
  version?: number;
  entries?: CMsgVolatileContainerPricesheet.Entry[];
}

export namespace CMsgVolatileContainerPricesheet {
  export interface Entry {
    key?: bigint;
    cost?: number;
    trend?: number;
    low?: number;
    high?: number;
  }
}

export interface CNETMsg_DebugOverlay {
  etype?: number;
  vectors?: CMsgVector[];
  colors?: CMsgRGBA[];
  dimensions?: number[];
  times?: number[];
  bools?: boolean[];
  uint64s?: bigint[];
  strings?: string[];
}

export type CNETMsg_NOP = Record<string, never>;

export interface CNETMsg_SetConVar {
  convars?: CMsg_CVars;
}

export interface CNETMsg_SignonState {
  signon_state?: Enums.SignonState_t;
  spawn_count?: number;
  num_server_players?: number;
  players_networkids?: string[];
  map_name?: string;
  addons?: string;
}

export interface CNETMsg_SpawnGroup_Load {
  worldname?: string;
  entitylumpname?: string;
  entityfiltername?: string;
  spawngrouphandle?: number;
  spawngroupownerhandle?: number;
  world_offset_pos?: CMsgVector;
  world_offset_angle?: CMsgQAngle;
  spawngroupmanifest?: Buffer;
  flags?: number;
  tickcount?: number;
  manifestincomplete?: boolean;
  localnamefixup?: string;
  parentnamefixup?: string;
  manifestloadpriority?: number;
  worldgroupid?: number;
  creationsequence?: number;
  savegamefilename?: string;
  spawngroupparenthandle?: number;
  leveltransition?: boolean;
  worldgroupname?: string;
}

export interface CNETMsg_SpawnGroup_LoadCompleted {
  spawngrouphandle?: number;
}

export interface CNETMsg_SpawnGroup_ManifestUpdate {
  spawngrouphandle?: number;
  spawngroupmanifest?: Buffer;
  manifestincomplete?: boolean;
}

export interface CNETMsg_SpawnGroup_SetCreationTick {
  spawngrouphandle?: number;
  tickcount?: number;
  creationsequence?: number;
}

export interface CNETMsg_SpawnGroup_Unload {
  spawngrouphandle?: number;
  flags?: number;
  tickcount?: number;
}

export interface CNETMsg_SplitScreenUser {
  slot?: number;
}

export interface CNETMsg_StringCmd {
  command?: string;
  prediction_sync?: number;
}

export interface CNETMsg_Tick {
  tick?: number;
  host_computationtime?: number;
  host_computationtime_std_deviation?: number;
  legacy_host_loss?: number;
  host_unfiltered_frametime?: number;
  hltv_replay_flags?: number;
  expected_long_tick?: number;
  expected_long_tick_reason?: string;
  host_frame_dropped_pct_x10?: number;
  host_frame_irregular_arrival_pct_x10?: number;
}

export interface COAuthToken_ImplicitGrantNoPrompt_Request {
  clientid?: string;
}

export interface COAuthToken_ImplicitGrantNoPrompt_Response {
  access_token?: string;
  redirect_uri?: string;
}

export interface CP2P_Ping {
  send_time?: bigint;
  is_reply?: boolean;
}

export interface CP2P_TextMessage {
  text?: Buffer;
}

export interface CP2P_Voice {
  audio?: CMsgVoiceAudio;
  broadcast_group?: number;
}

export namespace CP2P_Voice {
  export const Handler_Flags = {
    Played_Audio: 1,
  } as const;

  export type Handler_Flags = (typeof Handler_Flags)[keyof typeof Handler_Flags];
}

export interface CP2P_VRAvatarPosition {
  body_parts?: CP2P_VRAvatarPosition.COrientation[];
  hat_id?: number;
  scene_id?: number;
  world_scale?: number;
}

export namespace CP2P_VRAvatarPosition {
  export interface COrientation {
    pos?: CMsgVector;
    ang?: CMsgQAngle;
  }
}

export interface CP2P_WatchSynchronization {
  demo_tick?: number;
  paused?: boolean;
  tv_listen_voice_indices?: bigint;
  dota_spectator_mode?: number;
  dota_spectator_watching_broadcaster?: boolean;
  dota_spectator_hero_index?: number;
  dota_spectator_autospeed?: number;
  dota_replay_speed?: number;
}

export type CPlayer_AcceptSSA_Request = Record<string, never>;

export type CPlayer_AcceptSSA_Response = Record<string, never>;

export interface CPlayer_AddFriend_Request {
  steamid?: bigint;
}

export interface CPlayer_AddFriend_Response {
  invite_sent?: boolean;
  friend_relationship?: number;
}

export interface CPlayer_CommunityPreferences {
  hide_adult_content_violence?: boolean;
  hide_adult_content_sex?: boolean;
  parenthesize_nicknames?: boolean;
  timestamp_updated?: number;
}

export type CPlayer_GetCommunityPreferences_Request = Record<string, never>;

export interface CPlayer_GetCommunityPreferences_Response {
  preferences?: CPlayer_CommunityPreferences;
}

export interface CPlayer_GetFriendsGameplayInfo_Request {
  appid?: number;
}

export interface CPlayer_GetFriendsGameplayInfo_Response {
  your_info?: CPlayer_GetFriendsGameplayInfo_Response.OwnGameplayInfo;
  in_game?: CPlayer_GetFriendsGameplayInfo_Response.FriendsGameplayInfo[];
  played_recently?: CPlayer_GetFriendsGameplayInfo_Response.FriendsGameplayInfo[];
  played_ever?: CPlayer_GetFriendsGameplayInfo_Response.FriendsGameplayInfo[];
  owns?: CPlayer_GetFriendsGameplayInfo_Response.FriendsGameplayInfo[];
  in_wishlist?: CPlayer_GetFriendsGameplayInfo_Response.FriendsGameplayInfo[];
}

export namespace CPlayer_GetFriendsGameplayInfo_Response {
  export interface FriendsGameplayInfo {
    steamid?: bigint;
    minutes_played?: number;
    minutes_played_forever?: number;
  }

  export interface OwnGameplayInfo {
    steamid?: bigint;
    minutes_played?: number;
    minutes_played_forever?: number;
    in_wishlist?: boolean;
    owned?: boolean;
  }
}

export interface CPlayer_GetGameBadgeLevels_Request {
  appid?: number;
}

export interface CPlayer_GetGameBadgeLevels_Response {
  player_level?: number;
  badges?: CPlayer_GetGameBadgeLevels_Response.Badge[];
}

export namespace CPlayer_GetGameBadgeLevels_Response {
  export interface Badge {
    level?: number;
    series?: number;
    border_color?: number;
  }
}

export interface CPlayer_GetLastPlayedTimes_Request {
  min_last_played?: number;
}

export interface CPlayer_GetLastPlayedTimes_Response {
  games?: CPlayer_GetLastPlayedTimes_Response.Game[];
}

export namespace CPlayer_GetLastPlayedTimes_Response {
  export interface Game {
    appid?: number;
    last_playtime?: number;
    playtime_2weeks?: number;
    playtime_forever?: number;
    first_playtime?: number;
  }
}

export type CPlayer_GetMutualFriendsForIncomingInvites_Request = Record<string, never>;

export interface CPlayer_GetMutualFriendsForIncomingInvites_Response {
  incoming_invite_mutual_friends_lists?: CPlayer_IncomingInviteMutualFriendList[];
}

export interface CPlayer_GetNewSteamAnnouncementState_Request {
  language?: number;
}

export interface CPlayer_GetNewSteamAnnouncementState_Response {
  state?: number;
  announcement_headline?: string;
  announcement_url?: string;
  time_posted?: number;
  announcement_gid?: bigint;
}

export type CPlayer_GetNicknameList_Request = Record<string, never>;

export interface CPlayer_GetNicknameList_Response {
  nicknames?: CPlayer_GetNicknameList_Response.PlayerNickname[];
}

export namespace CPlayer_GetNicknameList_Response {
  export interface PlayerNickname {
    accountid?: number;
    nickname?: string;
  }
}

export type CPlayer_GetPerFriendPreferences_Request = Record<string, never>;

export interface CPlayer_GetPerFriendPreferences_Response {
  preferences?: PerFriendPreferences[];
}

export interface CPlayer_IgnoreFriend_Request {
  steamid?: bigint;
  unignore?: boolean;
}

export interface CPlayer_IgnoreFriend_Response {
  friend_relationship?: number;
}

export interface CPlayer_IncomingInviteMutualFriendList {
  steamid?: bigint;
  mutual_friend_account_ids?: number[];
}

export interface CPlayer_RemoveFriend_Request {
  steamid?: bigint;
}

export interface CPlayer_RemoveFriend_Response {
  friend_relationship?: number;
}

export interface CPlayer_SetCommunityPreferences_Request {
  preferences?: CPlayer_CommunityPreferences;
}

export type CPlayer_SetCommunityPreferences_Response = Record<string, never>;

export interface CPlayer_SetPerFriendPreferences_Request {
  preferences?: PerFriendPreferences;
}

export type CPlayer_SetPerFriendPreferences_Response = Record<string, never>;

export interface CPlayer_UpdateSteamAnnouncementLastRead_Request {
  announcement_gid?: bigint;
  time_posted?: number;
}

export type CPlayer_UpdateSteamAnnouncementLastRead_Response = Record<string, never>;

export interface CPredictionEvent_Diagnostic {
  id?: number;
  requested_sync?: number;
  requested_player_index?: number;
  execution_sync?: number[];
}

export interface CPredictionEvent_StringCommand {
  command?: string;
}

export interface CPredictionEvent_Teleport {
  origin?: CMsgVector;
  angles?: CMsgQAngle;
  drop_to_ground_range?: number;
  velocity?: CMsgVector;
}

export interface CPreMatchInfoData {
  predictions_pct?: number;
  draft?: CDataGCCStrike15_v2_TournamentMatchDraft;
  stats?: CPreMatchInfoData.TeamStats[];
  wins?: number[];
}

export namespace CPreMatchInfoData {
  export interface TeamStats {
    match_info_idxtxt?: number;
    match_info_txt?: string;
    match_info_teams?: string[];
  }
}

export interface CProductInfo_SetRichPresenceLocalization_Request {
  appid?: number;
  languages?: CProductInfo_SetRichPresenceLocalization_Request.LanguageSection[];
  steamid?: bigint;
}

export namespace CProductInfo_SetRichPresenceLocalization_Request {
  export interface Token {
    token?: string;
    value?: string;
  }

  export interface LanguageSection {
    language?: string;
    tokens?: CProductInfo_SetRichPresenceLocalization_Request.Token[];
  }
}

export type CProductInfo_SetRichPresenceLocalization_Response = Record<string, never>;

export interface CPublishedFile_GetDetails_Request {
  publishedfileids?: bigint[];
  includetags?: boolean;
  includeadditionalpreviews?: boolean;
  includechildren?: boolean;
  includekvtags?: boolean;
  includevotes?: boolean;
  short_description?: boolean;
}

export interface CPublishedFile_GetDetails_Response {
  publishedfiledetails?: PublishedFileDetails[];
}

export interface CPublishedFile_GetUserFiles_Request {
  appid?: number;
  page?: number;
  numperpage?: number;
  sortmethod?: string;
  totalonly?: boolean;
  privacy?: number;
  ids_only?: boolean;
  requiredtags?: string[];
  excludedtags?: string[];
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
}

export interface CPublishedFile_Publish_Response {
  publishedfileid?: bigint;
  redirect_uri?: string;
}

export interface CPublishedFile_RefreshVotingQueue_Request {
  appid?: number;
  matching_file_type?: number;
  tags?: string[];
  match_all_tags?: boolean;
  excluded_tags?: string[];
  desired_queue_size?: number;
}

export type CPublishedFile_RefreshVotingQueue_Response = Record<string, never>;

export interface CPublishedFile_Subscribe_Request {
  publishedfileid?: bigint;
  list_type?: number;
  appid?: number;
  notify_client?: boolean;
}

export type CPublishedFile_Subscribe_Response = Record<string, never>;

export interface CPublishedFile_Unsubscribe_Request {
  publishedfileid?: bigint;
  list_type?: number;
  appid?: number;
  notify_client?: boolean;
}

export type CPublishedFile_Unsubscribe_Response = Record<string, never>;

export interface CPublishedFile_Update_Request {
  appid?: number;
  publishedfileid?: bigint;
  title?: string;
  file_description?: string;
  visibility?: number;
  tags?: string[];
  filename?: string;
  preview_filename?: string;
}

export type CPublishedFile_Update_Response = Record<string, never>;

export interface CQuest_PublisherAddCommunityItemsToPlayer_Request {
  steamid?: bigint;
  appid?: number;
  match_item_type?: number;
  match_item_class?: number;
  prefix_item_name?: string;
  attributes?: CQuest_PublisherAddCommunityItemsToPlayer_Request.Attribute[];
  note?: string;
}

export namespace CQuest_PublisherAddCommunityItemsToPlayer_Request {
  export interface Attribute {
    attribute?: number;
    value?: bigint;
  }
}

export interface CQuest_PublisherAddCommunityItemsToPlayer_Response {
  items_matched?: number;
  items_granted?: number;
}

export interface CSGOInputHistoryEntryPB {
  view_angles?: CMsgQAngle;
  render_tick_count?: number;
  render_tick_fraction?: number;
  player_tick_count?: number;
  player_tick_fraction?: number;
  cl_interp?: CSGOInterpolationInfoPB_CL;
  sv_interp0?: CSGOInterpolationInfoPB;
  sv_interp1?: CSGOInterpolationInfoPB;
  player_interp?: CSGOInterpolationInfoPB;
  frame_number?: number;
  target_ent_index?: number;
  shoot_position?: CMsgVector;
  target_head_pos_check?: CMsgVector;
  target_abs_pos_check?: CMsgVector;
  target_abs_ang_check?: CMsgQAngle;
}

export interface CSGOInterpolationInfoPB {
  src_tick?: number;
  dst_tick?: number;
  frac?: number;
}

export interface CSGOInterpolationInfoPB_CL {
  frac?: number;
}

export interface CSGOUserCmdPB {
  base?: CBaseUserCmdPB;
  input_history?: CSGOInputHistoryEntryPB[];
  attack1_start_history_index?: number;
  attack2_start_history_index?: number;
  left_hand_desired?: boolean;
  is_predicting_body_shot_fx?: boolean;
  is_predicting_head_shot_fx?: boolean;
  is_predicting_kill_ragdolls?: boolean;
}

export interface CSOAccountItemPersonalStore {
  generation_time?: number;
  redeemable_balance?: number;
  items?: bigint[];
}

export interface CSOAccountKeychainRemoveToolCharges {
  charges?: number;
}

export interface CSOAccountRecurringMission {
  account_id?: number;
  mission_id?: number;
  period?: number;
  progress?: number;
}

export interface CSOAccountRecurringSubscription {
  time_next_cycle?: number;
  time_initiated?: number;
}

export interface CSOAccountSeasonalOperation {
  season_value?: number;
  tier_unlocked?: number;
  premium_tiers?: number;
  mission_id?: number;
  missions_completed?: number;
  redeemable_balance?: number;
  season_pass_time?: number;
}

export interface CSOAccountXpShop {
  generation_time?: number;
  redeemable_balance?: number;
  xp_tracks?: number[];
}

export interface CSOAccountXpShopBids {
  campaign_id?: number;
  redeem_id?: number;
  expected_cost?: number;
  generation_time?: number;
}

export interface CSOEconClaimCode {
  account_id?: number;
  code_type?: number;
  time_acquired?: number;
  code?: string;
}

export interface CSOEconCoupon {
  entryid?: number;
  defidx?: number;
  expiration_date?: number;
}

export interface CSOEconEquipSlot {
  account_id?: number;
  class_id?: number;
  slot_id?: number;
  item_id?: bigint;
  item_definition?: number;
}

export interface CSOEconGameAccountClient {
  additional_backpack_slots?: number;
  trade_ban_expiration?: number;
  bonus_xp_timestamp_refresh?: number;
  bonus_xp_usedflags?: number;
  elevated_state?: number;
  elevated_timestamp?: number;
}

export interface CSOEconItem {
  id?: bigint;
  account_id?: number;
  inventory?: number;
  def_index?: number;
  quantity?: number;
  level?: number;
  quality?: number;
  flags?: number;
  origin?: number;
  custom_name?: string;
  custom_desc?: string;
  attribute?: CSOEconItemAttribute[];
  interior_item?: CSOEconItem;
  in_use?: boolean;
  style?: number;
  original_id?: bigint;
  equipped_state?: CSOEconItemEquipped[];
  rarity?: number;
}

export interface CSOEconItemAttribute {
  def_index?: number;
  value?: number;
  value_bytes?: Buffer;
}

export interface CSOEconItemDropRateBonus {
  account_id?: number;
  expiration_date?: number;
  bonus?: number;
  bonus_count?: number;
  item_id?: bigint;
  def_index?: number;
}

export interface CSOEconItemEquipped {
  new_class?: number;
  new_slot?: number;
}

export interface CSOEconItemEventTicket {
  account_id?: number;
  event_id?: number;
  item_id?: bigint;
}

export interface CSOEconItemLeagueViewPass {
  account_id?: number;
  league_id?: number;
  admin?: number;
  itemindex?: number;
}

export interface CSOEconRentalHistory {
  account_id?: number;
  crate_item_id?: bigint;
  crate_def_index?: number;
  issue_date?: number;
  expiration_date?: number;
}

export interface CSOGameAccountSteamChina {
  time_last_update?: number;
  time_comms_ban?: number;
  time_play_ban?: number;
}

export interface CSOItemCriteria {
  item_level?: number;
  item_quality?: number;
  item_level_set?: boolean;
  item_quality_set?: boolean;
  initial_inventory?: number;
  initial_quantity?: number;
  ignore_enabled_flag?: boolean;
  conditions?: CSOItemCriteriaCondition[];
  item_rarity?: number;
  item_rarity_set?: boolean;
  recent_only?: boolean;
}

export interface CSOItemCriteriaCondition {
  op?: number;
  field?: string;
  required?: boolean;
  float_value?: number;
  string_value?: string;
}

export interface CSOItemRecipe {
  def_index?: number;
  name?: string;
  n_a?: string;
  desc_inputs?: string;
  desc_outputs?: string;
  di_a?: string;
  di_b?: string;
  di_c?: string;
  do_a?: string;
  do_b?: string;
  do_c?: string;
  requires_all_same_class?: boolean;
  requires_all_same_slot?: boolean;
  class_usage_for_output?: number;
  slot_usage_for_output?: number;
  set_for_output?: number;
  input_items_criteria?: CSOItemCriteria[];
  output_items_criteria?: CSOItemCriteria[];
  input_item_dupe_counts?: number[];
}

export interface CSOLobbyInvite {
  group_id?: bigint;
  sender_id?: bigint;
  sender_name?: string;
}

export interface CSOPartyInvite {
  group_id?: bigint;
  sender_id?: bigint;
  sender_name?: string;
}

export interface CSOPersonaDataPublic {
  player_level?: number;
  commendation?: PlayerCommendationInfo;
  elevated_state?: boolean;
  xp_trail_timestamp_refresh?: number;
  xp_trail_level?: number;
  clan_id?: number;
  clan_tag?: string;
}

export interface CSOQuestProgress {
  questid?: number;
  points_remaining?: number;
  bonus_points?: number;
}

export interface CSource2Metrics_FetchMapData_Request {
  appid?: number;
  map_name?: string;
  game_type?: number;
  game_mode?: number;
  param?: string;
  time_span?: number;
}

export interface CSource2Metrics_FetchMapData_Response {
  results?: CSource2Metrics_FetchMapData_Response.MapData[];
}

export namespace CSource2Metrics_FetchMapData_Response {
  export interface MapData {
    name?: string;
    type?: string;
    data?: string;
  }
}

export interface CSource2Metrics_MatchPerfSummary_Notification {
  appid?: number;
  game_mode?: string;
  server_build_id?: number;
  server_popid?: number;
  server_profile?: CMsgSource2VProfLiteReport;
  clients?: CSource2Metrics_MatchPerfSummary_Notification.Client[];
  map?: string;
}

export namespace CSource2Metrics_MatchPerfSummary_Notification {
  export interface Client {
    system_specs?: CMsgSource2SystemSpecs;
    profile?: CMsgSource2VProfLiteReport;
    build_id?: number;
    downstream_flow?: CMsgSource2NetworkFlowQuality;
    upstream_flow?: CMsgSource2NetworkFlowQuality;
    steamid?: bigint;
    perf_samples?: CMsgSource2PerfIntervalSample[];
  }
}

export interface CSource2Metrics_RecordPlayStats_Notification {
  record_types?: CMsgSource2PlayStatsPackedRecordList[];
  appid?: number;
}

export interface CSOVolatileItemClaimedRewards {
  defidx?: number;
  reward?: number[];
  generation_time?: number[];
}

export interface CSOVolatileItemOffer {
  defidx?: number;
  faux_itemid?: bigint[];
  generation_time?: number[];
}

export interface CSteam_Voice_Encoding {
  voice_data?: Buffer;
}

export interface CSubtickMoveStep {
  button?: bigint;
  pressed?: boolean;
  when?: number;
  analog_forward_delta?: number;
  analog_left_delta?: number;
  pitch_delta?: number;
  yaw_delta?: number;
}

export interface CSVCMsg_Broadcast_Command {
  cmd?: string;
}

export interface CSVCMsg_BSPDecal {
  pos?: CMsgVector;
  decal_texture_index?: number;
  entity_index?: number;
  model_index?: number;
  low_priority?: boolean;
}

export interface CSVCMsg_ClassInfo {
  create_on_client?: boolean;
  classes?: CSVCMsg_ClassInfo.class_t[];
}

export namespace CSVCMsg_ClassInfo {
  export interface class_t {
    class_id?: number;
    class_name?: string;
  }
}

export interface CSVCMsg_ClearAllStringTables {
  mapname?: string;
  create_tables_skipped?: boolean;
}

export interface CSVCMsg_CmdKeyValues {
  data?: Buffer;
}

export interface CSVCMsg_CreateStringTable {
  name?: string;
  num_entries?: number;
  user_data_fixed_size?: boolean;
  user_data_size?: number;
  user_data_size_bits?: number;
  flags?: number;
  string_data?: Buffer;
  data_compressed?: boolean;
  using_varint_bitcounts?: boolean;
}

export interface CSVCMsg_CrosshairAngle {
  angle?: CMsgQAngle;
}

export interface CSVCMsg_EncryptedData {
  encrypted?: Buffer;
  key_type?: number;
}

export interface CSVCMsg_FixAngle {
  relative?: boolean;
  angle?: CMsgQAngle;
}

export interface CSVCMsg_FlattenedSerializer {
  serializers?: ProtoFlattenedSerializer_t[];
  symbols?: string[];
  fields?: ProtoFlattenedSerializerField_t[];
  coord_size_params?: ProtoCoordSizeParams_t;
}

export interface CSVCMsg_FullFrameSplit {
  tick?: number;
  section?: number;
  total?: number;
  data?: Buffer;
}

export interface CSVCMsg_GameEvent {
  event_name?: string;
  eventid?: number;
  keys?: CSVCMsg_GameEvent.key_t[];
}

export namespace CSVCMsg_GameEvent {
  export interface key_t {
    type?: number;
    val_string?: string;
    val_float?: number;
    val_long?: number;
    val_short?: number;
    val_byte?: number;
    val_bool?: boolean;
    val_uint64?: bigint;
  }
}

export interface CSVCMsg_GameEventList {
  descriptors?: CSVCMsg_GameEventList.descriptor_t[];
}

export namespace CSVCMsg_GameEventList {
  export interface key_t {
    type?: number;
    name?: string;
  }

  export interface descriptor_t {
    eventid?: number;
    name?: string;
    keys?: CSVCMsg_GameEventList.key_t[];
  }
}

export interface CSVCMsg_GameSessionConfiguration {
  is_multiplayer?: boolean;
  is_loadsavegame?: boolean;
  is_background_map?: boolean;
  is_headless?: boolean;
  min_client_limit?: number;
  max_client_limit?: number;
  max_clients?: number;
  tick_interval?: number;
  hostname?: string;
  savegamename?: string;
  s1_mapname?: string;
  gamemode?: string;
  server_ip_address?: string;
  data?: Buffer;
  is_localonly?: boolean;
  no_steam_server?: boolean;
  is_transition?: boolean;
  previouslevel?: string;
  landmarkname?: string;
  quantized_float_encoder_aliases?: QuantizedFloatEncoderAlias_t[];
  max_coord?: number;
}

export interface CSVCMsg_GetCvarValue {
  cookie?: number;
  cvar_name?: string;
}

export interface CSVCMsg_HltvFixupOperatorStatus {
  mode?: number;
  override_operator_name?: string;
}

export interface CSVCMsg_HltvReplay {
  delay?: number;
  primary_target?: number;
  replay_stop_at?: number;
  replay_start_at?: number;
  replay_slowdown_begin?: number;
  replay_slowdown_end?: number;
  replay_slowdown_rate?: number;
  reason?: number;
}

export interface CSVCMsg_HLTVStatus {
  master?: string;
  clients?: number;
  slots?: number;
  proxies?: number;
}

export interface CSVCMsg_Menu {
  dialog_type?: number;
  menu_key_values?: Buffer;
}

export interface CSVCMsg_NextMsgPredicted {
  predicted_by_player_slot?: number;
  message_type_id?: number;
}

export interface CSVCMsg_PacketEntities {
  max_entries?: number;
  updated_entries?: number;
  legacy_is_delta?: boolean;
  update_baseline?: boolean;
  baseline?: number;
  delta_from?: number;
  entity_data?: Buffer;
  pending_full_frame?: boolean;
  active_spawngroup_handle?: number;
  max_spawngroup_creationsequence?: number;
  last_cmd_number_executed?: number;
  last_cmd_number_recv_delta?: number;
  server_tick?: number;
  serialized_entities?: Buffer;
  alternate_baselines?: CSVCMsg_PacketEntities.alternate_baseline_t[];
  has_pvs_vis_bits_deprecated?: number;
  cmd_recv_status?: number[];
  non_transmitted_entities?: CSVCMsg_PacketEntities.non_transmitted_entities_t;
  cq_starved_command_ticks?: number;
  cq_discarded_command_ticks?: number;
  outofpvs_entity_updates?: CSVCMsg_PacketEntities.outofpvs_entity_updates_t;
  dev_padding?: Buffer;
}

export namespace CSVCMsg_PacketEntities {
  export interface alternate_baseline_t {
    entity_index?: number;
    baseline_index?: number;
  }

  export interface non_transmitted_entities_t {
    header_count?: number;
    data?: Buffer;
  }

  export interface outofpvs_entity_updates_t {
    count?: number;
    data?: Buffer;
  }
}

export interface CSVCMsg_PacketReliable {
  tick?: number;
  messagessize?: number;
  state?: boolean;
}

export interface CSVCMsg_PeerList {
  peer?: CMsgServerPeer[];
}

export interface CSVCMsg_Prefetch {
  sound_index?: number;
  resource_type?: Enums.PrefetchType;
}

export interface CSVCMsg_Print {
  text?: string;
}

export interface CSVCMsg_RconServerDetails {
  token?: Buffer;
  details?: string;
}

export interface CSVCMsg_SendTable {
  is_end?: boolean;
  net_table_name?: string;
  needs_decoder?: boolean;
  props?: CSVCMsg_SendTable.sendprop_t[];
}

export namespace CSVCMsg_SendTable {
  export interface sendprop_t {
    type?: number;
    var_name?: string;
    flags?: number;
    priority?: number;
    dt_name?: string;
    num_elements?: number;
    low_value?: number;
    high_value?: number;
    num_bits?: number;
  }
}

export interface CSVCMsg_ServerInfo {
  protocol?: number;
  server_count?: number;
  is_dedicated?: boolean;
  is_hltv?: boolean;
  c_os?: number;
  max_clients?: number;
  max_classes?: number;
  player_slot?: number;
  tick_interval?: number;
  game_dir?: string;
  map_name?: string;
  sky_name?: string;
  host_name?: string;
  addon_name?: string;
  game_session_config?: CSVCMsg_GameSessionConfiguration;
  game_session_manifest?: Buffer;
}

export interface CSVCMsg_ServerSteamID {
  steam_id?: bigint;
}

export interface CSVCMsg_SetPause {
  paused?: boolean;
}

export interface CSVCMsg_SetView {
  entity_index?: number;
  slot?: number;
}

export interface CSVCMsg_Sounds {
  reliable_sound?: boolean;
  sounds?: CSVCMsg_Sounds.sounddata_t[];
}

export namespace CSVCMsg_Sounds {
  export interface sounddata_t {
    origin_x?: number;
    origin_y?: number;
    origin_z?: number;
    volume?: number;
    delay_value?: number;
    sequence_number?: number;
    entity_index?: number;
    channel?: number;
    pitch?: number;
    flags?: number;
    sound_num?: number;
    sound_num_handle?: number;
    speaker_entity?: number;
    random_seed?: number;
    sound_level?: number;
    is_sentence?: boolean;
    is_ambient?: boolean;
    guid?: number;
    sound_resource_id?: bigint;
  }
}

export interface CSVCMsg_SplitScreen {
  type?: Enums.ESplitScreenMessageType;
  slot?: number;
  player_index?: number;
}

export interface CSVCMsg_StopSound {
  guid?: number;
}

export interface CSVCMsg_TempEntities {
  reliable?: boolean;
  num_entries?: number;
  entity_data?: Buffer;
}

export interface CSVCMsg_UpdateStringTable {
  table_id?: number;
  num_changed_entries?: number;
  string_data?: Buffer;
}

export interface CSVCMsg_UserCommands {
  commands?: CMsgServerUserCmd[];
}

export interface CSVCMsg_UserMessage {
  msg_type?: number;
  msg_data?: Buffer;
  passthrough?: number;
}

export interface CSVCMsg_VoiceData {
  audio?: CMsgVoiceAudio;
  client_deprecated?: number;
  proximity?: boolean;
  xuid?: bigint;
  audible_mask?: number;
  tick?: number;
  passthrough?: number;
  entity?: number;
  caster?: boolean;
}

export interface CSVCMsg_VoiceInit {
  quality?: number;
  codec?: string;
  version?: number;
}

export interface CSVCMsgList_GameEvents {
  events?: CSVCMsgList_GameEvents.event_t[];
}

export namespace CSVCMsgList_GameEvents {
  export interface event_t {
    tick?: number;
    event?: CSVCMsg_GameEvent;
  }
}

export interface CUIFontFilePackagePB {
  package_version?: number;
  encrypted_font_files?: CUIFontFilePackagePB.CUIEncryptedFontFilePB[];
}

export namespace CUIFontFilePackagePB {
  export interface CUIEncryptedFontFilePB {
    encrypted_contents?: Buffer;
  }
}

export interface CUIFontFilePB {
  font_file_name?: string;
  opentype_font_data?: Buffer;
}

export interface CUserCmdBasePB {
  base?: CBaseUserCmdPB;
}

export interface CUserMessage_Diagnostic_Response {
  diagnostics?: CUserMessage_Diagnostic_Response.Diagnostic[];
  build_version?: number;
  instance?: number;
  start_time?: bigint;
  osversion?: number;
  platform?: number;
}

export namespace CUserMessage_Diagnostic_Response {
  export interface Diagnostic {
    index?: number;
    offset?: bigint;
    param?: number;
    length?: number;
    detail?: Buffer;
    base?: bigint;
    range?: bigint;
    type?: number;
    name?: string;
    alias?: string;
    backup?: Buffer;
    context?: number;
    control?: bigint;
    augment?: bigint;
    placebo?: bigint;
  }
}

export interface CUserMessage_DllStatus {
  file_report?: string;
  command_line?: string;
  total_files?: number;
  process_id?: number;
  osversion?: number;
  client_time?: bigint;
  diagnostics?: CUserMessage_DllStatus.CVDiagnostic[];
  modules?: CUserMessage_DllStatus.CModule[];
}

export namespace CUserMessage_DllStatus {
  export interface CVDiagnostic {
    id?: number;
    extended?: number;
    value?: bigint;
    string_value?: string;
  }

  export interface CModule {
    base_addr?: bigint;
    name?: string;
    size?: number;
    timestamp?: number;
  }
}

export interface CUserMessage_ExtraUserData {
  item?: number;
  value1?: bigint;
  value2?: bigint;
  detail1?: Buffer[];
  detail2?: Buffer[];
}

export interface CUserMessage_Inventory_Response {
  crc?: number;
  item_count?: number;
  osversion?: number;
  perf_time?: number;
  client_timestamp?: number;
  platform?: number;
  inventories?: CUserMessage_Inventory_Response.InventoryDetail[];
  inventories2?: CUserMessage_Inventory_Response.InventoryDetail[];
  inventories3?: CUserMessage_Inventory_Response.InventoryDetail[];
  inv_type?: number;
  build_version?: number;
  instance?: number;
  start_time?: bigint;
}

export namespace CUserMessage_Inventory_Response {
  export interface InventoryDetail {
    index?: number;
    primary?: bigint;
    offset?: bigint;
    first?: bigint;
    base?: bigint;
    name?: string;
    base_name?: string;
    base_detail?: number;
    base_time?: number;
    base_hash?: number;
  }
}

export interface CUserMessage_NotifyResponseFound {
  ent_index?: number;
  rule_name?: string;
  response_value?: string;
  response_concept?: string;
  criteria?: CUserMessage_NotifyResponseFound.Criteria[];
  int_criteria_names?: number[];
  int_criteria_values?: number[];
  float_criteria_names?: number[];
  float_criteria_values?: number[];
  symbol_criteria_names?: number[];
  symbol_criteria_values?: number[];
  speak_result?: number;
}

export namespace CUserMessage_NotifyResponseFound {
  export interface Criteria {
    name_symbol?: number;
    value?: string;
  }
}

export interface CUserMessage_PlayResponseConditional {
  ent_index?: number;
  player_slots?: number[];
  response?: string;
  ent_origin?: CMsgVector;
  pre_delay?: number;
  mix_priority?: number;
}

export interface CUserMessage_RemoteServerCommand {
  command?: CUserMessage_RemoteServerCommand.ECommand;
  convar?: string;
  value?: string;
}

export namespace CUserMessage_RemoteServerCommand {
  export const ECommand = {
    ECommandChangeConVar: 1,
  } as const;

  export type ECommand = (typeof ECommand)[keyof typeof ECommand];
}

export interface CUserMessage_UsageReport {
  usage?: string;
}

export interface CUserMessage_UserSentBugBug {
  command_line?: string;
  autoexec_cfg?: string;
  system_specs?: CMsgSource2SystemSpecs;
  build_id?: number;
  osversion?: number;
  command_logs?: string;
  bugbug_no?: number;
}

export interface CUserMessage_UtilMsg_Response {
  crc?: number;
  item_count?: number;
  crc2?: number;
  item_count2?: number;
  crc_part?: number[];
  crc_part2?: number[];
  client_timestamp?: number;
  platform?: number;
  itemdetails?: CUserMessage_UtilMsg_Response.ItemDetail[];
  itemgroup?: number;
  total_count?: number;
  total_count2?: number;
}

export namespace CUserMessage_UtilMsg_Response {
  export interface ItemDetail {
    index?: number;
    hash?: number;
    crc?: number;
    name?: string;
  }
}

export interface CUserMessageAchievementEvent {
  achievement?: number;
}

export interface CUserMessageAmmoDenied {
  ammo_id?: number;
}

export interface CUserMessageAnimStateGraphState {
  entity_index?: number;
  data?: Buffer;
}

export interface CUserMessageAudioParameter {
  parameter_type?: number;
  name_hash_code?: number;
  value?: number;
  int_value?: number;
}

export interface CUserMessageCameraTransition {
  camera_type?: number;
  duration?: number;
  params_data_driven?: CUserMessageCameraTransition.Transition_DataDriven;
}

export namespace CUserMessageCameraTransition {
  export interface Transition_DataDriven {
    filename?: string;
    attach_ent_index?: number;
    duration?: number;
  }
}

export interface CUserMessageCloseCaptionPlaceholder {
  string?: string;
  duration?: number;
  from_player?: boolean;
  ent_index?: number;
}

export interface CUserMessageColoredText {
  color?: number;
  text?: string;
  reset?: boolean;
  context_player_slot?: number;
  context_value?: number;
  context_team_id?: number;
}

export interface CUserMessageCreditsMsg {
  rolltype?: Enums.eRollType;
  logo_length?: number;
}

export interface CUserMessageCurrentTimescale {
  current?: number;
}

export interface CUserMessageDesiredTimescale {
  desired?: number;
  acceleration?: number;
  minblendrate?: number;
  blenddeltamultiplier?: number;
}

export interface CUserMessageFade {
  duration?: number;
  hold_time?: number;
  flags?: number;
  color?: number;
}

export type CUserMessageGameTitle = Record<string, never>;

export interface CUserMessageHapticsManagerEffect {
  hand_id?: number;
  effect_name_hash_code?: number;
  effect_scale?: number;
}

export interface CUserMessageHapticsManagerPulse {
  hand_id?: number;
  effect_amplitude?: number;
  effect_frequency?: number;
  effect_duration?: number;
}

export interface CUserMessageHudMsg {
  channel?: number;
  x?: number;
  y?: number;
  color1?: number;
  color2?: number;
  effect?: number;
  message?: string;
}

export interface CUserMessageHudText {
  message?: string;
}

export interface CUserMessageItemPickup {
  itemname?: string;
}

export interface CUserMessageLagCompensationError {
  distance?: number;
}

export interface CUserMessageRemoteServerResponse {
  command_result?: CUserMessageRemoteServerResponse.ECommandResult;
  convar?: string;
  results?: string;
}

export namespace CUserMessageRemoteServerResponse {
  export const ECommandResult = {
    EResultSuccess: 1,
    EResultServerDoesntAllow: 2,
    EResultClientNotAuthenticated: 3,
    EResultClientNotAllowed: 4,
    EResultCommandNotAllowed: 5,
  } as const;

  export type ECommandResult = (typeof ECommandResult)[keyof typeof ECommandResult];
}

export interface CUserMessageRequestDiagnostic {
  diagnostics?: CUserMessageRequestDiagnostic.Diagnostic[];
}

export namespace CUserMessageRequestDiagnostic {
  export interface Diagnostic {
    index?: number;
    offset?: bigint;
    param?: number;
    length?: number;
    type?: number;
    base?: bigint;
    range?: bigint;
    extent?: bigint;
    detail?: bigint;
    name?: string;
    alias?: string;
    vardetail?: Buffer;
    context?: number;
  }
}

export interface CUserMessageRequestDllStatus {
  dll_action?: string;
  full_report?: boolean;
}

export interface CUserMessageRequestInventory {
  inventory?: number;
  offset?: number;
  options?: number;
}

export type CUserMessageRequestState = Record<string, never>;

export interface CUserMessageRequestUtilAction {
  util1?: number;
  util2?: number;
  util3?: number;
  util4?: number;
  util5?: number;
}

export type CUserMessageResetHUD = Record<string, never>;

export interface CUserMessageRumble {
  index?: number;
  data?: number;
  flags?: number;
}

export interface CUserMessageSayText {
  playerindex?: number;
  text?: string;
  chat?: boolean;
  textallchat?: boolean;
}

export interface CUserMessageSayText2 {
  entityindex?: number;
  chat?: boolean;
  messagename?: string;
  param1?: string;
  param2?: string;
  param3?: string;
  param4?: string;
  textallchat?: boolean;
}

export interface CUserMessageSayTextChannel {
  player?: number;
  channel?: number;
  text?: string;
}

export interface CUserMessageScreenTilt {
  command?: number;
  ease_in_out?: boolean;
  angle?: CMsgVector;
  duration?: number;
  time?: number;
}

export interface CUserMessageSendAudio {
  soundname?: string;
  stop?: boolean;
}

export interface CUserMessageServerFrameTime {
  frame_time?: number;
}

export interface CUserMessageShake {
  command?: number;
  amplitude?: number;
  frequency?: number;
  duration?: number;
}

export interface CUserMessageShakeDir {
  shake?: CUserMessageShake;
  direction?: CMsgVector;
}

export interface CUserMessageShowMenu {
  validslots?: number;
  displaytime?: number;
  needmore?: boolean;
  menustring?: string;
}

export interface CUserMessageTextMsg {
  dest?: number;
  param?: string[];
}

export interface CUserMessageUpdateCssClasses {
  target_world_panel?: number;
  css_classes?: string;
  is_add?: boolean;
}

export interface CUserMessageVoiceMask {
  gamerules_masks?: number[];
  ban_masks?: number[];
  mod_enable?: boolean;
}

export interface CUserMessageWaterShake {
  command?: number;
  amplitude?: number;
  frequency?: number;
  duration?: number;
}

export interface CUserMsg_CustomGameEvent {
  event_name?: string;
  data?: Buffer;
}

export interface CUserMsg_HudError {
  order_id?: number;
}

export interface CUserMsg_ParticleManager {
  type?: Enums.PARTICLE_MESSAGE;
  index?: number;
  release_particle_index?: CUserMsg_ParticleManager.ReleaseParticleIndex;
  create_particle?: CUserMsg_ParticleManager.CreateParticle;
  destroy_particle?: CUserMsg_ParticleManager.DestroyParticle;
  destroy_particle_involving?: CUserMsg_ParticleManager.DestroyParticleInvolving;
  update_particle?: CUserMsg_ParticleManager.UpdateParticle_OBSOLETE;
  update_particle_fwd?: CUserMsg_ParticleManager.UpdateParticleFwd_OBSOLETE;
  update_particle_orient?: CUserMsg_ParticleManager.UpdateParticleOrient_OBSOLETE;
  update_particle_fallback?: CUserMsg_ParticleManager.UpdateParticleFallback;
  update_particle_offset?: CUserMsg_ParticleManager.UpdateParticleOffset;
  update_particle_ent?: CUserMsg_ParticleManager.UpdateParticleEnt;
  update_particle_should_draw?: CUserMsg_ParticleManager.UpdateParticleShouldDraw;
  update_particle_set_frozen?: CUserMsg_ParticleManager.UpdateParticleSetFrozen;
  change_control_point_attachment?: CUserMsg_ParticleManager.ChangeControlPointAttachment;
  update_entity_position?: CUserMsg_ParticleManager.UpdateEntityPosition;
  set_particle_fow_properties?: CUserMsg_ParticleManager.SetParticleFoWProperties;
  set_particle_text?: CUserMsg_ParticleManager.SetParticleText;
  set_particle_should_check_fow?: CUserMsg_ParticleManager.SetParticleShouldCheckFoW;
  set_control_point_model?: CUserMsg_ParticleManager.SetControlPointModel;
  set_control_point_snapshot?: CUserMsg_ParticleManager.SetControlPointSnapshot;
  set_texture_attribute?: CUserMsg_ParticleManager.SetTextureAttribute;
  set_scene_object_generic_flag?: CUserMsg_ParticleManager.SetSceneObjectGenericFlag;
  set_scene_object_tint_and_desat?: CUserMsg_ParticleManager.SetSceneObjectTintAndDesat;
  destroy_particle_named?: CUserMsg_ParticleManager.DestroyParticleNamed;
  particle_skip_to_time?: CUserMsg_ParticleManager.ParticleSkipToTime;
  particle_can_freeze?: CUserMsg_ParticleManager.ParticleCanFreeze;
  set_named_value_context?: CUserMsg_ParticleManager.SetParticleNamedValueContext;
  update_particle_transform?: CUserMsg_ParticleManager.UpdateParticleTransform;
  particle_freeze_transition_override?: CUserMsg_ParticleManager.ParticleFreezeTransitionOverride;
  freeze_particle_involving?: CUserMsg_ParticleManager.FreezeParticleInvolving;
  add_modellist_override_element?: CUserMsg_ParticleManager.AddModellistOverrideElement;
  clear_modellist_override?: CUserMsg_ParticleManager.ClearModellistOverride;
  create_physics_sim?: CUserMsg_ParticleManager.CreatePhysicsSim;
  destroy_physics_sim?: CUserMsg_ParticleManager.DestroyPhysicsSim;
  set_vdata?: CUserMsg_ParticleManager.SetVData;
  set_material_override?: CUserMsg_ParticleManager.SetMaterialOverride;
  add_fan?: CUserMsg_ParticleManager.AddFan;
  update_fan?: CUserMsg_ParticleManager.UpdateFan;
  set_particle_cluster_growth?: CUserMsg_ParticleManager.SetParticleClusterGrowth;
  remove_fan?: CUserMsg_ParticleManager.RemoveFan;
  create_smoke_grid?: CUserMsg_ParticleManager.CreateSmokeGrid;
  set_override_texture?: CUserMsg_ParticleManager.SetOverrideTexture;
}

export namespace CUserMsg_ParticleManager {
  export type ReleaseParticleIndex = Record<string, never>;

  export interface CreateParticle {
    particle_name_index?: bigint;
    attach_type?: number;
    entity_handle?: number;
    entity_handle_for_modifiers?: number;
    apply_voice_ban_rules?: boolean;
    team_behavior?: number;
    control_point_configuration?: string;
    cluster?: boolean;
    endcap_time?: number;
    aggregation_position?: CMsgVector;
  }

  export interface DestroyParticle {
    destroy_immediately?: boolean;
  }

  export interface DestroyParticleInvolving {
    destroy_immediately?: boolean;
    entity_handle?: number;
  }

  export interface DestroyParticleNamed {
    particle_name_index?: bigint;
    entity_handle?: number;
    destroy_immediately?: boolean;
    play_endcap?: boolean;
  }

  export interface UpdateParticle_OBSOLETE {
    control_point?: number;
    position?: CMsgVector;
  }

  export interface UpdateParticleFwd_OBSOLETE {
    control_point?: number;
    forward?: CMsgVector;
  }

  export interface UpdateParticleOrient_OBSOLETE {
    control_point?: number;
    forward?: CMsgVector;
    deprecated_right?: CMsgVector;
    up?: CMsgVector;
    left?: CMsgVector;
  }

  export interface UpdateParticleTransform {
    control_point?: number;
    position?: CMsgVector;
    orientation?: CMsgQuaternion;
    interpolation_interval?: number;
  }

  export interface UpdateParticleFallback {
    control_point?: number;
    position?: CMsgVector;
  }

  export interface UpdateParticleOffset {
    control_point?: number;
    origin_offset?: CMsgVector;
    angle_offset?: CMsgQAngle;
  }

  export interface UpdateParticleEnt {
    control_point?: number;
    entity_handle?: number;
    attach_type?: number;
    attachment?: number;
    fallback_position?: CMsgVector;
    include_wearables?: boolean;
    offset_position?: CMsgVector;
    offset_angles?: CMsgQAngle;
  }

  export interface UpdateParticleSetFrozen {
    set_frozen?: boolean;
    transition_duration?: number;
  }

  export interface UpdateParticleShouldDraw {
    should_draw?: boolean;
  }

  export interface ChangeControlPointAttachment {
    attachment_old?: number;
    attachment_new?: number;
    entity_handle?: number;
  }

  export interface UpdateEntityPosition {
    entity_handle?: number;
    position?: CMsgVector;
  }

  export interface SetParticleFoWProperties {
    fow_control_point?: number;
    fow_control_point2?: number;
    fow_radius?: number;
  }

  export interface SetParticleShouldCheckFoW {
    check_fow?: boolean;
  }

  export interface SetControlPointModel {
    control_point?: number;
    model_name?: string;
  }

  export interface SetControlPointSnapshot {
    control_point?: number;
    snapshot_name?: string;
  }

  export interface SetParticleText {
    text?: string;
    localize?: boolean;
  }

  export interface SetTextureAttribute {
    attribute_name?: string;
    texture_name?: string;
  }

  export interface SetOverrideTexture {
    texture_name?: string;
  }

  export interface SetSceneObjectGenericFlag {
    flag_value?: boolean;
  }

  export interface SetSceneObjectTintAndDesat {
    tint?: number;
    desat?: number;
  }

  export interface ParticleSkipToTime {
    skip_to_time?: number;
  }

  export interface ParticleCanFreeze {
    can_freeze?: boolean;
  }

  export interface ParticleFreezeTransitionOverride {
    freeze_transition_override?: number;
  }

  export interface FreezeParticleInvolving {
    set_frozen?: boolean;
    transition_duration?: number;
    entity_handle?: number;
  }

  export interface AddModellistOverrideElement {
    model_name?: string;
    spawn_probability?: number;
    groupid?: number;
  }

  export interface ClearModellistOverride {
    groupid?: number;
  }

  export interface SetParticleNamedValueContext {
    float_values?: CUserMsg_ParticleManager.SetParticleNamedValueContext.FloatContextValue[];
    vector_values?: CUserMsg_ParticleManager.SetParticleNamedValueContext.VectorContextValue[];
    transform_values?: CUserMsg_ParticleManager.SetParticleNamedValueContext.TransformContextValue[];
    ehandle_values?: CUserMsg_ParticleManager.SetParticleNamedValueContext.EHandleContext[];
  }

  export namespace SetParticleNamedValueContext {
    export interface FloatContextValue {
      value_name_hash?: number;
      value?: number;
    }

    export interface VectorContextValue {
      value_name_hash?: number;
      value?: CMsgVector;
    }

    export interface TransformContextValue {
      value_name_hash?: number;
      angles?: CMsgQAngle;
      translation?: CMsgVector;
    }

    export interface EHandleContext {
      value_name_hash?: number;
      ent_index?: number;
    }
  }

  export interface CreatePhysicsSim {
    prop_group_name?: string;
    use_high_quality_simulation?: boolean;
    max_particle_count?: number;
  }

  export type DestroyPhysicsSim = Record<string, never>;

  export interface CreateSmokeGrid {
    vdata_name?: string;
  }

  export interface SetVData {
    vdata_name?: string;
  }

  export interface SetMaterialOverride {
    material_name?: string;
    include_children?: boolean;
  }

  export interface AddFan {
    active?: boolean;
    bounds_mins?: CMsgVector;
    bounds_maxs?: CMsgVector;
    fan_origin?: CMsgVector;
    fan_origin_offset?: CMsgVector;
    fan_direction?: CMsgVector;
    force?: number;
    fan_force_curve?: string;
    falloff?: boolean;
    pull_towards_point?: boolean;
    curve_min_dist?: number;
    curve_max_dist?: number;
    fan_type?: number;
    cone_start_radius?: number;
    cone_end_radius?: number;
    cone_length?: number;
    entity_handle?: number;
    attachment_name?: string;
  }

  export interface UpdateFan {
    active?: boolean;
    fan_origin?: CMsgVector;
    fan_origin_offset?: CMsgVector;
    fan_direction?: CMsgVector;
    fan_ramp_ratio?: number;
    bounds_mins?: CMsgVector;
    bounds_maxs?: CMsgVector;
  }

  export type RemoveFan = Record<string, never>;

  export interface SetParticleClusterGrowth {
    duration?: number;
    origin?: CMsgVector;
  }
}

export interface CVacNet_GetReviewerInfo_Request {
  appid?: number;
}

export interface CVacNet_GetReviewerInfo_Response {
  reviewer_info?: CVacnetReviewerInfo;
}

export interface CVacnetReviewerInfo {
  permissions?: string[];
}

export interface CVDiagnostic {
  id?: number;
  extended?: number;
  value?: bigint;
  string_value?: string;
}

export interface CWorkshop_AddSpecialPayment_Request {
  appid?: number;
  gameitemid?: number;
  date?: string;
  payment_us_usd?: bigint;
  payment_row_usd?: bigint;
}

export type CWorkshop_AddSpecialPayment_Response = Record<string, never>;

export interface CWorkshop_GetContributors_Request {
  appid?: number;
  gameitemid?: number;
}

export interface CWorkshop_GetContributors_Response {
  contributors?: bigint[];
}

export interface CWorkshop_PopulateItemDescriptions_Request {
  appid?: number;
  languages?: CWorkshop_PopulateItemDescriptions_Request.ItemDescriptionsLanguageBlock[];
}

export namespace CWorkshop_PopulateItemDescriptions_Request {
  export interface SingleItemDescription {
    gameitemid?: number;
    item_description?: string;
    one_per_account?: boolean;
  }

  export interface ItemDescriptionsLanguageBlock {
    language?: string;
    descriptions?: CWorkshop_PopulateItemDescriptions_Request.SingleItemDescription[];
  }
}

export interface CWorkshop_SetItemPaymentRules_Request {
  appid?: number;
  gameitemid?: number;
  associated_workshop_files?: CWorkshop_SetItemPaymentRules_Request.WorkshopItemPaymentRule[];
  partner_accounts?: CWorkshop_SetItemPaymentRules_Request.PartnerItemPaymentRule[];
  validate_only?: boolean;
  make_workshop_files_subscribable?: boolean;
  associated_workshop_file_for_direct_payments?: CWorkshop_SetItemPaymentRules_Request.WorkshopDirectPaymentRule;
}

export namespace CWorkshop_SetItemPaymentRules_Request {
  export interface WorkshopItemPaymentRule {
    workshop_file_id?: bigint;
    revenue_percentage?: number;
    rule_description?: string;
    rule_type?: number;
  }

  export interface WorkshopDirectPaymentRule {
    workshop_file_id?: bigint;
    rule_description?: string;
  }

  export interface PartnerItemPaymentRule {
    account_id?: number;
    revenue_percentage?: number;
    rule_description?: string;
  }
}

export type CWorkshop_SetItemPaymentRules_Response = Record<string, never>;

export interface DataCenterPing {
  data_center_id?: number;
  ping?: number;
}

export interface DeepPlayerMatchEvent {
  accountid?: number;
  match_id?: bigint;
  event_id?: number;
  event_type?: number;
  b_playing_ct?: boolean;
  user_pos_x?: number;
  user_pos_y?: number;
  user_pos_z?: number;
  user_defidx?: number;
  other_pos_x?: number;
  other_pos_y?: number;
  other_pos_z?: number;
  other_defidx?: number;
  event_data?: number;
}

export interface DeepPlayerStatsEntry {
  accountid?: number;
  match_id?: bigint;
  mm_game_mode?: number;
  mapid?: number;
  b_starting_ct?: boolean;
  match_outcome?: number;
  rounds_won?: number;
  rounds_lost?: number;
  stat_score?: number;
  stat_deaths?: number;
  stat_mvps?: number;
  enemy_kills?: number;
  enemy_headshots?: number;
  enemy_2ks?: number;
  enemy_3ks?: number;
  enemy_4ks?: number;
  total_damage?: number;
  engagements_entry_count?: number;
  engagements_entry_wins?: number;
  engagements_1v1_count?: number;
  engagements_1v1_wins?: number;
  engagements_1v2_count?: number;
  engagements_1v2_wins?: number;
  utility_count?: number;
  utility_success?: number;
  flash_count?: number;
  flash_success?: number;
  mates?: number[];
}

export interface DetailedSearchStatistic {
  game_type?: number;
  search_time_avg?: number;
  players_searching?: number;
}

export interface GameServerPing {
  ping?: number;
  ip?: number;
  instances?: number;
}

export interface GlobalStatistics {
  players_online?: number;
  servers_online?: number;
  players_searching?: number;
  servers_available?: number;
  ongoing_matches?: number;
  search_time_avg?: number;
  search_statistics?: DetailedSearchStatistic[];
  main_post_url?: string;
  required_appid_version?: number;
  pricesheet_version?: number;
  twitch_streams_version?: number;
  active_tournament_eventid?: number;
  active_survey_id?: number;
  rtime32_cur?: number;
  required_appid_version2?: number;
}

export interface IpAddressMask {
  a?: number;
  b?: number;
  c?: number;
  d?: number;
  bits?: number;
  token?: number;
}

export interface MatchEndItemUpdates {
  item_id?: bigint;
  item_attr_defidx?: number;
  item_attr_delta_value?: number;
}

export interface MLDemoHeader {
  map_name?: string;
  tick_rate?: number;
  version?: number;
  steam_universe?: number;
}

export interface MLDict {
  key?: string;
  val_string?: string;
  val_int?: number;
  val_float?: number;
}

export interface MLEvent {
  event_name?: string;
  data?: MLDict[];
}

export interface MLGameState {
  match?: MLMatchState;
  round?: MLRoundState;
  players?: MLPlayerState[];
}

export interface MLMatchState {
  game_mode?: string;
  phase?: string;
  round?: number;
  score_ct?: number;
  score_t?: number;
}

export interface MLPlayerState {
  account_id?: number;
  player_slot?: number;
  entindex?: number;
  name?: string;
  clan?: string;
  team?: Enums.ETeam;
  abspos?: CMsgVector;
  eyeangle?: CMsgQAngle;
  eyeangle_fwd?: CMsgVector;
  health?: number;
  armor?: number;
  flashed?: number;
  smoked?: number;
  money?: number;
  round_kills?: number;
  round_killhs?: number;
  burning?: number;
  helmet?: boolean;
  defuse_kit?: boolean;
  weapons?: MLWeaponState[];
}

export interface MLRoundState {
  phase?: string;
  win_team?: Enums.ETeam;
  bomb_state?: string;
}

export interface MLTick {
  tick_count?: number;
  state?: MLGameState;
  events?: MLEvent[];
}

export interface MLWeaponState {
  index?: number;
  name?: string;
  type?: Enums.EWeaponType;
  ammo_clip?: number;
  ammo_clip_max?: number;
  ammo_reserve?: number;
  state?: string;
  recoil_index?: number;
}

export interface NetMessageConnectionClosed {
  reason?: number;
  message?: string;
}

export interface NetMessageConnectionCrashed {
  reason?: number;
  message?: string;
}

export type NetMessagePacketEnd = Record<string, never>;

export type NetMessagePacketStart = Record<string, never>;

export interface NetMessageSplitscreenUserChanged {
  slot?: number;
}

export interface OperationalStatisticDescription {
  name?: string;
  idkey?: number;
}

export interface OperationalStatisticElement {
  idkey?: number;
  values?: number[];
}

export interface OperationalStatisticsPacket {
  packetid?: number;
  mstimestamp?: number;
  values?: OperationalStatisticElement[];
}

export interface OperationalVarValue {
  name?: string;
  ivalue?: number;
  fvalue?: number;
  svalue?: Buffer;
}

export interface PerFriendPreferences {
  accountid?: number;
  nickname?: string;
  notifications_showingame?: Enums.ENotificationSetting;
  notifications_showonline?: Enums.ENotificationSetting;
  notifications_showmessages?: Enums.ENotificationSetting;
  sounds_showingame?: Enums.ENotificationSetting;
  sounds_showonline?: Enums.ENotificationSetting;
  sounds_showmessages?: Enums.ENotificationSetting;
  notifications_sendmobile?: Enums.ENotificationSetting;
}

export interface PlayerCommendationInfo {
  cmd_friendly?: number;
  cmd_teaching?: number;
  cmd_leader?: number;
}

export interface PlayerDecalDigitalSignature {
  signature?: Buffer;
  accountid?: number;
  rtime?: number;
  endpos?: number[];
  startpos?: number[];
  left?: number[];
  tx_defidx?: number;
  entindex?: number;
  hitbox?: number;
  creationtime?: number;
  equipslot?: number;
  trace_id?: number;
  normal?: number[];
  tint_id?: number;
}

export interface PlayerMedalsInfo {
  display_items_defidx?: number[];
  featured_display_item_defidx?: number;
}

export interface PlayerQuestData {
  quester_account_id?: number;
  quest_item_data?: PlayerQuestData.QuestItemData[];
  xp_progress_data?: XpProgressData[];
  time_played?: number;
  mm_game_mode?: number;
  item_updates?: MatchEndItemUpdates[];
  operation_points_eligible?: boolean;
  userstatchanges?: CMsgCsgoSteamUserStatChange[];
}

export namespace PlayerQuestData {
  export interface QuestItemData {
    quest_id?: bigint;
    quest_normal_points_earned?: number;
    quest_bonus_points_earned?: number;
    quest_normal_points_required?: number[];
    quest_reward_xp?: number[];
    quest_period?: number;
    quest_type?: Enums.QuestType;
  }
}

export interface PlayerRankingInfo {
  account_id?: number;
  rank_id?: number;
  wins?: number;
  rank_change?: number;
  rank_type_id?: number;
  tv_control?: number;
  rank_window_stats?: bigint;
  leaderboard_name?: string;
  rank_if_win?: number;
  rank_if_lose?: number;
  rank_if_tie?: number;
  per_map_rank?: PlayerRankingInfo.PerMapRank[];
  leaderboard_name_status?: number;
  highest_rank?: number;
  rank_expiry?: number;
}

export namespace PlayerRankingInfo {
  export interface PerMapRank {
    map_id?: number;
    rank_id?: number;
    wins?: number;
  }
}

export interface ProtoCoordSizeParams_t {
  coord_integer_bits?: number;
  coord_fractional_bits?: number;
  coord_integer_bits_mp?: number;
  coord_fractional_bits_mp?: number;
  normal_fractional_bits?: number;
  angle_bits?: number;
}

export interface ProtoFlattenedSerializer_t {
  serializer_name_sym?: number;
  serializer_version?: number;
  fields_index?: number[];
}

export interface ProtoFlattenedSerializerField_t {
  var_type_sym?: number;
  var_name_sym?: number;
  bit_count?: number;
  low_value?: number;
  high_value?: number;
  encode_flags?: number;
  field_serializer_name_sym?: number;
  field_serializer_version?: number;
  send_node_sym?: number;
  var_encoder_sym?: number;
  polymorphic_types?: ProtoFlattenedSerializerField_t.polymorphic_field_t[];
  var_serializer_sym?: number;
  var_enum_info?: ProtoFlattenedSerializerField_t.proto_enum_info_t;
}

export namespace ProtoFlattenedSerializerField_t {
  export interface polymorphic_field_t {
    polymorphic_field_serializer_name_sym?: number;
    polymorphic_field_serializer_version?: number;
  }

  export interface proto_enum_info_t {
    is_signed_enum?: boolean;
  }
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
  time_subscribed?: number;
}

export namespace PublishedFileDetails {
  export interface Tag {
    tag?: string;
    adminonly?: boolean;
  }

  export interface Preview {
    previewid?: bigint;
    sortorder?: number;
    url?: string;
    size?: number;
    filename?: string;
    youtubevideoid?: string;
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
  }
}

export interface QuantizedFloatEncoderAlias_t {
  name?: string;
  bit_count?: number;
  encode_flags?: number;
  min_value?: number;
  max_value?: number;
  validate?: boolean;
}

export interface ScoreLeaderboardData {
  quest_id?: bigint;
  score?: number;
  accountentries?: ScoreLeaderboardData.AccountEntries[];
  matchentries?: ScoreLeaderboardData.Entry[];
  leaderboard_name?: string;
}

export namespace ScoreLeaderboardData {
  export interface Entry {
    tag?: number;
    val?: number;
  }

  export interface AccountEntries {
    accountid?: number;
    entries?: ScoreLeaderboardData.Entry[];
  }
}

export interface ServerHltvInfo {
  tv_udp_port?: number;
  tv_watch_key?: bigint;
  tv_slots?: number;
  tv_clients?: number;
  tv_proxies?: number;
  tv_time?: number;
  game_type?: number;
  game_mapgroup?: string;
  game_map?: string;
  tv_master_steamid?: bigint;
  tv_local_slots?: number;
  tv_local_clients?: number;
  tv_local_proxies?: number;
  tv_relay_slots?: number;
  tv_relay_clients?: number;
  tv_relay_proxies?: number;
  tv_relay_address?: number;
  tv_relay_port?: number;
  tv_relay_steamid?: bigint;
  flags?: number;
}

export interface TournamentEvent {
  event_id?: number;
  event_tag?: string;
  event_name?: string;
  event_time_start?: number;
  event_time_end?: number;
  event_public?: number;
  event_stage_id?: number;
  event_stage_name?: string;
  active_section_id?: number;
}

export interface TournamentMatchSetup {
  event_id?: number;
  team_id_ct?: number;
  team_id_t?: number;
  event_stage_id?: number;
}

export interface TournamentPlayer {
  account_id?: number;
  player_nick?: string;
  player_name?: string;
  player_dob?: number;
  player_flag?: string;
  player_location?: string;
  player_desc?: string;
}

export interface TournamentTeam {
  team_id?: number;
  team_tag?: string;
  team_flag?: string;
  team_name?: string;
  players?: TournamentPlayer[];
}

export interface VacNetShot {
  steamid_player?: bigint;
  round_number?: number;
  hit_type?: number;
  weapon_type?: number;
  distance_to_hurt_target?: number;
  delta_yaw_window?: number[];
  delta_pitch_window?: number[];
}

export interface WatchableMatchInfo {
  server_ip?: number;
  tv_port?: number;
  tv_spectators?: number;
  tv_time?: number;
  tv_watch_password?: Buffer;
  cl_decryptdata_key?: bigint;
  cl_decryptdata_key_pub?: bigint;
  game_type?: number;
  game_mapgroup?: string;
  game_map?: string;
  server_id?: bigint;
  match_id?: bigint;
  reservation_id?: bigint;
}

export interface XpProgressData {
  xp_points?: number;
  xp_category?: number;
}

export interface CsgoProtos {
  AccountActivity: AccountActivity;
  C2S_CONNECT_Message: C2S_CONNECT_Message;
  C2S_CONNECT_SameProcessCheck: C2S_CONNECT_SameProcessCheck;
  C2S_CONNECTION_Message: C2S_CONNECTION_Message;
  CAttribute_String: CAttribute_String;
  CBaseUserCmdExecutionNotes: CBaseUserCmdExecutionNotes;
  CBaseUserCmdPB: CBaseUserCmdPB;
  CBidirMsg_PredictionEvent: CBidirMsg_PredictionEvent;
  CBidirMsg_RebroadcastGameEvent: CBidirMsg_RebroadcastGameEvent;
  CBidirMsg_RebroadcastSource: CBidirMsg_RebroadcastSource;
  CChinaAgreementSessions_StartAgreementSessionInGame_Request: CChinaAgreementSessions_StartAgreementSessionInGame_Request;
  CChinaAgreementSessions_StartAgreementSessionInGame_Response: CChinaAgreementSessions_StartAgreementSessionInGame_Response;
  CCLCMsg_BaselineAck: CCLCMsg_BaselineAck;
  CCLCMsg_ClientInfo: CCLCMsg_ClientInfo;
  CCLCMsg_CmdKeyValues: CCLCMsg_CmdKeyValues;
  CCLCMsg_Diagnostic: CCLCMsg_Diagnostic;
  CCLCMsg_HltvFixupOperatorTick: CCLCMsg_HltvFixupOperatorTick;
  CCLCMsg_HltvReplay: CCLCMsg_HltvReplay;
  CCLCMsg_ListenEvents: CCLCMsg_ListenEvents;
  CCLCMsg_LoadingProgress: CCLCMsg_LoadingProgress;
  CCLCMsg_Move: CCLCMsg_Move;
  CCLCMsg_RconServerDetails: CCLCMsg_RconServerDetails;
  CCLCMsg_RequestPause: CCLCMsg_RequestPause;
  CCLCMsg_RespondCvarValue: CCLCMsg_RespondCvarValue;
  CCLCMsg_ServerStatus: CCLCMsg_ServerStatus;
  CCLCMsg_SplitPlayerConnect: CCLCMsg_SplitPlayerConnect;
  CCLCMsg_SplitPlayerDisconnect: CCLCMsg_SplitPlayerDisconnect;
  CCLCMsg_VoiceData: CCLCMsg_VoiceData;
  CClientHeaderOverwatchEvidence: CClientHeaderOverwatchEvidence;
  CClientMsg_ClientUIEvent: CClientMsg_ClientUIEvent;
  CClientMsg_CustomGameEvent: CClientMsg_CustomGameEvent;
  CClientMsg_CustomGameEventBounce: CClientMsg_CustomGameEventBounce;
  CClientMsg_DevPaletteVisibilityChangedEvent: CClientMsg_DevPaletteVisibilityChangedEvent;
  CClientMsg_RotateAnchor: CClientMsg_RotateAnchor;
  CClientMsg_WorldUIControllerHasPanelChangedEvent: CClientMsg_WorldUIControllerHasPanelChangedEvent;
  CCloud_Delete_Request: CCloud_Delete_Request;
  CCloud_Delete_Response: CCloud_Delete_Response;
  CCloud_EnumerateUserFiles_Request: CCloud_EnumerateUserFiles_Request;
  CCloud_EnumerateUserFiles_Response: CCloud_EnumerateUserFiles_Response;
  CCloud_GetFileDetails_Request: CCloud_GetFileDetails_Request;
  CCloud_GetFileDetails_Response: CCloud_GetFileDetails_Response;
  CCloud_GetUploadServerInfo_Request: CCloud_GetUploadServerInfo_Request;
  CCloud_GetUploadServerInfo_Response: CCloud_GetUploadServerInfo_Response;
  CCloud_UserFile: CCloud_UserFile;
  CCommunity_GamePersonalDataCategoryInfo: CCommunity_GamePersonalDataCategoryInfo;
  CCommunity_GetGamePersonalDataCategories_Request: CCommunity_GetGamePersonalDataCategories_Request;
  CCommunity_GetGamePersonalDataCategories_Response: CCommunity_GetGamePersonalDataCategories_Response;
  CCommunity_GetGamePersonalDataEntries_Request: CCommunity_GetGamePersonalDataEntries_Request;
  CCommunity_GetGamePersonalDataEntries_Response: CCommunity_GetGamePersonalDataEntries_Response;
  CCommunity_TerminateGamePersonalDataEntries_Request: CCommunity_TerminateGamePersonalDataEntries_Request;
  CCommunity_TerminateGamePersonalDataEntries_Response: CCommunity_TerminateGamePersonalDataEntries_Response;
  CCSPredictionEvent_DamageTag: CCSPredictionEvent_DamageTag;
  CCSPredictionEvent_PlayerTeleport: CCSPredictionEvent_PlayerTeleport;
  CCSUsrMsg_AchievementEvent: CCSUsrMsg_AchievementEvent;
  CCSUsrMsg_AdjustMoney: CCSUsrMsg_AdjustMoney;
  CCSUsrMsg_AmmoDenied: CCSUsrMsg_AmmoDenied;
  CCSUsrMsg_BarTime: CCSUsrMsg_BarTime;
  CCSUsrMsg_CallVoteFailed: CCSUsrMsg_CallVoteFailed;
  CCSUsrMsg_ClientInfo: CCSUsrMsg_ClientInfo;
  CCSUsrMsg_CloseCaption: CCSUsrMsg_CloseCaption;
  CCSUsrMsg_CloseCaptionDirect: CCSUsrMsg_CloseCaptionDirect;
  CCSUsrMsg_CounterStrafe: CCSUsrMsg_CounterStrafe;
  CCSUsrMsg_CurrentRoundOdds: CCSUsrMsg_CurrentRoundOdds;
  CCSUsrMsg_CurrentTimescale: CCSUsrMsg_CurrentTimescale;
  CCSUsrMsg_CustomHudClicked: CCSUsrMsg_CustomHudClicked;
  CCSUsrMsg_Damage: CCSUsrMsg_Damage;
  CCSUsrMsg_DamagePrediction: CCSUsrMsg_DamagePrediction;
  CCSUsrMsg_DeepStats: CCSUsrMsg_DeepStats;
  CCSUsrMsg_DesiredTimescale: CCSUsrMsg_DesiredTimescale;
  CCSUsrMsg_DisconnectToLobby: CCSUsrMsg_DisconnectToLobby;
  CCSUsrMsg_EndOfMatchAllPlayersData: CCSUsrMsg_EndOfMatchAllPlayersData;
  CCSUsrMsg_EntityOutlineHighlight: CCSUsrMsg_EntityOutlineHighlight;
  CCSUsrMsg_Fade: CCSUsrMsg_Fade;
  CCSUsrMsg_GameTitle: CCSUsrMsg_GameTitle;
  CCSUsrMsg_Geiger: CCSUsrMsg_Geiger;
  CCSUsrMsg_HintText: CCSUsrMsg_HintText;
  CCSUsrMsg_HudMsg: CCSUsrMsg_HudMsg;
  CCSUsrMsg_HudText: CCSUsrMsg_HudText;
  CCSUsrMsg_ItemDrop: CCSUsrMsg_ItemDrop;
  CCSUsrMsg_ItemPickup: CCSUsrMsg_ItemPickup;
  CCSUsrMsg_KeyHintText: CCSUsrMsg_KeyHintText;
  CCSUsrMsg_KillCam: CCSUsrMsg_KillCam;
  CCSUsrMsg_MarkAchievement: CCSUsrMsg_MarkAchievement;
  CCSUsrMsg_MatchEndConditions: CCSUsrMsg_MatchEndConditions;
  CCSUsrMsg_MatchStatsUpdate: CCSUsrMsg_MatchStatsUpdate;
  CCSUsrMsg_PlayerDecalDigitalSignature: CCSUsrMsg_PlayerDecalDigitalSignature;
  CCSUsrMsg_PlayerStatsUpdate: CCSUsrMsg_PlayerStatsUpdate;
  CCSUsrMsg_PostRoundDamageReport: CCSUsrMsg_PostRoundDamageReport;
  CCSUsrMsg_ProcessSpottedEntityUpdate: CCSUsrMsg_ProcessSpottedEntityUpdate;
  CCSUsrMsg_QuestProgress: CCSUsrMsg_QuestProgress;
  CCSUsrMsg_RadioText: CCSUsrMsg_RadioText;
  CCSUsrMsg_RawAudio: CCSUsrMsg_RawAudio;
  CCSUsrMsg_RecurringMissionSchema: CCSUsrMsg_RecurringMissionSchema;
  CCSUsrMsg_ReloadEffect: CCSUsrMsg_ReloadEffect;
  CCSUsrMsg_ReportHit: CCSUsrMsg_ReportHit;
  CCSUsrMsg_RequestState: CCSUsrMsg_RequestState;
  CCSUsrMsg_ResetHud: CCSUsrMsg_ResetHud;
  CCSUsrMsg_RoundBackupFilenames: CCSUsrMsg_RoundBackupFilenames;
  CCSUsrMsg_RoundEndReportData: CCSUsrMsg_RoundEndReportData;
  CCSUsrMsg_Rumble: CCSUsrMsg_Rumble;
  CCSUsrMsg_ScoreLeaderboardData: CCSUsrMsg_ScoreLeaderboardData;
  CCSUsrMsg_SendAudio: CCSUsrMsg_SendAudio;
  CCSUsrMsg_SendLastKillerDamageToClient: CCSUsrMsg_SendLastKillerDamageToClient;
  CCSUsrMsg_SendPlayerItemDrops: CCSUsrMsg_SendPlayerItemDrops;
  CCSUsrMsg_SendPlayerItemFound: CCSUsrMsg_SendPlayerItemFound;
  CCSUsrMsg_SendPlayerLoadout: CCSUsrMsg_SendPlayerLoadout;
  CCSUsrMsg_ServerRankRevealAll: CCSUsrMsg_ServerRankRevealAll;
  CCSUsrMsg_ServerRankUpdate: CCSUsrMsg_ServerRankUpdate;
  CCSUsrMsg_Shake: CCSUsrMsg_Shake;
  CCSUsrMsg_ShootInfo: CCSUsrMsg_ShootInfo;
  CCSUsrMsg_ShowMenu: CCSUsrMsg_ShowMenu;
  CCSUsrMsg_SSUI: CCSUsrMsg_SSUI;
  CCSUsrMsg_StopSpectatorMode: CCSUsrMsg_StopSpectatorMode;
  CCSUsrMsg_SurvivalStats: CCSUsrMsg_SurvivalStats;
  CCSUsrMsg_Train: CCSUsrMsg_Train;
  CCSUsrMsg_UpdateScreenHealthBar: CCSUsrMsg_UpdateScreenHealthBar;
  CCSUsrMsg_VGUIMenu: CCSUsrMsg_VGUIMenu;
  CCSUsrMsg_VoiceMask: CCSUsrMsg_VoiceMask;
  CCSUsrMsg_VoteFailed: CCSUsrMsg_VoteFailed;
  CCSUsrMsg_VotePass: CCSUsrMsg_VotePass;
  CCSUsrMsg_VoteSetup: CCSUsrMsg_VoteSetup;
  CCSUsrMsg_VoteStart: CCSUsrMsg_VoteStart;
  CCSUsrMsg_WeaponMagDrop: CCSUsrMsg_WeaponMagDrop;
  CCSUsrMsg_WeaponSound: CCSUsrMsg_WeaponSound;
  CCSUsrMsg_XpUpdate: CCSUsrMsg_XpUpdate;
  CCSUsrMsg_XRankGet: CCSUsrMsg_XRankGet;
  CCSUsrMsg_XRankUpd: CCSUsrMsg_XRankUpd;
  CCSUsrMsgPreMatchSayText: CCSUsrMsgPreMatchSayText;
  CDataGCCStrike15_v2_MatchInfo: CDataGCCStrike15_v2_MatchInfo;
  CDataGCCStrike15_v2_TournamentGroup: CDataGCCStrike15_v2_TournamentGroup;
  CDataGCCStrike15_v2_TournamentGroupTeam: CDataGCCStrike15_v2_TournamentGroupTeam;
  CDataGCCStrike15_v2_TournamentInfo: CDataGCCStrike15_v2_TournamentInfo;
  CDataGCCStrike15_v2_TournamentMatchDraft: CDataGCCStrike15_v2_TournamentMatchDraft;
  CDataGCCStrike15_v2_TournamentSection: CDataGCCStrike15_v2_TournamentSection;
  CDemoAnimationData: CDemoAnimationData;
  CDemoAnimationHeader: CDemoAnimationHeader;
  CDemoClassInfo: CDemoClassInfo;
  CDemoConsoleCmd: CDemoConsoleCmd;
  CDemoCustomData: CDemoCustomData;
  CDemoCustomDataCallbacks: CDemoCustomDataCallbacks;
  CDemoFileHeader: CDemoFileHeader;
  CDemoFileInfo: CDemoFileInfo;
  CDemoFullPacket: CDemoFullPacket;
  CDemoPacket: CDemoPacket;
  CDemoRecovery: CDemoRecovery;
  CDemoSaveGame: CDemoSaveGame;
  CDemoSendTables: CDemoSendTables;
  CDemoSpawnGroups: CDemoSpawnGroups;
  CDemoSpawnGroupsHLTVBroadcast: CDemoSpawnGroupsHLTVBroadcast;
  CDemoStop: CDemoStop;
  CDemoStringTables: CDemoStringTables;
  CDemoSyncTick: CDemoSyncTick;
  CDemoUserCmd: CDemoUserCmd;
  CEconItemPreviewDataBlock: CEconItemPreviewDataBlock;
  CEngineGotvSyncPacket: CEngineGotvSyncPacket;
  CEntityMessageDoSpark: CEntityMessageDoSpark;
  CEntityMessageFixAngle: CEntityMessageFixAngle;
  CEntityMessagePlayJingle: CEntityMessagePlayJingle;
  CEntityMessagePropagateForce: CEntityMessagePropagateForce;
  CEntityMessageScreenOverlay: CEntityMessageScreenOverlay;
  CEntityMsg: CEntityMsg;
  CGameInfo: CGameInfo;
  CGameNetworkingUI_AppSummary: CGameNetworkingUI_AppSummary;
  CGameNetworkingUI_ConnectionState: CGameNetworkingUI_ConnectionState;
  CGameNetworkingUI_ConnectionSummary: CGameNetworkingUI_ConnectionSummary;
  CGameNetworkingUI_GlobalState: CGameNetworkingUI_GlobalState;
  CGameNetworkingUI_Message: CGameNetworkingUI_Message;
  CGameServers_AggregationQuery_Request: CGameServers_AggregationQuery_Request;
  CGameServers_AggregationQuery_Response: CGameServers_AggregationQuery_Response;
  CGCStorePurchaseInit_LineItem: CGCStorePurchaseInit_LineItem;
  CGCToGCMsgMasterAck: CGCToGCMsgMasterAck;
  CGCToGCMsgMasterAck_Response: CGCToGCMsgMasterAck_Response;
  CGCToGCMsgMasterStartupComplete: CGCToGCMsgMasterStartupComplete;
  CGCToGCMsgRouted: CGCToGCMsgRouted;
  CGCToGCMsgRoutedReply: CGCToGCMsgRoutedReply;
  CHelpRequestLogs_UploadUserApplicationLog_Request: CHelpRequestLogs_UploadUserApplicationLog_Request;
  CHelpRequestLogs_UploadUserApplicationLog_Response: CHelpRequestLogs_UploadUserApplicationLog_Response;
  CInButtonStatePB: CInButtonStatePB;
  CMsg_CVars: CMsg_CVars;
  CMsgAccountDetails: CMsgAccountDetails;
  CMsgAcknowledgeRentalExpiration: CMsgAcknowledgeRentalExpiration;
  CMsgAckPetEvent: CMsgAckPetEvent;
  CMsgAdjustEquipSlot: CMsgAdjustEquipSlot;
  CMsgAdjustEquipSlots: CMsgAdjustEquipSlots;
  CMsgApplyStatTrakSwap: CMsgApplyStatTrakSwap;
  CMsgApplySticker: CMsgApplySticker;
  CMsgCasketItem: CMsgCasketItem;
  CMsgClearDecalsForEntityEvent: CMsgClearDecalsForEntityEvent;
  CMsgClearEntityDecalsEvent: CMsgClearEntityDecalsEvent;
  CMsgClearWorldDecalsEvent: CMsgClearWorldDecalsEvent;
  CMsgClientHello: CMsgClientHello;
  CMsgClientWelcome: CMsgClientWelcome;
  CMsgClothEffectAnimEvent: CMsgClothEffectAnimEvent;
  CMsgClothStiffenAnimEvent: CMsgClothStiffenAnimEvent;
  CMsgConnectionStatus: CMsgConnectionStatus;
  CMsgConsumableExhausted: CMsgConsumableExhausted;
  CMsgCraftItemsRequest: CMsgCraftItemsRequest;
  CMsgCsgoSteamUserStatChange: CMsgCsgoSteamUserStatChange;
  CMsgCStrike15Welcome: CMsgCStrike15Welcome;
  CMsgDeleteItem: CMsgDeleteItem;
  CMsgDevNewItemRequest: CMsgDevNewItemRequest;
  CMsgEffectData: CMsgEffectData;
  CMsgGameServerInfo: CMsgGameServerInfo;
  CMsgGC_GlobalGame_Play: CMsgGC_GlobalGame_Play;
  CMsgGC_GlobalGame_Subscribe: CMsgGC_GlobalGame_Subscribe;
  CMsgGC_GlobalGame_Unsubscribe: CMsgGC_GlobalGame_Unsubscribe;
  CMsgGC_ServerQuestUpdateData: CMsgGC_ServerQuestUpdateData;
  CMsgGCBannedWord: CMsgGCBannedWord;
  CMsgGCBannedWordListRequest: CMsgGCBannedWordListRequest;
  CMsgGCBannedWordListResponse: CMsgGCBannedWordListResponse;
  CMsgGCClientVersionUpdated: CMsgGCClientVersionUpdated;
  CMsgGCCStrike15_ClientDeepStats: CMsgGCCStrike15_ClientDeepStats;
  CMsgGCCStrike15_GotvSyncPacket: CMsgGCCStrike15_GotvSyncPacket;
  CMsgGCCStrike15_v2_Account_RequestCoPlays: CMsgGCCStrike15_v2_Account_RequestCoPlays;
  CMsgGCCStrike15_v2_AccountPrivacySettings: CMsgGCCStrike15_v2_AccountPrivacySettings;
  CMsgGCCStrike15_v2_AcknowledgePenalty: CMsgGCCStrike15_v2_AcknowledgePenalty;
  CMsgGCCStrike15_v2_BetaEnrollment: CMsgGCCStrike15_v2_BetaEnrollment;
  CMsgGCCStrike15_v2_Client2GcAckXPShopTracks: CMsgGCCStrike15_v2_Client2GcAckXPShopTracks;
  CMsgGCCStrike15_v2_Client2GCEconPreviewDataBlockRequest: CMsgGCCStrike15_v2_Client2GCEconPreviewDataBlockRequest;
  CMsgGCCStrike15_v2_Client2GCEconPreviewDataBlockResponse: CMsgGCCStrike15_v2_Client2GCEconPreviewDataBlockResponse;
  CMsgGCCStrike15_v2_Client2GCRequestPrestigeCoin: CMsgGCCStrike15_v2_Client2GCRequestPrestigeCoin;
  CMsgGCCStrike15_v2_Client2GCStreamUnlock: CMsgGCCStrike15_v2_Client2GCStreamUnlock;
  CMsgGCCStrike15_v2_Client2GCTextMsg: CMsgGCCStrike15_v2_Client2GCTextMsg;
  CMsgGCCStrike15_v2_ClientAccountBalance: CMsgGCCStrike15_v2_ClientAccountBalance;
  CMsgGCCStrike15_v2_ClientAuthKeyCode: CMsgGCCStrike15_v2_ClientAuthKeyCode;
  CMsgGCCStrike15_v2_ClientCommendPlayer: CMsgGCCStrike15_v2_ClientCommendPlayer;
  CMsgGCCStrike15_v2_ClientGCRankUpdate: CMsgGCCStrike15_v2_ClientGCRankUpdate;
  CMsgGCCStrike15_v2_ClientLogonFatalError: CMsgGCCStrike15_v2_ClientLogonFatalError;
  CMsgGCCStrike15_v2_ClientNetworkConfig: CMsgGCCStrike15_v2_ClientNetworkConfig;
  CMsgGCCStrike15_v2_ClientPartyJoinRelay: CMsgGCCStrike15_v2_ClientPartyJoinRelay;
  CMsgGCCStrike15_v2_ClientPartyWarning: CMsgGCCStrike15_v2_ClientPartyWarning;
  CMsgGCCStrike15_v2_ClientPerfReport: CMsgGCCStrike15_v2_ClientPerfReport;
  CMsgGCCStrike15_v2_ClientPlayerDecalSign: CMsgGCCStrike15_v2_ClientPlayerDecalSign;
  CMsgGCCStrike15_v2_ClientPollState: CMsgGCCStrike15_v2_ClientPollState;
  CMsgGCCstrike15_v2_ClientRedeemFreeReward: CMsgGCCstrike15_v2_ClientRedeemFreeReward;
  CMsgGCCstrike15_v2_ClientRedeemMissionReward: CMsgGCCstrike15_v2_ClientRedeemMissionReward;
  CMsgGCCStrike15_v2_ClientReportPlayer: CMsgGCCStrike15_v2_ClientReportPlayer;
  CMsgGCCStrike15_v2_ClientReportResponse: CMsgGCCStrike15_v2_ClientReportResponse;
  CMsgGCCStrike15_v2_ClientReportServer: CMsgGCCStrike15_v2_ClientReportServer;
  CMsgGCCStrike15_v2_ClientRequestJoinFriendData: CMsgGCCStrike15_v2_ClientRequestJoinFriendData;
  CMsgGCCStrike15_v2_ClientRequestJoinServerData: CMsgGCCStrike15_v2_ClientRequestJoinServerData;
  CMsgGCCStrike15_v2_ClientRequestOffers: CMsgGCCStrike15_v2_ClientRequestOffers;
  CMsgGCCStrike15_v2_ClientRequestPlayersProfile: CMsgGCCStrike15_v2_ClientRequestPlayersProfile;
  CMsgGCCStrike15_v2_ClientRequestSouvenir: CMsgGCCStrike15_v2_ClientRequestSouvenir;
  CMsgGCCStrike15_v2_ClientRequestWatchInfoFriends: CMsgGCCStrike15_v2_ClientRequestWatchInfoFriends;
  CMsgGCCStrike15_v2_ClientSubmitSurveyVote: CMsgGCCStrike15_v2_ClientSubmitSurveyVote;
  CMsgGCCStrike15_v2_ClientToGCChat: CMsgGCCStrike15_v2_ClientToGCChat;
  CMsgGCCStrike15_v2_ClientToGCRequestElevate: CMsgGCCStrike15_v2_ClientToGCRequestElevate;
  CMsgGCCStrike15_v2_ClientToGCRequestTicket: CMsgGCCStrike15_v2_ClientToGCRequestTicket;
  CMsgGCCStrike15_v2_ClientVarValueNotificationInfo: CMsgGCCStrike15_v2_ClientVarValueNotificationInfo;
  CMsgGCCStrike15_v2_Fantasy: CMsgGCCStrike15_v2_Fantasy;
  CMsgGCCStrike15_v2_GC2ClientNotifyXPShop: CMsgGCCStrike15_v2_GC2ClientNotifyXPShop;
  CMsgGCCStrike15_v2_GC2ClientTextMsg: CMsgGCCStrike15_v2_GC2ClientTextMsg;
  CMsgGCCStrike15_v2_GC2ClientTournamentInfo: CMsgGCCStrike15_v2_GC2ClientTournamentInfo;
  CMsgGCCstrike15_v2_GC2ServerNotifyXPRewarded: CMsgGCCstrike15_v2_GC2ServerNotifyXPRewarded;
  CMsgGCCStrike15_v2_GC2ServerReservationUpdate: CMsgGCCStrike15_v2_GC2ServerReservationUpdate;
  CMsgGCCStrike15_v2_GCToClientChat: CMsgGCCStrike15_v2_GCToClientChat;
  CMsgGCCStrike15_v2_GetEventFavorites_Request: CMsgGCCStrike15_v2_GetEventFavorites_Request;
  CMsgGCCStrike15_v2_GetEventFavorites_Response: CMsgGCCStrike15_v2_GetEventFavorites_Response;
  CMsgGCCStrike15_v2_GiftsLeaderboardRequest: CMsgGCCStrike15_v2_GiftsLeaderboardRequest;
  CMsgGCCStrike15_v2_GiftsLeaderboardResponse: CMsgGCCStrike15_v2_GiftsLeaderboardResponse;
  CMsgGCCStrike15_v2_MatchEndRewardDropsNotification: CMsgGCCStrike15_v2_MatchEndRewardDropsNotification;
  CMsgGCCStrike15_v2_MatchEndRunRewardDrops: CMsgGCCStrike15_v2_MatchEndRunRewardDrops;
  CMsgGCCStrike15_v2_MatchList: CMsgGCCStrike15_v2_MatchList;
  CMsgGCCStrike15_v2_MatchListRequestCurrentLiveGames: CMsgGCCStrike15_v2_MatchListRequestCurrentLiveGames;
  CMsgGCCStrike15_v2_MatchListRequestFullGameInfo: CMsgGCCStrike15_v2_MatchListRequestFullGameInfo;
  CMsgGCCStrike15_v2_MatchListRequestLiveGameForUser: CMsgGCCStrike15_v2_MatchListRequestLiveGameForUser;
  CMsgGCCStrike15_v2_MatchListRequestRecentUserGames: CMsgGCCStrike15_v2_MatchListRequestRecentUserGames;
  CMsgGCCStrike15_v2_MatchListRequestTournamentGames: CMsgGCCStrike15_v2_MatchListRequestTournamentGames;
  CMsgGCCStrike15_v2_MatchListTournamentOperatorMgmt: CMsgGCCStrike15_v2_MatchListTournamentOperatorMgmt;
  CMsgGCCStrike15_v2_MatchmakingClient2GCHello: CMsgGCCStrike15_v2_MatchmakingClient2GCHello;
  CMsgGCCStrike15_v2_MatchmakingClient2ServerPing: CMsgGCCStrike15_v2_MatchmakingClient2ServerPing;
  CMsgGCCStrike15_v2_MatchmakingGC2ClientAbandon: CMsgGCCStrike15_v2_MatchmakingGC2ClientAbandon;
  CMsgGCCStrike15_v2_MatchmakingGC2ClientHello: CMsgGCCStrike15_v2_MatchmakingGC2ClientHello;
  CMsgGCCStrike15_v2_MatchmakingGC2ClientReserve: CMsgGCCStrike15_v2_MatchmakingGC2ClientReserve;
  CMsgGCCStrike15_v2_MatchmakingGC2ClientSearchStats: CMsgGCCStrike15_v2_MatchmakingGC2ClientSearchStats;
  CMsgGCCStrike15_v2_MatchmakingGC2ClientUpdate: CMsgGCCStrike15_v2_MatchmakingGC2ClientUpdate;
  CMsgGCCStrike15_v2_MatchmakingGC2ClientUpdate_Note: CMsgGCCStrike15_v2_MatchmakingGC2ClientUpdate_Note;
  CMsgGCCStrike15_v2_MatchmakingGC2ServerConfirm: CMsgGCCStrike15_v2_MatchmakingGC2ServerConfirm;
  CMsgGCCStrike15_v2_MatchmakingGC2ServerReserve: CMsgGCCStrike15_v2_MatchmakingGC2ServerReserve;
  CMsgGCCStrike15_v2_MatchmakingOperator2GCBlogUpdate: CMsgGCCStrike15_v2_MatchmakingOperator2GCBlogUpdate;
  CMsgGCCStrike15_v2_MatchmakingServerReservationResponse: CMsgGCCStrike15_v2_MatchmakingServerReservationResponse;
  CMsgGCCStrike15_v2_MatchmakingServerRoundStats: CMsgGCCStrike15_v2_MatchmakingServerRoundStats;
  CMsgGCCStrike15_v2_MatchmakingStart: CMsgGCCStrike15_v2_MatchmakingStart;
  CMsgGCCStrike15_v2_MatchmakingStop: CMsgGCCStrike15_v2_MatchmakingStop;
  CMsgGCCStrike15_v2_Party_Invite: CMsgGCCStrike15_v2_Party_Invite;
  CMsgGCCStrike15_v2_Party_Register: CMsgGCCStrike15_v2_Party_Register;
  CMsgGCCStrike15_v2_Party_Search: CMsgGCCStrike15_v2_Party_Search;
  CMsgGCCStrike15_v2_Party_SearchResults: CMsgGCCStrike15_v2_Party_SearchResults;
  CMsgGCCStrike15_v2_PlayerOverwatchCaseAssignment: CMsgGCCStrike15_v2_PlayerOverwatchCaseAssignment;
  CMsgGCCStrike15_v2_PlayerOverwatchCaseStatus: CMsgGCCStrike15_v2_PlayerOverwatchCaseStatus;
  CMsgGCCStrike15_v2_PlayerOverwatchCaseUpdate: CMsgGCCStrike15_v2_PlayerOverwatchCaseUpdate;
  CMsgGCCStrike15_v2_PlayersProfile: CMsgGCCStrike15_v2_PlayersProfile;
  CMsgGCCStrike15_v2_Predictions: CMsgGCCStrike15_v2_Predictions;
  CMsgGCCStrike15_v2_PremierSeasonSummary: CMsgGCCStrike15_v2_PremierSeasonSummary;
  CMsgGCCStrike15_v2_Server2GCClientValidate: CMsgGCCStrike15_v2_Server2GCClientValidate;
  CMsgGCCStrike15_v2_ServerNotificationForUserPenalty: CMsgGCCStrike15_v2_ServerNotificationForUserPenalty;
  CMsgGCCStrike15_v2_ServerVarValueNotificationInfo: CMsgGCCStrike15_v2_ServerVarValueNotificationInfo;
  CMsgGCCStrike15_v2_SetClanId: CMsgGCCStrike15_v2_SetClanId;
  CMsgGCCStrike15_v2_SetEventFavorite: CMsgGCCStrike15_v2_SetEventFavorite;
  CMsgGCCStrike15_v2_SetPlayerLeaderboardSafeName: CMsgGCCStrike15_v2_SetPlayerLeaderboardSafeName;
  CMsgGCCStrike15_v2_VolatileShopSubscribe: CMsgGCCStrike15_v2_VolatileShopSubscribe;
  CMsgGCCStrike15_v2_WatchInfoUsers: CMsgGCCStrike15_v2_WatchInfoUsers;
  CMsgGCDev_SchemaReservationRequest: CMsgGCDev_SchemaReservationRequest;
  CMsgGCError: CMsgGCError;
  CMsgGCGiftedItems: CMsgGCGiftedItems;
  CMsgGCHAccountPhoneNumberChange: CMsgGCHAccountPhoneNumberChange;
  CMsgGCHInviteUserToLobby: CMsgGCHInviteUserToLobby;
  CMsgGCHRecurringSubscriptionStatusChange: CMsgGCHRecurringSubscriptionStatusChange;
  CMsgGCHVacVerificationChange: CMsgGCHVacVerificationChange;
  CMsgGCIncrementKillCountResponse: CMsgGCIncrementKillCountResponse;
  CMsgGCItemCustomizationNotification: CMsgGCItemCustomizationNotification;
  CMsgGCMultiplexMessage: CMsgGCMultiplexMessage;
  CMsgGCMultiplexMessage_Response: CMsgGCMultiplexMessage_Response;
  CMsgGCNameItemNotification: CMsgGCNameItemNotification;
  CMsgGCReportAbuse: CMsgGCReportAbuse;
  CMsgGCReportAbuseResponse: CMsgGCReportAbuseResponse;
  CMsgGCRequestAnnouncements: CMsgGCRequestAnnouncements;
  CMsgGCRequestAnnouncementsResponse: CMsgGCRequestAnnouncementsResponse;
  CMsgGCRequestSessionIP: CMsgGCRequestSessionIP;
  CMsgGCRequestSessionIPResponse: CMsgGCRequestSessionIPResponse;
  CMsgGCServerVersionUpdated: CMsgGCServerVersionUpdated;
  CMsgGCShowItemsPickedUp: CMsgGCShowItemsPickedUp;
  CMsgGCStorePurchaseCancel: CMsgGCStorePurchaseCancel;
  CMsgGCStorePurchaseCancelResponse: CMsgGCStorePurchaseCancelResponse;
  CMsgGCStorePurchaseFinalize: CMsgGCStorePurchaseFinalize;
  CMsgGCStorePurchaseFinalizeResponse: CMsgGCStorePurchaseFinalizeResponse;
  CMsgGCStorePurchaseInit: CMsgGCStorePurchaseInit;
  CMsgGCStorePurchaseInitResponse: CMsgGCStorePurchaseInitResponse;
  CMsgGCToClientSteamDatagramTicket: CMsgGCToClientSteamDatagramTicket;
  CMsgGCToGCBannedWordListBroadcast: CMsgGCToGCBannedWordListBroadcast;
  CMsgGCToGCBannedWordListUpdated: CMsgGCToGCBannedWordListUpdated;
  CMsgGCToGCBroadcastConsoleCommand: CMsgGCToGCBroadcastConsoleCommand;
  CMsgGCToGCDirtyMultipleSDOCache: CMsgGCToGCDirtyMultipleSDOCache;
  CMsgGCToGCDirtySDOCache: CMsgGCToGCDirtySDOCache;
  CMsgGCToGCIsTrustedServer: CMsgGCToGCIsTrustedServer;
  CMsgGCToGCIsTrustedServerResponse: CMsgGCToGCIsTrustedServerResponse;
  CMsgGCToGCRequestPassportItemGrant: CMsgGCToGCRequestPassportItemGrant;
  CMsgGCToGCUpdateSQLKeyValue: CMsgGCToGCUpdateSQLKeyValue;
  CMsgGCToGCWebAPIAccountChanged: CMsgGCToGCWebAPIAccountChanged;
  CMsgGCUpdateSessionIP: CMsgGCUpdateSessionIP;
  CMsgGCUserTrackTimePlayedConsecutively: CMsgGCUserTrackTimePlayedConsecutively;
  CMsgICECandidate: CMsgICECandidate;
  CMsgICERendezvous: CMsgICERendezvous;
  CMsgIncrementKillCountAttribute: CMsgIncrementKillCountAttribute;
  CMsgInvitationCreated: CMsgInvitationCreated;
  CMsgInviteToParty: CMsgInviteToParty;
  CMsgIPCAddress: CMsgIPCAddress;
  CMsgItemAcknowledged: CMsgItemAcknowledged;
  CMsgItemAcknowledged__DEPRECATED: CMsgItemAcknowledged__DEPRECATED;
  CMsgKickFromParty: CMsgKickFromParty;
  CMsgLANServerAvailable: CMsgLANServerAvailable;
  CMsgLeaveParty: CMsgLeaveParty;
  CMsgLegacySource1ClientWelcome: CMsgLegacySource1ClientWelcome;
  CMsgModifyItemAttribute: CMsgModifyItemAttribute;
  CMsgModifyItemStringAttr: CMsgModifyItemStringAttr;
  CMsgOpenCrate: CMsgOpenCrate;
  CMsgPartyInviteResponse: CMsgPartyInviteResponse;
  CMsgPlaceDecalEvent: CMsgPlaceDecalEvent;
  CMsgPlayerBulletHit: CMsgPlayerBulletHit;
  CMsgPlayerInfo: CMsgPlayerInfo;
  CMsgProtoBufHeader: CMsgProtoBufHeader;
  CMsgQAngle: CMsgQAngle;
  CMsgQuaternion: CMsgQuaternion;
  CMsgRecurringMissionSchema: CMsgRecurringMissionSchema;
  CMsgReplayUploadedToYouTube: CMsgReplayUploadedToYouTube;
  CMsgRequestInventoryRefresh: CMsgRequestInventoryRefresh;
  CMsgRequestRecurringMissionSchedule: CMsgRequestRecurringMissionSchedule;
  CMsgRGBA: CMsgRGBA;
  CMsgSDONoMemcached: CMsgSDONoMemcached;
  CMsgSerializedSOCache: CMsgSerializedSOCache;
  CMsgServerAvailable: CMsgServerAvailable;
  CMsgServerHello: CMsgServerHello;
  CMsgServerNetworkStats: CMsgServerNetworkStats;
  CMsgServerPeer: CMsgServerPeer;
  CMsgServerUserCmd: CMsgServerUserCmd;
  CMsgSetItemPositions: CMsgSetItemPositions;
  CMsgSOCacheHaveVersion: CMsgSOCacheHaveVersion;
  CMsgSOCacheSubscribed: CMsgSOCacheSubscribed;
  CMsgSOCacheSubscriptionCheck: CMsgSOCacheSubscriptionCheck;
  CMsgSOCacheSubscriptionRefresh: CMsgSOCacheSubscriptionRefresh;
  CMsgSOCacheUnsubscribed: CMsgSOCacheUnsubscribed;
  CMsgSOCacheVersion: CMsgSOCacheVersion;
  CMsgSOIDOwner: CMsgSOIDOwner;
  CMsgSOMultipleObjects: CMsgSOMultipleObjects;
  CMsgSortItems: CMsgSortItems;
  CMsgSOSingleObject: CMsgSOSingleObject;
  CMsgSosSetLibraryStackFields: CMsgSosSetLibraryStackFields;
  CMsgSosSetSoundEventParams: CMsgSosSetSoundEventParams;
  CMsgSosStartSoundEvent: CMsgSosStartSoundEvent;
  CMsgSosStopSoundEvent: CMsgSosStopSoundEvent;
  CMsgSosStopSoundEventHash: CMsgSosStopSoundEventHash;
  CMsgSource1LegacyGameEvent: CMsgSource1LegacyGameEvent;
  CMsgSource1LegacyGameEventList: CMsgSource1LegacyGameEventList;
  CMsgSource1LegacyListenEvents: CMsgSource1LegacyListenEvents;
  CMsgSource2NetworkFlowQuality: CMsgSource2NetworkFlowQuality;
  CMsgSource2PerfIntervalSample: CMsgSource2PerfIntervalSample;
  CMsgSource2PlayStatsPackedRecordList: CMsgSource2PlayStatsPackedRecordList;
  CMsgSource2SystemSpecs: CMsgSource2SystemSpecs;
  CMsgSource2VProfLiteReport: CMsgSource2VProfLiteReport;
  CMsgSource2VProfLiteReportItem: CMsgSource2VProfLiteReportItem;
  CMsgSteamDatagramCachedCredentialsForApp: CMsgSteamDatagramCachedCredentialsForApp;
  CMsgSteamDatagramCertificate: CMsgSteamDatagramCertificate;
  CMsgSteamDatagramCertificateRequest: CMsgSteamDatagramCertificateRequest;
  CMsgSteamDatagramCertificateSigned: CMsgSteamDatagramCertificateSigned;
  CMsgSteamDatagramClientPingSampleReply: CMsgSteamDatagramClientPingSampleReply;
  CMsgSteamDatagramClientPingSampleRequest: CMsgSteamDatagramClientPingSampleRequest;
  CMsgSteamDatagramClientSwitchedPrimary: CMsgSteamDatagramClientSwitchedPrimary;
  CMsgSteamDatagramConnectionClosed: CMsgSteamDatagramConnectionClosed;
  CMsgSteamDatagramConnectionQuality: CMsgSteamDatagramConnectionQuality;
  CMsgSteamDatagramConnectionStatsClientToRouter: CMsgSteamDatagramConnectionStatsClientToRouter;
  CMsgSteamDatagramConnectionStatsP2PClientToRouter: CMsgSteamDatagramConnectionStatsP2PClientToRouter;
  CMsgSteamDatagramConnectionStatsP2PRouterToClient: CMsgSteamDatagramConnectionStatsP2PRouterToClient;
  CMsgSteamDatagramConnectionStatsRouterToClient: CMsgSteamDatagramConnectionStatsRouterToClient;
  CMsgSteamDatagramConnectionStatsRouterToServer: CMsgSteamDatagramConnectionStatsRouterToServer;
  CMsgSteamDatagramConnectionStatsServerToRouter: CMsgSteamDatagramConnectionStatsServerToRouter;
  CMsgSteamDatagramConnectOK: CMsgSteamDatagramConnectOK;
  CMsgSteamDatagramConnectRequest: CMsgSteamDatagramConnectRequest;
  CMsgSteamDatagramDiagnostic: CMsgSteamDatagramDiagnostic;
  CMsgSteamDatagramGameCoordinatorServerLogin: CMsgSteamDatagramGameCoordinatorServerLogin;
  CMsgSteamDatagramGameserverPingReplyData: CMsgSteamDatagramGameserverPingReplyData;
  CMsgSteamDatagramGameserverPingRequestBody: CMsgSteamDatagramGameserverPingRequestBody;
  CMsgSteamDatagramGameserverPingRequestEnvelope: CMsgSteamDatagramGameserverPingRequestEnvelope;
  CMsgSteamDatagramGameserverSessionEstablished: CMsgSteamDatagramGameserverSessionEstablished;
  CMsgSteamDatagramGameserverSessionRequest: CMsgSteamDatagramGameserverSessionRequest;
  CMsgSteamDatagramHostedServerAddressPlaintext: CMsgSteamDatagramHostedServerAddressPlaintext;
  CMsgSteamDatagramLinkInstantaneousStats: CMsgSteamDatagramLinkInstantaneousStats;
  CMsgSteamDatagramLinkLifetimeStats: CMsgSteamDatagramLinkLifetimeStats;
  CMsgSteamDatagramNoConnection: CMsgSteamDatagramNoConnection;
  CMsgSteamDatagramNoSessionRelayToClient: CMsgSteamDatagramNoSessionRelayToClient;
  CMsgSteamDatagramNoSessionRelayToPeer: CMsgSteamDatagramNoSessionRelayToPeer;
  CMsgSteamDatagramP2PBadRouteRouterToClient: CMsgSteamDatagramP2PBadRouteRouterToClient;
  CMsgSteamDatagramP2PRoutes: CMsgSteamDatagramP2PRoutes;
  CMsgSteamDatagramP2PRoutingSummary: CMsgSteamDatagramP2PRoutingSummary;
  CMsgSteamDatagramP2PSessionEstablished: CMsgSteamDatagramP2PSessionEstablished;
  CMsgSteamDatagramP2PSessionRequest: CMsgSteamDatagramP2PSessionRequest;
  CMsgSteamDatagramP2PSessionRequestBody: CMsgSteamDatagramP2PSessionRequestBody;
  CMsgSteamDatagramRelayAuthTicket: CMsgSteamDatagramRelayAuthTicket;
  CMsgSteamDatagramRouterPingReply: CMsgSteamDatagramRouterPingReply;
  CMsgSteamDatagramSessionCryptInfo: CMsgSteamDatagramSessionCryptInfo;
  CMsgSteamDatagramSessionCryptInfoSigned: CMsgSteamDatagramSessionCryptInfoSigned;
  CMsgSteamDatagramSetSecondaryAddressRequest: CMsgSteamDatagramSetSecondaryAddressRequest;
  CMsgSteamDatagramSetSecondaryAddressResult: CMsgSteamDatagramSetSecondaryAddressResult;
  CMsgSteamDatagramSignedGameCoordinatorServerLogin: CMsgSteamDatagramSignedGameCoordinatorServerLogin;
  CMsgSteamDatagramSignedMessageGeneric: CMsgSteamDatagramSignedMessageGeneric;
  CMsgSteamDatagramSignedRelayAuthTicket: CMsgSteamDatagramSignedRelayAuthTicket;
  CMsgSteamNetworkingICESessionSummary: CMsgSteamNetworkingICESessionSummary;
  CMsgSteamNetworkingIdentityLegacyBinary: CMsgSteamNetworkingIdentityLegacyBinary;
  CMsgSteamNetworkingIPAddress: CMsgSteamNetworkingIPAddress;
  CMsgSteamNetworkingP2PRendezvous: CMsgSteamNetworkingP2PRendezvous;
  CMsgSteamNetworkingP2PSDRRoutingSummary: CMsgSteamNetworkingP2PSDRRoutingSummary;
  CMsgSteamSockets_UDP_ChallengeReply: CMsgSteamSockets_UDP_ChallengeReply;
  CMsgSteamSockets_UDP_ChallengeRequest: CMsgSteamSockets_UDP_ChallengeRequest;
  CMsgSteamSockets_UDP_ConnectionClosed: CMsgSteamSockets_UDP_ConnectionClosed;
  CMsgSteamSockets_UDP_ConnectOK: CMsgSteamSockets_UDP_ConnectOK;
  CMsgSteamSockets_UDP_ConnectRequest: CMsgSteamSockets_UDP_ConnectRequest;
  CMsgSteamSockets_UDP_NoConnection: CMsgSteamSockets_UDP_NoConnection;
  CMsgSteamSockets_UDP_Stats: CMsgSteamSockets_UDP_Stats;
  CMsgStoreGetUserData: CMsgStoreGetUserData;
  CMsgStoreGetUserDataResponse: CMsgStoreGetUserDataResponse;
  CMsgSystemBroadcast: CMsgSystemBroadcast;
  CMsgTEArmorRicochet: CMsgTEArmorRicochet;
  CMsgTEBaseBeam: CMsgTEBaseBeam;
  CMsgTEBeamEntPoint: CMsgTEBeamEntPoint;
  CMsgTEBeamEnts: CMsgTEBeamEnts;
  CMsgTEBeamPoints: CMsgTEBeamPoints;
  CMsgTEBeamRing: CMsgTEBeamRing;
  CMsgTEBloodStream: CMsgTEBloodStream;
  CMsgTEBubbles: CMsgTEBubbles;
  CMsgTEBubbleTrail: CMsgTEBubbleTrail;
  CMsgTEDecal: CMsgTEDecal;
  CMsgTEDust: CMsgTEDust;
  CMsgTEEffectDispatch: CMsgTEEffectDispatch;
  CMsgTEEnergySplash: CMsgTEEnergySplash;
  CMsgTEExplosion: CMsgTEExplosion;
  CMsgTEFireBullets: CMsgTEFireBullets;
  CMsgTEFizz: CMsgTEFizz;
  CMsgTEGlowSprite: CMsgTEGlowSprite;
  CMsgTEImpact: CMsgTEImpact;
  CMsgTELargeFunnel: CMsgTELargeFunnel;
  CMsgTEMuzzleFlash: CMsgTEMuzzleFlash;
  CMsgTEPhysicsProp: CMsgTEPhysicsProp;
  CMsgTEPlayerAnimEvent: CMsgTEPlayerAnimEvent;
  CMsgTERadioIcon: CMsgTERadioIcon;
  CMsgTEShatterSurface: CMsgTEShatterSurface;
  CMsgTESmoke: CMsgTESmoke;
  CMsgTESparks: CMsgTESparks;
  CMsgTEWorldDecal: CMsgTEWorldDecal;
  CMsgTOSTreatment: CMsgTOSTreatment;
  CMsgTransform: CMsgTransform;
  CMsgUpdateItemSchema: CMsgUpdateItemSchema;
  CMsgUseItem: CMsgUseItem;
  CMsgVDebugGameSessionIDEvent: CMsgVDebugGameSessionIDEvent;
  CMsgVector: CMsgVector;
  CMsgVector2D: CMsgVector2D;
  CMsgVoiceAudio: CMsgVoiceAudio;
  CMsgVolatileContainerPricesheet: CMsgVolatileContainerPricesheet;
  CNETMsg_DebugOverlay: CNETMsg_DebugOverlay;
  CNETMsg_NOP: CNETMsg_NOP;
  CNETMsg_SetConVar: CNETMsg_SetConVar;
  CNETMsg_SignonState: CNETMsg_SignonState;
  CNETMsg_SpawnGroup_Load: CNETMsg_SpawnGroup_Load;
  CNETMsg_SpawnGroup_LoadCompleted: CNETMsg_SpawnGroup_LoadCompleted;
  CNETMsg_SpawnGroup_ManifestUpdate: CNETMsg_SpawnGroup_ManifestUpdate;
  CNETMsg_SpawnGroup_SetCreationTick: CNETMsg_SpawnGroup_SetCreationTick;
  CNETMsg_SpawnGroup_Unload: CNETMsg_SpawnGroup_Unload;
  CNETMsg_SplitScreenUser: CNETMsg_SplitScreenUser;
  CNETMsg_StringCmd: CNETMsg_StringCmd;
  CNETMsg_Tick: CNETMsg_Tick;
  COAuthToken_ImplicitGrantNoPrompt_Request: COAuthToken_ImplicitGrantNoPrompt_Request;
  COAuthToken_ImplicitGrantNoPrompt_Response: COAuthToken_ImplicitGrantNoPrompt_Response;
  CP2P_Ping: CP2P_Ping;
  CP2P_TextMessage: CP2P_TextMessage;
  CP2P_Voice: CP2P_Voice;
  CP2P_VRAvatarPosition: CP2P_VRAvatarPosition;
  CP2P_WatchSynchronization: CP2P_WatchSynchronization;
  CPlayer_AcceptSSA_Request: CPlayer_AcceptSSA_Request;
  CPlayer_AcceptSSA_Response: CPlayer_AcceptSSA_Response;
  CPlayer_AddFriend_Request: CPlayer_AddFriend_Request;
  CPlayer_AddFriend_Response: CPlayer_AddFriend_Response;
  CPlayer_CommunityPreferences: CPlayer_CommunityPreferences;
  CPlayer_GetCommunityPreferences_Request: CPlayer_GetCommunityPreferences_Request;
  CPlayer_GetCommunityPreferences_Response: CPlayer_GetCommunityPreferences_Response;
  CPlayer_GetFriendsGameplayInfo_Request: CPlayer_GetFriendsGameplayInfo_Request;
  CPlayer_GetFriendsGameplayInfo_Response: CPlayer_GetFriendsGameplayInfo_Response;
  CPlayer_GetGameBadgeLevels_Request: CPlayer_GetGameBadgeLevels_Request;
  CPlayer_GetGameBadgeLevels_Response: CPlayer_GetGameBadgeLevels_Response;
  CPlayer_GetLastPlayedTimes_Request: CPlayer_GetLastPlayedTimes_Request;
  CPlayer_GetLastPlayedTimes_Response: CPlayer_GetLastPlayedTimes_Response;
  CPlayer_GetMutualFriendsForIncomingInvites_Request: CPlayer_GetMutualFriendsForIncomingInvites_Request;
  CPlayer_GetMutualFriendsForIncomingInvites_Response: CPlayer_GetMutualFriendsForIncomingInvites_Response;
  CPlayer_GetNewSteamAnnouncementState_Request: CPlayer_GetNewSteamAnnouncementState_Request;
  CPlayer_GetNewSteamAnnouncementState_Response: CPlayer_GetNewSteamAnnouncementState_Response;
  CPlayer_GetNicknameList_Request: CPlayer_GetNicknameList_Request;
  CPlayer_GetNicknameList_Response: CPlayer_GetNicknameList_Response;
  CPlayer_GetPerFriendPreferences_Request: CPlayer_GetPerFriendPreferences_Request;
  CPlayer_GetPerFriendPreferences_Response: CPlayer_GetPerFriendPreferences_Response;
  CPlayer_IgnoreFriend_Request: CPlayer_IgnoreFriend_Request;
  CPlayer_IgnoreFriend_Response: CPlayer_IgnoreFriend_Response;
  CPlayer_IncomingInviteMutualFriendList: CPlayer_IncomingInviteMutualFriendList;
  CPlayer_RemoveFriend_Request: CPlayer_RemoveFriend_Request;
  CPlayer_RemoveFriend_Response: CPlayer_RemoveFriend_Response;
  CPlayer_SetCommunityPreferences_Request: CPlayer_SetCommunityPreferences_Request;
  CPlayer_SetCommunityPreferences_Response: CPlayer_SetCommunityPreferences_Response;
  CPlayer_SetPerFriendPreferences_Request: CPlayer_SetPerFriendPreferences_Request;
  CPlayer_SetPerFriendPreferences_Response: CPlayer_SetPerFriendPreferences_Response;
  CPlayer_UpdateSteamAnnouncementLastRead_Request: CPlayer_UpdateSteamAnnouncementLastRead_Request;
  CPlayer_UpdateSteamAnnouncementLastRead_Response: CPlayer_UpdateSteamAnnouncementLastRead_Response;
  CPredictionEvent_Diagnostic: CPredictionEvent_Diagnostic;
  CPredictionEvent_StringCommand: CPredictionEvent_StringCommand;
  CPredictionEvent_Teleport: CPredictionEvent_Teleport;
  CPreMatchInfoData: CPreMatchInfoData;
  CProductInfo_SetRichPresenceLocalization_Request: CProductInfo_SetRichPresenceLocalization_Request;
  CProductInfo_SetRichPresenceLocalization_Response: CProductInfo_SetRichPresenceLocalization_Response;
  CPublishedFile_GetDetails_Request: CPublishedFile_GetDetails_Request;
  CPublishedFile_GetDetails_Response: CPublishedFile_GetDetails_Response;
  CPublishedFile_GetUserFiles_Request: CPublishedFile_GetUserFiles_Request;
  CPublishedFile_GetUserFiles_Response: CPublishedFile_GetUserFiles_Response;
  CPublishedFile_Publish_Request: CPublishedFile_Publish_Request;
  CPublishedFile_Publish_Response: CPublishedFile_Publish_Response;
  CPublishedFile_RefreshVotingQueue_Request: CPublishedFile_RefreshVotingQueue_Request;
  CPublishedFile_RefreshVotingQueue_Response: CPublishedFile_RefreshVotingQueue_Response;
  CPublishedFile_Subscribe_Request: CPublishedFile_Subscribe_Request;
  CPublishedFile_Subscribe_Response: CPublishedFile_Subscribe_Response;
  CPublishedFile_Unsubscribe_Request: CPublishedFile_Unsubscribe_Request;
  CPublishedFile_Unsubscribe_Response: CPublishedFile_Unsubscribe_Response;
  CPublishedFile_Update_Request: CPublishedFile_Update_Request;
  CPublishedFile_Update_Response: CPublishedFile_Update_Response;
  CQuest_PublisherAddCommunityItemsToPlayer_Request: CQuest_PublisherAddCommunityItemsToPlayer_Request;
  CQuest_PublisherAddCommunityItemsToPlayer_Response: CQuest_PublisherAddCommunityItemsToPlayer_Response;
  CSGOInputHistoryEntryPB: CSGOInputHistoryEntryPB;
  CSGOInterpolationInfoPB: CSGOInterpolationInfoPB;
  CSGOInterpolationInfoPB_CL: CSGOInterpolationInfoPB_CL;
  CSGOUserCmdPB: CSGOUserCmdPB;
  CSOAccountItemPersonalStore: CSOAccountItemPersonalStore;
  CSOAccountKeychainRemoveToolCharges: CSOAccountKeychainRemoveToolCharges;
  CSOAccountRecurringMission: CSOAccountRecurringMission;
  CSOAccountRecurringSubscription: CSOAccountRecurringSubscription;
  CSOAccountSeasonalOperation: CSOAccountSeasonalOperation;
  CSOAccountXpShop: CSOAccountXpShop;
  CSOAccountXpShopBids: CSOAccountXpShopBids;
  CSOEconClaimCode: CSOEconClaimCode;
  CSOEconCoupon: CSOEconCoupon;
  CSOEconEquipSlot: CSOEconEquipSlot;
  CSOEconGameAccountClient: CSOEconGameAccountClient;
  CSOEconItem: CSOEconItem;
  CSOEconItemAttribute: CSOEconItemAttribute;
  CSOEconItemDropRateBonus: CSOEconItemDropRateBonus;
  CSOEconItemEquipped: CSOEconItemEquipped;
  CSOEconItemEventTicket: CSOEconItemEventTicket;
  CSOEconItemLeagueViewPass: CSOEconItemLeagueViewPass;
  CSOEconRentalHistory: CSOEconRentalHistory;
  CSOGameAccountSteamChina: CSOGameAccountSteamChina;
  CSOItemCriteria: CSOItemCriteria;
  CSOItemCriteriaCondition: CSOItemCriteriaCondition;
  CSOItemRecipe: CSOItemRecipe;
  CSOLobbyInvite: CSOLobbyInvite;
  CSOPartyInvite: CSOPartyInvite;
  CSOPersonaDataPublic: CSOPersonaDataPublic;
  CSOQuestProgress: CSOQuestProgress;
  CSource2Metrics_FetchMapData_Request: CSource2Metrics_FetchMapData_Request;
  CSource2Metrics_FetchMapData_Response: CSource2Metrics_FetchMapData_Response;
  CSource2Metrics_MatchPerfSummary_Notification: CSource2Metrics_MatchPerfSummary_Notification;
  CSource2Metrics_RecordPlayStats_Notification: CSource2Metrics_RecordPlayStats_Notification;
  CSOVolatileItemClaimedRewards: CSOVolatileItemClaimedRewards;
  CSOVolatileItemOffer: CSOVolatileItemOffer;
  CSteam_Voice_Encoding: CSteam_Voice_Encoding;
  CSubtickMoveStep: CSubtickMoveStep;
  CSVCMsg_Broadcast_Command: CSVCMsg_Broadcast_Command;
  CSVCMsg_BSPDecal: CSVCMsg_BSPDecal;
  CSVCMsg_ClassInfo: CSVCMsg_ClassInfo;
  CSVCMsg_ClearAllStringTables: CSVCMsg_ClearAllStringTables;
  CSVCMsg_CmdKeyValues: CSVCMsg_CmdKeyValues;
  CSVCMsg_CreateStringTable: CSVCMsg_CreateStringTable;
  CSVCMsg_CrosshairAngle: CSVCMsg_CrosshairAngle;
  CSVCMsg_EncryptedData: CSVCMsg_EncryptedData;
  CSVCMsg_FixAngle: CSVCMsg_FixAngle;
  CSVCMsg_FlattenedSerializer: CSVCMsg_FlattenedSerializer;
  CSVCMsg_FullFrameSplit: CSVCMsg_FullFrameSplit;
  CSVCMsg_GameEvent: CSVCMsg_GameEvent;
  CSVCMsg_GameEventList: CSVCMsg_GameEventList;
  CSVCMsg_GameSessionConfiguration: CSVCMsg_GameSessionConfiguration;
  CSVCMsg_GetCvarValue: CSVCMsg_GetCvarValue;
  CSVCMsg_HltvFixupOperatorStatus: CSVCMsg_HltvFixupOperatorStatus;
  CSVCMsg_HltvReplay: CSVCMsg_HltvReplay;
  CSVCMsg_HLTVStatus: CSVCMsg_HLTVStatus;
  CSVCMsg_Menu: CSVCMsg_Menu;
  CSVCMsg_NextMsgPredicted: CSVCMsg_NextMsgPredicted;
  CSVCMsg_PacketEntities: CSVCMsg_PacketEntities;
  CSVCMsg_PacketReliable: CSVCMsg_PacketReliable;
  CSVCMsg_PeerList: CSVCMsg_PeerList;
  CSVCMsg_Prefetch: CSVCMsg_Prefetch;
  CSVCMsg_Print: CSVCMsg_Print;
  CSVCMsg_RconServerDetails: CSVCMsg_RconServerDetails;
  CSVCMsg_SendTable: CSVCMsg_SendTable;
  CSVCMsg_ServerInfo: CSVCMsg_ServerInfo;
  CSVCMsg_ServerSteamID: CSVCMsg_ServerSteamID;
  CSVCMsg_SetPause: CSVCMsg_SetPause;
  CSVCMsg_SetView: CSVCMsg_SetView;
  CSVCMsg_Sounds: CSVCMsg_Sounds;
  CSVCMsg_SplitScreen: CSVCMsg_SplitScreen;
  CSVCMsg_StopSound: CSVCMsg_StopSound;
  CSVCMsg_TempEntities: CSVCMsg_TempEntities;
  CSVCMsg_UpdateStringTable: CSVCMsg_UpdateStringTable;
  CSVCMsg_UserCommands: CSVCMsg_UserCommands;
  CSVCMsg_UserMessage: CSVCMsg_UserMessage;
  CSVCMsg_VoiceData: CSVCMsg_VoiceData;
  CSVCMsg_VoiceInit: CSVCMsg_VoiceInit;
  CSVCMsgList_GameEvents: CSVCMsgList_GameEvents;
  CUIFontFilePackagePB: CUIFontFilePackagePB;
  CUIFontFilePB: CUIFontFilePB;
  CUserCmdBasePB: CUserCmdBasePB;
  CUserMessage_Diagnostic_Response: CUserMessage_Diagnostic_Response;
  CUserMessage_DllStatus: CUserMessage_DllStatus;
  CUserMessage_ExtraUserData: CUserMessage_ExtraUserData;
  CUserMessage_Inventory_Response: CUserMessage_Inventory_Response;
  CUserMessage_NotifyResponseFound: CUserMessage_NotifyResponseFound;
  CUserMessage_PlayResponseConditional: CUserMessage_PlayResponseConditional;
  CUserMessage_RemoteServerCommand: CUserMessage_RemoteServerCommand;
  CUserMessage_UsageReport: CUserMessage_UsageReport;
  CUserMessage_UserSentBugBug: CUserMessage_UserSentBugBug;
  CUserMessage_UtilMsg_Response: CUserMessage_UtilMsg_Response;
  CUserMessageAchievementEvent: CUserMessageAchievementEvent;
  CUserMessageAmmoDenied: CUserMessageAmmoDenied;
  CUserMessageAnimStateGraphState: CUserMessageAnimStateGraphState;
  CUserMessageAudioParameter: CUserMessageAudioParameter;
  CUserMessageCameraTransition: CUserMessageCameraTransition;
  CUserMessageCloseCaptionPlaceholder: CUserMessageCloseCaptionPlaceholder;
  CUserMessageColoredText: CUserMessageColoredText;
  CUserMessageCreditsMsg: CUserMessageCreditsMsg;
  CUserMessageCurrentTimescale: CUserMessageCurrentTimescale;
  CUserMessageDesiredTimescale: CUserMessageDesiredTimescale;
  CUserMessageFade: CUserMessageFade;
  CUserMessageGameTitle: CUserMessageGameTitle;
  CUserMessageHapticsManagerEffect: CUserMessageHapticsManagerEffect;
  CUserMessageHapticsManagerPulse: CUserMessageHapticsManagerPulse;
  CUserMessageHudMsg: CUserMessageHudMsg;
  CUserMessageHudText: CUserMessageHudText;
  CUserMessageItemPickup: CUserMessageItemPickup;
  CUserMessageLagCompensationError: CUserMessageLagCompensationError;
  CUserMessageRemoteServerResponse: CUserMessageRemoteServerResponse;
  CUserMessageRequestDiagnostic: CUserMessageRequestDiagnostic;
  CUserMessageRequestDllStatus: CUserMessageRequestDllStatus;
  CUserMessageRequestInventory: CUserMessageRequestInventory;
  CUserMessageRequestState: CUserMessageRequestState;
  CUserMessageRequestUtilAction: CUserMessageRequestUtilAction;
  CUserMessageResetHUD: CUserMessageResetHUD;
  CUserMessageRumble: CUserMessageRumble;
  CUserMessageSayText: CUserMessageSayText;
  CUserMessageSayText2: CUserMessageSayText2;
  CUserMessageSayTextChannel: CUserMessageSayTextChannel;
  CUserMessageScreenTilt: CUserMessageScreenTilt;
  CUserMessageSendAudio: CUserMessageSendAudio;
  CUserMessageServerFrameTime: CUserMessageServerFrameTime;
  CUserMessageShake: CUserMessageShake;
  CUserMessageShakeDir: CUserMessageShakeDir;
  CUserMessageShowMenu: CUserMessageShowMenu;
  CUserMessageTextMsg: CUserMessageTextMsg;
  CUserMessageUpdateCssClasses: CUserMessageUpdateCssClasses;
  CUserMessageVoiceMask: CUserMessageVoiceMask;
  CUserMessageWaterShake: CUserMessageWaterShake;
  CUserMsg_CustomGameEvent: CUserMsg_CustomGameEvent;
  CUserMsg_HudError: CUserMsg_HudError;
  CUserMsg_ParticleManager: CUserMsg_ParticleManager;
  CVacNet_GetReviewerInfo_Request: CVacNet_GetReviewerInfo_Request;
  CVacNet_GetReviewerInfo_Response: CVacNet_GetReviewerInfo_Response;
  CVacnetReviewerInfo: CVacnetReviewerInfo;
  CVDiagnostic: CVDiagnostic;
  CWorkshop_AddSpecialPayment_Request: CWorkshop_AddSpecialPayment_Request;
  CWorkshop_AddSpecialPayment_Response: CWorkshop_AddSpecialPayment_Response;
  CWorkshop_GetContributors_Request: CWorkshop_GetContributors_Request;
  CWorkshop_GetContributors_Response: CWorkshop_GetContributors_Response;
  CWorkshop_PopulateItemDescriptions_Request: CWorkshop_PopulateItemDescriptions_Request;
  CWorkshop_SetItemPaymentRules_Request: CWorkshop_SetItemPaymentRules_Request;
  CWorkshop_SetItemPaymentRules_Response: CWorkshop_SetItemPaymentRules_Response;
  DataCenterPing: DataCenterPing;
  DeepPlayerMatchEvent: DeepPlayerMatchEvent;
  DeepPlayerStatsEntry: DeepPlayerStatsEntry;
  DetailedSearchStatistic: DetailedSearchStatistic;
  GameServerPing: GameServerPing;
  GlobalStatistics: GlobalStatistics;
  IpAddressMask: IpAddressMask;
  MatchEndItemUpdates: MatchEndItemUpdates;
  MLDemoHeader: MLDemoHeader;
  MLDict: MLDict;
  MLEvent: MLEvent;
  MLGameState: MLGameState;
  MLMatchState: MLMatchState;
  MLPlayerState: MLPlayerState;
  MLRoundState: MLRoundState;
  MLTick: MLTick;
  MLWeaponState: MLWeaponState;
  NetMessageConnectionClosed: NetMessageConnectionClosed;
  NetMessageConnectionCrashed: NetMessageConnectionCrashed;
  NetMessagePacketEnd: NetMessagePacketEnd;
  NetMessagePacketStart: NetMessagePacketStart;
  NetMessageSplitscreenUserChanged: NetMessageSplitscreenUserChanged;
  OperationalStatisticDescription: OperationalStatisticDescription;
  OperationalStatisticElement: OperationalStatisticElement;
  OperationalStatisticsPacket: OperationalStatisticsPacket;
  OperationalVarValue: OperationalVarValue;
  PerFriendPreferences: PerFriendPreferences;
  PlayerCommendationInfo: PlayerCommendationInfo;
  PlayerDecalDigitalSignature: PlayerDecalDigitalSignature;
  PlayerMedalsInfo: PlayerMedalsInfo;
  PlayerQuestData: PlayerQuestData;
  PlayerRankingInfo: PlayerRankingInfo;
  ProtoCoordSizeParams_t: ProtoCoordSizeParams_t;
  ProtoFlattenedSerializer_t: ProtoFlattenedSerializer_t;
  ProtoFlattenedSerializerField_t: ProtoFlattenedSerializerField_t;
  PublishedFileDetails: PublishedFileDetails;
  QuantizedFloatEncoderAlias_t: QuantizedFloatEncoderAlias_t;
  ScoreLeaderboardData: ScoreLeaderboardData;
  ServerHltvInfo: ServerHltvInfo;
  TournamentEvent: TournamentEvent;
  TournamentMatchSetup: TournamentMatchSetup;
  TournamentPlayer: TournamentPlayer;
  TournamentTeam: TournamentTeam;
  VacNetShot: VacNetShot;
  WatchableMatchInfo: WatchableMatchInfo;
  XpProgressData: XpProgressData;
}
