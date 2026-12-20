/**
 * Validates Steam CM server addresses, proxy settings, and timeouts before any network socket is opened.
 */

import { isIP } from "node:net";
import type { ConnectionOptions, ProxyConfiguration, SteamCMServer } from "./types";

const HOSTNAME_REGEX =
  /^(?=.{1,253}$)(?!-)[A-Za-z0-9-]{1,63}(?<!-)(\.(?!-)[A-Za-z0-9-]{1,63}(?<!-))*$/;
const VALID_PROXY_PROTOCOLS = new Set(["http", "https", "socks5"]);

function hasControlChars(value: string): boolean {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) {
      return true;
    }
  }
  return false;
}

const MIN_TIMEOUT = 1_000;
const MAX_TIMEOUT = 45_000;
const MAX_HOSTNAME_LENGTH = 255;

function validateSteamCM(steamCM: SteamCMServer): void {
  if (!steamCM || typeof steamCM !== "object") {
    throw new Error("SteamCM host and port are required");
  }
  const { host, port } = steamCM;

  if (!host || !port) {
    throw new Error("SteamCM host and port are required");
  }

  if (typeof port !== "number" || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`SteamCM port must be 1-65535 (got ${port})`);
  }

  if (hasControlChars(host)) {
    throw new Error("SteamCM hostname contains control characters");
  }

  if (isIP(host)) {
    return;
  }

  if (host.length > MAX_HOSTNAME_LENGTH) {
    throw new Error(`SteamCM hostname too long (> ${MAX_HOSTNAME_LENGTH})`);
  }

  if (!HOSTNAME_REGEX.test(host)) {
    throw new Error(`SteamCM host must be a valid IP address or hostname (got '${host}')`);
  }
}

function validateProxy(proxy: ProxyConfiguration): void {
  if (!proxy.host || !proxy.port) {
    throw new Error("Proxy host and port are required");
  }
  if (!VALID_PROXY_PROTOCOLS.has(proxy.protocol)) {
    throw new Error(`Unsupported proxy protocol: ${String(proxy.protocol)}`);
  }
  if (
    typeof proxy.port !== "number" ||
    !Number.isInteger(proxy.port) ||
    proxy.port < 1 ||
    proxy.port > 65535
  ) {
    throw new Error(`Proxy port must be 1–65535 (got ${proxy.port})`);
  }
  if (proxy.host.length > MAX_HOSTNAME_LENGTH) {
    throw new Error(`Proxy hostname too long (> ${MAX_HOSTNAME_LENGTH})`);
  }
  if (hasControlChars(proxy.host)) {
    throw new Error("Proxy hostname contains control characters");
  }
  if (!isIP(proxy.host) && !HOSTNAME_REGEX.test(proxy.host)) {
    throw new Error(`Proxy host must be a valid IP address or hostname (got '${proxy.host}')`);
  }
  if (proxy.username) {
    if (hasControlChars(proxy.username)) {
      throw new Error("Proxy username contains control characters");
    }
    if ((proxy.protocol === "http" || proxy.protocol === "https") && proxy.username.includes(":")) {
      throw new Error("HTTP/HTTPS proxy username cannot contain ':'");
    }
    if (Buffer.byteLength(proxy.username, "utf8") > 255) {
      throw new Error("Proxy username exceeds 255 bytes");
    }
  }
  if (proxy.password) {
    if (hasControlChars(proxy.password)) {
      throw new Error("Proxy password contains control characters");
    }
    if (Buffer.byteLength(proxy.password, "utf8") > 255) {
      throw new Error("Proxy password exceeds 255 bytes");
    }
  }
}

function validateTimeout(timeout: number): void {
  if (
    typeof timeout !== "number" ||
    !Number.isFinite(timeout) ||
    timeout < MIN_TIMEOUT ||
    timeout > MAX_TIMEOUT
  ) {
    throw new Error(`Timeout must be ${MIN_TIMEOUT}–${MAX_TIMEOUT}ms`);
  }
}

function validateIdleTimeout(idleTimeoutMs: number): void {
  if (
    typeof idleTimeoutMs !== "number" ||
    !Number.isInteger(idleTimeoutMs) ||
    idleTimeoutMs < MIN_TIMEOUT
  ) {
    throw new Error(`idleTimeoutMs must be an integer >= ${MIN_TIMEOUT}ms`);
  }
}

/**
 * Validates connection options before any network socket is created.
 * @throws {Error} If any part of the connection options is invalid.
 */
export function validateConnectionOptions(options: ConnectionOptions): void {
  if (!options || typeof options !== "object") {
    throw new Error("Connection options are required");
  }
  validateTimeout(options.timeout);
  if (options.idleTimeoutMs !== undefined) {
    validateIdleTimeout(options.idleTimeoutMs);
  }
  validateSteamCM(options.steamCM);
  if (options.proxy) {
    validateProxy(options.proxy);
  }
}

const ConnectionOptionsValidator = {
  validate: validateConnectionOptions,
};

export { ConnectionOptionsValidator };
