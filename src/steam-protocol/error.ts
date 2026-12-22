/**
 * Protocol-layer error hierarchy (`SteamProtocolError`, `UnsupportedSteamMessageError`, `SteamProtocolEResultError`) and subsystem tags.
 */

import { GenericError } from "@/common/generic-error";
import { EResult } from "@/common/steam-language";
import type { ParsedMessage } from "./message-handler/types";

export type SteamProtocolSubsystem =
  | "context"
  | "parser"
  | "handler"
  | "proto-messenger"
  | "service-call-messenger"
  | "pending-request"
  | "heartbeat"
  | "protocol"
  | "eresult";

export class SteamProtocolError extends GenericError {
  public readonly subsystem: SteamProtocolSubsystem;

  constructor(messageOrCause: unknown, subsystem: SteamProtocolSubsystem, cause?: unknown) {
    super(messageOrCause, cause);
    this.subsystem = subsystem;
  }
}

export class UnsupportedSteamMessageError extends SteamProtocolError {
  constructor(message: string, cause?: unknown) {
    super(message, "handler", cause);
  }
}

const ERESULT_NAME_MAP = new Map<number, string>(
  Object.entries(EResult).map(([name, value]) => [value, name]),
);

export const resolveEResultName = (code: number): string => {
  return ERESULT_NAME_MAP.get(code) ?? "Unknown";
};

type SteamProtocolEResultErrorParams = {
  protoName: string;
  eresultCode: number;
  eMsg?: number;
  jobIdTarget?: string;
  response?: Record<string, unknown>;
  cause?: unknown;
};

export class SteamProtocolEResultError extends SteamProtocolError {
  public readonly eresultCode: number;
  public readonly eresultName: string;
  public readonly protoName: string;
  public readonly eMsg?: number;
  public readonly jobIdTarget?: string;
  public readonly response?: Record<string, unknown>;

  constructor({
    protoName,
    eresultCode,
    eMsg,
    jobIdTarget,
    response,
    cause,
  }: SteamProtocolEResultErrorParams) {
    const eresultName = resolveEResultName(eresultCode);
    super(`${protoName} failed (EResult.${eresultName}=${eresultCode})`, "eresult", cause);
    this.eresultCode = eresultCode;
    this.eresultName = eresultName;
    this.protoName = protoName;
    this.eMsg = eMsg;
    this.jobIdTarget = jobIdTarget;
    this.response = response;
  }
}

export class SteamProtoError extends SteamProtocolError {
  constructor(messageOrCause: unknown, cause?: unknown) {
    super(messageOrCause, "context", cause);
  }
}

export class HeartbeatError extends SteamProtocolError {
  constructor(messageOrCause: unknown, cause?: unknown) {
    super(messageOrCause, "heartbeat", cause);
  }
}

export class MessageHandlerError extends SteamProtocolError {
  public readonly rawMessage: ParsedMessage | undefined;

  constructor(messageOrCause: unknown, rawMessage: ParsedMessage | undefined, cause?: unknown) {
    super(messageOrCause, "handler", cause);
    this.rawMessage = rawMessage;
  }
}

export class MessageParserError extends SteamProtocolError {
  constructor(messageOrCause: unknown, cause?: unknown) {
    super(messageOrCause, "parser", cause);
  }
}

export class PendingRequestMapError extends SteamProtocolError {
  constructor(messageOrCause: unknown, cause?: unknown) {
    super(messageOrCause, "pending-request", cause);
  }
}

export class ProtoMessengerError extends SteamProtocolError {
  constructor(messageOrCause: unknown, cause?: unknown) {
    super(messageOrCause, "proto-messenger", cause);
  }
}

export class ServiceCallMessengerError extends SteamProtocolError {
  constructor(messageOrCause: unknown, cause?: unknown) {
    super(messageOrCause, "service-call-messenger", cause);
  }
}
