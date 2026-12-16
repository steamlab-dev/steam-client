/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CAchievements_GetInfo_Request {
  gameid?: bigint;
}

export interface CAchievements_GetInfo_Response {
  achievements?: CAchievements_GetInfo_Response.Info[];
}

export namespace CAchievements_GetInfo_Response {
  export interface Info {
    id?: string;
    name?: string;
    desc?: string;
    image_url_achieved?: string;
    image_url_not_achieved?: string;
    achieved?: boolean;
    unlock_time?: number;
  }
}

export interface CAchievements_GetUserAchievements_Request {
  gameid?: bigint;
}

export interface CAchievements_GetUserAchievements_Response {
  achievements?: CAchievements_GetUserAchievements_Response.Achievement[];
  groups?: CAchievements_GetUserAchievements_Response.Group[];
  schema_version?: number;
}

export namespace CAchievements_GetUserAchievements_Response {
  export interface Achievement {
    internal_key?: number;
    unlocked?: boolean;
    unlock_time?: number;
    progress_int?: number;
    progress_float?: number;
  }

  export interface Group {
    groupid?: number;
    is_achievable?: boolean;
    completed_achievements?: number;
    is_completed?: boolean;
    time_completed?: number;
  }
}

export interface CAchievements_GetGameAchievements_Request {
  gameid?: bigint;
}

export interface CAchievements_GetGameAchievements_Response {
  achievements?: CAchievements_GetGameAchievements_Response.Achievement[];
  schema_version?: number;
  groups?: CAchievements_GetGameAchievements_Response.Group[];
}

export namespace CAchievements_GetGameAchievements_Response {
  export interface Achievement {
    internal_name?: string;
    localized_name?: string;
    localized_desc?: string;
    icon?: string;
    icon_gray?: string;
    hidden?: boolean;
    internal_key?: number;
    min_progress_int?: number;
    max_progress_int?: number;
    groupid?: number;
    archived?: boolean;
    min_progress_float?: number;
    max_progress_float?: number;
  }

  export interface Group {
    groupid?: number;
    localized_name?: string;
    dlcappid?: number;
    archived?: boolean;
    developeronly?: boolean;
    order?: number;
    ispublic?: boolean;
  }
}

export abstract class AchievementsService {
  abstract GetInfo(request: CAchievements_GetInfo_Request): Promise<CAchievements_GetInfo_Response>;
  abstract GetUserAchievements(
    request: CAchievements_GetUserAchievements_Request,
  ): Promise<CAchievements_GetUserAchievements_Response>;
  abstract GetGameAchievements(
    request: CAchievements_GetGameAchievements_Request,
  ): Promise<CAchievements_GetGameAchievements_Response>;
}
