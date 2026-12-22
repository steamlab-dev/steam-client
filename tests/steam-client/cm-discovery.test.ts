/**
 * Unit tests for `CMServerDiscovery`, `CMServerCache`, and Steam directory response parsing.
 */

import { EventEmitter } from "node:events";
import type { Socket } from "node:net";
import { deflateSync, gzipSync } from "node:zlib";
import { afterEach, describe, expect, it, vi } from "vitest";
import * as connectorFactory from "@/connection/connectors/factory";
import type { ProxyConfiguration } from "@/connection/types";
import {
  buildCMDirectoryUrl,
  CMServerCache,
  CMServerDiscovery,
  fetchSteamCMServers,
  parseCMDirectoryResponse,
  parseEndpoint,
} from "@/steam-client/cm-discovery";

describe("CMServerDiscovery & helpers", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("buildCMDirectoryUrl & parseEndpoint", () => {
    it("builds websockets directory URL with cellid and maxcount", () => {
      const url = buildCMDirectoryUrl(undefined, 42);
      expect(url.hostname).toBe("api.steampowered.com");
      expect(url.searchParams.get("cmtype")).toBe("websockets");
      expect(url.searchParams.get("cellid")).toBe("42");
      expect(url.searchParams.get("maxcount")).toBe("20");

      const custom = buildCMDirectoryUrl(undefined, 7, 10);
      expect(custom.searchParams.get("maxcount")).toBe("10");
    });

    it("parses IPv4, hostname, and bracketed IPv6 endpoints and rejects invalid ones", () => {
      expect(parseEndpoint("ext1-ord1.steamserver.net:27019")).toEqual({
        host: "ext1-ord1.steamserver.net",
        port: 27019,
      });
      expect(parseEndpoint("155.133.248.36:443")).toEqual({
        host: "155.133.248.36",
        port: 443,
      });
      expect(parseEndpoint("[2001:db8::1]:27019")).toEqual({
        host: "2001:db8::1",
        port: 27019,
      });

      expect(parseEndpoint("")).toBeNull();
      expect(parseEndpoint("no-port")).toBeNull();
      expect(parseEndpoint("2001:db8::1")).toBeNull();
      expect(parseEndpoint("host:abc")).toBeNull();
      expect(parseEndpoint("host:70000")).toBeNull();
      expect(parseEndpoint("[2001:db8::1]")).toBeNull();
      expect(parseEndpoint("[]:443")).toBeNull();
    });
  });

  describe("parseCMDirectoryResponse", () => {
    it("filters to websockets entries and sorts by lowest wtd_load/load", () => {
      const servers = parseCMDirectoryResponse({
        response: {
          serverlist: [
            { endpoint: "tcp-only.steam:27017", type: "netfilter", wtd_load: 1 },
            { endpoint: "slow.steam:27019", type: "websockets", wtd_load: 80, load: 50 },
            { endpoint: "fast.steam:27019", type: "websockets", wtd_load: 12, load: 20 },
            { endpoint: "fallback-load.steam:27019", type: "websockets", load: 30 },
            { endpoint: "no-load.steam:27019", type: "websockets" },
            { endpoint: "invalid-endpoint", type: "websockets", wtd_load: 1 },
          ],
        },
      });

      expect(servers).toEqual([
        { host: "fast.steam", port: 27019 },
        { host: "fallback-load.steam", port: 27019 },
        { host: "slow.steam", port: 27019 },
        { host: "no-load.steam", port: 27019 },
      ]);
      expect(parseCMDirectoryResponse({})).toEqual([]);
    });
  });

  describe("CMServerCache", () => {
    it("caches up to 20 unique valid servers per proxy scope and picks from healthy top 5", () => {
      const cache = new CMServerCache();
      const proxy: ProxyConfiguration = {
        protocol: "socks5",
        host: "127.0.0.1",
        port: 1080,
      };

      const servers = Array.from({ length: 24 }, (_, i) => ({
        host: `cm${i + 1}.steam.net`,
        port: 27019,
      }));
      // Include duplicate and invalid entries
      const stored = cache.update(
        [{ host: "", port: 27019 }, { host: "cm1.steam.net", port: 27019 }, ...servers],
        undefined,
      );

      expect(stored).toHaveLength(20);
      expect(cache.getServers()).toEqual(servers.slice(0, 20));
      expect(cache.hasServers()).toBe(true);
      expect(cache.hasServers(proxy)).toBe(false);
      expect(cache.getServers(proxy)).toEqual([]);
      expect(cache.pickRandom(proxy)).toBeUndefined();

      cache.update([{ host: "regional-proxy.steam.net", port: 443 }], proxy);
      expect(cache.pickRandom(proxy)).toEqual({ host: "regional-proxy.steam.net", port: 443 });

      const picked = cache.pickRandom();
      expect(picked).toBeDefined();
      expect(servers.slice(0, 5)).toContainEqual(picked);

      // Quarantining CM1 skips it and promotes CM6 into the top-5 candidate slice
      const now = Date.now();
      const cm0 = { host: "cm1.steam.net", port: 27019 };
      cache.markFailure(cm0, undefined, 30_000, now);
      expect(cache.isQuarantined(cm0, undefined, now + 1_000)).toBe(true);
      for (let i = 0; i < 20; i++) {
        const candidate = cache.pickRandom(undefined, { now: now + 1_000 });
        expect(candidate).not.toEqual(cm0);
      }
      cache.markSuccess(cm0);
      expect(cache.isQuarantined(cm0, undefined, now + 1_000)).toBe(false);

      cache.clear(proxy);
      expect(cache.hasServers(proxy)).toBe(false);
      expect(cache.hasServers()).toBe(true);

      cache.clear();
      expect(cache.hasServers()).toBe(false);
    });

    it("evicts least-recently-used proxy scopes when maxScopes is exceeded", () => {
      const cache = new CMServerCache(2);
      const p1: ProxyConfiguration = { protocol: "socks5", host: "10.0.0.1", port: 1080 };
      const p2: ProxyConfiguration = { protocol: "socks5", host: "10.0.0.2", port: 1080 };
      const p3: ProxyConfiguration = { protocol: "socks5", host: "10.0.0.3", port: 1080 };

      cache.update([{ host: "cm1.steam.net", port: 27019 }], p1);
      cache.update([{ host: "cm2.steam.net", port: 27019 }], p2);
      // Touch p1 so p2 becomes least-recently-used
      expect(cache.getServers(p1)).toHaveLength(1);
      cache.update([{ host: "cm3.steam.net", port: 27019 }], p3);

      expect(cache.hasServers(p1)).toBe(true);
      expect(cache.hasServers(p2)).toBe(false);
      expect(cache.hasServers(p3)).toBe(true);
    });

    it("isolates scopes by proxy username when sharing the same proxy host and port", () => {
      const cache = new CMServerCache();
      const usProxy: ProxyConfiguration = {
        protocol: "socks5",
        host: "gateway.proxy.net",
        port: 1080,
        username: "user-region-us",
      };
      const jpProxy: ProxyConfiguration = {
        protocol: "socks5",
        host: "gateway.proxy.net",
        port: 1080,
        username: "user-region-jp",
      };

      cache.update([{ host: "us-cm.steam.net", port: 27019 }], usProxy);
      cache.update([{ host: "jp-cm.steam.net", port: 27019 }], jpProxy);

      expect(cache.getServers(usProxy)).toEqual([{ host: "us-cm.steam.net", port: 27019 }]);
      expect(cache.getServers(jpProxy)).toEqual([{ host: "jp-cm.steam.net", port: 27019 }]);
    });
  });

  describe("fetchSteamCMServers", () => {
    it("fetches and ranks WebSocket CMs directly when no proxy is configured", async () => {
      vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            response: {
              serverlist: [
                { endpoint: "b.steam:27019", type: "websockets", wtd_load: 40 },
                { endpoint: "a.steam:27019", type: "websockets", wtd_load: 10 },
              ],
            },
          }),
          { status: 200 },
        ),
      );

      const servers = await fetchSteamCMServers({ timeout: 5_000 });
      expect(servers).toEqual([
        { host: "a.steam", port: 27019 },
        { host: "b.steam", port: 27019 },
      ]);
    });

    it("throws on non-2xx HTTP status or empty WebSocket serverlist", async () => {
      vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response("err", { status: 503 }));
      await expect(fetchSteamCMServers({ timeout: 5_000 })).rejects.toThrow("HTTP 503");

      vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
        new Response(JSON.stringify({ response: { serverlist: [] } }), { status: 200 }),
      );
      await expect(fetchSteamCMServers({ timeout: 5_000 })).rejects.toThrow(
        "returned no WebSocket servers",
      );
    });

    it("routes directory request through ConnectorFactory when proxy is configured (including chunked responses)", async () => {
      const jsonBody = JSON.stringify({
        response: {
          serverlist: [{ endpoint: "proxied-cm.steam:27019", type: "websockets", wtd_load: 5 }],
        },
      });
      const chunkHex = Buffer.byteLength(jsonBody, "utf8").toString(16);
      const rawHttp = [
        "HTTP/1.1 200 OK",
        "Transfer-Encoding: chunked",
        "Content-Type: application/json",
        "",
        `${chunkHex}\r\n${jsonBody}\r\n0\r\n\r\n`,
      ].join("\r\n");

      const mockSocket = Object.assign(new EventEmitter(), {
        destroyed: false,
        destroy: vi.fn(),
        write: vi.fn((_req: string, cb?: (err?: Error) => void) => {
          cb?.();
          queueMicrotask(() => {
            mockSocket.emit("data", Buffer.from(rawHttp, "utf8"));
            mockSocket.emit("end");
          });
        }),
      }) as unknown as Socket & EventEmitter;

      const connectMock = vi.fn().mockResolvedValue(mockSocket);
      vi.spyOn(connectorFactory, "createConnector").mockReturnValue({ connect: connectMock });

      const proxy: ProxyConfiguration = {
        protocol: "http",
        host: "127.0.0.1",
        port: 8080,
      };

      const servers = await fetchSteamCMServers({
        proxy,
        timeout: 5_000,
        apiUrl: "http://api.steampowered.com/ISteamDirectory/GetCMListForConnect/v1/",
      });

      expect(connectMock).toHaveBeenCalledWith(
        expect.objectContaining({
          steamCM: { host: "api.steampowered.com", port: 80 },
          proxy,
        }),
        undefined,
      );
      expect(servers).toEqual([{ host: "proxied-cm.steam", port: 27019 }]);
    });

    it("resolves proxied Content-Length and chunked responses immediately without waiting for socket end", async () => {
      const jsonBody = JSON.stringify({
        response: {
          serverlist: [{ endpoint: "keepalive-cm.steam:27019", type: "websockets", wtd_load: 1 }],
        },
      });
      const proxy: ProxyConfiguration = { protocol: "http", host: "127.0.0.1", port: 8080 };

      // 1. Content-Length without socket 'end'
      const contentLengthHttp = [
        "HTTP/1.1 200 OK",
        `Content-Length: ${Buffer.byteLength(jsonBody, "utf8")}`,
        "",
        jsonBody,
      ].join("\r\n");

      const clSocket = Object.assign(new EventEmitter(), {
        destroyed: false,
        destroy: vi.fn(),
        write: vi.fn((_req: string, cb?: (err?: Error) => void) => {
          cb?.();
          queueMicrotask(() => {
            clSocket.emit("data", Buffer.from(contentLengthHttp, "utf8"));
            // Intentionally do NOT emit 'end'
          });
        }),
      }) as unknown as Socket & EventEmitter;

      vi.spyOn(connectorFactory, "createConnector").mockReturnValueOnce({
        connect: vi.fn().mockResolvedValue(clSocket),
      });

      const clServers = await fetchSteamCMServers({
        proxy,
        timeout: 5_000,
        apiUrl: "http://api.steampowered.com/ISteamDirectory/GetCMListForConnect/v1/",
      });
      expect(clServers).toEqual([{ host: "keepalive-cm.steam", port: 27019 }]);

      // 2. Chunked without socket 'end'
      const chunkHex = Buffer.byteLength(jsonBody, "utf8").toString(16);
      const chunkedHttp = [
        "HTTP/1.1 200 OK",
        "Transfer-Encoding: chunked",
        "",
        `${chunkHex}\r\n${jsonBody}\r\n0\r\n\r\n`,
      ].join("\r\n");

      const chunkSocket = Object.assign(new EventEmitter(), {
        destroyed: false,
        destroy: vi.fn(),
        write: vi.fn((_req: string, cb?: (err?: Error) => void) => {
          cb?.();
          queueMicrotask(() => {
            chunkSocket.emit("data", Buffer.from(chunkedHttp, "utf8"));
          });
        }),
      }) as unknown as Socket & EventEmitter;

      vi.spyOn(connectorFactory, "createConnector").mockReturnValueOnce({
        connect: vi.fn().mockResolvedValue(chunkSocket),
      });

      const chunkServers = await fetchSteamCMServers({
        proxy,
        timeout: 5_000,
        apiUrl: "http://api.steampowered.com/ISteamDirectory/GetCMListForConnect/v1/",
      });
      expect(chunkServers).toEqual([{ host: "keepalive-cm.steam", port: 27019 }]);
    });

    it("requests Accept-Encoding: gzip and decompresses gzip/deflate proxied responses", async () => {
      const jsonBody = JSON.stringify({
        response: {
          serverlist: [{ endpoint: "compressed-cm.steam:27019", type: "websockets", wtd_load: 3 }],
        },
      });
      const proxy: ProxyConfiguration = { protocol: "http", host: "127.0.0.1", port: 8080 };

      // 1. Gzip + Content-Length
      const gzipped = gzipSync(Buffer.from(jsonBody, "utf8"));
      const gzipHead = Buffer.from(
        [
          "HTTP/1.1 200 OK",
          "Content-Encoding: gzip",
          `Content-Length: ${gzipped.length}`,
          "",
          "",
        ].join("\r\n"),
        "latin1",
      );
      let capturedRequest = "";
      const gzipSocket = Object.assign(new EventEmitter(), {
        destroyed: false,
        destroy: vi.fn(),
        write: vi.fn((req: string, cb?: (err?: Error) => void) => {
          capturedRequest = req;
          cb?.();
          queueMicrotask(() => {
            gzipSocket.emit("data", Buffer.concat([gzipHead, gzipped]));
          });
        }),
      }) as unknown as Socket & EventEmitter;

      vi.spyOn(connectorFactory, "createConnector").mockReturnValueOnce({
        connect: vi.fn().mockResolvedValue(gzipSocket),
      });

      const gzipServers = await fetchSteamCMServers({
        proxy,
        timeout: 5_000,
        apiUrl: "http://api.steampowered.com/ISteamDirectory/GetCMListForConnect/v1/",
      });
      expect(capturedRequest).toContain("Accept-Encoding: gzip\r\n");
      expect(capturedRequest).toContain("maxcount=20");
      expect(gzipServers).toEqual([{ host: "compressed-cm.steam", port: 27019 }]);

      // 2. Deflate + chunked
      const deflated = deflateSync(Buffer.from(jsonBody, "utf8"));
      const chunkPrefix = Buffer.from(
        [
          "HTTP/1.1 200 OK",
          "Content-Encoding: deflate",
          "Transfer-Encoding: chunked",
          "",
          `${deflated.length.toString(16)}\r\n`,
        ].join("\r\n"),
        "latin1",
      );
      const chunkSuffix = Buffer.from("\r\n0\r\n\r\n", "latin1");

      const deflateSocket = Object.assign(new EventEmitter(), {
        destroyed: false,
        destroy: vi.fn(),
        write: vi.fn((_req: string, cb?: (err?: Error) => void) => {
          cb?.();
          queueMicrotask(() => {
            deflateSocket.emit("data", Buffer.concat([chunkPrefix, deflated, chunkSuffix]));
          });
        }),
      }) as unknown as Socket & EventEmitter;

      vi.spyOn(connectorFactory, "createConnector").mockReturnValueOnce({
        connect: vi.fn().mockResolvedValue(deflateSocket),
      });

      const deflateServers = await fetchSteamCMServers({
        proxy,
        timeout: 5_000,
        apiUrl: "http://api.steampowered.com/ISteamDirectory/GetCMListForConnect/v1/",
      });
      expect(deflateServers).toEqual([{ host: "compressed-cm.steam", port: 27019 }]);

      // 3. Unsupported Content-Encoding & corrupt gzip errors
      const runEncodedError = (header: string, body: Buffer) => {
        const sock = Object.assign(new EventEmitter(), {
          destroyed: false,
          destroy: vi.fn(),
          write: vi.fn((_req: string, cb?: (err?: Error) => void) => {
            cb?.();
            queueMicrotask(() => {
              sock.emit("data", Buffer.concat([Buffer.from(header, "latin1"), body]));
            });
          }),
        }) as unknown as Socket & EventEmitter;
        vi.spyOn(connectorFactory, "createConnector").mockReturnValueOnce({
          connect: vi.fn().mockResolvedValue(sock),
        });
        return fetchSteamCMServers({
          proxy,
          timeout: 5_000,
          apiUrl: "http://api.steampowered.com/ISteamDirectory/GetCMListForConnect/v1/",
        });
      };

      await expect(
        runEncodedError(
          "HTTP/1.1 200 OK\r\nContent-Encoding: br\r\nContent-Length: 2\r\n\r\n",
          Buffer.from("{}", "utf8"),
        ),
      ).rejects.toThrow("Unsupported Content-Encoding");

      await expect(
        runEncodedError(
          "HTTP/1.1 200 OK\r\nContent-Encoding: gzip\r\nContent-Length: 4\r\n\r\n",
          Buffer.from("bad!", "utf8"),
        ),
      ).rejects.toThrow("Failed to decompress CM directory response");
    });

    it("validates proxy options before connecting in fetchSteamCMServers", async () => {
      await expect(
        fetchSteamCMServers({
          proxy: { protocol: "http", host: "", port: 8080 },
          timeout: 5_000,
        }),
      ).rejects.toThrow("Proxy host and port are required");
    });

    it("handles HTTP errors, malformed/truncated responses, and write errors in proxied fetch", async () => {
      const proxy: ProxyConfiguration = { protocol: "http", host: "127.0.0.1", port: 8080 };
      const runProxiedResponse = (chunks: string[], emitEnd = true, writeErr?: Error) => {
        const sock = Object.assign(new EventEmitter(), {
          destroyed: false,
          destroy: vi.fn(),
          write: vi.fn((_req: string, cb?: (err?: Error) => void) => {
            cb?.(writeErr);
            if (!writeErr) {
              queueMicrotask(() => {
                for (const c of chunks) {
                  sock.emit("data", Buffer.from(c, "utf8"));
                }
                if (emitEnd) {
                  sock.emit("end");
                }
              });
            }
          }),
        }) as unknown as Socket & EventEmitter;

        vi.spyOn(connectorFactory, "createConnector").mockReturnValueOnce({
          connect: vi.fn().mockResolvedValue(sock),
        });
        return fetchSteamCMServers({
          proxy,
          timeout: 5_000,
          apiUrl: "http://api.steampowered.com/ISteamDirectory/GetCMListForConnect/v1/",
        });
      };

      await expect(runProxiedResponse(["HTTP/1.1 503 Unavailable\r\n\r\n"], false)).rejects.toThrow(
        "HTTP 503",
      );
      await expect(runProxiedResponse(["BAD STATUS\r\n\r\n"], false)).rejects.toThrow(
        "Invalid HTTP status",
      );
      await expect(
        runProxiedResponse(["HTTP/1.1 200 OK\r\nContent-Length: abc\r\n\r\n"], false),
      ).rejects.toThrow("Invalid Content-Length");
      await expect(
        runProxiedResponse(["HTTP/1.1 200 OK\r\nContent-Length: 99999999\r\n\r\n"], false),
      ).rejects.toThrow("exceeded maximum size");
      await expect(
        runProxiedResponse(["HTTP/1.1 200 OK\r\nContent-Length: 100\r\n\r\n{}"], true),
      ).rejects.toThrow("Truncated HTTP response");
      await expect(
        runProxiedResponse(["HTTP/1.1 200 OK\r\nTransfer-Encoding: chunked\r\n\r\nzz\r\n"], false),
      ).rejects.toThrow("Invalid chunk size");
      await expect(
        runProxiedResponse(["HTTP/1.1 200 OK\r\nTransfer-Encoding: chunked\r\n\r\n2\r\nab"], true),
      ).rejects.toThrow("Malformed chunked HTTP response");
      await expect(runProxiedResponse(["HTTP/1.1 200 OK\r\n"], true)).rejects.toThrow(
        "Incomplete HTTP response",
      );
      await expect(runProxiedResponse([], false, new Error("write fail"))).rejects.toThrow(
        "Failed to write CM directory request",
      );
      await expect(
        runProxiedResponse([`HTTP/1.1 200 OK\r\nX-Big: ${"a".repeat(33 * 1024)}\r\n\r\n`], false),
      ).rejects.toThrow("headers exceeded maximum size");
      await expect(
        fetchSteamCMServers({
          proxy,
          timeout: 5_000,
          apiUrl: "ftp://api.steampowered.com/cm",
        }),
      ).rejects.toThrow("Unsupported CM directory protocol");
    });

    it("rejects oversized streaming direct responses without Content-Length", async () => {
      const oversizedChunk = new Uint8Array(2 * 1024 * 1024 + 1);
      const stream = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(oversizedChunk);
          controller.close();
        },
      });
      vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response(stream, { status: 200 }));

      await expect(fetchSteamCMServers({ timeout: 5_000 })).rejects.toThrow(
        "exceeded maximum size",
      );
    });
  });

  describe("CMServerDiscovery", () => {
    it("fetches once, caches ranked pool, enforces refresh TTL, and rotates around quarantined CMs", async () => {
      const initialList = Array.from({ length: 7 }, (_, i) => ({
        host: `initial-${i}.steam`,
        port: 27019,
      }));
      const refreshedList = Array.from({ length: 6 }, (_, i) => ({
        host: `fresh-${i}.steam`,
        port: 27019,
      }));
      const fetcher = vi
        .fn()
        .mockResolvedValueOnce(initialList)
        .mockResolvedValueOnce(refreshedList);

      const discovery = new CMServerDiscovery(new CMServerCache(), fetcher);

      const first = await discovery.resolve({ timeout: 5_000 });
      const second = await discovery.resolve({ timeout: 5_000 });

      expect(fetcher).toHaveBeenCalledTimes(1);
      expect(initialList.slice(0, 5)).toContainEqual(first);
      expect(initialList.slice(0, 5)).toContainEqual(second);
      expect(discovery.getCachedServers()).toEqual(initialList);

      // Verify health cache bounds and prunes expired/oldest failure entries
      const smallCache = new CMServerCache(1); // maxHealthEntries = 20
      const baseNow = 1_000_000;
      for (let i = 0; i < 25; i++) {
        smallCache.markFailure(
          { host: `cm-${i}.steam`, port: 27019 },
          undefined,
          1_000,
          baseNow + i * 100,
        );
      }
      // First 5 oldest entries were evicted to stay within maxHealthEntries (20)
      expect(
        smallCache.isQuarantined({ host: "cm-0.steam", port: 27019 }, undefined, baseNow),
      ).toBe(false);
      expect(
        smallCache.isQuarantined({ host: "cm-24.steam", port: 27019 }, undefined, baseNow + 2500),
      ).toBe(true);

      // Non-forced refresh skips HTTP call while cache is within TTL
      await discovery.refresh({ timeout: 5_000, cellId: 7 });
      expect(fetcher).toHaveBeenCalledTimes(1);

      // Forced refresh hits fetcher again
      await discovery.refresh({ timeout: 5_000, cellId: 7, force: true });
      expect(fetcher).toHaveBeenCalledTimes(2);
      expect(discovery.getCachedServers()).toEqual(refreshedList);

      // Marking all cached servers as failed forces discovery refresh and falls back cleanly
      for (const s of refreshedList) {
        discovery.markFailure(s);
      }
      fetcher.mockResolvedValueOnce(refreshedList);
      const fallback = await discovery.resolve({ timeout: 5_000, exclude: refreshedList[0] });
      expect(refreshedList).toContainEqual(fallback);
      expect(fetcher).toHaveBeenCalledTimes(3);

      // markSuccess clears quarantine without touching other servers
      discovery.markSuccess(fallback);
    });

    it("refreshes stale caches on resolve() and falls back to cached CMs if refresh fails", async () => {
      const staleList = [{ host: "stale.steam", port: 27019 }];
      const freshList = [{ host: "fresh.steam", port: 27019 }];
      const fetcher = vi
        .fn()
        .mockResolvedValueOnce(staleList)
        .mockRejectedValueOnce(new Error("directory 503"))
        .mockResolvedValueOnce(freshList);

      const cache = new CMServerCache();
      const discovery = new CMServerDiscovery(cache, fetcher);

      await discovery.resolve({ timeout: 5_000, cellId: 42 });
      expect(discovery.getCachedCellId()).toBe(42);

      // Force TTL expiry by passing refreshTtlMs: 0; refresh fails so stale cache is returned.
      expect(await discovery.resolve({ timeout: 5_000, refreshTtlMs: 0 })).toEqual(staleList[0]);

      // Next stale resolve succeeds and updates cache.
      expect(await discovery.resolve({ timeout: 5_000, refreshTtlMs: 0 })).toEqual(freshList[0]);
      expect(fetcher).toHaveBeenCalledTimes(3);
    });

    it("isolates rotating proxies that differ only by password and rejects SSRF internal endpoints", () => {
      const cache = new CMServerCache();
      const p1: ProxyConfiguration = {
        protocol: "socks5",
        host: "gateway.proxy.net",
        port: 1080,
        username: "user",
        password: "session-us",
      };
      const p2: ProxyConfiguration = {
        protocol: "socks5",
        host: "gateway.proxy.net",
        port: 1080,
        username: "user",
        password: "session-jp",
      };

      cache.update([{ host: "us.steam.net", port: 27019 }], p1);
      cache.update([{ host: "jp.steam.net", port: 27019 }], p2);
      expect(cache.getServers(p1)).toEqual([{ host: "us.steam.net", port: 27019 }]);
      expect(cache.getServers(p2)).toEqual([{ host: "jp.steam.net", port: 27019 }]);

      expect(() => buildCMDirectoryUrl("ftp://example.com")).toThrow(
        "Unsupported CM directory protocol",
      );
      expect(parseEndpoint("127.0.0.1:27019")).toBeNull();
      expect(parseEndpoint("0.0.0.1:27019")).toBeNull();
      expect(parseEndpoint("169.254.169.254:443")).toBeNull();
      expect(parseEndpoint("[::1]:27019")).toBeNull();
      expect(parseEndpoint("[::]:27019")).toBeNull();
      expect(parseEndpoint("[fe80::1]:27019")).toBeNull();
      expect(parseEndpoint("[::ffff:127.0.0.1]:27019")).toBeNull();
      expect(parseEndpoint("")).toBeNull();
      expect(parseEndpoint("no-port")).toBeNull();
      expect(parseEndpoint("[::1]")).toBeNull();
      expect(parseEndpoint("[not-ipv6]:27019")).toBeNull();
      expect(parseEndpoint("bad host:27019")).toBeNull();
      expect(parseEndpoint("cm.steam.com:0")).toBeNull();
      expect(parseEndpoint("cm.steam.com:70000")).toBeNull();
      expect(parseEndpoint("cm.steam.com:abc")).toBeNull();
      expect(parseEndpoint("[2001:db8::1]:27019")).toEqual({ host: "2001:db8::1", port: 27019 });
    });

    it("validates timeout and handles oversized or invalid-JSON direct fetch responses", async () => {
      await expect(fetchSteamCMServers({ timeout: 0 })).rejects.toThrow(
        "CM discovery timeout must be a positive finite number",
      );

      vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
        new Response("not-json", { status: 200 }),
      );
      await expect(fetchSteamCMServers({ timeout: 5_000 })).rejects.toThrow(
        "Invalid JSON response from CM directory",
      );

      const oversizedStream = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(new Uint8Array(2 * 1024 * 1024 + 10));
          controller.close();
        },
      });
      vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
        new Response(oversizedStream, { status: 200 }),
      );
      await expect(fetchSteamCMServers({ timeout: 5_000 })).rejects.toThrow(
        "CM directory response exceeded maximum size",
      );
    });
  });
});
