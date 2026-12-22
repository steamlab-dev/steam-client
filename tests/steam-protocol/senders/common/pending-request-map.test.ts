/**
 * Unit tests for `PendingRequestMap` bounded queues, timeouts, AbortSignal cancellation, and resolution.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PendingRequestMapError } from "@/steam-protocol/error";
import { PendingRequestMap } from "@/steam-protocol/senders/common/pending-request-map";

describe("PendingRequestMap", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("validates constructor timeout range", () => {
    try {
      new PendingRequestMap<string, unknown>(9_999);
      throw new Error("Expected constructor to throw");
    } catch (error) {
      expect(error).toBeInstanceOf(PendingRequestMapError);
      expect((error as PendingRequestMapError).subsystem).toBe("pending-request");
    }
    try {
      new PendingRequestMap<string, unknown>(60_001);
      throw new Error("Expected constructor to throw");
    } catch (error) {
      expect(error).toBeInstanceOf(PendingRequestMapError);
      expect((error as PendingRequestMapError).subsystem).toBe("pending-request");
    }
    expect(() => new PendingRequestMap<string, unknown>(10_000)).not.toThrow();
    expect(() => new PendingRequestMap<string, unknown>(60_000)).not.toThrow();
  });

  it("rejects duplicate pending keys", async () => {
    const pending = new PendingRequestMap<string, unknown>(10_000);
    const first = pending.add("k1");

    try {
      await pending.add("k1");
      throw new Error("Expected duplicate add to reject");
    } catch (error) {
      expect(error).toBeInstanceOf(PendingRequestMapError);
      expect((error as PendingRequestMapError).subsystem).toBe("pending-request");
    }
    expect(pending.size()).toBe(1);

    expect(pending.resolve("k1", "ok")).toBe(true);
    await expect(first).resolves.toBe("ok");
  });

  it("resolves and rejects entries and returns false for missing keys", async () => {
    const pending = new PendingRequestMap<string, string>(10_000);
    const promise = pending.add("a");

    expect(pending.resolve("missing", "x")).toBe(false);
    expect(pending.reject("missing", new Error("x"))).toBe(false);

    expect(pending.resolve("a", "ok")).toBe(true);
    await expect(promise).resolves.toBe("ok");

    const promise2 = pending.add("b");
    expect(pending.reject("b", new Error("bad"))).toBe(true);
    await expect(promise2).rejects.toThrow("bad");
  });

  it("times out pending requests and clears key", async () => {
    const pending = new PendingRequestMap<string, number>(10_000);
    const promise = pending.add("t1");
    const rejection = expect(promise).rejects.toThrow(
      "Timeout waiting for response for key: t1 after 10000ms",
    );

    await vi.advanceTimersByTimeAsync(10_001);

    await rejection;
    await expect(promise).rejects.toMatchObject({ subsystem: "pending-request" });
    expect(pending.size()).toBe(0);
  });

  it("cleanup rejects every pending request and clears map", async () => {
    const pending = new PendingRequestMap<string, unknown>(10_000);
    const p1 = pending.add("k1");
    const p2 = pending.add("k2");
    const p1Rejection = expect(p1).rejects.toThrow("cancelled");
    const p2Rejection = expect(p2).rejects.toThrow("cancelled");

    expect(pending.pendingKeys().sort()).toEqual(["k1", "k2"]);

    pending.cleanUp(new Error("cancelled"));

    await p1Rejection;
    await p2Rejection;
    expect(pending.size()).toBe(0);
    expect(pending.pendingKeys()).toEqual([]);
  });

  it("supports per-call timeoutMs and AbortSignal", async () => {
    const pending = new PendingRequestMap<string, unknown>(10_000);
    const shortTimeout = pending.add("short", { timeoutMs: 200 });
    const shortAssertion = expect(shortTimeout).rejects.toThrow("after 200ms");
    await vi.advanceTimersByTimeAsync(201);
    await shortAssertion;

    const controller = new AbortController();
    const aborted = pending.add("abort-mid", { signal: controller.signal });
    controller.abort();
    await expect(aborted).rejects.toThrow("Request aborted for key: abort-mid");
    expect(pending.size()).toBe(0);

    await expect(pending.add("abort-pre", { signal: controller.signal })).rejects.toThrow(
      "Request aborted for key: abort-pre",
    );
  });

  it("supports Symbol.dispose to reject pending entries", async () => {
    let pendingPromise: Promise<unknown>;
    {
      using pending = new PendingRequestMap<string, unknown>(10_000);
      pendingPromise = pending.add("disposed");
    }

    await expect(pendingPromise).rejects.toThrow("PendingRequestMap disposed");
  });
});
