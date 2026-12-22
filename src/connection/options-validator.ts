/**
 * Validates Steam CM server addresses, proxy settings, and timeouts before any network socket is opened.
 */

import { isIP } from "node:net";
import { ConnectionError } from "@/connection/error";
import type { ConnectionOptions, ProxyConfiguration, SteamCMServer } from "@/connection/types";

const HOSTNAME_REGEX =
  /^(?=.{1,253}$)(?!-)[A-Za-z0-9-]{1,63}(?<!-)(\.(?!-)[A-Za-z0-9-]{1,63}(?<!-))*$/;
const VALID_PROXY_PROTOCOLS = new Set(["http", "https", "socks5"]);

const MIN_TIMEOUT = 1_000;
const MAX_TIMEOUT = 45_000;
const MAX_IDLE_TIMEOUT = 2_147_483_647;
const MAX_HOSTNAME_LENGTH = 255;

function hasControlChars(value: string): boolean {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) {
      return true;
    }
  }
  return false;
}

function validateSteamCM(steamCM: SteamCMServer): void {
  if (!steamCM || typeof steamCM !== "object") {
    throw new ConnectionError("SteamCM host and port are required", "validator");
  }
  const { host, port } = steamCM;

  if (typeof host !== "string" || !host) {
    throw new ConnectionError("SteamCM host and port are required", "validator");
  }
  if (port === undefined || port === null) {
    throw new ConnectionError("SteamCM host and port are required", "validator");
  }
  if (typeof port !== "number" || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new ConnectionError(`SteamCM port must be 1-65535 (got ${String(port)})`, "validator");
  }
  if (hasControlChars(host)) {
    throw new ConnectionError("SteamCM hostname contains control characters", "validator");
  }
  if (isIP(host)) {
    return;
  }
  if (host.length > MAX_HOSTNAME_LENGTH) {
    throw new ConnectionError(`SteamCM hostname too long (> ${MAX_HOSTNAME_LENGTH})`, "validator");
  }
  if (!HOSTNAME_REGEX.test(host)) {
    throw new ConnectionError(
      `SteamCM host must be a valid IP address or hostname (got '${host}')`,
      "validator",
    );
  }
}

function validateProxy(proxy: ProxyConfiguration): void {
  if (!proxy || typeof proxy !== "object") {
    throw new ConnectionError("Proxy configuration must be an object", "validator");
  }
  if (typeof proxy.host !== "string" || !proxy.host) {
    throw new ConnectionError("Proxy host and port are required", "validator");
  }
  if (proxy.port === undefined || proxy.port === null) {
    throw new ConnectionError("Proxy host and port are required", "validator");
  }
  if (!VALID_PROXY_PROTOCOLS.has(proxy.protocol)) {
    throw new ConnectionError(`Unsupported proxy protocol: ${String(proxy.protocol)}`, "validator");
  }
  if (
    typeof proxy.port !== "number" ||
    !Number.isInteger(proxy.port) ||
    proxy.port < 1 ||
    proxy.port > 65535
  ) {
    throw new ConnectionError(
      `Proxy port must be 1–65535 (got ${String(proxy.port)})`,
      "validator",
    );
  }
  if (proxy.host.length > MAX_HOSTNAME_LENGTH) {
    throw new ConnectionError(`Proxy hostname too long (> ${MAX_HOSTNAME_LENGTH})`, "validator");
  }
  if (hasControlChars(proxy.host)) {
    throw new ConnectionError("Proxy hostname contains control characters", "validator");
  }
  if (!isIP(proxy.host) && !HOSTNAME_REGEX.test(proxy.host)) {
    throw new ConnectionError(
      `Proxy host must be a valid IP address or hostname (got '${proxy.host}')`,
      "validator",
    );
  }

  const hasUsername = proxy.username !== undefined;
  const hasPassword = proxy.password !== undefined;
  if (hasUsername || hasPassword) {
    if (typeof proxy.username !== "string" || proxy.username.length === 0) {
      throw new ConnectionError(
        "Proxy authentication requires a non-empty string username",
        "validator",
      );
    }
    if (hasControlChars(proxy.username)) {
      throw new ConnectionError("Proxy username contains control characters", "validator");
    }
    if ((proxy.protocol === "http" || proxy.protocol === "https") && proxy.username.includes(":")) {
      throw new ConnectionError("HTTP/HTTPS proxy username cannot contain ':'", "validator");
    }
    if (Buffer.byteLength(proxy.username, "utf8") > 255) {
      throw new ConnectionError("Proxy username exceeds 255 bytes", "validator");
    }

    if (typeof proxy.password !== "string") {
      throw new ConnectionError("Proxy password must be a string", "validator");
    }
    if (proxy.protocol === "socks5" && proxy.password.length === 0) {
      throw new ConnectionError(
        "SOCKS5 proxy authentication requires a non-empty password",
        "validator",
      );
    }
    if (hasControlChars(proxy.password)) {
      throw new ConnectionError("Proxy password contains control characters", "validator");
    }
    if (Buffer.byteLength(proxy.password, "utf8") > 255) {
      throw new ConnectionError("Proxy password exceeds 255 bytes", "validator");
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
    throw new ConnectionError(`Timeout must be ${MIN_TIMEOUT}–${MAX_TIMEOUT}ms`, "validator");
  }
}

function validateIdleTimeout(idleTimeoutMs: number): void {
  if (
    typeof idleTimeoutMs !== "number" ||
    !Number.isInteger(idleTimeoutMs) ||
    idleTimeoutMs < MIN_TIMEOUT ||
    idleTimeoutMs > MAX_IDLE_TIMEOUT
  ) {
    throw new ConnectionError(
      `idleTimeoutMs must be an integer between ${MIN_TIMEOUT} and ${MAX_IDLE_TIMEOUT}ms`,
      "validator",
    );
  }
}

/**
 * Validates connection options before any network socket is created.
 * @throws {ConnectionError} If any part of the connection options is invalid.
 */
export function validateConnectionOptions(options: ConnectionOptions): void {
  if (!options || typeof options !== "object") {
    throw new ConnectionError("Connection options are required", "validator");
  }
  validateTimeout(options.timeout);
  if (options.idleTimeoutMs !== undefined) {
    validateIdleTimeout(options.idleTimeoutMs);
  }
  validateSteamCM(options.steamCM);
  if (options.proxy !== undefined) {
    validateProxy(options.proxy);
  }
}
