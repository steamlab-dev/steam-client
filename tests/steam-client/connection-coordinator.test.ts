/**
 * Unit tests for `failure-classifier` and `ConnectionCoordinator` circuit-breaker/canary-probe orchestration.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EResult } from "@/common/steam-language/EResult";
import { ConnectionError } from "@/connection/error";
import { ConnectionCoordinator } from "@/steam-client/connection-coordinator";
import { SteamClientError } from "@/steam-client/error";
import {
  classifyEResult,
  classifyFailure,
  extractEResultCode,
} from "@/steam-client/failure-classifier";
import { SteamProtocolEResultError, SteamProtocolError } from "@/steam-protocol/error";

describe("failure-classifier", () => {
  it("extracts EResult codes directly and through wrapped SteamClientError causes", () => {
    const inner = new SteamProtocolEResultError({
      protoName: "CMsgClientLogOnResponse",
      eresultCode: EResult.TryAnotherCM,
    });
    const wrapped = new SteamClientError("Failed", "services", inner);

    expect(extractEResultCode(inner)).toBe(EResult.TryAnotherCM);
    expect(extractEResultCode(wrapped)).toBe(EResult.TryAnotherCM);
    expect(extractEResultCode(new Error("plain"))).toBeUndefined();
  });

  it("classifies CM-local, infra, rate-limit, fatal, and cancelled failures accurately", () => {
    expect(classifyEResult(EResult.TryAnotherCM)).toBe("cm_rotate");
    expect(classifyEResult(EResult.Busy)).toBe("cm_rotate");

    expect(classifyEResult(EResult.ServiceUnavailable)).toBe("infra");
    expect(classifyEResult(EResult.NoConnection)).toBe("infra");
    expect(classifyEResult(EResult.Timeout)).toBe("infra");

    expect(classifyEResult(EResult.RateLimitExceeded)).toBe("rate_limit");
    expect(classifyEResult(EResult.AccountLoginDeniedThrottle)).toBe("rate_limit");

    expect(classifyEResult(EResult.InvalidPassword)).toBe("fatal");
    expect(classifyEResult(EResult.LoggedInElsewhere)).toBe("fatal");
    expect(classifyEResult(EResult.LogonSessionReplaced)).toBe("fatal");
    expect(classifyEResult(EResult.AlreadyLoggedInElsewhere)).toBe("fatal");
    expect(classifyEResult(EResult.Expired)).toBe("fatal");

    expect(classifyFailure(new ConnectionError("ECONNREFUSED", "connector"))).toBe("infra");
    expect(classifyFailure(new ConnectionError("bad port", "validator"))).toBe("fatal");
    expect(classifyFailure(new SteamProtocolError("Not Connected", "protocol"))).toBe("infra");
    expect(
      classifyFailure(new SteamProtocolError("Request aborted for eMsg: 5514", "proto-messenger")),
    ).toBe("cancelled");
    expect(classifyFailure(new SteamClientError("bad input", "validation"))).toBe("fatal");
    expect(classifyFailure(new SteamClientError("Waiting cancelled", "client"))).toBe("cancelled");

    const abortErr = new Error("aborted");
    abortErr.name = "AbortError";
    expect(classifyFailure(abortErr)).toBe("cancelled");

    expect(classifyEResult(undefined)).toBe("infra");
    expect(classifyEResult(EResult.ServiceUnavailable)).toBe("infra");
    expect(classifyEResult(EResult.LoggedInElsewhere)).toBe("fatal");

    // Cycle-safe cause chain inspection
    const cyclic = new SteamClientError("loop", "client");
    Object.defineProperty(cyclic, "cause", { value: cyclic });
    expect(extractEResultCode(cyclic)).toBeUndefined();
    expect(classifyFailure(cyclic)).toBe("infra");
  });
});

describe("ConnectionCoordinator", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("paces concurrent connections cleanly within an egress scope", async () => {
    const coordinator = new ConnectionCoordinator({
      maxConcurrentPerScope: 2,
      minSpacingMs: 100,
      spacingJitterMs: 0,
      now: () => Date.now(),
      random: () => 0,
    });

    const acquired: number[] = [];
    const p1 = coordinator.acquire().then((permit) => {
      acquired.push(1);
      return permit;
    });
    const p2 = coordinator.acquire().then((permit) => {
      acquired.push(2);
      return permit;
    });
    const p3 = coordinator.acquire().then((permit) => {
      acquired.push(3);
      return permit;
    });

    const permit1 = await p1;
    expect(acquired).toEqual([1]);

    await vi.advanceTimersByTimeAsync(100);
    const permit2 = await p2;
    expect(acquired).toEqual([1, 2]);

    // p3 is still blocked because maxConcurrentPerScope = 2
    await vi.advanceTimersByTimeAsync(200);
    expect(acquired).toEqual([1, 2]);

    permit1.reportOutcome("connect", "success");
    const permit3 = await p3;
    expect(acquired).toEqual([1, 2, 3]);

    permit2.release();
    permit3.release();
  });

  it("gates waiting clients during outages and runs a single canary probe before staggered recovery", async () => {
    const coordinator = new ConnectionCoordinator({
      maxConcurrentPerScope: 10,
      minSpacingMs: 50,
      spacingJitterMs: 0,
      failureThreshold: 3,
      baseOutageDelayMs: 5_000,
      maxOutageDelayMs: 30_000,
      now: () => Date.now(),
      random: () => 0,
    });

    // Trip logon-level outage on default scope
    for (let i = 0; i < 3; i++) {
      const p = coordinator.acquire({ phase: "logon" });
      await vi.advanceTimersByTimeAsync(50);
      const permit = await p;
      permit.reportOutcome("logon", "infra_failure");
    }

    expect(coordinator.getSnapshot().scopeState).toBe("OPEN");

    // Park 5 waiting clients while OPEN — none should resolve before backoff
    const releasedPermits: Array<{
      idx: number;
      permit: Awaited<ReturnType<typeof coordinator.acquire>>;
    }> = [];
    const waiters = Array.from({ length: 5 }, (_, idx) =>
      coordinator.acquire({ phase: "logon" }).then((permit) => {
        releasedPermits.push({ idx, permit });
        return permit;
      }),
    );

    await vi.advanceTimersByTimeAsync(4_900);
    expect(releasedPermits).toEqual([]);

    // At 5_000ms -> HALF_OPEN releases ONLY 1 canary
    await vi.advanceTimersByTimeAsync(100);
    expect(releasedPermits).toHaveLength(1);
    expect(coordinator.getSnapshot().scopeState).toBe("HALF_OPEN");

    const canary = releasedPermits[0]?.permit;
    expect(canary?.isCanary).toBe(true);

    // Connect succeeds, but breaker must stay HALF_OPEN because outagePhase is "logon"
    canary?.reportOutcome("connect", "success");
    expect(coordinator.getSnapshot().scopeState).toBe("HALF_OPEN");
    expect(releasedPermits).toHaveLength(1);

    // Canary fails logon -> snaps straight back to OPEN (10_000ms backoff)
    canary?.reportOutcome("logon", "infra_failure");
    expect(coordinator.getSnapshot().scopeState).toBe("OPEN");

    await vi.advanceTimersByTimeAsync(9_900);
    expect(releasedPermits).toHaveLength(1);

    // Next canary acquires at +10_000ms
    await vi.advanceTimersByTimeAsync(100);
    expect(releasedPermits).toHaveLength(2);

    const canary2 = releasedPermits[1]?.permit;
    canary2?.reportOutcome("logon", "success");
    expect(coordinator.getSnapshot().scopeState).toBe("CLOSED");

    // Remaining 3 waiters drain staggered every 50ms
    await vi.advanceTimersByTimeAsync(200);
    const settled = await Promise.all(waiters);
    for (const p of settled) {
      p.release();
    }
    expect(releasedPermits).toHaveLength(5);
  });

  it("promotes the next waiter if canary gets a neutral error or its lease expires", async () => {
    const coordinator = new ConnectionCoordinator({
      minSpacingMs: 0,
      spacingJitterMs: 0,
      failureThreshold: 2,
      baseOutageDelayMs: 1_000,
      canaryLeaseTimeoutMs: 2_000,
      now: () => Date.now(),
      random: () => 0,
    });

    coordinator.recordOutageSignal(undefined, "logon", "infra_failure");
    coordinator.recordOutageSignal(undefined, "logon", "infra_failure");
    expect(coordinator.getSnapshot().scopeState).toBe("OPEN");

    let firstPermit: Awaited<ReturnType<typeof coordinator.acquire>> | undefined;
    let secondPermit: Awaited<ReturnType<typeof coordinator.acquire>> | undefined;

    const p1 = coordinator.acquire({ phase: "logon" }).then((p) => {
      firstPermit = p;
      return p;
    });
    const p2 = coordinator.acquire({ phase: "logon" }).then((p) => {
      secondPermit = p;
      return p;
    });

    await vi.advanceTimersByTimeAsync(1_000);
    await p1;
    expect(firstPermit?.isCanary).toBe(true);
    expect(secondPermit).toBeUndefined();

    // Neutral outcome (e.g., InvalidPassword) promotes second waiter immediately without reopening
    firstPermit?.reportOutcome("logon", "neutral");
    await p2;
    expect(secondPermit?.isCanary).toBe(true);
    secondPermit?.reportOutcome("logon", "success");
    expect(coordinator.getSnapshot().scopeState).toBe("CLOSED");

    // Also verify lease timeout promotes next waiter when a canary hangs
    coordinator.recordOutageSignal(undefined, "logon", "infra_failure");
    coordinator.recordOutageSignal(undefined, "logon", "infra_failure");
    let thirdGotLease = false;
    const wA = coordinator.acquire({ phase: "logon" });
    const wB = coordinator.acquire({ phase: "logon" }).then((p) => {
      thirdGotLease = true;
      return p;
    });

    await vi.advanceTimersByTimeAsync(1_000);
    const hungCanary = await wA;
    expect(thirdGotLease).toBe(false);

    await vi.advanceTimersByTimeAsync(2_000);
    expect(thirdGotLease).toBe(true);
    (await wB).reportOutcome("logon", "success");
    hungCanary.release();
  });

  it("isolates a dead proxy scope from healthy proxies while tripping global breaker on multi-scope failures", async () => {
    const coordinator = new ConnectionCoordinator({
      minSpacingMs: 0,
      spacingJitterMs: 0,
      failureThreshold: 2,
      baseOutageDelayMs: 5_000,
      now: () => Date.now(),
      random: () => 0,
    });

    const deadProxy = { protocol: "socks5" as const, host: "dead.proxy", port: 1080 };
    const healthyProxy = { protocol: "socks5" as const, host: "good.proxy", port: 1080 };

    // Two failures on deadProxy trip only deadProxy's scope breaker
    coordinator.recordOutageSignal(deadProxy, "connect", "infra_failure");
    coordinator.recordOutageSignal(deadProxy, "connect", "infra_failure");

    expect(coordinator.getSnapshot(deadProxy).scopeState).toBe("OPEN");
    expect(coordinator.getSnapshot(healthyProxy).scopeState).toBe("CLOSED");
    expect(coordinator.getSnapshot().globalState).toBe("CLOSED");

    // healthyProxy still acquires immediately
    const healthyPermit = await coordinator.acquire({ proxy: healthyProxy, phase: "connect" });
    healthyPermit.release();

    // If a second distinct scope (healthyProxy) ALSO suffers infra failure, global outage trips
    coordinator.recordOutageSignal(healthyProxy, "logon", "infra_failure");
    coordinator.recordOutageSignal(healthyProxy, "logon", "infra_failure");
    expect(coordinator.getSnapshot().globalState).toBe("OPEN");
  });

  it("skips OPEN scopes when selecting a global HALF_OPEN canary and resets global consecutiveFailures on CLOSED success", async () => {
    const coordinator = new ConnectionCoordinator({
      minSpacingMs: 0,
      spacingJitterMs: 0,
      failureThreshold: 2,
      baseOutageDelayMs: 5_000,
      maxOutageDelayMs: 60_000,
      now: () => Date.now(),
      random: () => 0,
    });

    const openProxy = { protocol: "socks5" as const, host: "open.proxy", port: 1080 };
    const goodProxy = { protocol: "socks5" as const, host: "healthy.proxy", port: 1080 };

    // Trip openProxy scope breaker (OPEN for 5s), then trip global breaker (OPEN for 5s)
    coordinator.recordOutageSignal(openProxy, "connect", "infra_failure");
    coordinator.recordOutageSignal(openProxy, "connect", "infra_failure");
    coordinator.recordOutageSignal(goodProxy, "connect", "infra_failure");
    // Re-open openProxy with a second failure wave so its nextProbeAt is further out than global
    await vi.advanceTimersByTimeAsync(5_000);
    // Global breaker transitions to HALF_OPEN while openProxy is given a fresh failure first
    coordinator.recordOutageSignal(openProxy, "connect", "infra_failure");
    expect(coordinator.getSnapshot(openProxy).scopeState).toBe("OPEN");

    let openGranted = false;
    let goodGranted = false;
    const pOpen = coordinator.acquire({ proxy: openProxy, phase: "connect" }).then((p) => {
      openGranted = true;
      return p;
    });
    const pGood = coordinator.acquire({ proxy: goodProxy, phase: "connect" }).then((p) => {
      goodGranted = true;
      return p;
    });

    await vi.advanceTimersByTimeAsync(5_000);
    const goodPermit = await pGood;
    expect(goodGranted).toBe(true);
    expect(openGranted).toBe(false);
    goodPermit.reportOutcome("connect", "success");

    await vi.advanceTimersByTimeAsync(10_000);
    const openPermit = await pOpen;
    openPermit.reportOutcome("connect", "success");

    // Verify CLOSED success resets global consecutiveFailures so a single later failure doesn't trip it
    coordinator.recordOutageSignal(openProxy, "connect", "infra_failure");
    coordinator.recordOutageSignal(goodProxy, "connect", "infra_failure");
    // At this point global breaker has 1 failure (below threshold 2) -> success resets it to 0
    const resetPermit = await coordinator.acquire({ proxy: goodProxy, phase: "connect" });
    resetPermit.reportOutcome("connect", "success");
    coordinator.recordOutageSignal(openProxy, "connect", "infra_failure");
    coordinator.recordOutageSignal(goodProxy, "connect", "infra_failure");
    expect(coordinator.getSnapshot().globalState).toBe("CLOSED");
  });

  it("applies rate-limit cooldown and supports AbortSignal cancellation cleanly", async () => {
    const coordinator = new ConnectionCoordinator({
      minSpacingMs: 0,
      spacingJitterMs: 0,
      rateLimitCooldownMs: 15_000,
      now: () => Date.now(),
      random: () => 0,
    });

    const p1 = await coordinator.acquire({ phase: "logon" });
    p1.reportOutcome("logon", "rate_limit");

    let resolved = false;
    const p2 = coordinator.acquire({ phase: "logon" }).then((p) => {
      resolved = true;
      return p;
    });

    await vi.advanceTimersByTimeAsync(14_900);
    expect(resolved).toBe(false);

    const abortController = new AbortController();
    const cancelledWait = coordinator.acquire({
      phase: "logon",
      signal: abortController.signal,
    });
    abortController.abort();
    await expect(cancelledWait).rejects.toMatchObject({ subsystem: "client" });

    await vi.advanceTimersByTimeAsync(100);
    expect(resolved).toBe(true);
    (await p2).release();
  });

  it("handles pre-aborted signals, reset(), cm_failure distinct CMs, and global HALF_OPEN canary flows", async () => {
    const coordinator = new ConnectionCoordinator({
      maxConcurrentPerScope: 1,
      minSpacingMs: 0,
      spacingJitterMs: 0,
      failureThreshold: 2,
      baseOutageDelayMs: 2_000,
      maxOutageDelayMs: 10_000,
      rateLimitCooldownMs: 5_000,
      now: () => Date.now(),
      random: () => 0,
    });

    // Pre-aborted acquire rejects immediately
    const preAborted = new AbortController();
    preAborted.abort();
    await expect(coordinator.acquire({ signal: preAborted.signal })).rejects.toMatchObject({
      subsystem: "client",
    });

    // Proxy 1 fails on cm1 & cm2 -> trips scope 1; Proxy 2 fails -> trips global breaker
    const pA = { protocol: "socks5" as const, host: "p1", port: 1080 };
    const pB = { protocol: "socks5" as const, host: "p2", port: 1080 };
    const cm1 = { host: "cm1.steam.net", port: 27019 };
    const cm2 = { host: "cm2.steam.net", port: 27019 };

    coordinator.recordOutageSignal(pA, "logon", "cm_failure", cm1);
    coordinator.recordOutageSignal(pA, "logon", "cm_failure", cm2);
    coordinator.recordOutageSignal(pB, "logon", "cm_failure", cm1);
    coordinator.recordOutageSignal(pB, "logon", "cm_failure", cm2);
    expect(coordinator.getSnapshot(pA).globalState).toBe("OPEN");

    // Multiple siblings reporting while already OPEN must not advance backoff exponentially
    coordinator.recordOutageSignal(pA, "logon", "infra_failure");
    coordinator.recordOutageSignal(pB, "logon", "infra_failure");

    const q1 = coordinator.acquire({ proxy: pA, phase: "logon" });
    const q2 = coordinator.acquire({ proxy: pB, phase: "logon" });

    // At 2_000ms -> global HALF_OPEN canary releases q1 (global breaker opened by pB threshold)
    await vi.advanceTimersByTimeAsync(2_000);
    const canaryGlobal = await q1;
    expect(canaryGlobal.isCanary).toBe(true);

    // Calling release() without reportOutcome treats canary as neutral and promotes q2
    canaryGlobal.release();
    const canaryGlobal2 = await q2;
    expect(canaryGlobal2.isCanary).toBe(true);
    // Double reportOutcome is idempotent
    canaryGlobal2.reportOutcome("logon", "success");
    canaryGlobal2.reportOutcome("logon", "infra_failure");
    expect(coordinator.getSnapshot().globalState).toBe("CLOSED");

    // Advance >30s so recentFailedScopes prunes stale entries cleanly
    await vi.advanceTimersByTimeAsync(35_000);
    coordinator.recordOutageSignal(pA, "connect", "infra_failure");
    expect(coordinator.getSnapshot(pA).globalState).toBe("CLOSED");

    // Verify reset() rejects queued waiters cleanly
    coordinator.recordOutageSignal(pA, "connect", "infra_failure");
    coordinator.recordOutageSignal(pA, "connect", "infra_failure");
    expect(coordinator.getSnapshot(pA).scopeState).toBe("OPEN");
    const waiting = coordinator.acquire({ proxy: pA, phase: "connect" });
    coordinator.reset();
    await expect(waiting).rejects.toThrow("Coordinator reset");
  });

  it("does not close a connect-phase breaker or ignore logon failures when a logon permit reports connect success first", async () => {
    const coordinator = new ConnectionCoordinator({
      minSpacingMs: 0,
      spacingJitterMs: 0,
      failureThreshold: 2,
      baseOutageDelayMs: 2_000,
      now: () => Date.now(),
      random: () => 0,
    });

    // Open scope breaker during connect phase
    coordinator.recordOutageSignal(undefined, "connect", "infra_failure");
    coordinator.recordOutageSignal(undefined, "connect", "infra_failure");
    expect(coordinator.getSnapshot().scopeState).toBe("OPEN");

    // Reconnect acquires a logon-phase canary permit after outage delay
    const canaryPromise = coordinator.acquire({ phase: "logon" });
    await vi.advanceTimersByTimeAsync(2_000);
    const canary = await canaryPromise;
    expect(canary.isCanary).toBe(true);

    // Transport connect succeeds, but ClientLogon has not succeeded yet
    canary.reportOutcome("connect", "success");
    expect(coordinator.getSnapshot().scopeState).toBe("HALF_OPEN");
    expect(coordinator.getSnapshot().activeInScope).toBe(1);

    // Subsequent logon failure must still be recorded and re-open the breaker
    canary.reportOutcome("logon", "infra_failure");
    expect(coordinator.getSnapshot().scopeState).toBe("OPEN");
    expect(coordinator.getSnapshot().activeInScope).toBe(0);
  });

  it("isolates rotating proxy credentials that differ only by password", () => {
    const coordinator = new ConnectionCoordinator({
      failureThreshold: 1,
      baseOutageDelayMs: 5_000,
      now: () => Date.now(),
      random: () => 0,
    });

    const proxyA = {
      protocol: "http" as const,
      host: "gate.proxy.example",
      port: 8080,
      username: "shared-user",
      password: "secret-exit-node-a",
    };
    const proxyB = {
      protocol: "http" as const,
      host: "gate.proxy.example",
      port: 8080,
      username: "shared-user",
      password: "secret-exit-node-b",
    };

    coordinator.recordOutageSignal(proxyA, "connect", "infra_failure");

    expect(coordinator.getSnapshot(proxyA).scopeState).toBe("OPEN");
    expect(coordinator.getSnapshot(proxyB).scopeState).toBe("CLOSED");

    const trackedScopes = [
      ...(
        coordinator as unknown as {
          scopes: Map<string, unknown>;
        }
      ).scopes.keys(),
    ];
    expect(trackedScopes).toHaveLength(1);
    expect(trackedScopes[0]).not.toContain("secret-exit-node-a");
  });

  it("validates numeric options, tracks distinct cm_failure hosts, and cleans up queued waiters on dispose", async () => {
    expect(() => new ConnectionCoordinator({ minSpacingMs: -1 })).toThrow(
      "minSpacingMs must be a finite number >= 0",
    );
    expect(() => new ConnectionCoordinator({ failureThreshold: 0 })).toThrow(
      "failureThreshold must be a finite number >= 1",
    );
    expect(() => new ConnectionCoordinator({ canaryLeaseTimeoutMs: 50 })).toThrow(
      "canaryLeaseTimeoutMs must be a finite number >= 100",
    );

    const coordinator = new ConnectionCoordinator({
      minSpacingMs: 0,
      spacingJitterMs: 0,
      failureThreshold: 2,
      baseOutageDelayMs: 5_000,
      canaryLeaseTimeoutMs: 1_000,
      now: () => Date.now(),
      random: () => 0,
    });

    coordinator.recordOutageSignal(undefined, "connect", "cm_failure", {
      host: "cm1.steam.example",
      port: 27017,
    });
    expect(coordinator.getSnapshot().scopeState).toBe("CLOSED");

    coordinator.recordOutageSignal(undefined, "connect", "cm_failure", {
      host: "cm2.steam.example",
      port: 27017,
    });
    expect(coordinator.getSnapshot().scopeState).toBe("OPEN");

    const waiter = coordinator.acquire({ phase: "connect" });
    coordinator[Symbol.dispose]();
    await expect(waiter).rejects.toThrow("Coordinator reset");
  });

  it("prioritizes logon waiters over connect waiters on scope HALF_OPEN logon outage and guards duplicate reportOutcome", async () => {
    const coordinator = new ConnectionCoordinator({
      minSpacingMs: 0,
      spacingJitterMs: 0,
      failureThreshold: 1,
      baseOutageDelayMs: 1_000,
      now: () => Date.now(),
      random: () => 0,
    });

    coordinator.recordOutageSignal(undefined, "logon", "infra_failure");
    expect(coordinator.getSnapshot().scopeState).toBe("OPEN");

    const order: string[] = [];
    const connectWaiter = coordinator.acquire({ phase: "connect" }).then((p) => {
      order.push("connect");
      return p;
    });
    const logonWaiter = coordinator.acquire({ phase: "logon" }).then((p) => {
      order.push("logon");
      return p;
    });

    await vi.advanceTimersByTimeAsync(1_000);
    const logonPermit = await logonWaiter;
    expect(order).toEqual(["logon"]);
    expect(logonPermit.isCanary).toBe(true);

    // Releasing without reporting outcome releases canary neutrally, and duplicate reportOutcome is ignored
    logonPermit.reportOutcome("logon", "success");
    logonPermit.reportOutcome("logon", "infra_failure");
    const connectPermit = await connectWaiter;
    expect(order).toEqual(["logon", "connect"]);
    connectPermit.release();
  });
});
