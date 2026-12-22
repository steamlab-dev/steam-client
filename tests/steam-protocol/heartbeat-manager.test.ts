/**
 * Unit tests for `HeartBeatManager` interval validation, periodic dispatch, and timer cleanup.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EMsg } from "@/common/steam-language";
import { HeartbeatError } from "@/steam-protocol/error";
import { HeartBeatManager } from "@/steam-protocol/heartbeat-manager";

describe("HeartBeatManager", () => {
  const messenger = {
    send: vi.fn(),
  };

  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts heartbeat using the default delay without requesting replies when liveness is disabled", async () => {
    const manager = new HeartBeatManager(messenger as never);

    manager.start();
    await vi.advanceTimersByTimeAsync(10_000);

    expect(messenger.send).toHaveBeenCalledWith({
      eMsg: EMsg.k_EMsgClientHeartBeat,
      payload: {},
    });
  });

  it("throws for invalid heartbeat delay", () => {
    const manager = new HeartBeatManager(messenger as never);

    expect(() => manager.start(4)).toThrow(HeartbeatError);
    expect(() => manager.start(61)).toThrow(HeartbeatError);
    expect(() => manager.start(4)).toThrow("Delay must be between 5 and 60 seconds");
    expect(() => manager.start(61)).toThrow("Delay must be between 5 and 60 seconds");
  });

  it("accepts Steam's standard 9-second heartbeat delay", async () => {
    const manager = new HeartBeatManager(messenger as never);

    manager.start(9);
    await vi.advanceTimersByTimeAsync(9_000);
    expect(messenger.send).toHaveBeenCalledTimes(1);
  });

  it("only requests a reply on the threshold probe tick and resets on inbound data", async () => {
    let dataHandler: (() => void) | undefined;
    const connection = {
      on: vi.fn((event: string, cb: () => void) => {
        if (event === "data") {
          dataHandler = cb;
        }
      }),
      off: vi.fn(),
    };
    const onTimeout = vi.fn();
    const manager = new HeartBeatManager(messenger as never, {
      connection: connection as never,
      onTimeout,
      missedThreshold: 3,
    });

    manager.start(10);
    await vi.advanceTimersByTimeAsync(20_000);
    expect(onTimeout).not.toHaveBeenCalled();
    expect(messenger.send).toHaveBeenNthCalledWith(1, {
      eMsg: EMsg.k_EMsgClientHeartBeat,
      payload: {},
    });
    expect(messenger.send).toHaveBeenNthCalledWith(2, {
      eMsg: EMsg.k_EMsgClientHeartBeat,
      payload: {},
    });

    // Inbound data resets the missed counter
    dataHandler?.();
    await vi.advanceTimersByTimeAsync(30_000);
    expect(onTimeout).not.toHaveBeenCalled();
    expect(messenger.send).toHaveBeenNthCalledWith(5, {
      eMsg: EMsg.k_EMsgClientHeartBeat,
      payload: { send_reply: true },
    });

    // Fourth tick after 3 consecutive unanswered heartbeats triggers timeout and cleans up
    await vi.advanceTimersByTimeAsync(10_000);
    expect(onTimeout).toHaveBeenCalledOnce();
    expect(connection.off).toHaveBeenCalledWith("data", dataHandler);
  });

  it("rejects invalid missedThreshold values such as NaN or <= 0", () => {
    expect(() => new HeartBeatManager(messenger as never, { missedThreshold: Number.NaN })).toThrow(
      "missedThreshold must be a positive integer",
    );
    expect(() => new HeartBeatManager(messenger as never, { missedThreshold: 0 })).toThrow(
      "missedThreshold must be a positive integer",
    );
  });

  it("restarts interval when start is called again", async () => {
    const manager = new HeartBeatManager(messenger as never);

    manager.start(10);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(messenger.send).toHaveBeenCalledTimes(1);

    manager.start(20);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(messenger.send).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(10_000);
    expect(messenger.send).toHaveBeenCalledTimes(2);
  });

  it("cleanUp is idempotent", async () => {
    const manager = new HeartBeatManager(messenger as never);

    manager.cleanUp();
    manager.start(10);
    manager.cleanUp();
    manager.cleanUp();

    await vi.advanceTimersByTimeAsync(20_000);
    expect(messenger.send).not.toHaveBeenCalled();
  });

  it("supports Symbol.dispose to stop active heartbeats", async () => {
    const messenger = { send: vi.fn() };
    {
      using manager = new HeartBeatManager(messenger as never);
      manager.start(10);
    }

    await vi.advanceTimersByTimeAsync(20_000);
    expect(messenger.send).not.toHaveBeenCalled();
  });
});
