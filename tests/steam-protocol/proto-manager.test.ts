/**
 * Unit tests for `ProtoManager` descriptor loading, caching, validation, and 64-bit integer conversion.
 */

import protobuf from "protobufjs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SteamProtoError } from "@/steam-protocol/error";
import { ProtoManager } from "@/steam-protocol/proto-manager";

describe("ProtoManager", () => {
  afterEach(() => {
    ProtoManager.clearCache();
    vi.restoreAllMocks();
  });

  it("throws when loading an unknown proto namespace", async () => {
    const manager = new ProtoManager("unknown" as never);

    await expect(manager.loadProtos()).rejects.toThrow(SteamProtoError);
    await expect(manager.loadProtos()).rejects.toMatchObject({ subsystem: "context" });
    await expect(manager.loadProtos()).rejects.toThrow("Unknown proto namespace 'unknown'");
  });

  it("wraps descriptor loading errors in SteamProtoError", async () => {
    const manager = new ProtoManager("csgo");
    vi.spyOn(protobuf.Root, "fromJSON").mockImplementation(() => {
      throw new Error("corrupt descriptor");
    });

    await expect(manager.loadProtos()).rejects.toThrow(SteamProtoError);
    await expect(manager.loadProtos()).rejects.toThrow("Failed loading proto namespace 'csgo'");
    expect(manager.isLoaded()).toBe(false);
  });

  it("supports short-name fallback lookup for proto types", () => {
    const manager = new ProtoManager("steam") as unknown as {
      loaded: boolean;
      protoCache: Map<string, unknown>;
      encode: (protoName: string, body: Record<string, unknown>) => Buffer;
    };

    const fakeType = {
      fields: {},
      verify: vi.fn().mockReturnValue(null),
      create: vi.fn((body: Record<string, unknown>) => body),
      encode: vi.fn().mockReturnValue({ finish: () => Buffer.from([1, 2, 3]) }),
    };

    manager.loaded = true;
    manager.protoCache = new Map([["steam.CMsgProtoBufHeader", fakeType]]);

    const encoded = manager.encode("CMsgProtoBufHeader", { hello: "world" });

    expect(encoded).toEqual(Buffer.from([1, 2, 3]));
  });

  it("wraps encode/decode failures with SteamProtoError", () => {
    const manager = new ProtoManager("steam") as unknown as {
      loaded: boolean;
      protoCache: Map<string, unknown>;
      encode: (protoName: string, body: Record<string, unknown>) => Buffer;
      decode: (protoName: string, buffer: Buffer) => Record<string, unknown>;
    };

    const fakeType = {
      fields: {},
      verify: vi.fn().mockReturnValue(null),
      create: vi.fn((body: Record<string, unknown>) => body),
      encode: vi.fn(() => {
        throw new Error("encode exploded");
      }),
      decode: vi.fn(() => {
        throw new Error("decode exploded");
      }),
      toObject: vi.fn(),
    };

    manager.loaded = true;
    manager.protoCache = new Map([["steam.CMsgProtoBufHeader", fakeType]]);

    expect(() => manager.encode("CMsgProtoBufHeader", { a: 1 })).toThrow(SteamProtoError);
    expect(() => manager.decode("CMsgProtoBufHeader", Buffer.from([0x01]))).toThrow(
      SteamProtoError,
    );
  });

  it("throws on encode validation failures", () => {
    const manager = new ProtoManager("steam") as unknown as {
      loaded: boolean;
      protoCache: Map<string, unknown>;
      encodeRaw: (protoName: string, body: Record<string, unknown>) => Buffer;
    };

    const fakeType = {
      verify: vi.fn().mockReturnValue("missing required field"),
      create: vi.fn(),
      encode: vi.fn(),
    };

    manager.loaded = true;
    manager.protoCache = new Map([["steam.CMsgProtoBufHeader", fakeType]]);

    expect(() => manager.encodeRaw("CMsgProtoBufHeader", { a: 1 })).toThrow("Validation failed");
  });

  it("throws when getting proto names before loading", () => {
    const manager = new ProtoManager("steam");
    expect(() => manager.getProtoNames()).toThrow(
      "Protocol buffers not loaded. Call loadProtos() first.",
    );
  });

  it("throws for missing or unknown proto types", () => {
    const manager = new ProtoManager("steam") as unknown as {
      loaded: boolean;
      protoCache: Map<string, unknown>;
      encode: (protoName: string, body: Record<string, unknown>) => Buffer;
    };

    const fakeType = {
      verify: vi.fn().mockReturnValue(null),
      create: vi.fn((body: Record<string, unknown>) => body),
      encode: vi.fn().mockReturnValue({ finish: () => Buffer.from([1]) }),
    };

    manager.loaded = true;
    manager.protoCache = new Map([["steam.CMsgProtoBufHeader", fakeType]]);

    expect(() => manager.encode("" as never, { a: 1 })).toThrow("Proto type cannot be undefined.");
    expect(() => manager.encode("UnknownProto", { a: 1 })).toThrow(
      "Protocol buffer type UnknownProto not found",
    );
  });

  it("skips top-level google namespace when caching and loads all namespaces when omitted", async () => {
    const manager = new ProtoManager() as unknown as {
      loadProtos: () => Promise<unknown>;
      loaded: boolean;
      getProtoNames: () => string[];
    };

    const fakeRoot = protobuf.parse(`
      syntax = "proto3";
      package google.protobuf;
      message Empty {}
    `).root;
    const steamRoot = protobuf.parse(`
      syntax = "proto3";
      message SteamOnly {}
    `).root;

    const fromJsonSpy = vi.spyOn(protobuf.Root, "fromJSON").mockImplementation((json) => {
      const nested = (json as { nested?: Record<string, unknown> }).nested;
      return nested?.CMsgClientLogon ? steamRoot : fakeRoot;
    });

    await manager.loadProtos();

    expect(fromJsonSpy).toHaveBeenCalledTimes(2);
    expect(manager.loaded).toBe(true);
    expect(manager.getProtoNames()).toEqual(["steam.SteamOnly"]);
  });

  it("normalizes bigint values for encode and decode", () => {
    const manager = new ProtoManager("steam") as unknown as {
      loaded: boolean;
      protoCache: Map<string, protobuf.Type>;
      encode: (protoName: string, body: Record<string, unknown>) => Buffer;
      decode: (protoName: string, buffer: Buffer) => Record<string, unknown>;
      encodeRaw: (protoName: string, body: Record<string, unknown>) => Buffer;
      decodeRaw: (protoName: string, buffer: Buffer) => Record<string, unknown>;
    };

    const root = protobuf.parse(`
      syntax = "proto3";

      message Nested {
        uint64 value = 1;
      }

      message Example {
        uint64 id = 1;
        repeated uint64 ids = 2;
        map<string, uint64> counts = 3;
        Nested nested = 4;
        repeated Nested items = 5;
        map<string, Nested> nested_map = 6;
        bytes payload = 7;
      }
    `).root;

    const exampleType = root.lookupType("Example") as protobuf.Type;
    const payload = {
      id: 1n,
      ids: [2n, 3n],
      counts: { alpha: 4n },
      nested: { value: 5n },
      items: [{ value: 6n }],
      nested_map: { bravo: { value: 7n } },
      payload: Buffer.from([0xde, 0xad, 0xbe, 0xef]),
    };

    manager.loaded = true;
    manager.protoCache = new Map([["steam.Example", exampleType]]);

    const encoded = manager.encode("Example", payload);
    const decoded = manager.decode("Example", encoded);
    const rawEncoded = manager.encodeRaw("Example", {
      ...payload,
      id: 1,
      ids: [2, 3],
      counts: { alpha: 4 },
      nested: { value: 5 },
      items: [{ value: 6 }],
      nested_map: { bravo: { value: 7 } },
    });
    const rawDecoded = manager.decodeRaw("Example", rawEncoded);

    expect(decoded).toMatchObject({
      id: 1n,
      ids: [2n, 3n],
      counts: { alpha: 4n },
      nested: { value: 5n },
      items: [{ value: 6n }],
    });
    expect(Buffer.from(decoded.payload as Uint8Array)).toEqual(
      Buffer.from([0xde, 0xad, 0xbe, 0xef]),
    );

    expect(rawDecoded.id).not.toBe(1n);
  });

  it("wraps encode failures even when payload contains bigint values", () => {
    const manager = new ProtoManager("steam") as unknown as {
      loaded: boolean;
      protoCache: Map<string, unknown>;
      encode: (protoName: string, body: Record<string, unknown>) => Buffer;
    };

    const fakeType = {
      fields: {
        id: { type: "uint64" },
      },
      verify: vi.fn().mockReturnValue(null),
      create: vi.fn((body: Record<string, unknown>) => body),
      encode: vi.fn(() => {
        throw new Error("encode exploded");
      }),
    };

    manager.loaded = true;
    manager.protoCache = new Map([["steam.CMsgProtoBufHeader", fakeType]]);

    let caughtError: unknown;
    try {
      manager.encode("CMsgProtoBufHeader", { id: 123n, access_token: "super-secret-jwt" });
    } catch (err) {
      caughtError = err;
    }
    expect(caughtError).toBeInstanceOf(SteamProtoError);
    expect((caughtError as Error).message).not.toContain("super-secret-jwt");
    expect((caughtError as Error).message).toContain("CMsgProtoBufHeader");
  });

  it("validates payload objects, Buffer inputs, bigint bounds, hasProto, and explicit proto2 defaults", async () => {
    const steamProtos = new ProtoManager("steam");
    await steamProtos.loadProtos();

    expect(steamProtos.hasProto("CMsgClientLogOnResponse")).toBe(true);
    expect(steamProtos.hasProto("NonExistentProto")).toBe(false);
    expect(steamProtos.getExplicitFieldDefault("CMsgClientLogOnResponse", "eresult")).toBe(2);
    expect(
      steamProtos.getExplicitFieldDefault("CMsgClientLogOnResponse", "cell_id"),
    ).toBeUndefined();

    expect(() => steamProtos.encode("CMsgClientLogon", "not-an-object" as never)).toThrow(
      SteamProtoError,
    );
    expect(() => steamProtos.decode("CMsgClientLogon", "not-a-buffer" as never)).toThrow(
      SteamProtoError,
    );
    expect(() => steamProtos.encode("CMsgProtoBufHeader", { steamid: -1n })).toThrow(
      "out of range",
    );
  });

  it("normalizes Long-like decoded 64-bit values into bigint", () => {
    const manager = new ProtoManager("steam") as unknown as {
      loaded: boolean;
      protoCache: Map<string, protobuf.Type>;
      decode: (protoName: string, buffer: Buffer) => Record<string, unknown>;
    };

    const root = protobuf.parse(`
      syntax = "proto3";

      message Example {
        uint64 id = 1;
      }
    `).root;

    const exampleType = root.lookupType("Example") as protobuf.Type;
    const decodedLongLike = {
      toString: () => "123",
    };

    vi.spyOn(exampleType, "decode").mockReturnValue({} as never);
    vi.spyOn(exampleType, "toObject").mockReturnValue({ id: decodedLongLike });

    manager.loaded = true;
    manager.protoCache = new Map([["steam.Example", exampleType]]);

    expect(manager.decode("Example", Buffer.from([0x01]))).toEqual({ id: 123n });
  });

  it("reuses parsed namespace registry across ProtoManager instances and concurrent loads", async () => {
    const steamRoot = protobuf.parse(`
      syntax = "proto3";
      message SharedMsg {}
    `).root;

    const fromJsonSpy = vi.spyOn(protobuf.Root, "fromJSON").mockReturnValue(steamRoot);

    const first = new ProtoManager("steam");
    const second = new ProtoManager("steam");
    await Promise.all([first.loadProtos(), second.loadProtos()]);

    const third = new ProtoManager("steam");
    await third.loadProtos();

    expect(fromJsonSpy).toHaveBeenCalledTimes(1);
    expect(first.getProtoNames()).toEqual(["steam.SharedMsg"]);
    expect(third.getProtoNames()).toEqual(["steam.SharedMsg"]);
  });

  it("reuses combined namespace registry across default ProtoManager instances and rejects circular objects", async () => {
    const first = new ProtoManager();
    const second = new ProtoManager();
    await first.loadProtos();
    await second.loadProtos();

    expect(first.getProtoNames().length).toBeGreaterThan(3000);
    expect(second.getProtoNames().length).toBe(first.getProtoNames().length);

    const circularNode: Record<string, unknown> = { id: 1n };
    const root = protobuf.parse(`
      syntax = "proto3";
      message Node {
        uint64 id = 1;
        Node child = 2;
      }
    `).root;
    const nodeType = root.lookupType("Node") as protobuf.Type;
    const mgr = new ProtoManager("steam") as unknown as {
      loaded: boolean;
      protoCache: Map<string, protobuf.Type>;
      encode: (protoName: string, body: Record<string, unknown>) => Buffer;
    };
    mgr.loaded = true;
    mgr.protoCache = new Map([["steam.Node", nodeType]]);

    circularNode.child = circularNode;
    expect(() => mgr.encode("Node", circularNode)).toThrow("Circular reference detected");
  });

  it("normalizes mocked toObject 64-bit values across repeated, map, nested, and number forms", () => {
    const manager = new ProtoManager("steam") as unknown as {
      loaded: boolean;
      protoCache: Map<string, protobuf.Type>;
      decode: (protoName: string, buffer: Buffer) => Record<string, unknown>;
    };

    const root = protobuf.parse(`
      syntax = "proto3";
      message Nested { uint64 value = 1; }
      message Example {
        uint64 id = 1;
        repeated uint64 ids = 2;
        map<string, uint64> counts = 3;
        Nested nested = 4;
        string label = 5;
      }
    `).root;

    const exampleType = root.lookupType("Example") as protobuf.Type;
    vi.spyOn(exampleType, "decode").mockReturnValue({} as never);
    vi.spyOn(exampleType, "toObject").mockReturnValue({
      id: { low: 5, high: 0, unsigned: true },
      ids: ["10", 20],
      counts: { a: { low: 1, high: 1, unsigned: false } },
      nested: { value: { low: 7, high: 0, unsigned: true } },
      label: "ok",
    });

    manager.loaded = true;
    manager.protoCache = new Map([["steam.Example", exampleType]]);

    expect(manager.decode("Example", Buffer.from([1]))).toEqual({
      id: 5n,
      ids: [10n, 20n],
      counts: { a: (1n << 32n) | 1n },
      nested: { value: 7n },
      label: "ok",
    });

    vi.spyOn(exampleType, "toObject").mockReturnValue({ id: Number.MAX_SAFE_INTEGER + 1 });
    expect(() => manager.decode("Example", Buffer.from([1]))).toThrow("Unsafe 64-bit integer");
  });

  describe("Steam Namespace real descriptors", () => {
    it("loads, caches, rejects duplicate loadProtos, and encodes/decodes steam.CMsgClientLogon", async () => {
      const steamProtos = new ProtoManager("steam");
      await steamProtos.loadProtos();
      expect(steamProtos.isLoaded()).toBe(true);

      const protoNames = steamProtos.getProtoNames();
      expect(Array.isArray(protoNames)).toBe(true);
      expect(protoNames.length).toBeGreaterThan(0);

      await expect(steamProtos.loadProtos()).rejects.toThrow("Protos were already loaded");
      expect(() => steamProtos.encode("csgo.AccountActivity", {})).toThrow(
        "Protocol buffer type csgo.AccountActivity not found",
      );

      const message = { account_name: "test" };
      expect(
        steamProtos.decode(
          "steam.CMsgClientLogon",
          steamProtos.encode("steam.CMsgClientLogon", message),
        ),
      ).toEqual(message);
      expect(
        steamProtos.decode(
          "steam.CMsgClientLogon",
          steamProtos.encodeRaw("steam.CMsgClientLogon", message),
        ),
      ).toEqual(message);
    });

    it("does not leak sensitive payload values in encode or encodeRaw error messages", async () => {
      const steamProtos = new ProtoManager("steam");
      await steamProtos.loadProtos();
      const secretToken = "SUPER_SECRET_REFRESH_TOKEN_DO_NOT_LEAK";
      const secretPassword = "SUPER_SECRET_PASSWORD_123";

      let encodeErr: unknown;
      try {
        steamProtos.encode("steam.CMsgProtoBufHeader", {
          steamid: -1n,
          password: secretPassword,
          access_token: secretToken,
        });
      } catch (err) {
        encodeErr = err;
      }

      expect(encodeErr).toBeInstanceOf(Error);
      expect((encodeErr as Error).message).not.toContain(secretToken);
      expect((encodeErr as Error).message).not.toContain(secretPassword);

      let encodeRawErr: unknown;
      try {
        steamProtos.encodeRaw("steam.CMsgProtoBufHeader", {
          steamid: "bad" as unknown as number,
          password: secretPassword,
          access_token: secretToken,
        });
      } catch (err) {
        encodeRawErr = err;
      }

      expect(encodeRawErr).toBeInstanceOf(Error);
      expect((encodeRawErr as Error).message).not.toContain(secretToken);
      expect((encodeRawErr as Error).message).not.toContain(secretPassword);
    });

    it("handles getExplicitFieldDefault for missing proto and non-defaulted fields", async () => {
      const steamProtos = new ProtoManager("steam");
      await steamProtos.loadProtos();
      expect(steamProtos.getExplicitFieldDefault("steam.DoesNotExist", "eresult")).toBeUndefined();
      expect(
        steamProtos.getExplicitFieldDefault("steam.CMsgProtoBufHeader", "steamid"),
      ).toBeUndefined();
    });
  });
});
