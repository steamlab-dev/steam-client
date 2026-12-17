/**
 * Encodes Steam's binary protobuf header prefix (`EMsg | ProtoMask`, header length, and `CMsgProtoBufHeader`).
 */

import type { EMsg, SteamProtos } from "@/common/steam-language";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import type { ProtoManager } from "@/steam-protocol/proto-manager";
import type { SessionManager } from "@/steam-protocol/session-manager";

export class ProtoHeaderBuilder {
  private readonly protos: ProtoManager;
  private readonly session: SessionManager;

  constructor(protos: ProtoManager, session: SessionManager) {
    this.protos = protos;
    this.session = session;
  }

  public build(eMsg: EMsg, header?: Partial<SteamProtos["CMsgProtoBufHeader"]>): Buffer {
    const encodedHeader = this.encodeHeader(header);
    const buffer = Buffer.allocUnsafe(8 + encodedHeader.length);

    buffer.writeUInt32LE((eMsg | SteamProtoConstants.ProtoMask) >>> 0, 0);
    buffer.writeUInt32LE(encodedHeader.length, 4);
    encodedHeader.copy(buffer, 8);

    return buffer;
  }

  /**
   * Builds a complete framed Steam proto packet (8-byte prefix + header + body)
   * in a single Buffer allocation instead of building the header and concatenating.
   */
  public buildPacket(
    eMsg: EMsg,
    body: Buffer,
    header?: Partial<SteamProtos["CMsgProtoBufHeader"]>,
  ): Buffer {
    const encodedHeader = this.encodeHeader(header);
    const headerLength = encodedHeader.length;
    const buffer = Buffer.allocUnsafe(8 + headerLength + body.length);

    buffer.writeUInt32LE((eMsg | SteamProtoConstants.ProtoMask) >>> 0, 0);
    buffer.writeUInt32LE(headerLength, 4);
    encodedHeader.copy(buffer, 8);
    if (body.length > 0) {
      body.copy(buffer, 8 + headerLength);
    }

    return buffer;
  }

  private encodeHeader(header?: Partial<SteamProtos["CMsgProtoBufHeader"]>): Buffer {
    const message: SteamProtos["CMsgProtoBufHeader"] = header
      ? {
          steamid: this.session.getSteamId(),
          client_sessionid: this.session.getClientId(),
          ...header,
        }
      : {
          steamid: this.session.getSteamId(),
          client_sessionid: this.session.getClientId(),
        };

    return this.protos.encode("CMsgProtoBufHeader", message);
  }
}
