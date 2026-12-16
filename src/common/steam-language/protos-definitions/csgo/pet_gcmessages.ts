/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export const EGCPetMsg = {
  k_EMsgGCAckPetEvent: 2538,
} as const;

export type EGCPetMsg = (typeof EGCPetMsg)[keyof typeof EGCPetMsg];

export interface CMsgAckPetEvent {
  pet_item_id?: bigint;
}
