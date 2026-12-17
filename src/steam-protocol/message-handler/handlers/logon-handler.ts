/**
 * Intercepts logon/logoff protocol messages to update `SessionManager` state and start or stop heartbeats.
 */

import { EMsg, EResult, type SteamProtos } from "@/common/steam-language";
import type { HeartBeatManager as HeartbeatManager } from "@/steam-protocol/heartbeat-manager";
import type { SessionManager } from "@/steam-protocol/session-manager";
import type { DecodedProtoMessage, MsgHandler, SteamMessage } from "../types";

export class LogOnResponseHandler implements MsgHandler {
  private readonly session: SessionManager;
  private readonly heartBeat: HeartbeatManager;

  constructor(session: SessionManager, heartBeat: HeartbeatManager) {
    this.session = session;
    this.heartBeat = heartBeat;
  }

  canHandle(message: DecodedProtoMessage): boolean {
    return (
      message.eMsg === EMsg.k_EMsgClientLogOnResponse || message.eMsg === EMsg.k_EMsgClientLoggedOff
    );
  }

  handle(message: DecodedProtoMessage): undefined | SteamMessage {
    if (message.eMsg === EMsg.k_EMsgClientLoggedOff) {
      this.session.setLoggedIn(false);
      this.heartBeat.cleanUp();
      return undefined;
    }

    const body = message.body as SteamProtos["CMsgClientLogOnResponse"];

    if (body.eresult === EResult.OK) {
      this.session.setClientId(message.header.client_sessionid);
      this.session.setSteamId(message.header.steamid);
      this.session.setLoggedIn(true);
      const rawHeartbeat = body.heartbeat_seconds;
      const heartbeatSeconds =
        typeof rawHeartbeat === "number" && Number.isFinite(rawHeartbeat)
          ? Math.min(30, Math.max(10, rawHeartbeat))
          : 25;
      this.heartBeat.start(heartbeatSeconds);
    }
    return undefined;
  }
}
