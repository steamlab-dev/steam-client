/**
 * Intercepts logon/logoff protocol messages to update `SessionManager` state and start or stop heartbeats.
 */

import { EMsg, EResult, type SteamProtos } from "@/common/steam-language";
import type { HeartBeatManager } from "@/steam-protocol/heartbeat-manager";
import type {
  DecodedProtoMessage,
  MsgHandler,
  ParsedMessage,
  SteamMessage,
} from "@/steam-protocol/message-handler/types";
import type { SessionManager } from "@/steam-protocol/session-manager";

export class LogOnResponseHandler implements MsgHandler {
  private readonly session: SessionManager;
  private readonly heartBeat: HeartBeatManager;
  private readonly onLoggedOff?: (eresult?: number) => void;

  constructor(
    session: SessionManager,
    heartBeat: HeartBeatManager,
    onLoggedOff?: (eresult?: number) => void,
  ) {
    this.session = session;
    this.heartBeat = heartBeat;
    this.onLoggedOff = onLoggedOff;
  }

  canHandle(message: ParsedMessage): boolean {
    return (
      message.isProto &&
      "body" in message &&
      (message.eMsg === EMsg.k_EMsgClientLogOnResponse ||
        message.eMsg === EMsg.k_EMsgClientLoggedOff)
    );
  }

  handle(message: ParsedMessage): undefined | SteamMessage {
    const decoded = message as DecodedProtoMessage;
    if (decoded.eMsg === EMsg.k_EMsgClientLoggedOff) {
      const body = decoded.body as SteamProtos["CMsgClientLoggedOff"];
      this.session.cleanUp();
      this.heartBeat.cleanUp();
      this.onLoggedOff?.(body?.eresult);
      return undefined;
    }

    const body = decoded.body as SteamProtos["CMsgClientLogOnResponse"];

    if (body.eresult === EResult.OK) {
      this.session.setClientId(decoded.header.client_sessionid);
      this.session.setSteamId(decoded.header.steamid);
      this.session.setLoggedIn(true);
      const rawHeartbeat = body.heartbeat_seconds;
      const heartbeatSeconds =
        typeof rawHeartbeat === "number" && Number.isFinite(rawHeartbeat)
          ? Math.min(60, Math.max(5, rawHeartbeat))
          : 25;
      this.heartBeat.start(heartbeatSeconds);
    }
    return undefined;
  }
}
