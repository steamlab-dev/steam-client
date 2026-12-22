/**
 * Unit tests for `validateConnectionOptions` host, port, proxy, and timeout validation rules.
 */

import { describe, expect, it } from "vitest";
import { ConnectionError } from "@/connection/error";
import { validateConnectionOptions } from "@/connection/options-validator";
import type { ConnectionOptions, ProxyConfiguration, SteamCMServer } from "@/connection/types";

const validSteamCM: SteamCMServer = {
  host: "steam.example.com",
  port: 27017,
};

const validProxy: ProxyConfiguration = {
  host: "proxy.example.com",
  port: 1080,
  protocol: "socks5",
};

const validOptions: ConnectionOptions = {
  timeout: 2000,
  steamCM: validSteamCM,
  proxy: undefined,
};

describe("validateConnectionOptions", () => {
  describe("validate (happy paths)", () => {
    it("should not throw for valid options without proxy", () => {
      expect(() => validateConnectionOptions(validOptions)).not.toThrow();
    });

    it("should not throw for valid options with proxy", () => {
      const opts: ConnectionOptions = { ...validOptions, proxy: validProxy };
      expect(() => validateConnectionOptions(opts)).not.toThrow();
    });

    it("should allow valid IPv6 steamCM host", () => {
      const opts: ConnectionOptions = {
        ...validOptions,
        steamCM: {
          host: "2001:0db8:85a3:0000:0000:8a2e:0370:7334",
          port: 27017,
        },
      };
      expect(() => validateConnectionOptions(opts)).not.toThrow();
    });

    it("should allow HTTP-family proxy protocols (http and https)", () => {
      const httpOptions: ConnectionOptions = {
        ...validOptions,
        proxy: { ...validProxy, protocol: "http" },
      };
      const httpsOptions: ConnectionOptions = {
        ...validOptions,
        proxy: { ...validProxy, protocol: "https" },
      };

      expect(() => validateConnectionOptions(httpOptions)).not.toThrow();
      expect(() => validateConnectionOptions(httpsOptions)).not.toThrow();
    });

    it("should allow HTTP proxy with non-empty username and empty password", () => {
      const opts: ConnectionOptions = {
        ...validOptions,
        proxy: { ...validProxy, protocol: "http", username: "user", password: "" },
      };
      expect(() => validateConnectionOptions(opts)).not.toThrow();
    });
  });

  describe("timeout validation", () => {
    it("should throw ConnectionError('validator') if timeout below min or above max", () => {
      try {
        validateConnectionOptions({ ...validOptions, timeout: 500 });
        expect.unreachable();
      } catch (err) {
        expect(err).toBeInstanceOf(ConnectionError);
        expect((err as ConnectionError).subsystem).toBe("validator");
      }

      expect(() => validateConnectionOptions({ ...validOptions, timeout: 50000 })).toThrow(
        /Timeout must be/,
      );
    });
  });

  describe("steamCM validation", () => {
    it("should throw if host missing or non-string", () => {
      expect(() =>
        validateConnectionOptions({ ...validOptions, steamCM: { host: "", port: 27017 } }),
      ).toThrow(/SteamCM host and port are required/);
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          steamCM: { host: 12345 as unknown as string, port: 27017 },
        }),
      ).toThrow(/SteamCM host and port are required/);
    });

    it("should throw if port missing or out of range", () => {
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          steamCM: { host: "steam.example.com", port: undefined as unknown as number },
        }),
      ).toThrow(/SteamCM host and port are required/);
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          steamCM: { host: "steam.example.com", port: 0 },
        }),
      ).toThrow(/SteamCM port must be/);
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          steamCM: { host: "steam.example.com", port: 70000 },
        }),
      ).toThrow(/SteamCM port must be/);
    });

    it("should throw if hostname too long, has control chars, or invalid label", () => {
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          steamCM: { host: "a".repeat(256), port: 27017 },
        }),
      ).toThrow(/hostname too long/);
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          steamCM: { host: "bad\u0001host", port: 27017 },
        }),
      ).toThrow(/contains control characters/);
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          steamCM: { host: "-badlabel.example.com", port: 27017 },
        }),
      ).toThrow(/must be a valid IP address or hostname/);
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          steamCM: { host: "badlabel-.example.com", port: 27017 },
        }),
      ).toThrow(/must be a valid IP address or hostname/);
    });
  });

  describe("proxy validation", () => {
    it("should throw if host/port missing or out of range", () => {
      expect(() =>
        validateConnectionOptions({ ...validOptions, proxy: { ...validProxy, host: "" } }),
      ).toThrow(/Proxy host and port are required/);
      expect(() =>
        validateConnectionOptions({ ...validOptions, proxy: { ...validProxy, port: 0 } }),
      ).toThrow(/Proxy port must be/);
      expect(() =>
        validateConnectionOptions({ ...validOptions, proxy: { ...validProxy, port: 70000 } }),
      ).toThrow(/Proxy port must be/);
    });

    it("should throw if proxy host too long or has control characters", () => {
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          proxy: { ...validProxy, host: "a".repeat(256) },
        }),
      ).toThrow(/hostname too long/);
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          proxy: { ...validProxy, host: "bad\u0001host" },
        }),
      ).toThrow(/contains control characters/);
    });

    it("should validate proxy username and password upfront", () => {
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          proxy: { ...validProxy, username: "u".repeat(256), password: "p" },
        }),
      ).toThrow(/username exceeds/);
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          proxy: { ...validProxy, username: "u", password: "p".repeat(256) },
        }),
      ).toThrow(/password exceeds/);
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          proxy: { ...validProxy, username: "u", password: "" },
        }),
      ).toThrow(/non-empty password/);
      expect(() =>
        validateConnectionOptions({
          ...validOptions,
          proxy: { ...validProxy, protocol: "http", username: "a:b", password: "p" },
        }),
      ).toThrow(/cannot contain ':'/);
    });

    it("validates optional idleTimeoutMs including 32-bit upper bound", () => {
      expect(() =>
        validateConnectionOptions({ ...validOptions, idleTimeoutMs: 60_000 }),
      ).not.toThrow();
      expect(() => validateConnectionOptions({ ...validOptions, idleTimeoutMs: 500 })).toThrow(
        /idleTimeoutMs must be an integer between/,
      );
      expect(() => validateConnectionOptions({ ...validOptions, idleTimeoutMs: 1_500.5 })).toThrow(
        /idleTimeoutMs must be an integer between/,
      );
      expect(() =>
        validateConnectionOptions({ ...validOptions, idleTimeoutMs: 2_147_483_648 }),
      ).toThrow(/idleTimeoutMs must be an integer between/);
    });
  });
});
