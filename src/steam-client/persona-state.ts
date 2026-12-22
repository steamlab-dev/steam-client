/**
 * Steam online persona states for `CMsgClientChangeStatus` (not emitted in generated `.proto` enums).
 */

import type { EPersonaState as PersonaState } from "@/steam-client/types";

/** Online visibility/activity states accepted by Steam's `CMsgClientChangeStatus.persona_state`. */
export const EPersonaState = {
  Offline: 0,
  Online: 1,
  Busy: 2,
  Away: 3,
  Snooze: 4,
  LookingToTrade: 5,
  LookingToPlay: 6,
  Invisible: 7,
} as const;

const VALID_PERSONA_STATES = new Set<number>(Object.values(EPersonaState));

/** Returns `true` if `value` is a valid `EPersonaState` integer (`0`–`7`). */
export function isValidPersonaState(value: number): value is PersonaState {
  return Number.isInteger(value) && VALID_PERSONA_STATES.has(value);
}
