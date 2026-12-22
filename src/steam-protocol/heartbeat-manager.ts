/**
 * Sends periodic `k_EMsgClientHeartBeat` keep-alive packets so Steam does not time out an active session.
 */

import { EMsg, type SteamProtos } from "@/common/steam-language";
import { HeartbeatError } from "./error";
import type { ProtoMessenger } from "./senders/proto-messenger";
import type { HeartBeatOptions } from "./types";

const MIN_HEARTBEAT_SECONDS = 5;
const MAX_HEARTBEAT_SECONDS = 60;
const DEFAULT_MISSED_THRESHOLD = 3;

/**
 * Manages sending periodic heartbeat messages to the Steam servers to keep a session alive
 * and optionally monitors inbound socket activity to detect half-open dead connections.
 */
export class HeartBeatManager {
  private interval?: NodeJS.Timeout;
  private missedHeartbeats = 0;
  private listeningToData = false;
  private readonly onInboundData: () => void;
  private readonly protoMessenger: ProtoMessenger;
  private readonly connection?: HeartBeatOptions["connection"];
  private readonly onTimeout?: () => void;
  private readonly missedThreshold: number;

  /**
   * Creates an instance of HeartBeatManager.
   * @param protoMessenger The messenger instance used to dispatch heartbeat messages.
   * @param options Optional liveness monitoring callbacks bound to the active connection.
   */
  constructor(protoMessenger: ProtoMessenger, options?: HeartBeatOptions) {
    if (
      options?.missedThreshold !== undefined &&
      (!Number.isInteger(options.missedThreshold) || options.missedThreshold < 1)
    ) {
      throw new HeartbeatError("missedThreshold must be a positive integer");
    }

    this.protoMessenger = protoMessenger;
    this.connection = options?.connection;
    this.onTimeout = options?.onTimeout;
    this.missedThreshold = options?.missedThreshold ?? DEFAULT_MISSED_THRESHOLD;
    this.onInboundData = () => {
      this.missedHeartbeats = 0;
    };
  }

  /**
   * Starts sending heartbeats at a specified interval. If a heartbeat process is
   * already running, it will be stopped and replaced by the new one.
   * @param delay The interval in seconds between heartbeats. Must be between 5 and 60.
   * @throws {HeartbeatError} If the provided delay is outside the acceptable range.
   */
  public start(delay: SteamProtos["CMsgClientLogOnResponse"]["heartbeat_seconds"] = 10): void {
    if (
      typeof delay !== "number" ||
      !Number.isFinite(delay) ||
      delay < MIN_HEARTBEAT_SECONDS ||
      delay > MAX_HEARTBEAT_SECONDS
    ) {
      throw new HeartbeatError(
        `Delay must be between ${MIN_HEARTBEAT_SECONDS} and ${MAX_HEARTBEAT_SECONDS} seconds`,
      );
    }

    this.cleanUp();
    this.missedHeartbeats = 0;

    const hasLiveness = Boolean(this.connection && this.onTimeout);
    if (hasLiveness && this.connection) {
      this.connection.on("data", this.onInboundData);
      this.listeningToData = true;
    }

    this.interval = setInterval(() => {
      if (hasLiveness && this.onTimeout && this.missedHeartbeats >= this.missedThreshold) {
        const timeoutCallback = this.onTimeout;
        this.cleanUp();
        timeoutCallback();
        return;
      }

      const requestReply = hasLiveness && this.missedHeartbeats >= this.missedThreshold - 1;
      try {
        this.protoMessenger.send({
          eMsg: EMsg.k_EMsgClientHeartBeat,
          payload: requestReply ? { send_reply: true } : {},
        });
      } catch {
        // Ignore send errors on a closing/disconnected socket; disconnect handling cleans up.
      }

      if (hasLiveness) {
        this.missedHeartbeats += 1;
      }
    }, delay * 1000);
    this.interval?.unref?.();
  }

  /**
   * Clears the currently running heartbeat interval and detaches inbound activity listeners.
   */
  public cleanUp(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = undefined;
    }
    if (this.listeningToData && this.connection) {
      this.connection.off("data", this.onInboundData);
      this.listeningToData = false;
    }
    this.missedHeartbeats = 0;
  }

  /** Stops any active heartbeat interval for `using` cleanup. */
  public [Symbol.dispose](): void {
    this.cleanUp();
  }
}
