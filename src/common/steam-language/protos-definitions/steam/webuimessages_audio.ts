/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */
import type { EBluetoothAudioPreference, ESpeakerConfiguration } from "./enums";

export type CAudio_GetSupportedFeatures_Request = Record<string, never>;

export interface CAudio_GetSupportedFeatures_Response {
  mono_downmix?: boolean;
  use_bluetooth_for_mic?: boolean;
  reset_config?: boolean;
  bluetooth_audio_preference?: boolean;
  spatialize?: boolean;
  spatialize_surround?: boolean;
  per_device_mic_processing?: boolean;
}

export type CAudio_GetMonoDownmixEnabled_Request = Record<string, never>;

export interface CAudio_GetMonoDownmixEnabled_Response {
  enabled?: boolean;
}

export interface CAudio_SetMonoDownmixEnabled_Request {
  enabled?: boolean;
}

export type CAudio_SetMonoDownmixEnabled_Response = Record<string, never>;

export type CAudio_GetUseBluetoothForMic_Request = Record<string, never>;

export interface CAudio_GetUseBluetoothForMic_Response {
  enabled?: boolean;
}

export interface CAudio_SetUseBluetoothForMic_Request {
  enabled?: boolean;
}

export type CAudio_SetUseBluetoothForMic_Response = Record<string, never>;

export type CAudio_GetBluetoothAudioPreference_Request = Record<string, never>;

export interface CAudio_GetBluetoothAudioPreference_Response {
  preference?: EBluetoothAudioPreference;
}

export interface CAudio_SetBluetoothAudioPreference_Request {
  preference?: EBluetoothAudioPreference;
}

export type CAudio_SetBluetoothAudioPreference_Response = Record<string, never>;

export interface CAudio_SupportsHdmiCec_Request {
  sink_id?: number;
}

export interface CAudio_SupportsHdmiCec_Response {
  enabled?: boolean;
}

export interface CAudio_GetHdmiCecEnabled_Request {
  sink_id?: number;
}

export interface CAudio_GetHdmiCecEnabled_Response {
  enabled?: boolean;
}

export interface CAudio_GetHdmiCecActive_Request {
  sink_id?: number;
}

export interface CAudio_GetHdmiCecActive_Response {
  active?: boolean;
}

export interface CAudio_SetHdmiCecEnabled_Request {
  sink_id?: number;
  enabled?: boolean;
}

export type CAudio_SetHdmiCecEnabled_Response = Record<string, never>;

export interface CAudio_SendHdmiCecVolume_Request {
  sink_id?: number;
  up?: boolean;
}

export type CAudio_SendHdmiCecVolume_Response = Record<string, never>;

export interface CAudio_ToggleHdmiCecMute_Request {
  sink_id?: number;
}

export type CAudio_ToggleHdmiCecMute_Response = Record<string, never>;

export type CAudio_ResetConfig_Request = Record<string, never>;

export type CAudio_ResetConfig_Response = Record<string, never>;

export interface CAudio_PlaySpeakerTestOnChannel_Request {
  channel_num?: number;
}

export interface CAudio_PlaySpeakerTestOnChannel_Response {
  success?: boolean;
}

export interface CAudio_SetSpeakerConfiguration_Request {
  sink_id?: number;
  config?: ESpeakerConfiguration;
}

export interface CAudio_SetSpeakerConfiguration_Response {
  config?: ESpeakerConfiguration;
  channels?: number;
  sdescription?: string;
}

export type CAudio_GetSpatializeEnabled_Request = Record<string, never>;

export interface CAudio_GetSpatializeEnabled_Response {
  enabled?: boolean;
}

export interface CAudio_SetSpatializeEnabled_Request {
  enabled?: boolean;
}

export type CAudio_SetSpatializeEnabled_Response = Record<string, never>;

export type CAudio_GetSpatializeSurroundEnabled_Request = Record<string, never>;

export interface CAudio_GetSpatializeSurroundEnabled_Response {
  enabled?: boolean;
}

export interface CAudio_SetSpatializeSurroundEnabled_Request {
  enabled?: boolean;
}

export type CAudio_SetSpatializeSurroundEnabled_Response = Record<string, never>;

export interface CAudio_GetEchoCancellationEnabledForDevice_Request {
  id?: number;
  builtin?: boolean;
}

export interface CAudio_GetEchoCancellationEnabledForDevice_Response {
  enabled?: boolean;
}

export interface CAudio_SetEchoCancellationEnabledForDevice_Request {
  id?: number;
  builtin?: boolean;
  enabled?: boolean;
}

export type CAudio_SetEchoCancellationEnabledForDevice_Response = Record<string, never>;

export interface CAudio_GetNoiseSuppressionEnabledForDevice_Request {
  id?: number;
  builtin?: boolean;
}

export interface CAudio_GetNoiseSuppressionEnabledForDevice_Response {
  enabled?: boolean;
}

export interface CAudio_SetNoiseSuppressionEnabledForDevice_Request {
  id?: number;
  builtin?: boolean;
  enabled?: boolean;
}

export type CAudio_SetNoiseSuppressionEnabledForDevice_Response = Record<string, never>;

export abstract class AudioService {
  abstract GetSupportedFeatures(
    request: CAudio_GetSupportedFeatures_Request,
  ): Promise<CAudio_GetSupportedFeatures_Response>;
  abstract GetMonoDownmixEnabled(
    request: CAudio_GetMonoDownmixEnabled_Request,
  ): Promise<CAudio_GetMonoDownmixEnabled_Response>;
  abstract SetMonoDownmixEnabled(
    request: CAudio_SetMonoDownmixEnabled_Request,
  ): Promise<CAudio_SetMonoDownmixEnabled_Response>;
  abstract GetUseBluetoothForMic(
    request: CAudio_GetUseBluetoothForMic_Request,
  ): Promise<CAudio_GetUseBluetoothForMic_Response>;
  abstract SetUseBluetoothForMic(
    request: CAudio_SetUseBluetoothForMic_Request,
  ): Promise<CAudio_SetUseBluetoothForMic_Response>;
  abstract GetBluetoothAudioPreference(
    request: CAudio_GetBluetoothAudioPreference_Request,
  ): Promise<CAudio_GetBluetoothAudioPreference_Response>;
  abstract SetBluetoothAudioPreference(
    request: CAudio_SetBluetoothAudioPreference_Request,
  ): Promise<CAudio_SetBluetoothAudioPreference_Response>;
  abstract SupportsHdmiCec(
    request: CAudio_SupportsHdmiCec_Request,
  ): Promise<CAudio_SupportsHdmiCec_Response>;
  abstract GetHdmiCecEnabled(
    request: CAudio_GetHdmiCecEnabled_Request,
  ): Promise<CAudio_GetHdmiCecEnabled_Response>;
  abstract GetHdmiCecActive(
    request: CAudio_GetHdmiCecActive_Request,
  ): Promise<CAudio_GetHdmiCecActive_Response>;
  abstract SetHdmiCecEnabled(
    request: CAudio_SetHdmiCecEnabled_Request,
  ): Promise<CAudio_SetHdmiCecEnabled_Response>;
  abstract SendHdmiCecVolume(
    request: CAudio_SendHdmiCecVolume_Request,
  ): Promise<CAudio_SendHdmiCecVolume_Response>;
  abstract ToggleHdmiCecMute(
    request: CAudio_ToggleHdmiCecMute_Request,
  ): Promise<CAudio_ToggleHdmiCecMute_Response>;
  abstract GetSpatializeEnabled(
    request: CAudio_GetSpatializeEnabled_Request,
  ): Promise<CAudio_GetSpatializeEnabled_Response>;
  abstract SetSpatializeEnabled(
    request: CAudio_SetSpatializeEnabled_Request,
  ): Promise<CAudio_SetSpatializeEnabled_Response>;
  abstract GetSpatializeSurroundEnabled(
    request: CAudio_GetSpatializeSurroundEnabled_Request,
  ): Promise<CAudio_GetSpatializeSurroundEnabled_Response>;
  abstract SetSpatializeSurroundEnabled(
    request: CAudio_SetSpatializeSurroundEnabled_Request,
  ): Promise<CAudio_SetSpatializeSurroundEnabled_Response>;
  abstract ResetConfig(request: CAudio_ResetConfig_Request): Promise<CAudio_ResetConfig_Response>;
  abstract PlaySpeakerTestOnChannel(
    request: CAudio_PlaySpeakerTestOnChannel_Request,
  ): Promise<CAudio_PlaySpeakerTestOnChannel_Response>;
  abstract SetSpeakerConfiguration(
    request: CAudio_SetSpeakerConfiguration_Request,
  ): Promise<CAudio_SetSpeakerConfiguration_Response>;
  abstract GetEchoCancellationEnabledForDevice(
    request: CAudio_GetEchoCancellationEnabledForDevice_Request,
  ): Promise<CAudio_GetEchoCancellationEnabledForDevice_Response>;
  abstract SetEchoCancellationEnabledForDevice(
    request: CAudio_SetEchoCancellationEnabledForDevice_Request,
  ): Promise<CAudio_SetEchoCancellationEnabledForDevice_Response>;
  abstract GetNoiseSuppressionEnabledForDevice(
    request: CAudio_GetNoiseSuppressionEnabledForDevice_Request,
  ): Promise<CAudio_GetNoiseSuppressionEnabledForDevice_Response>;
  abstract SetNoiseSuppressionEnabledForDevice(
    request: CAudio_SetNoiseSuppressionEnabledForDevice_Request,
  ): Promise<CAudio_SetNoiseSuppressionEnabledForDevice_Response>;
}
