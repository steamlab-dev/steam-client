/**
 * Unit tests for `MessageParser` proto/non-proto framing and gzipped `CMsgMulti` batch unpacking.
 */

import { gzipSync } from "node:zlib";
import { describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import { MessageParserError } from "@/steam-protocol/error";
import { MessageParser } from "@/steam-protocol/message-handler/parser";

const encodeRawEMsg = (eMsg: number, isProto: boolean): Buffer => {
  const buf = Buffer.alloc(4);
  const raw = isProto ? (eMsg | SteamProtoConstants.ProtoMask) >>> 0 : eMsg >>> 0;
  buf.writeUInt32LE(raw, 0);
  return buf;
};

const buildProtoPacket = (eMsg: number, header: Buffer, body: Buffer): Buffer => {
  const headerLen = Buffer.alloc(4);
  headerLen.writeUInt32LE(header.length, 0);
  return Buffer.concat([encodeRawEMsg(eMsg, true), headerLen, header, body]);
};

const buildNonProtoHeader = (): Buffer => {
  const header = Buffer.alloc(32);
  let offset = 0;
  header.writeUInt8(36, offset); // headerSize includes 4-byte eMsg
  offset += 1;
  header.writeUInt16LE(2, offset);
  offset += 2;
  header.writeBigUInt64LE(11n, offset);
  offset += 8;
  header.writeBigUInt64LE(22n, offset);
  offset += 8;
  header.writeUInt8(0xef, offset); // ExtendedClientMsgHdr canary
  offset += 1;
  header.writeBigUInt64LE(76561197960265728n, offset);
  offset += 8;
  header.writeInt32LE(1234, offset);
  return header;
};

describe("MessageParser", () => {
  it("parses proto envelope/header/body", async () => {
    const protos = {
      decode: vi.fn().mockReturnValue({ steamid: 76561197960265728n }),
    };

    const parser = new MessageParser(protos as never);
    const packet = buildProtoPacket(
      EMsg.k_EMsgClientHello,
      Buffer.from([1, 2, 3, 4]),
      Buffer.from([9, 8, 7]),
    );

    const parsed = await parser.parse(packet);

    expect(parsed).toHaveLength(1);
    expect(parsed[0]?.isProto).toBe(true);
    expect(parsed[0]?.eMsg).toBe(EMsg.k_EMsgClientHello);
    expect(parsed[0]?.rawBody).toEqual(Buffer.from([9, 8, 7]));
    const protoHeader = protos.decode.mock.calls[0]?.[1] as Buffer;
    expect(protos.decode).toHaveBeenCalledWith("CMsgProtoBufHeader", expect.any(Buffer));
    expect(protoHeader).toEqual(Buffer.from([1, 2, 3, 4]));
  });

  it("parses non-proto header correctly", async () => {
    const protos = { decode: vi.fn() };
    const parser = new MessageParser(protos as never);

    const packet = Buffer.concat([
      encodeRawEMsg(EMsg.k_EMsgClientVACBanStatus, false),
      buildNonProtoHeader(),
      Buffer.from([0xaa, 0xbb]),
    ]);

    const [parsed] = await parser.parse(packet);
    const header = parsed?.header as {
      client_sessionid: number;
      steamid: bigint;
    };

    expect(parsed?.isProto).toBe(false);
    expect(header.client_sessionid).toBe(1234);
    expect((parsed?.header as { targetJobId: bigint } | undefined)?.targetJobId).toBe(11n);
    expect((parsed?.header as { sourceJobId: bigint } | undefined)?.sourceJobId).toBe(22n);
    expect(header.steamid).toBe(76561197960265728n);
    expect(parsed?.rawBody).toEqual(Buffer.from([0xaa, 0xbb]));
  });

  it("normalizes games played alias eMsgs", async () => {
    const protos = { decode: vi.fn().mockReturnValue({}) };
    const parser = new MessageParser(protos as never);

    const packet = buildProtoPacket(
      EMsg.k_EMsgClientGamesPlayedNoDataBlob,
      Buffer.from([0x01]),
      Buffer.from([0x02]),
    );

    const [parsed] = await parser.parse(packet);

    expect(parsed?.eMsg).toBe(EMsg.k_EMsgClientGamesPlayed);
  });

  it("parses multi payload (uncompressed)", async () => {
    const header = Buffer.from([0x01]);
    const subPacket = buildProtoPacket(EMsg.k_EMsgClientHello, header, Buffer.from([0x02]));

    const multiBody = Buffer.alloc(4 + subPacket.length);
    multiBody.writeUInt32LE(subPacket.length, 0);
    subPacket.copy(multiBody, 4);

    const protos = {
      decode: vi.fn((name: string) => {
        if (name === "CMsgMulti") {
          return { message_body: multiBody, size_unzipped: 0 };
        }
        return {};
      }),
    };

    const parser = new MessageParser(protos as never);
    const topPacket = buildProtoPacket(EMsg.k_EMsgMulti, Buffer.alloc(0), Buffer.from([0xff]));

    const parsed = await parser.parse(topPacket);

    expect(parsed).toHaveLength(1);
    expect(parsed[0]?.eMsg).toBe(EMsg.k_EMsgClientHello);
  });

  it("parses multi payload (gzipped)", async () => {
    const subPacket = buildProtoPacket(
      EMsg.k_EMsgClientHello,
      Buffer.from([0x01]),
      Buffer.from([]),
    );
    const multiBody = Buffer.alloc(4 + subPacket.length);
    multiBody.writeUInt32LE(subPacket.length, 0);
    subPacket.copy(multiBody, 4);

    const protos = {
      decode: vi.fn((name: string) => {
        if (name === "CMsgMulti") {
          return { message_body: gzipSync(multiBody), size_unzipped: multiBody.length };
        }
        return {};
      }),
    };

    const parser = new MessageParser(protos as never);
    const topPacket = buildProtoPacket(EMsg.k_EMsgMulti, Buffer.alloc(0), Buffer.from([0x11]));

    const parsed = await parser.parse(topPacket);
    expect(parsed).toHaveLength(1);
  });

  it("throws for malformed multi chunk size header", async () => {
    const protos = {
      decode: vi.fn((name: string) => {
        if (name === "CMsgMulti") {
          return { message_body: Buffer.from([0x01, 0x02, 0x03]), size_unzipped: 0 };
        }
        return {};
      }),
    };

    const parser = new MessageParser(protos as never);
    const topPacket = buildProtoPacket(EMsg.k_EMsgMulti, Buffer.alloc(0), Buffer.from([0x00]));

    await expect(parser.parse(topPacket)).rejects.toThrow(MessageParserError);
    await expect(parser.parse(topPacket)).rejects.toThrow(
      "Malformed multi-message chunk: expected size header but found less than 4 bytes",
    );
  });

  it("throws for malformed multi chunk body length", async () => {
    const malformedBody = Buffer.alloc(8);
    malformedBody.writeUInt32LE(32, 0);

    const protos = {
      decode: vi.fn((name: string) => {
        if (name === "CMsgMulti") {
          return { message_body: malformedBody, size_unzipped: 0 };
        }
        return {};
      }),
    };

    const parser = new MessageParser(protos as never);
    const topPacket = buildProtoPacket(EMsg.k_EMsgMulti, Buffer.alloc(0), Buffer.from([0x00]));

    await expect(parser.parse(topPacket)).rejects.toThrow(
      "Malformed multi-message chunk: expected 32 bytes but only 4 available",
    );
  });

  it("throws when proto header length exceeds remaining bytes", async () => {
    const protos = { decode: vi.fn() };
    const parser = new MessageParser(protos as never);
    const packet = Buffer.concat([
      encodeRawEMsg(EMsg.k_EMsgClientHello, true),
      Buffer.from([0x08, 0x00, 0x00, 0x00]),
      Buffer.from([0x01, 0x02]),
    ]);

    await expect(parser.parse(packet)).rejects.toThrow(MessageParserError);
    await expect(parser.parse(packet)).rejects.toThrow(
      "Malformed message: expected 8 bytes for proto header but only 2 available",
    );
    expect(protos.decode).not.toHaveBeenCalled();
  });

  it("parses standard 16-byte MsgHdr and variable-length ExtendedClientMsgHdr", async () => {
    const protos = { decode: vi.fn() };
    const parser = new MessageParser(protos as never);

    // Standard 20-byte MsgHdr (16 bytes after eMsg)
    const stdHdr = Buffer.alloc(16);
    stdHdr.writeBigUInt64LE(101n, 0);
    stdHdr.writeBigUInt64LE(202n, 8);
    const stdPacket = Buffer.concat([
      encodeRawEMsg(EMsg.k_EMsgClientVACBanStatus, false),
      stdHdr,
      Buffer.from([0x11, 0x22, 0x33, 0x44]),
    ]);
    const [stdParsed] = await parser.parse(stdPacket);
    expect(stdParsed?.isProto).toBe(false);
    expect((stdParsed?.header as { targetJobId: bigint } | undefined)?.targetJobId).toBe(101n);
    expect((stdParsed?.header as { sourceJobId: bigint } | undefined)?.sourceJobId).toBe(202n);
    expect(stdParsed?.rawBody).toEqual(Buffer.from([0x11, 0x22, 0x33, 0x44]));

    // Variable-length ExtendedClientMsgHdr (headerSize = 40 -> 36 bytes after eMsg)
    const extHdr = Buffer.alloc(36);
    extHdr.writeUInt8(40, 0);
    extHdr.writeUInt16LE(2, 1);
    extHdr.writeBigUInt64LE(303n, 3);
    extHdr.writeBigUInt64LE(404n, 11);
    extHdr.writeUInt8(0xef, 19);
    extHdr.writeBigUInt64LE(76561197960265728n, 20);
    extHdr.writeInt32LE(555, 28);
    const extPacket = Buffer.concat([
      encodeRawEMsg(EMsg.k_EMsgClientVACBanStatus, false),
      extHdr,
      Buffer.from([0xde, 0xad]),
    ]);
    const [extParsed] = await parser.parse(extPacket);
    expect((extParsed?.header as { headerSize: number } | undefined)?.headerSize).toBe(40);
    expect((extParsed?.header as { client_sessionid: number } | undefined)?.client_sessionid).toBe(
      555,
    );
    expect(extParsed?.rawBody).toEqual(Buffer.from([0xde, 0xad]));
  });

  it("throws when non-proto header is truncated", async () => {
    const protos = { decode: vi.fn() };
    const parser = new MessageParser(protos as never);
    const packet = Buffer.concat([
      encodeRawEMsg(EMsg.k_EMsgClientVACBanStatus, false),
      Buffer.alloc(10),
    ]);

    await expect(parser.parse(packet)).rejects.toThrow(MessageParserError);
    await expect(parser.parse(packet)).rejects.toThrow(
      "Malformed message: expected 16 bytes for non-proto header but only 10 available",
    );
  });

  it("maps service call eMsgs to fallback message names", async () => {
    const protos = { decode: vi.fn().mockReturnValue({}) };
    const parser = new MessageParser(protos as never);

    const servicePacket = buildProtoPacket(
      EMsg.k_EMsgServiceMethod,
      Buffer.from([0x01]),
      Buffer.from([0x02]),
    );
    const serviceSendPacket = buildProtoPacket(
      EMsg.k_EMsgServiceMethodSendToClient,
      Buffer.from([0x01]),
      Buffer.from([0x02]),
    );
    const serviceResPacket = buildProtoPacket(
      EMsg.k_EMsgServiceMethodResponse,
      Buffer.from([0x01]),
      Buffer.from([0x02]),
    );

    const [serviceParsed] = await parser.parse(servicePacket);
    const [serviceSendParsed] = await parser.parse(serviceSendPacket);
    const [serviceResParsed] = await parser.parse(serviceResPacket);

    expect(serviceParsed?.msgName).toBe("ServiceMethod");
    expect(serviceSendParsed?.msgName).toBe("ServiceMethodSendToClient");
    expect(serviceResParsed?.msgName).toBe("ServiceMethodResponse");
  });

  it("throws when multi message body is missing", async () => {
    const protos = {
      decode: vi.fn((name: string) => {
        if (name === "CMsgMulti") {
          return { size_unzipped: 0 };
        }
        return {};
      }),
    };

    const parser = new MessageParser(protos as never);
    const topPacket = buildProtoPacket(EMsg.k_EMsgMulti, Buffer.alloc(0), Buffer.from([0x01]));

    await expect(parser.parse(topPacket)).rejects.toThrow("Multi message missing body");
  });

  it("parses proto-framed CMsgMulti header before decoding CMsgMulti body", async () => {
    const subPacket = buildProtoPacket(
      EMsg.k_EMsgClientHello,
      Buffer.from([0x01]),
      Buffer.from([0x02]),
    );
    const multiBody = Buffer.alloc(4 + subPacket.length);
    multiBody.writeUInt32LE(subPacket.length, 0);
    subPacket.copy(multiBody, 4);

    const protos = {
      decode: vi.fn((name: string) => {
        if (name === "CMsgMulti") {
          return { message_body: multiBody, size_unzipped: 0 };
        }
        return {};
      }),
    };

    const parser = new MessageParser(protos as never);
    const protoMultiPacket = buildProtoPacket(
      EMsg.k_EMsgMulti,
      Buffer.from([0xaa, 0xbb]),
      Buffer.from([0xcc]),
    );

    const parsed = await parser.parse(protoMultiPacket);
    expect(parsed).toHaveLength(1);
    expect(parsed[0]?.eMsg).toBe(EMsg.k_EMsgClientHello);
    expect(protos.decode).toHaveBeenCalledWith("CMsgMulti", Buffer.from([0xcc]));
  });

  it("rejects oversized or mismatched size_unzipped in CMsgMulti", async () => {
    const protosOversized = {
      decode: vi.fn().mockReturnValue({
        message_body: Buffer.from([0x01]),
        size_unzipped: 100 * 1024 * 1024,
      }),
    };
    const parserOversized = new MessageParser(protosOversized as never);
    const topPacket = buildProtoPacket(EMsg.k_EMsgMulti, Buffer.alloc(0), Buffer.from([0x01]));
    await expect(parserOversized.parse(topPacket)).rejects.toThrow("exceeds maximum allowed size");

    const protosMismatch = {
      decode: vi.fn().mockReturnValue({
        message_body: gzipSync(Buffer.from("hello")),
        size_unzipped: 999,
      }),
    };
    const parserMismatch = new MessageParser(protosMismatch as never);
    await expect(parserMismatch.parse(topPacket)).rejects.toThrow("unzipped length mismatch");
  });

  it("rejects non-proto k_EMsgMulti packets", async () => {
    const parser = new MessageParser({ decode: vi.fn() } as never);
    const nonProtoMulti = Buffer.concat([
      encodeRawEMsg(EMsg.k_EMsgMulti, false),
      Buffer.from([0x01, 0x02]),
    ]);

    await expect(parser.parse(nonProtoMulti)).rejects.toThrow(
      "Malformed k_EMsgMulti packet: expected protobuf header",
    );
  });

  it("enforces cumulative unzipped byte cap across sibling CMsgMulti frames", async () => {
    const largeSubPacket = buildProtoPacket(
      EMsg.k_EMsgClientHello,
      Buffer.alloc(0),
      Buffer.alloc(33 * 1024 * 1024),
    );
    const largeFrame = Buffer.alloc(4 + largeSubPacket.length);
    largeFrame.writeUInt32LE(largeSubPacket.length, 0);
    largeSubPacket.copy(largeFrame, 4);
    const largeGz = gzipSync(largeFrame);

    const siblingMulti = buildProtoPacket(EMsg.k_EMsgMulti, Buffer.alloc(0), Buffer.from([0x02]));
    const frameEntry = Buffer.alloc(4 + siblingMulti.length);
    frameEntry.writeUInt32LE(siblingMulti.length, 0);
    siblingMulti.copy(frameEntry, 4);
    const outerBody = Buffer.concat([frameEntry, frameEntry]);

    let call = 0;
    const protos = {
      decode: vi.fn((name: string) => {
        if (name === "CMsgMulti") {
          call += 1;
          if (call === 1) {
            return { message_body: outerBody, size_unzipped: 0 };
          }
          return { message_body: largeGz, size_unzipped: largeFrame.length };
        }
        return {};
      }),
    };

    const parser = new MessageParser(protos as never);
    const topPacket = buildProtoPacket(EMsg.k_EMsgMulti, Buffer.alloc(0), Buffer.from([0x01]));
    await expect(parser.parse(topPacket)).rejects.toThrow("exceeds maximum allowed size");
  });
});
