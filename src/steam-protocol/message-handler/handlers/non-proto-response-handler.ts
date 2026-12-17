/**
 * Decodes legacy binary (non-protobuf) Steam client packets such as VAC ban status and guest pass updates.
 */

import { EMsg } from "@/common/steam-language";
import { SteamProtocolError, UnsupportedSteamMessageError } from "@/steam-protocol/error";
import type {
  ClientUpdateGuestPassesListBody,
  ClientVacBanStatusBody,
  DecodedNonProtoMessage,
  MsgHandler,
  NonProtoMessage,
  ParsedMessage,
} from "../types";
import { isNonProtoMessage } from "./common/util";

export class NonProtoResponseHandler implements MsgHandler {
  canHandle(message: ParsedMessage): boolean {
    return isNonProtoMessage(message);
  }

  handle(message: NonProtoMessage): DecodedNonProtoMessage {
    const rawBody = message.rawBody;

    switch (message.eMsg) {
      case EMsg.k_EMsgClientVACBanStatus:
        return {
          ...message,
          eMsg: EMsg.k_EMsgClientVACBanStatus,
          msgName: "ClientVacBanStatus",
          body: this.decodeClientVacBanStatus(rawBody),
        };
      case EMsg.k_EMsgClientUpdateGuestPassesList:
        return {
          ...message,
          eMsg: EMsg.k_EMsgClientUpdateGuestPassesList,
          msgName: "ClientUpdateGuestPassesList",
          body: this.decodeClientUpdateGuestPassesList(rawBody),
        };
      default:
        throw new UnsupportedSteamMessageError(
          `Unhandled non proto message: ${JSON.stringify(
            {
              eMsg: message.eMsg,
              msgName: message.msgName,
            },
            null,
            2,
          )}`,
        );
    }
  }

  private decodeClientVacBanStatus(rawBody: Buffer): ClientVacBanStatusBody {
    if (rawBody.length < 4) {
      throw new SteamProtocolError(
        `Malformed message: expected 4 bytes for VAC ban status body but only ${rawBody.length} available`,
        "handler",
      );
    }
    return {
      numBans: rawBody.readUInt32LE(0),
    };
  }

  private decodeClientUpdateGuestPassesList(rawBody: Buffer): ClientUpdateGuestPassesListBody {
    if (rawBody.length < 12) {
      throw new SteamProtocolError(
        `Malformed message: expected 12 bytes for guest passes body but only ${rawBody.length} available`,
        "handler",
      );
    }

    return {
      EResult: rawBody.readInt32LE(0),
      countGuestPassesToGive: rawBody.readInt32LE(4),
      countGuestPassesToRedeem: rawBody.readInt32LE(8),
    };
  }
}
