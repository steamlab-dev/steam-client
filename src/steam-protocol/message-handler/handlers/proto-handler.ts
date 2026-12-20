/**
 * Decodes standard protobuf Steam packets and resolves any matching pending requests on `ProtoMessenger`.
 */

import { EMsg, EMsgMapToProtoName, EResult } from "@/common/steam-language";
import { SteamProtocolEResultError, UnsupportedSteamMessageError } from "@/steam-protocol/error";
import type { ProtoManager } from "@/steam-protocol/proto-manager";
import type { ProtoMessenger } from "@/steam-protocol/senders/proto-messenger";
import type { DecodedProtoMessage, MsgHandler, ParsedMessage, ProtoMessage } from "../types";
import {
  extractEResult,
  formatMessageSummary,
  isKeyOf,
  isRegularProtoMessage,
} from "./common/util";

const STRIPPED_PROTO_NAME_CACHE = new Map<string, string>();

function stripCMsgPrefix(protoName: string): string {
  const cached = STRIPPED_PROTO_NAME_CACHE.get(protoName);
  if (cached !== undefined) {
    return cached;
  }
  const stripped = protoName.startsWith("CMsg") ? protoName.slice(4) : protoName;
  STRIPPED_PROTO_NAME_CACHE.set(protoName, stripped);
  return stripped;
}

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

    const decodedMessage = {
      ...message,
      msgName: stripCMsgPrefix(protoName),
      body: this.protos.decode(protoName, message.rawBody),
    } as DecodedProtoMessage;

    const bodyRecord = decodedMessage.body as Record<string, unknown>;
    const rawEResult = extractEResult(bodyRecord, decodedMessage.header.eresult);
    // Proto2 CMsgClientLogOnResponse.eresult defaults to EResult.Fail (2) when omitted on the wire.
    const eresult =
      message.eMsg === EMsg.k_EMsgClientLogOnResponse && rawEResult === undefined
        ? EResult.Fail
        : rawEResult;

    if (eresult !== undefined && eresult !== EResult.OK) {
      //  reject awaiting request
      this.protoMessenger.rejectRequest(
        message.eMsg,
        new SteamProtocolEResultError({
          protoName,
          eresultCode: eresult,
          eMsg: message.eMsg,
        }),
        message.header.jobid_target,
      );
      return decodedMessage;
    }

    // resolve awaiting request
    this.protoMessenger.resolveRequest(
      message.eMsg,
      decodedMessage.body as Record<string, unknown>,
      message.header.jobid_target,
    );

    return decodedMessage;
  }
}
