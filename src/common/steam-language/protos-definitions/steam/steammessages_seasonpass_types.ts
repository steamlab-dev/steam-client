/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { CLocalizationToken } from "./steammessages_base";

export interface CSeasonPassDateAndDisplay {
  rtime?: number;
  coming_soon_display_type?: string;
}

export interface CSeasonPassMilestone {
  milestone_id?: number;
  title?: CLocalizationToken[];
  appid?: number;
  event_gid?: bigint;
  dates?: CSeasonPassDateAndDisplay[];
  shipped?: boolean;
  rtime_complete?: number;
  milestone_desc?: CLocalizationToken[];
  image?: CLocalizationToken[];
  backfilled_release?: boolean;
  coming_soon_appid?: number;
}

export interface CSeasonPass {
  appid?: number;
  milestones?: CSeasonPassMilestone[];
}
