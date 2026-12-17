/**
 * High-level error class and subsystem tags for failures in the `SteamClient` orchestration layer.
 */

import { GenericError } from "@/common/generic-error";

export type SteamClientSubsystem =
  "client" | "session" | "gameplay" | "validation" | "protocol" | "services";

export class SteamClientError extends GenericError {
  public readonly subsystem: SteamClientSubsystem;

  constructor(messageOrCause: string | unknown, subsystem: SteamClientSubsystem, cause?: unknown) {
    super(messageOrCause, cause);
    this.subsystem = subsystem;
  }
}
