/**
 * Unit tests for IPv4/IPv6 parsing, host:port formatting, and socket connect/destroy helpers.
 */

import { EventEmitter } from "node:events";
import type { Socket } from "node:net";
import type { TLSSocket } from "node:tls";
import { describe, expect, it, vi } from "vitest";
import {
  connectSocket,
  destroySocketSafely,
  formatHostPort,
  isIPv4,
  isIpLiteral,
  parseIPv6Bytes,
  waitForTlsSecureConnect,
} from "@/connection/common/socket-operations";

describe("socket-operations", () => {
  describe("IP helpers", () => {
    it("validates IPv4 literals strictly", () => {
      expect(isIPv4("127.0.0.1")).toBe(true);
      expect(isIPv4("255.255.255.0")).toBe(true);
      expect(isIPv4("256.0.0.1")).toBe(false);
      expect(isIPv4("1.2.3")).toBe(false);
      expect(isIPv4("example.com")).toBe(false);
    });

    it("parses valid IPv6 literals and rejects invalid ones", () => {
      const loopback = parseIPv6Bytes("::1");
      expect(loopback).toHaveLength(16);
      expect(loopback?.[15]).toBe(1);

      const full = parseIPv6Bytes("2001:0db8:85a3:0000:0000:8a2e:0370:7334");
      expect(full).toHaveLength(16);
      expect(full?.readUInt16BE(0)).toBe(0x2001);

      const bracketed = parseIPv6Bytes("[::ffff:192.0.2.1]");
      expect(bracketed).toHaveLength(16);
      expect(bracketed?.readUInt16BE(10)).toBe(0xffff);

      expect(parseIPv6Bytes("not-ipv6")).toBeNull();
      expect(parseIPv6Bytes("fe80::1%eth0")).toBeNull();
      expect(parseIPv6Bytes("2001::1::2")).toBeNull();
      expect(parseIPv6Bytes("2001:zzzz::1")).toBeNull();
      expect(parseIPv6Bytes("1:2:3:4:5:6:7")).toBeNull();
      expect(parseIPv6Bytes("1:2:3:4:5:6:7:8::9")).toBeNull();
      expect(parseIPv6Bytes("::192.0.2.1:1")).toBeNull();
    });

    it("detects IP literals and formats host:port with IPv6 brackets", () => {
      expect(isIpLiteral("127.0.0.1")).toBe(true);
      expect(isIpLiteral("::1")).toBe(true);
      expect(isIpLiteral("steam.example.com")).toBe(false);

      expect(formatHostPort("steam.example.com", 443)).toBe("steam.example.com:443");
      expect(formatHostPort("::1", 27017)).toBe("[::1]:27017");
      expect(formatHostPort("[::1]", 27017)).toBe("[::1]:27017");
    });
  });

  describe("destroySocketSafely", () => {
    it("is a no-op for undefined or already destroyed sockets", () => {
      expect(() => destroySocketSafely(undefined)).not.toThrow();
      const destroyedSocket = { destroyed: true, destroy: vi.fn() } as unknown as Socket;
      destroySocketSafely(destroyedSocket);
      expect(destroyedSocket.destroy).not.toHaveBeenCalled();
    });

    it("attaches a noop error listener when none exist before destroying", () => {
      const socket = new EventEmitter() as unknown as Socket;
      socket.destroy = vi.fn();

      destroySocketSafely(socket);

      expect(socket.listenerCount("error")).toBe(1);
      expect(socket.destroy).toHaveBeenCalledOnce();
    });
  });

  describe("connectSocket & waitForTlsSecureConnect", () => {
    it("resolves connectSocket when connect callback fires", async () => {
      const socket = {
        connect: vi.fn((_port: number, _host: string, cb: () => void) => cb()),
      } as unknown as Socket;

      await expect(connectSocket(socket, "127.0.0.1", 8080)).resolves.toBeUndefined();
    });

    it("handles secureConnect, error, close, and end on TLSSocket", async () => {
      const tls1 = new EventEmitter() as unknown as TLSSocket;
      const p1 = waitForTlsSecureConnect(tls1);
      tls1.emit("secureConnect");
      await expect(p1).resolves.toBe(tls1);

      const tls2 = new EventEmitter() as unknown as TLSSocket;
      const p2 = waitForTlsSecureConnect(tls2);
      tls2.emit("error", new Error("tls boom"));
      await expect(p2).rejects.toThrow("tls boom");

      const tls3 = new EventEmitter() as unknown as TLSSocket;
      const p3 = waitForTlsSecureConnect(tls3);
      tls3.emit("close", false);
      await expect(p3).rejects.toThrow("TLS socket closed before handshake completed");

      const tls4 = new EventEmitter() as unknown as TLSSocket;
      const p4 = waitForTlsSecureConnect(tls4);
      tls4.emit("close", true);
      await expect(p4).rejects.toThrow("TLS socket closed due to error during handshake");

      const tls5 = new EventEmitter() as unknown as TLSSocket;
      const p5 = waitForTlsSecureConnect(tls5);
      tls5.emit("end");
      await expect(p5).rejects.toThrow("TLS socket ended before handshake completed");
    });
  });
});
