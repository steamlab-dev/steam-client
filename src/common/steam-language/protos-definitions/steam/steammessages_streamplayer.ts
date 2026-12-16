/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CStreamPlayerConfig {
  audio_config?: CStreamPlayerConfig.CAudioConfig;
  microphone_config?: CStreamPlayerConfig.CAudioConfig;
  controller_overlay_opened?: boolean;
  menubar_overlay_opened?: boolean;
  menubar_overlay_hotkey?: number;
  has_touch_input?: boolean;
  wants_touch_input?: boolean;
  window_curvature_OBSOLETE?: number;
  window_settings?: string;
  sdr_video_brightness?: number;
  hdr_video_brightness?: number;
}

export namespace CStreamPlayerConfig {
  export interface CAudioConfig {
    volume?: number;
    mute?: boolean;
    boost?: boolean;
  }
}
