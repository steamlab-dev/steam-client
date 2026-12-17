/**
 * Type-safe wrapper around Node's `EventEmitter` so connection, protocol, and client events are checked at compile time.
 */

import { EventEmitter } from "node:events";

/** Raised from Node's default (10) so concurrent `waitForMessage` and session listeners do not warn while still catching leaks. */
const DEFAULT_MAX_LISTENERS = 50;

export class TypedEventEmitter<T> {
  private readonly emitter = new EventEmitter();

  constructor(maxListeners: number = DEFAULT_MAX_LISTENERS) {
    this.emitter.setMaxListeners(maxListeners);
  }

  on<K extends keyof T>(event: K, listener: T[K]): this {
    this.emitter.on(event as string | symbol, listener as (...args: unknown[]) => void);
    return this;
  }

  once<K extends keyof T>(event: K, listener: T[K]): this {
    this.emitter.once(event as string | symbol, listener as (...args: unknown[]) => void);
    return this;
  }

  off<K extends keyof T>(event: K, listener: T[K]): this {
    this.emitter.off(event as string | symbol, listener as (...args: unknown[]) => void);
    return this;
  }

  emit<K extends keyof T>(
    event: K,
    ...args: T[K] extends (...args: infer P) => unknown ? P : never
  ): boolean {
    return this.emitter.emit(event as string | symbol, ...args);
  }

  listenerCount<K extends keyof T>(event: K): number {
    return this.emitter.listenerCount(event as string | symbol);
  }

  setMaxListeners(n: number): this {
    this.emitter.setMaxListeners(n);
    return this;
  }

  getMaxListeners(): number {
    return this.emitter.getMaxListeners();
  }

  removeAllListeners<K extends keyof T>(event?: K): this {
    if (typeof event === "undefined") {
      this.emitter.removeAllListeners();
      return this;
    }

    this.emitter.removeAllListeners(event as string | symbol);
    return this;
  }
}
