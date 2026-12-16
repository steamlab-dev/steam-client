import { EMsg, type SteamProtos } from "@/common/steam-language";
import { SteamProtocolError } from "./error";
import type ProtoMessenger from "./senders/proto-messenger";

export class HeartbeatError extends SteamProtocolError {
  constructor(messageOrCause: unknown, cause?: unknown) {
    super(messageOrCause, "heartbeat", cause);
  }
}

/**
 * Manages sending periodic heartbeat messages to the Steam servers to keep a session alive.
 */
export default class HeartBeatManager {
  private interval?: NodeJS.Timeout;

  /**
   * Creates an instance of HeartBeatManager.
   * @param protoMessenger The messenger instance used to dispatch heartbeat messages.
   */
  constructor(private readonly protoMessenger: ProtoMessenger) {}

  /**
   * Starts sending heartbeats at a specified interval. If a heartbeat process is
   * already running, it will be stopped and replaced by the new one.
   * @param delay The interval in seconds between heartbeats. Must be between 10 and 30.
   * @throws {HeartbeatError} If the provided delay is outside the acceptable range.
   */
  public start(delay: SteamProtos["CMsgClientLogOnResponse"]["heartbeat_seconds"] = 10): void {
    if (typeof delay !== "number" || !Number.isFinite(delay) || delay < 10 || delay > 30) {
      throw new HeartbeatError("Delay must be between 10 and 30 seconds");
    }

    this.cleanUp();
    this.interval = setInterval(() => {
      try {
        this.protoMessenger.send({
          eMsg: EMsg.k_EMsgClientHeartBeat,
          payload: {},
        });
      } catch {
        // Ignore send errors on a closing/disconnected socket; disconnect handling cleans up.
      }
    }, delay * 1000);
    this.interval?.unref?.();
  }

  /**
   * Clears the currently running heartbeat interval, if one exists.
   */
  public cleanUp(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = undefined;
    }
  }
}
