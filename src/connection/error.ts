/**
 * Base error class and subsystem tags for all failures originating in the transport/connection layer.
 */

import { GenericError } from "@/common/generic-error";

export type ConnectionSubsystem =
  "validator" | "connector" | "transport" | "parser" | "sender" | "pipeline";

export class ConnectionError extends GenericError {
  public readonly subsystem: ConnectionSubsystem;

  constructor(messageOrCause: string | unknown, subsystem: ConnectionSubsystem, cause?: unknown) {
    super(messageOrCause, cause);
    this.subsystem = subsystem;
  }
}

export class EventManagerError extends ConnectionError {
  constructor(messageOrCause: string | unknown, cause?: unknown) {
    super(messageOrCause, "pipeline", cause);
  }
}

export class ConnectionPipelineError extends ConnectionError {
  constructor(messageOrCause: string | unknown, cause?: unknown) {
    super(messageOrCause, "pipeline", cause);
  }
}

export class ConnectionStateError extends ConnectionError {
  constructor(messageOrCause: string | unknown, cause?: unknown) {
    super(messageOrCause, "pipeline", cause);
  }
}
