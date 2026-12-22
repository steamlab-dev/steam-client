/**
 * Encodes Steam's binary protobuf header prefix (`EMsg | ProtoMask`, header length, and `CMsgProtoBufHeader`).
 */

import type { EMsg, SteamProtos } from "@/common/steam-language";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import type { ProtoManager } from "@/steam-protocol/proto-manager";
import type { SessionManager } from "@/steam-protocol/session-manager";

export class ProtoHeaderBuilder {
  private static readonly EMPTY_BUFFER = Buffer.alloc(0);

  private readonly protos: ProtoManager;
  private readonly session: SessionManager;
  private cachedSteamId?: bigint;
  private cachedClientId?: number;
  private cachedDefaultHeader?: Buffer;

  constructor(protos: ProtoManager, session: SessionManager) {
    this.protos = protos;
    this.session = session;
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
    if (headerLength > 0) {
      encodedHeader.copy(buffer, 8);
    }
    if (body.length > 0) {
      body.copy(buffer, 8 + headerLength);
    }

    return buffer;
  }

  private encodeHeader(header?: Partial<SteamProtos["CMsgProtoBufHeader"]>): Buffer {
    const steamId = this.session.getSteamId();
    const clientId = this.session.getClientId();

    if (!header) {
      if (steamId === 0n && clientId === 0) {
        return ProtoHeaderBuilder.EMPTY_BUFFER;
      }
      if (
        steamId === this.cachedSteamId &&
        clientId === this.cachedClientId &&
        this.cachedDefaultHeader
      ) {
        return this.cachedDefaultHeader;
      }
      const message: SteamProtos["CMsgProtoBufHeader"] = {};
      if (steamId !== 0n) {
        message.steamid = steamId;
      }
      if (clientId !== 0) {
        message.client_sessionid = clientId;
      }
      const encoded = this.protos.encode("CMsgProtoBufHeader", message);
      this.cachedSteamId = steamId;
      this.cachedClientId = clientId;
      this.cachedDefaultHeader = encoded;
      return encoded;
    }

    const message: SteamProtos["CMsgProtoBufHeader"] = {
      ...(steamId !== 0n ? { steamid: steamId } : {}),
      ...(clientId !== 0 ? { client_sessionid: clientId } : {}),
      ...header,
    };

    return this.protos.encode("CMsgProtoBufHeader", message);
  }
}
