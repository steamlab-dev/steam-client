/**
 * Unpacks raw Steam binary frames (including gzipped `CMsgMulti` batches) into typed header and body structures.
 */

import { promisify } from "node:util";
import { gunzip } from "node:zlib";
import { EMsg, EMsgMapToProtoName, type SteamProtos } from "@/common/steam-language";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import { MessageParserError } from "@/steam-protocol/error";
import { stripCMsgPrefix } from "@/steam-protocol/message-handler/handlers/common/util";
import type { NonProtoHeader, ParsedMessage } from "@/steam-protocol/message-handler/types";
import type { ProtoManager } from "@/steam-protocol/proto-manager";

const gunzipAsync = promisify(gunzip);

type PacketParseResult =
  { multiPayload: Buffer; message?: never } | { multiPayload?: never; message: ParsedMessage };

interface MultiParseBudget {
  count: number;
  totalUnzippedBytes: number;
}

const STD_NON_PROTO_HEADER_LENGTH = 16;
const EXT_NON_PROTO_HEADER_LENGTH = 32;
const EXT_HEADER_MIN_SIZE = 36;
const EXT_HEADER_VERSION = 2;
const EXT_HEADER_CANARY = 0xef;
const MAX_UNZIPPED_SIZE = 64 * 1024 * 1024; // 64 MiB cumulative zip-bomb protection
const MAX_MULTI_DEPTH = 5;
const MAX_MULTI_MESSAGES = 10_000;
const DETACH_MIN_BACKING_SLAB = 16_384;
const MSG_NAME_CACHE = new Map<EMsg, string>();

/**
 * Detaches a small subarray from a much larger backing ArrayBuffer (e.g. a decompressed CMsgMulti slab)
 * so retaining any decoded message or error cannot pin megabytes of unrelated buffer memory.
 */
function detachIfOversizedSlab(view: Buffer): Buffer {
  if (
    view.byteLength > 0 &&
    view.buffer.byteLength >= DETACH_MIN_BACKING_SLAB &&
    view.buffer.byteLength > view.byteLength * 2
  ) {
    return Buffer.from(view);
  }
  return view;
}

/**
 * Parses raw binary data from Steam into structured, manageable message objects.
 */
export class MessageParser {
  private readonly protos: ProtoManager;

  constructor(protos: ProtoManager) {
    this.protos = protos;
  }

  /**
   * Parses a raw buffer from a Steam message into one or more structured ParsedMessage objects.
   */
  public parse(data: Buffer): Promise<ParsedMessage[]> {
    try {
      const result = this.parseSyncOrAsync(data);
      return result instanceof Promise ? result : Promise.resolve(result);
    } catch (error) {
      return Promise.reject(error);
    }
  }

  /**
   * Fast-path parser that returns synchronously for single/non-multi packets
   * and only returns a Promise for async CMsgMulti decompression.
   */
  public parseSyncOrAsync(data: Buffer): ParsedMessage[] | Promise<ParsedMessage[]> {
    const packetResult = this.parsePacket(data);
    if (packetResult.multiPayload) {
      return this.parseMulti(packetResult.multiPayload, 0, {
        count: 0,
        totalUnzippedBytes: 0,
      });
    }
    return [packetResult.message];
  }

  private parsePacket(data: Buffer): PacketParseResult {
    if (data.length < 4) {
      throw new MessageParserError(
        `Unexpected end of buffer while reading raw eMsg: needed 4 bytes at offset 0, but buffer length is ${data.length}`,
      );
    }

    const rawEMsg = data.readUInt32LE(0);
    const isProto = (rawEMsg & SteamProtoConstants.ProtoMask) !== 0;
    const eMsg = this.normalizeEMsg((rawEMsg & ~SteamProtoConstants.ProtoMask) as EMsg);
    let offset = 4;

    if (eMsg === EMsg.k_EMsgMulti) {
      if (!isProto) {
        throw new MessageParserError("Malformed k_EMsgMulti packet: expected protobuf header");
      }
      offset = this.skipProtoHeader(data, offset);
      return { multiPayload: data.subarray(offset) };
    }

    const msgName = this.getMsgName(eMsg);

    if (isProto) {
      if (data.length - offset < 4) {
        throw new MessageParserError(
          `Unexpected end of buffer while reading proto header length: needed 4 bytes at offset ${offset}, but buffer length is ${data.length}`,
        );
      }
      const headerLength = data.readUInt32LE(offset);
      offset += 4;
      if (data.length - offset < headerLength) {
        throw new MessageParserError(
          `Malformed message: expected ${headerLength} bytes for proto header but only ${data.length - offset} available`,
        );
      }
      const header = this.protos.decode(
        "CMsgProtoBufHeader",
        data.subarray(offset, offset + headerLength),
      ) as SteamProtos["CMsgProtoBufHeader"];
      offset += headerLength;

      return {
        message: {
          eMsg,
          msgName,
          isProto: true,
          header,
          rawBody: detachIfOversizedSlab(data.subarray(offset)),
        },
      };
    }

    const { header, bytesRead } = this.parseNonProtoHeader(data, offset);
    offset += bytesRead;

    return {
      message: {
        eMsg,
        msgName,
        isProto: false,
        header,
        rawBody: detachIfOversizedSlab(data.subarray(offset)),
      },
    };
  }

  private skipProtoHeader(buffer: Buffer, offset: number): number {
    if (buffer.length - offset < 4) {
      throw new MessageParserError(
        `Unexpected end of buffer while reading proto header length: needed 4 bytes at offset ${offset}, but buffer length is ${buffer.length}`,
      );
    }
    const headerLength = buffer.readUInt32LE(offset);
    offset += 4;
    if (buffer.length - offset < headerLength) {
      throw new MessageParserError(
        `Malformed message: expected ${headerLength} bytes for proto header but only ${buffer.length - offset} available`,
      );
    }
    return offset + headerLength;
  }

  private parseNonProtoHeader(
    buffer: Buffer,
    offset: number,
  ): { header: NonProtoHeader; bytesRead: number } {
    const available = buffer.length - offset;

    if (available >= EXT_NON_PROTO_HEADER_LENGTH) {
      const headerSize = buffer.readUInt8(offset);
      const headerVersion = buffer.readUInt16LE(offset + 1);
      const headerCanary = buffer.readUInt8(offset + 19);
      if (
        headerSize >= EXT_HEADER_MIN_SIZE &&
        headerVersion === EXT_HEADER_VERSION &&
        headerCanary === EXT_HEADER_CANARY
      ) {
        const bytesRead = headerSize - 4;
        if (available < bytesRead) {
          throw new MessageParserError(
            `Malformed message: expected ${bytesRead} bytes for extended non-proto header but only ${available} available`,
          );
        }
        return {
          bytesRead,
          header: {
            headerSize,
            headerVersion,
            targetJobId: buffer.readBigUInt64LE(offset + 3),
            sourceJobId: buffer.readBigUInt64LE(offset + 11),
            headerCanary,
            steamid: buffer.readBigUInt64LE(offset + 20),
            client_sessionid: buffer.readInt32LE(offset + 28),
          },
        };
      }
    }

    if (available < STD_NON_PROTO_HEADER_LENGTH) {
      throw new MessageParserError(
        `Malformed message: expected ${STD_NON_PROTO_HEADER_LENGTH} bytes for non-proto header but only ${available} available`,
      );
    }

    // Standard 20-byte MsgHdr (4-byte eMsg + 8-byte targetJobId + 8-byte sourceJobId).
    return {
      bytesRead: STD_NON_PROTO_HEADER_LENGTH,
      header: {
        headerSize: 20,
        headerVersion: 1,
        targetJobId: buffer.readBigUInt64LE(offset),
        sourceJobId: buffer.readBigUInt64LE(offset + 8),
        headerCanary: 0,
        steamid: 0n,
        client_sessionid: 0,
      },
    };
  }

  private getMsgName(eMsg: EMsg): string {
    const cached = MSG_NAME_CACHE.get(eMsg);
    if (cached !== undefined) {
      return cached;
    }

    let msg: string = Object.hasOwn(EMsgMapToProtoName, eMsg)
      ? EMsgMapToProtoName[eMsg as keyof typeof EMsgMapToProtoName]
      : "";

    if (!msg) {
      switch (eMsg) {
        case EMsg.k_EMsgServiceMethod:
          msg = "ServiceMethod";
          break;
        case EMsg.k_EMsgServiceMethodSendToClient:
          msg = "ServiceMethodSendToClient";
          break;
        case EMsg.k_EMsgServiceMethodResponse:
          msg = "ServiceMethodResponse";
          break;
        default:
          break;
      }
    }

    if (msg) {
      msg = stripCMsgPrefix(msg);
      MSG_NAME_CACHE.set(eMsg, msg);
    }

    return msg;
  }

  private normalizeEMsg(eMsg: EMsg): EMsg {
    switch (eMsg) {
      case EMsg.k_EMsgClientGamesPlayedNoDataBlob:
      case EMsg.k_EMsgClientGamesPlayedWithDataBlob:
        return EMsg.k_EMsgClientGamesPlayed;
      default:
        return eMsg;
    }
  }

  private async decodeMultiMessageBody(payload: Buffer, budget: MultiParseBudget): Promise<Buffer> {
    const multiMessage: SteamProtos["CMsgMulti"] = this.protos.decode("CMsgMulti", payload);

    if (!multiMessage.message_body) {
      throw new MessageParserError("Multi message missing body");
    }

    const bodyBytes: Uint8Array = multiMessage.message_body;
    const rawBody = Buffer.isBuffer(bodyBytes)
      ? bodyBytes
      : Buffer.from(bodyBytes.buffer, bodyBytes.byteOffset, bodyBytes.byteLength);

    const sizeUnzipped = multiMessage.size_unzipped;
    if (sizeUnzipped) {
      const remainingBudget = MAX_UNZIPPED_SIZE - budget.totalUnzippedBytes;
      if (!Number.isInteger(sizeUnzipped) || sizeUnzipped < 0 || sizeUnzipped > remainingBudget) {
        throw new MessageParserError(
          `Multi message unzipped size ${sizeUnzipped} exceeds maximum allowed size of ${MAX_UNZIPPED_SIZE} bytes`,
        );
      }

      let unzipped: Buffer;
      try {
        unzipped = await gunzipAsync(rawBody, { maxOutputLength: sizeUnzipped });
      } catch (err) {
        throw new MessageParserError("Failed to decompress CMsgMulti payload", err);
      }
      if (unzipped.length !== sizeUnzipped) {
        throw new MessageParserError(
          `Multi message unzipped length mismatch: expected ${sizeUnzipped} bytes, got ${unzipped.length}`,
        );
      }
      budget.totalUnzippedBytes += unzipped.length;
      return unzipped;
    }

    return rawBody;
  }

  private async parseMulti(
    payload: Buffer,
    depth: number,
    budget: MultiParseBudget,
  ): Promise<ParsedMessage[]> {
    if (depth >= MAX_MULTI_DEPTH) {
      throw new MessageParserError(
        `Multi message nesting exceeded maximum depth of ${MAX_MULTI_DEPTH}`,
      );
    }

    const body = await this.decodeMultiMessageBody(payload, budget);
    const messages: ParsedMessage[] = [];
    let offset = 0;

    while (offset < body.length) {
      const remaining = body.length - offset;
      if (remaining < 4) {
        throw new MessageParserError(
          "Malformed multi-message chunk: expected size header but found less than 4 bytes",
        );
      }

      const subSize = body.readUInt32LE(offset);
      offset += 4;

      if (body.length - offset < subSize) {
        throw new MessageParserError(
          `Malformed multi-message chunk: expected ${subSize} bytes but only ${body.length - offset} available`,
        );
      }

      budget.count += 1;
      if (budget.count > MAX_MULTI_MESSAGES) {
        throw new MessageParserError(
          `Multi message exceeded maximum sub-message count of ${MAX_MULTI_MESSAGES}`,
        );
      }

      const subPacket = body.subarray(offset, offset + subSize);
      offset += subSize;
      const packetResult = this.parsePacket(subPacket);

      if (packetResult.multiPayload) {
        const subMessages = await this.parseMulti(packetResult.multiPayload, depth + 1, budget);
        for (const subMessage of subMessages) {
          messages.push(subMessage);
        }
      } else {
        messages.push(packetResult.message);
      }
    }

    return messages;
  }
}
