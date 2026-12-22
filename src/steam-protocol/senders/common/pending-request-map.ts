/**
 * Tracks in-flight request promises with bounded concurrency, timeouts, and AbortSignal cancellation.
 */

import { PendingRequestMapError } from "@/steam-protocol/error";
import type { MessengerRequestOptions } from "@/steam-protocol/senders/types";

type PendingEntry<T> = {
  resolve: (value: T) => void;
  reject: (reason?: unknown) => void;
  timeout: NodeJS.Timeout;
  abortCleanup?: () => void;
};

const DEFAULT_MAX_PENDING = 1_000;
const MAX_TIMER_DELAY_MS = 2_147_483_647;

/**
 * Generic manager for pending requests keyed by K, resolving T.
 * Automatically handles timeouts and cleanup.
 */
export class PendingRequestMap<K, T> {
  private readonly map = new Map<K, PendingEntry<T>>();
  private readonly timeout: number;
  private readonly maxPending: number;

  constructor(timeout: number, maxPending: number = DEFAULT_MAX_PENDING) {
    if (
      typeof timeout !== "number" ||
      !Number.isFinite(timeout) ||
      timeout < 10_000 ||
      timeout > 60_000
    ) {
      throw new PendingRequestMapError("Timeout must be between 10_000 and 60_000 ms");
    }
    if (!Number.isInteger(maxPending) || maxPending < 1) {
      throw new PendingRequestMapError("maxPending must be a positive integer");
    }
    this.timeout = timeout;
    this.maxPending = maxPending;
  }

  /**
   * Adds a new pending request for the given key.
   * @param key - The unique key for the request.
   * @returns A promise that resolves when the request is completed.
   */
  public add(key: K, options?: MessengerRequestOptions): Promise<T> {
    if (this.map.has(key)) {
      return Promise.reject(
        new PendingRequestMapError(`Pending request for key already exists: ${String(key)}`),
      );
    }

    if (this.map.size >= this.maxPending) {
      return Promise.reject(
        new PendingRequestMapError(`Maximum pending requests (${this.maxPending}) exceeded`),
      );
    }

    const effectiveTimeout = options?.timeoutMs ?? this.timeout;
    if (
      typeof effectiveTimeout !== "number" ||
      !Number.isFinite(effectiveTimeout) ||
      effectiveTimeout <= 0 ||
      effectiveTimeout > MAX_TIMER_DELAY_MS
    ) {
      return Promise.reject(
        new PendingRequestMapError(
          `timeoutMs must be a positive finite number <= ${MAX_TIMER_DELAY_MS}`,
        ),
      );
    }

    if (options?.signal?.aborted) {
      return Promise.reject(
        new PendingRequestMapError(
          `Request aborted for key: ${String(key)}`,
          options.signal.reason,
        ),
      );
    }

    return new Promise<T>((resolve, reject) => {
      const timeout = setTimeout(() => {
        const entry = this.map.get(key);
        if (!entry) {
          return;
        }
        this.map.delete(key);
        entry.abortCleanup?.();
        const msg = `Timeout waiting for response for key: ${String(key)} after ${effectiveTimeout}ms`;
        reject(new PendingRequestMapError(msg));
      }, effectiveTimeout);
      timeout?.unref?.();

      let abortCleanup: (() => void) | undefined;
      if (options?.signal) {
        const signal = options.signal;
        const onAbort = () => {
          this.reject(
            key,
            new PendingRequestMapError(`Request aborted for key: ${String(key)}`, signal.reason),
          );
        };
        signal.addEventListener("abort", onAbort, { once: true });
        abortCleanup = () => {
          signal.removeEventListener("abort", onAbort);
        };
      }

      this.map.set(key, { resolve, reject, timeout, abortCleanup });
    });
  }

  /**
   * Resolves the pending request for the given key with the provided value.
   * @param key - The key of the request to resolve.
   * @param value - The value to resolve the promise with.
   * @returns True if the request was found and resolved, false otherwise.
   */
  public resolve(key: K, value: T): boolean {
    const entry = this.map.get(key);
    if (!entry) {
      return false;
    }
    this.map.delete(key);
    clearTimeout(entry.timeout);
    entry.abortCleanup?.();
    entry.resolve(value);
    return true;
  }

  public reject(key: K, error: Error): boolean {
    const entry = this.map.get(key);
    if (!entry) {
      return false;
    }
    this.map.delete(key);
    clearTimeout(entry.timeout);
    entry.abortCleanup?.();
    entry.reject(error);
    return true;
  }

  public size(): number {
    return this.map.size;
  }

  public pendingKeys(): K[] {
    return [...this.map.keys()];
  }

  public cleanUp(error: Error): void {
    const entries = [...this.map.values()];
    this.map.clear();
    for (const entry of entries) {
      clearTimeout(entry.timeout);
      entry.abortCleanup?.();
      entry.reject(error);
    }
  }

  /** Rejects all pending entries and clears timers for `using` cleanup. */
  public [Symbol.dispose](): void {
    this.cleanUp(new PendingRequestMapError("PendingRequestMap disposed"));
  }
}
