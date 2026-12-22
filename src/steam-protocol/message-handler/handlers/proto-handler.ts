/**
 * Decodes standard protobuf Steam packets and resolves any matching pending requests on `ProtoMessenger`.
 */

import { EMsgMapToProtoName, EResult } from "@/common/steam-language";
import { SteamProtocolEResultError, UnsupportedSteamMessageError } from "@/steam-protocol/error";
import type {
  DecodedProtoMessage,
  MsgHandler,
  ParsedMessage,
  ProtoMessage,
} from "@/steam-protocol/message-handler/types";
import type { ProtoManager } from "@/steam-protocol/proto-manager";
import type { ProtoMessenger } from "@/steam-protocol/senders/proto-messenger";
import {
  extractEResult,
  formatMessageSummary,
  isKeyOf,
  isRegularProtoMessage,
  stripCMsgPrefix,
} from "./common/util";

export class ProtoResponseHandler implements MsgHandler {
  private readonly protos: ProtoManager;
  private readonly protoMessenger: ProtoMessenger;

  constructor(protos: ProtoManager, protoMessenger: ProtoMessenger) {
    this.protos = protos;
    this.protoMessenger = protoMessenger;
  }

  canHandle(message: ParsedMessage): boolean {
    return isRegularProtoMessage(message);
  }

  handle(message: ProtoMessage): DecodedProtoMessage {
    if (!isKeyOf(EMsgMapToProtoName, message.eMsg)) {
      throw new UnsupportedSteamMessageError(
        `EMsg to Proto name not found: ${formatMessageSummary(message)}`,
      );
    }

    const protoName = EMsgMapToProtoName[message.eMsg];
    const headerEResult = message.header.eresult;
    const jobIdTarget = message.header.jobid_target;

    let decodedBody: Record<string, unknown>;
    try {
      decodedBody = this.protos.decode(protoName, message.rawBody);
    } catch (error) {
      if (headerEResult !== undefined && headerEResult !== EResult.OK) {
        this.protoMessenger.rejectRequest(
          message.eMsg,
          new SteamProtocolEResultError({
            protoName,
            eresultCode: headerEResult,
            eMsg: message.eMsg,
            jobIdTarget: jobIdTarget?.toString(),
            cause: error,
          }),
          jobIdTarget,
        );
        return {
          ...message,
          msgName: stripCMsgPrefix(protoName),
          body: {},
        } as DecodedProtoMessage;
      }

      this.protoMessenger.rejectRequest(
        message.eMsg,
        error instanceof Error ? error : new Error(String(error)),
        jobIdTarget,
      );
      throw error;
    }

    const decodedMessage = {
      ...message,
      msgName: stripCMsgPrefix(protoName),
      body: decodedBody,
    } as DecodedProtoMessage;

    const rawEResult = extractEResult(decodedBody, headerEResult);
    const defaultEResult =
      rawEResult === undefined && typeof this.protos.getExplicitFieldDefault === "function"
        ? this.protos.getExplicitFieldDefault(protoName, "eresult")
        : undefined;
    const eresult = rawEResult ?? (typeof defaultEResult === "number" ? defaultEResult : undefined);

    if (eresult !== undefined && eresult !== EResult.OK) {
      this.protoMessenger.rejectRequest(
        message.eMsg,
        new SteamProtocolEResultError({
          protoName,
          eresultCode: eresult,
          eMsg: message.eMsg,
          jobIdTarget: jobIdTarget?.toString(),
          response: decodedBody,
        }),
        jobIdTarget,
      );
      return decodedMessage;
    }

    this.protoMessenger.resolveRequest(message.eMsg, decodedBody, jobIdTarget);
    return decodedMessage;
  }
}
