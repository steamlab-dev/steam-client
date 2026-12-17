/**
 * Unit tests for `ProtoHeaderBuilder` binary packet framing and session header population.
 */

import { describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import { ProtoHeaderBuilder } from "@/steam-protocol/senders/common/proto-header-builder";

describe("ProtoHeaderBuilder", () => {
  it("serializes raw eMsg, header length, and encoded header bytes", () => {
    const encodedHeader = Buffer.from([0x10, 0x20, 0x30]);
    const protos = { encode: vi.fn().mockReturnValue(encodedHeader) };
    const session = {
      getSteamId: vi.fn().mockReturnValue(76561197960265728n),
      getClientId: vi.fn().mockReturnValue(1234),
      getSession: vi.fn().mockReturnValue({
        steamId: 76561197960265728n,
        clientId: 1234,
      }),
    };

    const builder = new ProtoHeaderBuilder(protos as never, session as never);
    const buffer = builder.build(EMsg.k_EMsgClientHello, { jobid_source: 12n });

    expect(buffer.readInt32LE(0)).toBe(EMsg.k_EMsgClientHello | SteamProtoConstants.ProtoMask);
    expect(buffer.readInt32LE(4)).toBe(encodedHeader.length);
    expect(buffer.subarray(8)).toEqual(encodedHeader);
    expect(protos.encode).toHaveBeenCalledWith(
      "CMsgProtoBufHeader",
      expect.objectContaining({
        steamid: 76561197960265728n,
        client_sessionid: 1234,
        jobid_source: 12n,
      }),
    );
  });

  it("builds a complete packet with header and body in one buffer", () => {
    const encodedHeader = Buffer.from([0x10, 0x20]);
    const protos = { encode: vi.fn().mockReturnValue(encodedHeader) };
    const session = {
      getSteamId: vi.fn().mockReturnValue(76561197960265728n),
      getClientId: vi.fn().mockReturnValue(99),
    };

    const builder = new ProtoHeaderBuilder(protos as never, session as never);
    const body = Buffer.from([0xaa, 0xbb, 0xcc]);
    const full = builder.buildPacket(EMsg.k_EMsgClientHeartBeat, body);

    expect(full.readInt32LE(0)).toBe(EMsg.k_EMsgClientHeartBeat | SteamProtoConstants.ProtoMask);
    expect(full.readInt32LE(4)).toBe(encodedHeader.length);
    expect(full.subarray(8, 8 + encodedHeader.length)).toEqual(encodedHeader);
    expect(full.subarray(8 + encodedHeader.length)).toEqual(body);

    const emptyBodyPacket = builder.buildPacket(EMsg.k_EMsgClientHeartBeat, Buffer.alloc(0), {
      jobid_source: 1n,
    });
    expect(emptyBodyPacket.length).toBe(8 + encodedHeader.length);
  });
});
