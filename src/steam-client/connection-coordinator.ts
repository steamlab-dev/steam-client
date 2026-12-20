/**
 * Shared circuit-breaker and canary-probe coordinator preventing thundering-herd reconnect storms across concurrent clients.
 */

import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import { toScopeKey } from "@/steam-client/cm-discovery/cm-cache";
import { SteamClientError } from "@/steam-client/error";
import type {
  AcquireOptions,
  ConnectionCoordinatorOptions,
  CoordinatorOutcome,
  CoordinatorPermit,
  CoordinatorPhase,
} from "@/steam-client/types";

type BreakerState = "CLOSED" | "OPEN" | "HALF_OPEN";

class CircuitBreaker {
  state: BreakerState = "CLOSED";
  consecutiveFailures = 0;
  openCount = 0;
  nextProbeAt = 0;
  canaryActive = false;
  outagePhase: CoordinatorPhase = "connect";
  probeTimer?: NodeJS.Timeout;
  canaryLeaseTimer?: NodeJS.Timeout;

  reset(): void {
    this.clearTimers();
    this.state = "CLOSED";
    this.consecutiveFailures = 0;
    this.openCount = 0;
    this.nextProbeAt = 0;
    this.canaryActive = false;
  }

  releaseCanary(): void {
    if (this.canaryLeaseTimer) {
      clearTimeout(this.canaryLeaseTimer);
      this.canaryLeaseTimer = undefined;
    }
    if (this.state === "HALF_OPEN") {
      this.canaryActive = false;
    }
  }

  clearTimers(): void {
    if (this.probeTimer) {
      clearTimeout(this.probeTimer);
      this.probeTimer = undefined;
    }
    if (this.canaryLeaseTimer) {
      clearTimeout(this.canaryLeaseTimer);
      this.canaryLeaseTimer = undefined;
    }
  }
}

interface EgressScope {
  key: string;
  breaker: CircuitBreaker;
  activeCount: number;
  nextSlotAt: number;
  rateLimitUntil: number;
  failedCMs: Set<string>;
  pacingTimer?: NodeJS.Timeout;
}

interface QueuedWaiter {
  scopeKey: string;
  phase: CoordinatorPhase;
  signal?: AbortSignal;
  resolve: (permit: CoordinatorPermit) => void;
  reject: (reason?: unknown) => void;
  abortHandler?: () => void;
  cancelled?: boolean;
}

const DEFAULT_CONFIG: Required<Omit<ConnectionCoordinatorOptions, "now" | "random">> = {
  maxConcurrentPerScope: 4,
  minSpacingMs: 150,
  spacingJitterMs: 150,
  failureThreshold: 3,
  baseOutageDelayMs: 5_000,
  maxOutageDelayMs: 60_000,
  rateLimitCooldownMs: 60_000,
  canaryLeaseTimeoutMs: 30_000,
};

const MULTI_SCOPE_WINDOW_MS = 30_000;
const MAX_TRACKED_SCOPES = 1_000;

/**
 * Coordinates connection pacing, per-egress circuit breaking, and Steam-wide outage recovery
 * across all `SteamClient` instances in the current process without requiring caller wiring.
 *
 * Outage detection uses two layers:
 * 1. Per egress scope (direct or proxy): enforces concurrency caps, jittered pacing,
 *    `RateLimitExceeded` cooldowns, and isolated proxy outage detection.
 * 2. Global Steam outage breaker: opens when infrastructure failures span multiple distinct
 *    egress scopes, pausing waiting clients until a single `HALF_OPEN` canary verifies recovery.
 */
export class ConnectionCoordinator {
  private readonly config: Required<Omit<ConnectionCoordinatorOptions, "now" | "random">>;
  private readonly now: () => number;
  private readonly random: () => number;
  private readonly globalBreaker = new CircuitBreaker();
  private readonly recentFailedScopes = new Map<string, number>();
  private readonly scopes = new Map<string, EgressScope>();
  private queue: QueuedWaiter[] = [];

  constructor(options: ConnectionCoordinatorOptions = {}) {
    this.config = {
      maxConcurrentPerScope: Math.max(
        1,
        options.maxConcurrentPerScope ?? DEFAULT_CONFIG.maxConcurrentPerScope,
      ),
      minSpacingMs: Math.max(0, options.minSpacingMs ?? DEFAULT_CONFIG.minSpacingMs),
      spacingJitterMs: Math.max(0, options.spacingJitterMs ?? DEFAULT_CONFIG.spacingJitterMs),
      failureThreshold: Math.max(1, options.failureThreshold ?? DEFAULT_CONFIG.failureThreshold),
      baseOutageDelayMs: Math.max(
        100,
        options.baseOutageDelayMs ?? DEFAULT_CONFIG.baseOutageDelayMs,
      ),
      maxOutageDelayMs: Math.max(100, options.maxOutageDelayMs ?? DEFAULT_CONFIG.maxOutageDelayMs),
      rateLimitCooldownMs: Math.max(
        100,
        options.rateLimitCooldownMs ?? DEFAULT_CONFIG.rateLimitCooldownMs,
      ),
      canaryLeaseTimeoutMs: Math.max(
        100,
        options.canaryLeaseTimeoutMs ?? DEFAULT_CONFIG.canaryLeaseTimeoutMs,
      ),
    };
    this.now = options.now ?? (() => Date.now());
    this.random = options.random ?? (() => Math.random());
  }

  /**
   * Acquires a connect/logon permit for the given proxy scope, waiting transparently if
   * concurrency pacing, rate-limit cooldowns, or an outage circuit breaker requires it.
   */
  public acquire(options: AcquireOptions = {}): Promise<CoordinatorPermit> {
    if (options.signal?.aborted) {
      return Promise.reject(
        new SteamClientError("Connection wait cancelled", "client", options.signal.reason),
      );
    }

    const scopeKey = toScopeKey(options.proxy);
    const phase = options.phase ?? "connect";

    return new Promise<CoordinatorPermit>((resolve, reject) => {
      const waiter: QueuedWaiter = {
        scopeKey,
        phase,
        signal: options.signal,
        resolve,
        reject,
      };

      if (options.signal) {
        const onAbort = () => {
          waiter.cancelled = true;
          this.removeCancelledWaiter(waiter);
          reject(
            new SteamClientError("Connection wait cancelled", "client", options.signal?.reason),
          );
          this.scheduleDispatch();
        };
        waiter.abortHandler = onAbort;
        options.signal.addEventListener("abort", onAbort, { once: true });
      }

      this.queue.push(waiter);
      this.scheduleDispatch();
    });
  }

  /**
   * Records a failure observed outside an active permit (e.g., an unexpected socket drop or
   * transient `CMsgClientLoggedOff` wave across live sessions).
   */
  public recordOutageSignal(
    proxy: ProxyConfiguration | undefined,
    phase: CoordinatorPhase,
    outcome: Exclude<CoordinatorOutcome, "success" | "neutral">,
    server?: SteamCMServer,
  ): void {
    const scope = this.getOrCreateScope(toScopeKey(proxy));
    this.recordFailure(scope, phase, outcome, server);
    this.scheduleDispatch();
  }

  /** Returns a point-in-time view of breaker and queue state for diagnostics and testing. */
  public getSnapshot(proxy?: ProxyConfiguration): {
    globalState: BreakerState;
    scopeState: BreakerState;
    activeInScope: number;
    queuedWaiters: number;
  } {
    const scope = this.scopes.get(toScopeKey(proxy));
    return {
      globalState: this.globalBreaker.state,
      scopeState: scope?.breaker.state ?? "CLOSED",
      activeInScope: scope?.activeCount ?? 0,
      queuedWaiters: this.queue.length,
    };
  }

  /** Clears all breaker state and timers and rejects any currently queued waiters. */
  public reset(): void {
    this.globalBreaker.reset();
    this.recentFailedScopes.clear();

    for (const scope of this.scopes.values()) {
      scope.breaker.clearTimers();
      if (scope.pacingTimer) {
        clearTimeout(scope.pacingTimer);
        scope.pacingTimer = undefined;
      }
    }
    this.scopes.clear();

    const cancelled = this.queue;
    this.queue = [];
    for (const waiter of cancelled) {
      if (waiter.abortHandler && waiter.signal) {
        waiter.signal.removeEventListener("abort", waiter.abortHandler);
      }
      waiter.reject(new SteamClientError("Coordinator reset", "client"));
    }
  }

  /** Resets all coordinator timers and rejects queued waiters for `using` cleanup. */
  [Symbol.dispose](): void {
    this.reset();
  }

  private removeCancelledWaiter(target: QueuedWaiter): void {
    const idx = this.queue.indexOf(target);
    if (idx !== -1) {
      this.queue.splice(idx, 1);
    }
  }

  private getOrCreateScope(scopeKey: string): EgressScope {
    let scope = this.scopes.get(scopeKey);
    if (!scope) {
      if (this.scopes.size >= MAX_TRACKED_SCOPES) {
        this.pruneIdleScopes(this.now());
      }
      scope = {
        key: scopeKey,
        breaker: new CircuitBreaker(),
        activeCount: 0,
        nextSlotAt: 0,
        rateLimitUntil: 0,
        failedCMs: new Set<string>(),
      };
      this.scopes.set(scopeKey, scope);
    }
    return scope;
  }

  private pruneIdleScopes(now: number): void {
    for (const [key, scope] of this.scopes) {
      this.advanceBreakerIfDue(scope.breaker, now);
      const idle =
        scope.activeCount === 0 &&
        scope.breaker.state === "CLOSED" &&
        scope.rateLimitUntil <= now &&
        !scope.pacingTimer;
      if (idle) {
        this.scopes.delete(key);
        if (this.scopes.size < MAX_TRACKED_SCOPES) {
          return;
        }
      }
    }

    // Fallback eviction when all tracked scopes are non-idle so the map stays bounded.
    for (const [key, scope] of this.scopes) {
      if (scope.activeCount === 0 && !scope.pacingTimer && !scope.breaker.canaryActive) {
        scope.breaker.clearTimers();
        this.scopes.delete(key);
        if (this.scopes.size < MAX_TRACKED_SCOPES) {
          return;
        }
      }
    }
  }

  private scheduleDispatch(): void {
    if (this.queue.length === 0) {
      return;
    }

    const now = this.now();
    this.advanceBreakerIfDue(this.globalBreaker, now);

    if (this.globalBreaker.state === "OPEN") {
      this.armProbeTimer(this.globalBreaker, now);
      return;
    }

    if (this.globalBreaker.state === "HALF_OPEN") {
      this.dispatchGlobalCanary(now);
      return;
    }

    this.dispatchOpenScopes(now);
  }

  private dispatchGlobalCanary(now: number): void {
    if (this.globalBreaker.canaryActive) {
      return;
    }

    for (let i = 0; i < this.queue.length; i++) {
      const waiter = this.queue[i];
      if (!waiter || waiter.cancelled) {
        continue;
      }
      const scope = this.getOrCreateScope(waiter.scopeKey);
      this.advanceBreakerIfDue(scope.breaker, now);

      if (scope.breaker.state === "OPEN") {
        this.armProbeTimer(scope.breaker, now);
        continue;
      }

      if (scope.breaker.state === "HALF_OPEN" && scope.breaker.canaryActive) {
        continue;
      }

      if (scope.rateLimitUntil > now) {
        this.armPacingTimer(scope, scope.rateLimitUntil, now);
        continue;
      }
      if (scope.activeCount >= this.config.maxConcurrentPerScope) {
        continue;
      }
      this.queue.splice(i, 1);
      this.grantPermit(waiter, scope, true, scope.breaker.state === "HALF_OPEN", now);
      return;
    }
  }

  private dispatchOpenScopes(now: number): void {
    // Compact remaining waiters in a single linear pass to keep large queue drains O(N).
    const remaining: QueuedWaiter[] = [];

    for (let i = 0; i < this.queue.length; i++) {
      const waiter = this.queue[i];
      if (!waiter || waiter.cancelled) {
        continue;
      }

      const scope = this.getOrCreateScope(waiter.scopeKey);
      this.advanceBreakerIfDue(scope.breaker, now);

      if (scope.breaker.state === "OPEN") {
        this.armProbeTimer(scope.breaker, now);
        remaining.push(waiter);
        continue;
      }

      if (scope.breaker.state === "HALF_OPEN") {
        if (scope.breaker.canaryActive) {
          remaining.push(waiter);
          continue;
        }
        if (scope.rateLimitUntil > now) {
          this.armPacingTimer(scope, scope.rateLimitUntil, now);
          remaining.push(waiter);
          continue;
        }
        this.grantPermit(waiter, scope, false, true, now);
        continue;
      }

      if (scope.activeCount >= this.config.maxConcurrentPerScope) {
        remaining.push(waiter);
        continue;
      }

      const readyAt = Math.max(scope.nextSlotAt, scope.rateLimitUntil);
      if (now < readyAt) {
        this.armPacingTimer(scope, readyAt, now);
        remaining.push(waiter);
        continue;
      }

      this.grantPermit(waiter, scope, false, false, now);
    }

    this.queue = remaining;
  }

  private grantPermit(
    waiter: QueuedWaiter,
    scope: EgressScope,
    isGlobalCanary: boolean,
    isScopeCanary: boolean,
    now: number,
  ): void {
    if (waiter.abortHandler && waiter.signal) {
      waiter.signal.removeEventListener("abort", waiter.abortHandler);
    }

    scope.activeCount += 1;
    const jitter = Math.floor(this.random() * (this.config.spacingJitterMs + 1));
    scope.nextSlotAt = now + this.config.minSpacingMs + jitter;

    if (isGlobalCanary) {
      this.globalBreaker.canaryActive = true;
      this.armCanaryLeaseTimer(this.globalBreaker);
    }
    if (isScopeCanary) {
      scope.breaker.canaryActive = true;
      this.armCanaryLeaseTimer(scope.breaker);
    }

    let released = false;
    let outcomeReported = false;

    const releaseCanariesNeutral = () => {
      if (isGlobalCanary) {
        this.globalBreaker.releaseCanary();
      }
      if (isScopeCanary) {
        scope.breaker.releaseCanary();
      }
    };

    const releaseInternal = () => {
      if (released) {
        return;
      }
      released = true;
      scope.activeCount = Math.max(0, scope.activeCount - 1);

      if (!outcomeReported) {
        releaseCanariesNeutral();
      }

      this.scheduleDispatch();
    };

    const permit: CoordinatorPermit = {
      isCanary: isGlobalCanary || isScopeCanary,
      reportOutcome: (phase, outcome, server) => {
        if (outcomeReported) {
          return;
        }

        if (outcome === "success") {
          // A logon-phase permit (e.g. reconnect) spans both transport connect and ClientLogon;
          // wait for the actual logon outcome before closing breakers or releasing the permit.
          if (waiter.phase === "logon" && phase === "connect") {
            return;
          }
          // Steam maintenance edges often accept WebSockets before rejecting ClientLogon;
          // wait for an actual logon OK before closing a logon-triggered outage breaker.
          if (isGlobalCanary && this.globalBreaker.outagePhase === "logon" && phase === "connect") {
            return;
          }
          if (isScopeCanary && scope.breaker.outagePhase === "logon" && phase === "connect") {
            return;
          }

          outcomeReported = true;
          this.handleSuccess(scope, isGlobalCanary);
          releaseInternal();
          return;
        }

        outcomeReported = true;
        if (outcome === "neutral") {
          releaseCanariesNeutral();
        } else {
          this.recordFailure(scope, phase, outcome, server);
        }
        releaseInternal();
      },
      release: releaseInternal,
    };

    waiter.resolve(permit);
  }

  private handleSuccess(scope: EgressScope, isGlobalCanary: boolean): void {
    this.recentFailedScopes.delete(scope.key);
    scope.failedCMs.clear();
    scope.breaker.reset();

    if (isGlobalCanary || this.globalBreaker.state !== "CLOSED") {
      this.globalBreaker.reset();
    } else {
      this.globalBreaker.consecutiveFailures = 0;
    }
  }

  private recordFailure(
    scope: EgressScope,
    phase: CoordinatorPhase,
    outcome: Exclude<CoordinatorOutcome, "success" | "neutral">,
    server?: SteamCMServer,
  ): void {
    const now = this.now();
    this.advanceBreakerIfDue(scope.breaker, now);
    this.advanceBreakerIfDue(this.globalBreaker, now);

    if (outcome === "rate_limit") {
      scope.rateLimitUntil = Math.max(scope.rateLimitUntil, now + this.config.rateLimitCooldownMs);
      scope.breaker.releaseCanary();
      this.globalBreaker.releaseCanary();
      return;
    }

    if (server) {
      scope.failedCMs.add(`${server.host}:${server.port}`);
    }

    // Never re-open an already-OPEN breaker so simultaneous disconnect waves don't spike backoff.
    scope.breaker.consecutiveFailures += 1;
    if (scope.breaker.state !== "OPEN") {
      const scopeShouldOpen =
        scope.breaker.state === "HALF_OPEN" ||
        (outcome === "infra_failure" &&
          scope.breaker.consecutiveFailures >= this.config.failureThreshold) ||
        (outcome === "cm_failure" && scope.failedCMs.size >= this.config.failureThreshold);

      if (scopeShouldOpen) {
        this.openBreaker(scope.breaker, phase, now);
      }
    }

    this.recentFailedScopes.set(scope.key, now);
    this.pruneRecentFailedScopes(now);

    const multiScopeOutage = this.recentFailedScopes.size >= 2;
    if (this.globalBreaker.state === "HALF_OPEN") {
      this.openBreaker(this.globalBreaker, phase, now);
    } else if (this.globalBreaker.state === "CLOSED" && multiScopeOutage) {
      this.globalBreaker.consecutiveFailures += 1;
      if (this.globalBreaker.consecutiveFailures >= this.config.failureThreshold) {
        this.openBreaker(this.globalBreaker, phase, now);
      }
    }
  }

  private openBreaker(breaker: CircuitBreaker, phase: CoordinatorPhase, now: number): void {
    breaker.clearTimers();
    breaker.canaryActive = false;
    breaker.state = "OPEN";
    breaker.outagePhase = phase;
    breaker.openCount += 1;

    const exponent = Math.min(breaker.openCount - 1, 5);
    const baseDelay = Math.min(
      this.config.maxOutageDelayMs,
      this.config.baseOutageDelayMs * 2 ** exponent,
    );
    const jitter = Math.floor(this.random() * Math.max(1, Math.floor(baseDelay * 0.25)));
    breaker.nextProbeAt = now + Math.min(this.config.maxOutageDelayMs, baseDelay + jitter);
  }

  private advanceBreakerIfDue(breaker: CircuitBreaker, now: number): void {
    if (breaker.state === "OPEN" && now >= breaker.nextProbeAt) {
      breaker.clearTimers();
      breaker.state = "HALF_OPEN";
      breaker.canaryActive = false;
    }
  }

  private armProbeTimer(breaker: CircuitBreaker, now: number): void {
    if (breaker.probeTimer) {
      return;
    }
    const delay = Math.max(1, breaker.nextProbeAt - now);
    breaker.probeTimer = setTimeout(() => {
      breaker.probeTimer = undefined;
      this.scheduleDispatch();
    }, delay);
    breaker.probeTimer.unref?.();
  }

  private armCanaryLeaseTimer(breaker: CircuitBreaker): void {
    if (breaker.canaryLeaseTimer) {
      clearTimeout(breaker.canaryLeaseTimer);
    }
    breaker.canaryLeaseTimer = setTimeout(() => {
      breaker.canaryLeaseTimer = undefined;
      if (breaker.state === "HALF_OPEN" && breaker.canaryActive) {
        breaker.canaryActive = false;
        this.scheduleDispatch();
      }
    }, this.config.canaryLeaseTimeoutMs);
    breaker.canaryLeaseTimer.unref?.();
  }

  private armPacingTimer(scope: EgressScope, targetAt: number, now: number): void {
    if (scope.pacingTimer) {
      return;
    }
    const delay = Math.max(1, targetAt - now);
    scope.pacingTimer = setTimeout(() => {
      scope.pacingTimer = undefined;
      this.scheduleDispatch();
    }, delay);
    scope.pacingTimer.unref?.();
  }

  private pruneRecentFailedScopes(now: number): void {
    for (const [key, failedAt] of this.recentFailedScopes) {
      if (now - failedAt > MULTI_SCOPE_WINDOW_MS) {
        this.recentFailedScopes.delete(key);
      }
    }
  }
}

export const defaultConnectionCoordinator = new ConnectionCoordinator();
