import GenericError from "@/common/generic-error";
import { EResult } from "@/common/steam-language";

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
  constructor(
    messageOrCause: unknown,
    public readonly subsystem: SteamProtocolSubsystem,
    cause?: unknown,
  ) {
    super(messageOrCause, cause);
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
  cause?: unknown;
};

export class SteamProtocolEResultError extends SteamProtocolError {
  public readonly eresultCode: number;
  public readonly eresultName: string;
  public readonly protoName: string;
  public readonly eMsg?: number;
  public readonly jobIdTarget?: string;

  constructor({
    protoName,
    eresultCode,
    eMsg,
    jobIdTarget,
    cause,
  }: SteamProtocolEResultErrorParams) {
    const eresultName = resolveEResultName(eresultCode);
    super(`${protoName} failed (EResult.${eresultName}=${eresultCode})`, "eresult", cause);
    this.eresultCode = eresultCode;
    this.eresultName = eresultName;
    this.protoName = protoName;
    this.eMsg = eMsg;
    this.jobIdTarget = jobIdTarget;
  }
}
