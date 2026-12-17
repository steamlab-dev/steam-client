import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import { toScopeKey } from "@/steam-client/cm-discovery/cm-cache";
import SteamClientError from "@/steam-client/error";

export type CoordinatorPhase = "connect" | "logon";
export type CoordinatorOutcome =
  "success" | "infra_failure" | "cm_failure" | "rate_limit" | "neutral";

export interface AcquireOptions {
  proxy?: ProxyConfiguration;
  signal?: AbortSignal;
  phase?: CoordinatorPhase;
}

export interface CoordinatorPermit {
  readonly isCanary: boolean;
  reportOutcome(phase: CoordinatorPhase, outcome: CoordinatorOutcome): void;
  release(): void;
}

export interface ConnectionCoordinatorOptions {
  maxConcurrentPerScope?: number;
  minSpacingMs?: number;
  spacingJitterMs?: number;
  failureThreshold?: number;
  baseOutageDelayMs?: number;
  maxOutageDelayMs?: number;
  rateLimitCooldownMs?: number;
  canaryLeaseTimeoutMs?: number;
  now?: () => number;
  random?: () => number;
}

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

interface ScopeState {
  key: string;
  breaker: CircuitBreaker;
  activeCount: number;
  nextSlotAt: number;
  rateLimitUntil: number;
  failedCMs: Set<string>;
  pacingTimer?: NodeJS.Timeout;
}

interface Waiter {
  scopeKey: string;
  phase: CoordinatorPhase;
  signal?: AbortSignal;
  resolve: (permit: CoordinatorPermit) => void;
  reject: (reason?: unknown) => void;
  abortHandler?: () => void;
}

const DEFAULT_OPTIONS: Required<Omit<ConnectionCoordinatorOptions, "now" | "random">> = {
  maxConcurrentPerScope: 4,
  minSpacingMs: 150,
  spacingJitterMs: 150,
  failureThreshold: 3,
  baseOutageDelayMs: 5_000,
  maxOutageDelayMs: 60_000,
  rateLimitCooldownMs: 60_000,
  canaryLeaseTimeoutMs: 30_000,
};

/**
 * Coordinates connection and logon concurrency, backoff pacing, per-egress circuit breaking,
 * and Steam-wide outage recovery (with single-canary probing) across all `SteamClient` instances
 * in the current process without requiring caller wiring.
 */
export default class ConnectionCoordinator {
  private readonly config: Required<Omit<ConnectionCoordinatorOptions, "now" | "random">>;
  private readonly now: () => number;
  private readonly random: () => number;
  private readonly globalBreaker = new CircuitBreaker();
  private readonly recentFailedScopes = new Map<string, number>();
  private readonly scopes = new Map<string, ScopeState>();
  private readonly waiters: Waiter[] = [];

  constructor(options: ConnectionCoordinatorOptions = {}) {
    this.config = {
      maxConcurrentPerScope: Math.max(
        1,
        options.maxConcurrentPerScope ?? DEFAULT_OPTIONS.maxConcurrentPerScope,
      ),
      minSpacingMs: Math.max(0, options.minSpacingMs ?? DEFAULT_OPTIONS.minSpacingMs),
      spacingJitterMs: Math.max(0, options.spacingJitterMs ?? DEFAULT_OPTIONS.spacingJitterMs),
      failureThreshold: Math.max(1, options.failureThreshold ?? DEFAULT_OPTIONS.failureThreshold),
      baseOutageDelayMs: Math.max(
        100,
        options.baseOutageDelayMs ?? DEFAULT_OPTIONS.baseOutageDelayMs,
      ),
      maxOutageDelayMs: Math.max(100, options.maxOutageDelayMs ?? DEFAULT_OPTIONS.maxOutageDelayMs),
      rateLimitCooldownMs: Math.max(
        100,
        options.rateLimitCooldownMs ?? DEFAULT_OPTIONS.rateLimitCooldownMs,
      ),
      canaryLeaseTimeoutMs: Math.max(
        100,
        options.canaryLeaseTimeoutMs ?? DEFAULT_OPTIONS.canaryLeaseTimeoutMs,
      ),
    };
    this.now = options.now ?? (() => Date.now());
    this.random = options.random ?? (() => Math.random());
  }

  public acquire(options: AcquireOptions = {}): Promise<CoordinatorPermit> {
    if (options.signal?.aborted) {
      return Promise.reject(
        new SteamClientError("Connection wait cancelled", "client", options.signal.reason),
      );
    }

    const scopeKey = toScopeKey(options.proxy);
    const phase = options.phase ?? "connect";

    return new Promise<CoordinatorPermit>((resolve, reject) => {
      const waiter: Waiter = {
        scopeKey,
        phase,
        signal: options.signal,
        resolve,
        reject,
      };

      if (options.signal) {
        const onAbort = () => {
          const idx = this.waiters.indexOf(waiter);
          if (idx !== -1) {
            this.waiters.splice(idx, 1);
          }
          reject(
            new SteamClientError("Connection wait cancelled", "client", options.signal?.reason),
          );
          this.scheduleDispatch();
        };
        waiter.abortHandler = onAbort;
        options.signal.addEventListener("abort", onAbort, { once: true });
      }

      this.waiters.push(waiter);
      this.scheduleDispatch();
    });
  }

  /**
   * Records a cluster-wide or scope-level failure signal occurring outside an active acquire/permit
   * lifecycle (for example, an unexpected `CMsgClientLoggedOff` outage wave across live sessions).
   */
  public recordOutageSignal(
    proxy: ProxyConfiguration | undefined,
    phase: CoordinatorPhase,
    outcome: Exclude<CoordinatorOutcome, "success" | "neutral">,
    server?: SteamCMServer,
  ): void {
    const scope = this.getOrCreateScope(toScopeKey(proxy));
    this.applyFailure(scope, phase, outcome, server);
    this.scheduleDispatch();
  }

  public getSnapshot(proxy?: ProxyConfiguration): {
    globalState: BreakerState;
    scopeState: BreakerState;
    activeInScope: number;
    queuedWaiters: number;
  } {
    const scopeKey = toScopeKey(proxy);
    const scope = this.scopes.get(scopeKey);
    return {
      globalState: this.globalBreaker.state,
      scopeState: scope?.breaker.state ?? "CLOSED",
      activeInScope: scope?.activeCount ?? 0,
      queuedWaiters: this.waiters.length,
    };
  }

  public reset(): void {
    this.globalBreaker.clearTimers();
    this.globalBreaker.state = "CLOSED";
    this.globalBreaker.consecutiveFailures = 0;
    this.globalBreaker.openCount = 0;
    this.globalBreaker.canaryActive = false;
    this.recentFailedScopes.clear();

    for (const scope of this.scopes.values()) {
      scope.breaker.clearTimers();
      if (scope.pacingTimer) {
        clearTimeout(scope.pacingTimer);
        scope.pacingTimer = undefined;
      }
    }
    this.scopes.clear();

    const cancelled = this.waiters.splice(0, this.waiters.length);
    for (const waiter of cancelled) {
      if (waiter.abortHandler && waiter.signal) {
        waiter.signal.removeEventListener("abort", waiter.abortHandler);
      }
      waiter.reject(new SteamClientError("Coordinator reset", "client"));
    }
  }

  private getOrCreateScope(scopeKey: string): ScopeState {
    let scope = this.scopes.get(scopeKey);
    if (!scope) {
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

  private scheduleDispatch(): void {
    if (this.waiters.length === 0) {
      return;
    }

    const now = this.now();
    this.advanceBreakerIfDue(this.globalBreaker, now);

    if (this.globalBreaker.state === "OPEN") {
      this.armProbeTimer(this.globalBreaker, now, () => this.scheduleDispatch());
      return;
    }

    if (this.globalBreaker.state === "HALF_OPEN") {
      if (this.globalBreaker.canaryActive) {
        return;
      }
      for (let i = 0; i < this.waiters.length; i++) {
        const waiter = this.waiters[i];
        if (!waiter) {
          continue;
        }
        const scope = this.getOrCreateScope(waiter.scopeKey);
        if (scope.rateLimitUntil > now) {
          this.armPacingTimer(scope, scope.rateLimitUntil, now);
          continue;
        }
        if (scope.activeCount >= this.config.maxConcurrentPerScope) {
          continue;
        }
        this.waiters.splice(i, 1);
        this.grantPermit(waiter, scope, true, false, now);
        return;
      }
      return;
    }

    // Global breaker is CLOSED: dispatch eligible waiters per scope respecting pacing & scope breakers.
    for (let i = 0; i < this.waiters.length; ) {
      const waiter = this.waiters[i];
      if (!waiter) {
        i++;
        continue;
      }
      const scope = this.getOrCreateScope(waiter.scopeKey);
      this.advanceBreakerIfDue(scope.breaker, now);

      if (scope.breaker.state === "OPEN") {
        this.armProbeTimer(scope.breaker, now, () => this.scheduleDispatch());
        i++;
        continue;
      }

      if (scope.breaker.state === "HALF_OPEN") {
        if (scope.breaker.canaryActive) {
          i++;
          continue;
        }
        if (scope.rateLimitUntil > now) {
          this.armPacingTimer(scope, scope.rateLimitUntil, now);
          i++;
          continue;
        }
        this.waiters.splice(i, 1);
        this.grantPermit(waiter, scope, false, true, now);
        continue;
      }

      if (scope.activeCount >= this.config.maxConcurrentPerScope) {
        i++;
        continue;
      }

      const readyAt = Math.max(scope.nextSlotAt, scope.rateLimitUntil);
      if (now < readyAt) {
        this.armPacingTimer(scope, readyAt, now);
        i++;
        continue;
      }

      this.waiters.splice(i, 1);
      this.grantPermit(waiter, scope, false, false, now);
    }
  }

  private grantPermit(
    waiter: Waiter,
    scope: ScopeState,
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

    const releaseInternal = () => {
      if (released) {
        return;
      }
      released = true;
      scope.activeCount = Math.max(0, scope.activeCount - 1);

      if (!outcomeReported) {
        // Released without explicit outcome (e.g., caller aborted/threw unexpectedly): treat as neutral.
        this.releaseCanaryNeutral(isGlobalCanary, isScopeCanary, scope);
      }

      this.scheduleDispatch();
    };

    const permit: CoordinatorPermit = {
      isCanary: isGlobalCanary || isScopeCanary,
      reportOutcome: (phase, outcome) => {
        if (outcomeReported) {
          return;
        }

        if (outcome === "success") {
          // A logon-triggered outage breaker must only close when logon itself succeeds.
          if (isGlobalCanary && this.globalBreaker.outagePhase === "logon" && phase === "connect") {
            return;
          }
          if (isScopeCanary && scope.breaker.outagePhase === "logon" && phase === "connect") {
            return;
          }

          outcomeReported = true;
          this.handleSuccess(scope, isGlobalCanary, isScopeCanary);
          releaseInternal();
          return;
        }

        outcomeReported = true;
        if (outcome === "neutral") {
          this.releaseCanaryNeutral(isGlobalCanary, isScopeCanary, scope);
        } else {
          this.applyFailure(scope, phase, outcome);
        }
        releaseInternal();
      },
      release: releaseInternal,
    };

    waiter.resolve(permit);
  }

  private handleSuccess(scope: ScopeState, isGlobalCanary: boolean, isScopeCanary: boolean): void {
    this.recentFailedScopes.delete(scope.key);
    scope.failedCMs.clear();

    scope.breaker.clearTimers();
    scope.breaker.state = "CLOSED";
    scope.breaker.consecutiveFailures = 0;
    scope.breaker.openCount = 0;
    scope.breaker.canaryActive = false;

    if (isGlobalCanary || this.globalBreaker.state !== "CLOSED") {
      this.globalBreaker.clearTimers();
      this.globalBreaker.state = "CLOSED";
      this.globalBreaker.consecutiveFailures = 0;
      this.globalBreaker.openCount = 0;
      this.globalBreaker.canaryActive = false;
    }
    if (isScopeCanary) {
      scope.breaker.canaryActive = false;
    }
  }

  private releaseCanaryNeutral(
    isGlobalCanary: boolean,
    isScopeCanary: boolean,
    scope: ScopeState,
  ): void {
    if (isGlobalCanary && this.globalBreaker.state === "HALF_OPEN") {
      if (this.globalBreaker.canaryLeaseTimer) {
        clearTimeout(this.globalBreaker.canaryLeaseTimer);
        this.globalBreaker.canaryLeaseTimer = undefined;
      }
      this.globalBreaker.canaryActive = false;
    }
    if (isScopeCanary && scope.breaker.state === "HALF_OPEN") {
      if (scope.breaker.canaryLeaseTimer) {
        clearTimeout(scope.breaker.canaryLeaseTimer);
        scope.breaker.canaryLeaseTimer = undefined;
      }
      scope.breaker.canaryActive = false;
    }
  }

  private applyFailure(
    scope: ScopeState,
    phase: CoordinatorPhase,
    outcome: Exclude<CoordinatorOutcome, "success" | "neutral">,
    server?: SteamCMServer,
  ): void {
    const now = this.now();
    this.advanceBreakerIfDue(scope.breaker, now);
    this.advanceBreakerIfDue(this.globalBreaker, now);

    if (outcome === "rate_limit") {
      scope.rateLimitUntil = Math.max(scope.rateLimitUntil, now + this.config.rateLimitCooldownMs);
      this.releaseCanaryNeutral(
        this.globalBreaker.state === "HALF_OPEN",
        scope.breaker.state === "HALF_OPEN",
        scope,
      );
      return;
    }

    if (server) {
      scope.failedCMs.add(`${server.host}:${server.port}`);
    }

    // Check scope-level circuit breaker (never re-open / escalate backoff while already OPEN).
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

    // Check global Steam-wide outage breaker: requires either multi-scope failures in the recent
    // window or an active HALF_OPEN global canary failing.
    if (outcome === "infra_failure" || outcome === "cm_failure") {
      this.recentFailedScopes.set(scope.key, now);
      this.pruneRecentFailedScopes(now);

      const multiScopeFailure = this.recentFailedScopes.size >= 2;
      if (this.globalBreaker.state === "HALF_OPEN") {
        this.openBreaker(this.globalBreaker, phase, now);
      } else if (this.globalBreaker.state === "CLOSED" && multiScopeFailure) {
        this.globalBreaker.consecutiveFailures += 1;
        if (this.globalBreaker.consecutiveFailures >= this.config.failureThreshold) {
          this.openBreaker(this.globalBreaker, phase, now);
        }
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

  private armProbeTimer(breaker: CircuitBreaker, now: number, onDue: () => void): void {
    if (breaker.probeTimer) {
      return;
    }
    const delay = Math.max(1, breaker.nextProbeAt - now);
    breaker.probeTimer = setTimeout(() => {
      breaker.probeTimer = undefined;
      onDue();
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

  private armPacingTimer(scope: ScopeState, targetAt: number, now: number): void {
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
    for (const [key, failedAt] of this.recentFailedScopes.entries()) {
      if (now - failedAt > 30_000) {
        this.recentFailedScopes.delete(key);
      }
    }
  }
}

export const defaultConnectionCoordinator = new ConnectionCoordinator();
