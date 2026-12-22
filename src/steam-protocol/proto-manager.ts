/**
 * Loads compiled protobuf descriptors and encodes/decodes Steam and CS:GO protobuf messages with 64-bit integer normalization.
 */

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { ReflectionObject } from "protobufjs";
import protobuf from "protobufjs";
import { SteamProtoError } from "./error";

type Namespaces = "steam" | "csgo";
type Proto64BitIntegerType = "int64" | "uint64" | "sint64" | "fixed64" | "sfixed64";

interface NamespaceRegistry {
  protoCache: Map<string, protobuf.Type>;
  shortNameCache: Map<string, protobuf.Type>;
}

const SHARED_NAMESPACE_CACHE = new Map<Namespaces, NamespaceRegistry>();
const IN_FLIGHT_NAMESPACE_LOADS = new Map<Namespaces, Promise<NamespaceRegistry>>();
let sharedCombinedRegistry: NamespaceRegistry | undefined;

const SHARED_HAS_64_BIT_FIELD_CACHE = new WeakMap<protobuf.Type, boolean>();
const SHARED_64_BIT_FIELDS_CACHE = new WeakMap<protobuf.Type, Map<string, protobuf.Field> | null>();

const PROTO_64_BIT_INTEGER_TYPES = new Set<Proto64BitIntegerType>([
  "int64",
  "uint64",
  "sint64",
  "fixed64",
  "sfixed64",
]);
const PROTO_UNSIGNED_64_BIT_TYPES = new Set<Proto64BitIntegerType>(["uint64", "fixed64"]);
const MIN_INT64 = -9223372036854775808n;
const MAX_INT64 = 9223372036854775807n;
const MAX_UINT64 = 0xffff_ffff_ffff_ffffn;

const KNOWN_NAMESPACES = new Set<Namespaces>(["steam", "csgo"]);

const resolveBaseDir = (): string =>
  typeof import.meta?.url === "string" ? path.dirname(fileURLToPath(import.meta.url)) : __dirname;

async function loadNamespaceDescriptorJson(ns: Namespaces): Promise<protobuf.INamespace> {
  const baseDir = resolveBaseDir();
  const distPath = path.join(baseDir, "protos", ns, "protoDescriptor.json");
  let raw: string;
  try {
    raw = await readFile(distPath, "utf8");
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code !== "ENOENT") {
      throw err;
    }
    const srcPath = path.resolve(
      baseDir,
      "..",
      "common",
      "steam-language",
      ns,
      "protoDescriptor.json",
    );
    raw = await readFile(srcPath, "utf8");
  }
  return JSON.parse(raw) as protobuf.INamespace;
}

function withGoogleFirst(descriptor: protobuf.INamespace): protobuf.INamespace {
  const nested = descriptor.nested;
  const google = nested?.google;
  if (nested && google) {
    for (const firstKey in nested) {
      if (firstKey === "google") {
        return descriptor;
      }
      break;
    }
    return {
      ...descriptor,
      nested: {
        google,
        ...nested,
      },
    };
  }
  return descriptor;
}

function clearLookupCaches(obj: unknown): void {
  if (!obj || typeof obj !== "object") {
    return;
  }
  const nsObj = obj as { _lookupCache?: Record<string, unknown>; nested?: Record<string, unknown> };
  if (nsObj._lookupCache) {
    nsObj._lookupCache = {};
  }
  if (nsObj.nested) {
    for (const child of Object.values(nsObj.nested)) {
      clearLookupCaches(child);
    }
  }
}

const MAX_ERROR_HEX_BYTES = 128;

const formatBufferPreview = (buffer: unknown): string => {
  if (!Buffer.isBuffer(buffer) && !(buffer instanceof Uint8Array)) {
    return `invalid(${typeof buffer})`;
  }
  const view = Buffer.isBuffer(buffer)
    ? buffer
    : Buffer.from(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  if (view.length <= MAX_ERROR_HEX_BYTES) {
    return view.toString("hex");
  }
  return `${view.subarray(0, MAX_ERROR_HEX_BYTES).toString("hex")}... (${view.length} bytes)`;
};

/**
 * Manages the loading, caching, encoding, and decoding of pre-compiled protobuf
 * descriptors for Steam communication using protobuf.js.
 */
export class ProtoManager {
  /**
   * Clears the process-wide cached protobuf registries (primarily for tests).
   */
  public static clearCache(): void {
    SHARED_NAMESPACE_CACHE.clear();
    IN_FLIGHT_NAMESPACE_LOADS.clear();
    sharedCombinedRegistry = undefined;
  }

  private protoCache: Map<string, protobuf.Type> = new Map();
  private shortNameCache: Map<string, protobuf.Type> = new Map();
  private loaded = false;
  private loadingPromise?: Promise<ProtoManager>;
  private readonly namespace?: Namespaces;

  /**
   * Creates a new ProtoManager instance.
   * @param namespace An optional namespace to scope which protos are loaded.
   */
  constructor(namespace?: Namespaces) {
    this.namespace = namespace;
  }

  /**
   * Checks whether the protocol buffer files have been successfully loaded.
   */
  public isLoaded(): boolean {
    return this.loaded;
  }

  /**
   * Checks whether a proto message type exists in the loaded registry without throwing.
   */
  public hasProto(protoName: string): boolean {
    if (!this.loaded || !protoName) {
      return false;
    }
    if (this.shortNameCache.has(protoName) || this.protoCache.has(protoName)) {
      return true;
    }
    const suffix = `.${protoName}`;
    for (const key of this.protoCache.keys()) {
      if (key === protoName || key.endsWith(suffix)) {
        return true;
      }
    }
    return false;
  }

  /**
   * Returns the explicit `.proto` `[default = ...]` option for a field if declared, or `undefined`.
   */
  public getExplicitFieldDefault(protoName: string, fieldName: string): unknown {
    if (!this.hasProto(protoName)) {
      return undefined;
    }
    const proto = this.getProtoType(protoName);
    const field = proto.fields?.[fieldName];
    return field?.options?.default;
  }

  /**
   * Loads and caches pre-compiled protobuf descriptors for the configured namespace(s).
   * This method must be called before any encoding or decoding operations.
   * @throws {SteamProtoError} If protos are already loaded or loading fails.
   */
  public async loadProtos(): Promise<ProtoManager> {
    if (this.loaded) {
      throw new SteamProtoError("Protos were already loaded");
    }

    if (this.loadingPromise) {
      return this.loadingPromise;
    }

    this.loadingPromise = this.performLoadProtos();
    try {
      return await this.loadingPromise;
    } finally {
      this.loadingPromise = undefined;
    }
  }

  /**
   * Verifies and encodes a payload object into a binary buffer using a specified proto definition.
   * @param protoName The fully qualified name of the message type to use for encoding.
   * @param body The JavaScript object to encode.
   * @throws {SteamProtoError} If the payload fails validation or if encoding fails.
   */
  public encodeRaw(protoName: string, body: Record<string, unknown>): Buffer {
    const proto = this.getProtoType(protoName);
    if (!this.isPlainObject(body)) {
      throw new SteamProtoError(`Validation failed for ${protoName}: payload must be an object`);
    }
    const verified = proto.verify(body);
    if (verified) {
      throw new SteamProtoError(`Validation failed: ${verified}`);
    }

    try {
      const encoded = proto.encode(body).finish();
      return Buffer.isBuffer(encoded)
        ? encoded
        : Buffer.from(encoded.buffer, encoded.byteOffset, encoded.byteLength);
    } catch (error) {
      throw new SteamProtoError(`Encoding failed for ${protoName}`, error);
    }
  }

  /**
   * Encodes a payload object using bigint-aware normalization.
   * @param protoName The fully qualified name of the message type to use for encoding.
   * @param body The JavaScript object to encode.
   * @throws {SteamProtoError} If encoding fails.
   */
  public encode(protoName: string, body: Record<string, unknown>): Buffer {
    const proto = this.getProtoType(protoName);
    if (!this.isPlainObject(body)) {
      throw new SteamProtoError(`Encoding failed for ${protoName}: payload must be an object`);
    }
    const fields64 = this.get64BitFields(proto);
    try {
      const normalizedBody =
        fields64 !== null
          ? (this.normalizeForEncode(fields64, body, new Set<object>()) as Record<string, unknown>)
          : body;
      const encoded = proto.encode(normalizedBody).finish();
      return Buffer.isBuffer(encoded)
        ? encoded
        : Buffer.from(encoded.buffer, encoded.byteOffset, encoded.byteLength);
    } catch (error) {
      if (error instanceof SteamProtoError) {
        throw error;
      }
      throw new SteamProtoError(`Encoding failed for ${protoName}`, error);
    }
  }

  /**
   * Decodes a binary buffer into a JavaScript object using a specified proto definition.
   * @param protoName The fully qualified name of the message type to use for decoding.
   * @param buffer The binary buffer to decode.
   * @throws {SteamProtoError} If decoding fails.
   */
  public decodeRaw(protoName: string, buffer: Buffer): Record<string, unknown> {
    const proto = this.getProtoType(protoName);
    if (!(buffer instanceof Uint8Array)) {
      throw new SteamProtoError(
        `Decoding failed for ${protoName}: buffer must be a Buffer or Uint8Array`,
      );
    }
    try {
      const message = proto.decode(buffer);
      return proto.toObject(message);
    } catch (error) {
      throw new SteamProtoError(
        `Decoding failed for ${protoName}, data [${formatBufferPreview(buffer)}]`,
        error,
      );
    }
  }

  /**
   * Decodes a binary buffer into a JavaScript object using bigint-aware normalization.
   * @param protoName The fully qualified name of the message type to use for decoding.
   * @param buffer The binary buffer to decode.
   * @throws {SteamProtoError} If decoding fails.
   */
  public decode(protoName: string, buffer: Buffer): Record<string, unknown> {
    const proto = this.getProtoType(protoName);
    if (!(buffer instanceof Uint8Array)) {
      throw new SteamProtoError(
        `Decoding failed for ${protoName}: buffer must be a Buffer or Uint8Array`,
      );
    }
    try {
      const message = proto.decode(buffer);
      const obj = proto.toObject(message) as Record<string, unknown>;
      const fields64 = this.get64BitFields(proto);
      if (fields64 === null) {
        return obj;
      }
      return this.normalizeForDecodeInPlace(fields64, obj) as Record<string, unknown>;
    } catch (error) {
      if (error instanceof SteamProtoError) {
        throw error;
      }
      throw new SteamProtoError(
        `Decoding failed for ${protoName}, data [${formatBufferPreview(buffer)}]`,
        error,
      );
    }
  }

  /**
   * Retrieves a list of all loaded and cached proto message type names.
   * @throws {SteamProtoError} If protos have not been loaded yet.
   */
  public getProtoNames(): string[] {
    if (!this.loaded) {
      throw new SteamProtoError("Protocol buffers not loaded. Call loadProtos() first.");
    }
    return Array.from(this.protoCache.keys());
  }

  private async performLoadProtos(): Promise<ProtoManager> {
    try {
      const namespaces: Namespaces[] = this.namespace ? [this.namespace] : ["steam", "csgo"];

      if (namespaces.length === 1) {
        const ns = namespaces[0] as Namespaces;
        const registry = await this.loadNamespaceRegistry(ns);
        this.protoCache = registry.protoCache;
        this.shortNameCache = registry.shortNameCache;
      } else {
        if (!sharedCombinedRegistry) {
          const registries = await Promise.all(
            namespaces.map((ns) => this.loadNamespaceRegistry(ns)),
          );
          const mergedProtoCache = new Map<string, protobuf.Type>();
          const mergedShortNameCache = new Map<string, protobuf.Type>();

          for (const registry of registries) {
            for (const [key, value] of registry.protoCache) {
              if (!mergedProtoCache.has(key)) {
                mergedProtoCache.set(key, value);
              }
            }
            for (const [key, value] of registry.shortNameCache) {
              if (!mergedShortNameCache.has(key)) {
                mergedShortNameCache.set(key, value);
              }
            }
          }

          sharedCombinedRegistry = {
            protoCache: mergedProtoCache,
            shortNameCache: mergedShortNameCache,
          };
        }

        this.protoCache = sharedCombinedRegistry.protoCache;
        this.shortNameCache = sharedCombinedRegistry.shortNameCache;
      }

      this.loaded = true;
      return this;
    } catch (error) {
      this.protoCache = new Map();
      this.shortNameCache = new Map();
      throw error;
    }
  }

  private async loadNamespaceRegistry(ns: Namespaces): Promise<NamespaceRegistry> {
    const cached = SHARED_NAMESPACE_CACHE.get(ns);
    if (cached) {
      return cached;
    }

    const inFlight = IN_FLIGHT_NAMESPACE_LOADS.get(ns);
    if (inFlight) {
      return inFlight;
    }

    if (!KNOWN_NAMESPACES.has(ns)) {
      throw new SteamProtoError(`Unknown proto namespace '${ns}'`);
    }

    const loadPromise = (async (): Promise<NamespaceRegistry> => {
      try {
        const descriptor = withGoogleFirst(await loadNamespaceDescriptorJson(ns));
        const root = protobuf.Root.fromJSON(descriptor);
        root.resolveAll();
        clearLookupCaches(root);

        const registry: NamespaceRegistry = {
          protoCache: new Map(),
          shortNameCache: new Map(),
        };
        this.cacheProtoNamespace(root, ns, registry);
        SHARED_NAMESPACE_CACHE.set(ns, registry);
        return registry;
      } catch (error) {
        if (error instanceof SteamProtoError) {
          throw error;
        }
        throw new SteamProtoError(`Failed loading proto namespace '${ns}'`, error);
      }
    })();

    IN_FLIGHT_NAMESPACE_LOADS.set(ns, loadPromise);
    try {
      return await loadPromise;
    } finally {
      IN_FLIGHT_NAMESPACE_LOADS.delete(ns);
    }
  }

  private getProtoType(protoName: string): protobuf.Type {
    if (!this.loaded) {
      throw new SteamProtoError("Proto types not loaded. Call loadProtos() first.");
    }

    if (!protoName) {
      throw new SteamProtoError("Proto type cannot be undefined.");
    }

    let proto = this.shortNameCache.get(protoName) ?? this.protoCache.get(protoName);
    if (!proto) {
      const suffix = `.${protoName}`;
      for (const [key, value] of this.protoCache) {
        if (key === protoName || key.endsWith(suffix)) {
          proto = value;
          this.shortNameCache.set(protoName, value);
          break;
        }
      }
    }

    if (!proto) {
      const known: string[] = [];
      for (const key of this.protoCache.keys()) {
        known.push(key);
        if (known.length >= 50) {
          break;
        }
      }
      throw new SteamProtoError(
        `Protocol buffer type ${protoName} not found — known: ${known.join(", ")}`,
      );
    }

    if (
      !proto.resolved &&
      typeof (proto as protobuf.Type & { resolveAll?: () => unknown }).resolveAll === "function"
    ) {
      proto.resolveAll();
    }
    return proto;
  }

  private cacheProtoNamespace(
    obj: ReflectionObject,
    namespace: Namespaces,
    registry: NamespaceRegistry,
    parentTypePath = "",
  ): void {
    if ("nested" in obj && obj.nested) {
      for (const [name, nested] of Object.entries(obj.nested)) {
        if (!parentTypePath && name === "google") {
          continue;
        }

        let nextParentPath = parentTypePath;
        if (nested instanceof protobuf.Type) {
          const qualifiedName = parentTypePath ? `${parentTypePath}.${name}` : name;
          nextParentPath = qualifiedName;

          const fullName = `${namespace}.${qualifiedName}`;
          if (!registry.protoCache.has(fullName)) {
            registry.protoCache.set(fullName, nested);
          }
          if (!parentTypePath && !registry.shortNameCache.has(name)) {
            registry.shortNameCache.set(name, nested);
          }
        }

        if (nested && typeof nested === "object" && "nested" in nested) {
          this.cacheProtoNamespace(
            nested as unknown as ReflectionObject,
            namespace,
            registry,
            nextParentPath,
          );
        }
      }
    }
  }

  private typeHas64BitFields(type: protobuf.Type, visiting = new Set<protobuf.Type>()): boolean {
    const cached = SHARED_HAS_64_BIT_FIELD_CACHE.get(type);
    if (cached !== undefined) {
      return cached;
    }

    if (!type.fields || visiting.has(type)) {
      return false;
    }

    visiting.add(type);
    let has64 = false;
    for (const key in type.fields) {
      const field = type.fields[key];
      if (!field) {
        continue;
      }
      if (this.is64BitIntegerField(field)) {
        has64 = true;
        break;
      }
      if (field.resolvedType instanceof protobuf.Type) {
        if (this.typeHas64BitFields(field.resolvedType, visiting)) {
          has64 = true;
          break;
        }
      }
    }
    visiting.delete(type);

    if (has64 || visiting.size === 0) {
      SHARED_HAS_64_BIT_FIELD_CACHE.set(type, has64);
    }
    return has64;
  }

  private get64BitFields(type: protobuf.Type): Map<string, protobuf.Field> | null {
    const cached = SHARED_64_BIT_FIELDS_CACHE.get(type);
    if (cached !== undefined) {
      return cached;
    }

    if (!this.typeHas64BitFields(type) || !type.fields) {
      SHARED_64_BIT_FIELDS_CACHE.set(type, null);
      return null;
    }

    const fields64 = new Map<string, protobuf.Field>();
    for (const key in type.fields) {
      const field = type.fields[key];
      if (!field) {
        continue;
      }
      if (
        this.is64BitIntegerField(field) ||
        (field.resolvedType instanceof protobuf.Type && this.typeHas64BitFields(field.resolvedType))
      ) {
        fields64.set(key, field);
      }
    }

    const result = fields64.size > 0 ? fields64 : null;
    SHARED_64_BIT_FIELDS_CACHE.set(type, result);
    return result;
  }

  private normalizeForEncode(
    fields64: Map<string, protobuf.Field>,
    input: unknown,
    active: Set<object>,
  ): unknown {
    if (this.isBinaryLike(input) || !input || typeof input !== "object") {
      return input;
    }

    if (active.has(input)) {
      throw new SteamProtoError("Circular reference detected during protobuf encoding");
    }

    active.add(input);
    try {
      const source = input as Record<string, unknown>;
      let out: Record<string, unknown> | null = null;

      for (const key in source) {
        if (!Object.hasOwn(source, key)) {
          continue;
        }
        const field = fields64.get(key);
        if (!field) {
          continue;
        }
        const value = source[key];
        if (value == null) {
          continue;
        }
        const encoded = this.encodeField(field, value, active);
        if (encoded !== value) {
          if (out === null) {
            out = { ...source };
          }
          out[key] = encoded;
        }
      }

      return out ?? source;
    } finally {
      active.delete(input);
    }
  }

  private encodeField(field: protobuf.Field, value: unknown, active: Set<object>): unknown {
    if (field.repeated && Array.isArray(value)) {
      let copy: unknown[] | null = null;
      for (let i = 0; i < value.length; i++) {
        const item = value[i];
        const encoded = this.encodeSingle(field, item, active);
        if (encoded !== item) {
          if (copy === null) {
            copy = value.slice();
          }
          copy[i] = encoded;
        }
      }
      return copy ?? value;
    }

    if (field.map && this.isPlainObject(value)) {
      let copy: Record<string, unknown> | null = null;
      for (const key in value) {
        if (!Object.hasOwn(value, key)) {
          continue;
        }
        const entry = value[key];
        const encoded = this.encodeSingle(field, entry, active);
        if (encoded !== entry) {
          if (copy === null) {
            copy = { ...value };
          }
          copy[key] = encoded;
        }
      }
      return copy ?? value;
    }

    return this.encodeSingle(field, value, active);
  }

  private encodeSingle(field: protobuf.Field, value: unknown, active: Set<object>): unknown {
    if (value == null) {
      return value;
    }

    if (field.resolvedType instanceof protobuf.Type) {
      const nestedFields64 = this.get64BitFields(field.resolvedType);
      if (nestedFields64 === null) {
        return value;
      }
      return this.normalizeForEncode(nestedFields64, value, active);
    }

    if (this.is64BitIntegerField(field) && typeof value === "bigint") {
      if (PROTO_UNSIGNED_64_BIT_TYPES.has(field.type as Proto64BitIntegerType)) {
        if (value < 0n || value > MAX_UINT64) {
          throw new SteamProtoError(`Unsigned 64-bit field '${field.name}' out of range`);
        }
      } else if (value < MIN_INT64 || value > MAX_INT64) {
        throw new SteamProtoError(`Signed 64-bit field '${field.name}' out of range`);
      }

      return {
        low: Number(value & 0xffff_ffffn),
        high: Number((value >> 32n) & 0xffff_ffffn),
      };
    }

    return value;
  }

  private normalizeForDecodeInPlace(
    fields64: Map<string, protobuf.Field>,
    input: unknown,
  ): unknown {
    if (this.isBinaryLike(input) || !input || typeof input !== "object") {
      return input;
    }

    const out = input as Record<string, unknown>;
    for (const key in out) {
      if (!Object.hasOwn(out, key)) {
        continue;
      }
      const field = fields64.get(key);
      if (!field) {
        continue;
      }
      const value = out[key];
      if (value == null) {
        continue;
      }
      out[key] = this.decodeFieldInPlace(field, value);
    }

    return out;
  }

  private decodeFieldInPlace(field: protobuf.Field, value: unknown): unknown {
    if (field.repeated && Array.isArray(value)) {
      for (let i = 0; i < value.length; i++) {
        value[i] = this.decodeSingle(field, value[i]);
      }
      return value;
    }

    if (field.map && this.isPlainObject(value)) {
      for (const key in value) {
        if (Object.hasOwn(value, key)) {
          value[key] = this.decodeSingle(field, value[key]);
        }
      }
      return value;
    }

    return this.decodeSingle(field, value);
  }

  private decodeSingle(field: protobuf.Field, value: unknown): unknown {
    if (value == null) {
      return value;
    }

    if (field.resolvedType instanceof protobuf.Type) {
      const nestedFields64 = this.get64BitFields(field.resolvedType);
      if (nestedFields64 === null) {
        return value;
      }
      return this.normalizeForDecodeInPlace(nestedFields64, value);
    }

    if (!this.is64BitIntegerField(field)) {
      return value;
    }

    if (typeof value === "object") {
      const maybeLong = value as { low?: unknown; high?: unknown; unsigned?: unknown };
      if (typeof maybeLong.low === "number" && typeof maybeLong.high === "number") {
        const low = BigInt(maybeLong.low >>> 0);
        const high = maybeLong.unsigned ? BigInt(maybeLong.high >>> 0) : BigInt(maybeLong.high | 0);
        return (high << 32n) | low;
      }
    }

    if (typeof value === "string") {
      return BigInt(value);
    }

    if (typeof value === "number") {
      if (!Number.isSafeInteger(value)) {
        throw new SteamProtoError("Unsafe 64-bit integer represented as number during decode");
      }
      return BigInt(value);
    }

    if (this.hasStringRepresentation(value)) {
      return BigInt(value.toString());
    }

    return value;
  }

  private is64BitIntegerField(field: protobuf.Field): boolean {
    return PROTO_64_BIT_INTEGER_TYPES.has(field.type as Proto64BitIntegerType);
  }

  private isPlainObject(value: unknown): value is Record<string, unknown> {
    return (
      !!value && typeof value === "object" && !Array.isArray(value) && !this.isBinaryLike(value)
    );
  }

  private isBinaryLike(value: unknown): value is Uint8Array {
    return Buffer.isBuffer(value) || value instanceof Uint8Array;
  }

  private hasStringRepresentation(value: unknown): value is { toString(): string } {
    return (
      typeof value === "object" &&
      value !== null &&
      typeof value.toString === "function" &&
      value.toString !== Object.prototype.toString
    );
  }
}
