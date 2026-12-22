/**
 * Shared circuit-breaker and canary-probe coordinator preventing thundering-herd reconnect storms across concurrent clients.
 */

import type { ProxyConfiguration, SteamCMServer } from "@/connection/types";
import { toProxyScopeKey } from "@/steam-client/cm-discovery/cm-cache";
import { SteamClientError } from "@/steam-client/error";
import type {
  AcquireOptions,
  BreakerState,
  ConnectionCoordinatorOptions,
  CoordinatorOutcome,
  CoordinatorPermit,
  CoordinatorPhase,
  CoordinatorSnapshot,
} from "@/steam-client/types";

class CircuitBreaker {
  state: BreakerState = "CLOSED";
  consecutiveFailures = 0;
  openCount = 0;
  nextProbeAt = 0;
  canaryActive = false;
  canaryToken = 0;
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

  releaseCanary(token?: number): void {
    if (token !== undefined && token !== this.canaryToken) {
      return;
    }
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

function validateFiniteOption(
  value: number | undefined,
  fallback: number,
  min: number,
  name: string,
): number {
  const resolved = value ?? fallback;
  if (typeof resolved !== "number" || !Number.isFinite(resolved) || resolved < min) {
    throw new SteamClientError(`${name} must be a finite number >= ${min}`, "validation");
  }
  return resolved;
}

/**
 * Coordinates connection pacing, per-egress circuit breaking, and Steam-wide outage recovery
 * across all `SteamClient` instances in the current process without requiring caller wiring.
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
    const baseOutageDelayMs = validateFiniteOption(
      options.baseOutageDelayMs,
      DEFAULT_CONFIG.baseOutageDelayMs,
      100,
      "baseOutageDelayMs",
    );
    const maxOutageDelayMs = Math.max(
      baseOutageDelayMs,
      validateFiniteOption(
        options.maxOutageDelayMs,
        DEFAULT_CONFIG.maxOutageDelayMs,
        100,
        "maxOutageDelayMs",
      ),
    );

    this.config = {
      maxConcurrentPerScope: Math.floor(
        validateFiniteOption(
          options.maxConcurrentPerScope,
          DEFAULT_CONFIG.maxConcurrentPerScope,
          1,
          "maxConcurrentPerScope",
        ),
      ),
      minSpacingMs: validateFiniteOption(
        options.minSpacingMs,
        DEFAULT_CONFIG.minSpacingMs,
        0,
        "minSpacingMs",
      ),
      spacingJitterMs: validateFiniteOption(
        options.spacingJitterMs,
        DEFAULT_CONFIG.spacingJitterMs,
        0,
        "spacingJitterMs",
      ),
      failureThreshold: Math.floor(
        validateFiniteOption(
          options.failureThreshold,
          DEFAULT_CONFIG.failureThreshold,
          1,
          "failureThreshold",
        ),
      ),
      baseOutageDelayMs,
      maxOutageDelayMs,
      rateLimitCooldownMs: validateFiniteOption(
        options.rateLimitCooldownMs,
        DEFAULT_CONFIG.rateLimitCooldownMs,
        100,
        "rateLimitCooldownMs",
      ),
      canaryLeaseTimeoutMs: validateFiniteOption(
        options.canaryLeaseTimeoutMs,
        DEFAULT_CONFIG.canaryLeaseTimeoutMs,
        100,
        "canaryLeaseTimeoutMs",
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

    const scopeKey = toProxyScopeKey(options.proxy);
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
    const scope = this.getOrCreateScope(toProxyScopeKey(proxy));
    this.recordFailure(scope, phase, outcome, server);
    this.scheduleDispatch();
  }

  /** Returns a point-in-time view of breaker and queue state for diagnostics and testing. */
  public getSnapshot(proxy?: ProxyConfiguration): CoordinatorSnapshot {
    const scope = this.scopes.get(toProxyScopeKey(proxy));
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
  public [Symbol.dispose](): void {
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
    const queuedScopeKeys = new Set<string>();
    for (const waiter of this.queue) {
      if (!waiter.cancelled) {
        queuedScopeKeys.add(waiter.scopeKey);
      }
    }

    for (const [key, scope] of this.scopes) {
      if (queuedScopeKeys.has(key)) {
        continue;
      }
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

    for (const [key, scope] of this.scopes) {
      if (
        !queuedScopeKeys.has(key) &&
        scope.activeCount === 0 &&
        !scope.pacingTimer &&
        !scope.breaker.canaryActive
      ) {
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

  private canDispatchScope(
    scope: EgressScope,
    now: number,
    ignoreSpacing: boolean,
  ): { allowed: boolean; isScopeCanary: boolean } {
    this.advanceBreakerIfDue(scope.breaker, now);

    if (scope.breaker.state === "OPEN") {
      this.armProbeTimer(scope.breaker, now);
      return { allowed: false, isScopeCanary: false };
    }

    if (scope.breaker.state === "HALF_OPEN") {
      if (scope.breaker.canaryActive) {
        return { allowed: false, isScopeCanary: false };
      }
      if (scope.rateLimitUntil > now) {
        this.armPacingTimer(scope, scope.rateLimitUntil, now);
        return { allowed: false, isScopeCanary: false };
      }
      if (scope.activeCount >= this.config.maxConcurrentPerScope) {
        return { allowed: false, isScopeCanary: false };
      }
      return { allowed: true, isScopeCanary: true };
    }

    if (scope.activeCount >= this.config.maxConcurrentPerScope) {
      return { allowed: false, isScopeCanary: false };
    }

    const readyAt = ignoreSpacing
      ? scope.rateLimitUntil
      : Math.max(scope.nextSlotAt, scope.rateLimitUntil);
    if (now < readyAt) {
      this.armPacingTimer(scope, readyAt, now);
      return { allowed: false, isScopeCanary: false };
    }

    return { allowed: true, isScopeCanary: false };
  }

  private dispatchGlobalCanary(now: number): void {
    if (this.globalBreaker.canaryActive) {
      return;
    }

    const preferLogon = this.globalBreaker.outagePhase === "logon";
    let fallbackIndex = -1;
    let fallbackIsScopeCanary = false;

    for (let i = 0; i < this.queue.length; i++) {
      const waiter = this.queue[i];
      if (!waiter || waiter.cancelled) {
        continue;
      }
      const scope = this.getOrCreateScope(waiter.scopeKey);
      const { allowed, isScopeCanary } = this.canDispatchScope(scope, now, true);
      if (!allowed) {
        continue;
      }

      if (!preferLogon || waiter.phase === "logon") {
        this.queue.splice(i, 1);
        this.grantPermit(waiter, scope, true, isScopeCanary, now);
        return;
      }

      if (fallbackIndex === -1) {
        fallbackIndex = i;
        fallbackIsScopeCanary = isScopeCanary;
      }
    }

    if (fallbackIndex !== -1) {
      const waiter = this.queue.splice(fallbackIndex, 1)[0];
      if (waiter) {
        const scope = this.getOrCreateScope(waiter.scopeKey);
        this.grantPermit(waiter, scope, true, fallbackIsScopeCanary, now);
      }
    }
  }

  private dispatchOpenScopes(now: number): void {
    const remaining: QueuedWaiter[] = [];

    for (let i = 0; i < this.queue.length; i++) {
      const waiter = this.queue[i];
      if (!waiter || waiter.cancelled) {
        continue;
      }

      const scope = this.getOrCreateScope(waiter.scopeKey);
      const { allowed, isScopeCanary } = this.canDispatchScope(scope, now, false);
      if (!allowed) {
        remaining.push(waiter);
        continue;
      }

      // If a scope's logon outage is HALF_OPEN, prefer dispatching a queued logon waiter if one exists.
      if (
        isScopeCanary &&
        scope.breaker.outagePhase === "logon" &&
        waiter.phase !== "logon" &&
        this.hasQueuedLogonWaiter(scope.key, i + 1)
      ) {
        remaining.push(waiter);
        continue;
      }

      this.grantPermit(waiter, scope, false, isScopeCanary, now);
    }

    this.queue = remaining;
  }

  private hasQueuedLogonWaiter(scopeKey: string, startIndex: number): boolean {
    for (let i = startIndex; i < this.queue.length; i++) {
      const w = this.queue[i];
      if (w && !w.cancelled && w.scopeKey === scopeKey && w.phase === "logon") {
        return true;
      }
    }
    return false;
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

    let globalCanaryToken: number | undefined;
    if (isGlobalCanary) {
      this.globalBreaker.canaryActive = true;
      this.globalBreaker.canaryToken += 1;
      globalCanaryToken = this.globalBreaker.canaryToken;
      this.armCanaryLeaseTimer(this.globalBreaker, globalCanaryToken);
    }

    let scopeCanaryToken: number | undefined;
    if (isScopeCanary) {
      scope.breaker.canaryActive = true;
      scope.breaker.canaryToken += 1;
      scopeCanaryToken = scope.breaker.canaryToken;
      this.armCanaryLeaseTimer(scope.breaker, scopeCanaryToken);
    }

    let released = false;
    let outcomeReported = false;

    const releaseCanariesNeutral = () => {
      if (isGlobalCanary) {
        this.globalBreaker.releaseCanary(globalCanaryToken);
      }
      if (isScopeCanary) {
        scope.breaker.releaseCanary(scopeCanaryToken);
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
          if (waiter.phase === "logon" && phase === "connect") {
            return;
          }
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

  private armCanaryLeaseTimer(breaker: CircuitBreaker, token: number): void {
    if (breaker.canaryLeaseTimer) {
      clearTimeout(breaker.canaryLeaseTimer);
    }
    breaker.canaryLeaseTimer = setTimeout(() => {
      breaker.canaryLeaseTimer = undefined;
      if (breaker.state === "HALF_OPEN" && breaker.canaryActive && breaker.canaryToken === token) {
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
