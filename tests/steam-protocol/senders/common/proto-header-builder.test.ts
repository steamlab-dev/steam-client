/**
 * Unit tests for `ProtoHeaderBuilder` binary packet framing, zero-session omission, and default header caching.
 */

import { describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import { ProtoHeaderBuilder } from "@/steam-protocol/senders/common/proto-header-builder";

describe("ProtoHeaderBuilder", () => {
  it("emits a 0-byte header with zero encode calls when session is empty and no header override is given", () => {
    const protos = { encode: vi.fn() };
    const session = {
      getSteamId: vi.fn().mockReturnValue(0n),
      getClientId: vi.fn().mockReturnValue(0),
    };

    const builder = new ProtoHeaderBuilder(protos as never, session as never);
    const body = Buffer.from([0xaa, 0xbb]);
    const packet = builder.buildPacket(EMsg.k_EMsgClientHello, body);

    expect(packet.readUInt32LE(0)).toBe(
      (EMsg.k_EMsgClientHello | SteamProtoConstants.ProtoMask) >>> 0,
    );
    expect(packet.readUInt32LE(4)).toBe(0);
    expect(packet.subarray(8)).toEqual(body);
    expect(protos.encode).not.toHaveBeenCalled();
  });

  it("omits zero steamid and client_sessionid when header overrides are supplied", () => {
    const encodedHeader = Buffer.from([0x10, 0x20]);
    const protos = { encode: vi.fn().mockReturnValue(encodedHeader) };
    const session = {
      getSteamId: vi.fn().mockReturnValue(0n),
      getClientId: vi.fn().mockReturnValue(0),
    };

    const builder = new ProtoHeaderBuilder(protos as never, session as never);
    builder.buildPacket(EMsg.k_EMsgServiceMethodCallFromClientNonAuthed, Buffer.alloc(0), {
      jobid_source: 12n,
    });

    expect(protos.encode).toHaveBeenCalledWith("CMsgProtoBufHeader", { jobid_source: 12n });
  });

  it("caches the encoded default header for unchanged session IDs and rebuilds when they change", () => {
    const encoded1 = Buffer.from([0x10, 0x20]);
    const encoded2 = Buffer.from([0x30, 0x40, 0x50]);
    const protos = {
      encode: vi.fn().mockReturnValueOnce(encoded1).mockReturnValueOnce(encoded2),
    };
    const session = {
      getSteamId: vi.fn().mockReturnValue(76561197960265728n),
      getClientId: vi.fn().mockReturnValue(99),
    };

    const builder = new ProtoHeaderBuilder(protos as never, session as never);
    const body = Buffer.from([0xaa, 0xbb, 0xcc]);

    const first = builder.buildPacket(EMsg.k_EMsgClientHeartBeat, body);
    const second = builder.buildPacket(EMsg.k_EMsgClientHeartBeat, Buffer.alloc(0));

    expect(protos.encode).toHaveBeenCalledTimes(1);
    expect(protos.encode).toHaveBeenCalledWith("CMsgProtoBufHeader", {
      steamid: 76561197960265728n,
      client_sessionid: 99,
    });
    expect(first.subarray(8, 8 + encoded1.length)).toEqual(encoded1);
    expect(first.subarray(8 + encoded1.length)).toEqual(body);
    expect(second.length).toBe(8 + encoded1.length);

    session.getClientId.mockReturnValue(100);
    const third = builder.buildPacket(EMsg.k_EMsgClientHeartBeat, Buffer.alloc(0));
    expect(protos.encode).toHaveBeenCalledTimes(2);
    expect(third.subarray(8)).toEqual(encoded2);
  });
});
