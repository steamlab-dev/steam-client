import fs from "node:fs";
import { readFile } from "node:fs/promises";
import path, { dirname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import type { ReflectionObject } from "protobufjs";
import protobuf from "protobufjs";
import { findFilesRecursive, pathExists } from "@/common/utils";
import { SteamProtocolError } from "./error";

type Namespaces = "steam" | "csgo" | "webui";
type Proto64BitIntegerType = "int64" | "uint64" | "sint64" | "fixed64" | "sfixed64";

const PROTO_64_BIT_INTEGER_TYPES = new Set<Proto64BitIntegerType>([
  "int64",
  "uint64",
  "sint64",
  "fixed64",
  "sfixed64",
]);

export class SteamProtoError extends SteamProtocolError {
  constructor(messageOrCause: unknown, cause?: unknown) {
    super(messageOrCause, "context", cause);
  }
}

const GOOGLE_PROTO_DIR = "google/protobuf";
const PROTO_EXTENSION = "proto";
const MAX_ERROR_HEX_BYTES = 128;

const formatBufferPreview = (buffer: Uint8Array): string => {
  const view = Buffer.isBuffer(buffer)
    ? buffer
    : Buffer.from(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  if (view.length <= MAX_ERROR_HEX_BYTES) {
    return view.toString("hex");
  }
  return `${view.subarray(0, MAX_ERROR_HEX_BYTES).toString("hex")}... (${view.length} bytes)`;
};

/**
 * Manages the dynamic loading, caching, encoding, and decoding of .proto files
 * for Steam communication using protobuf.js.
 */
export default class ProtoManager {
  private protoCache: Map<string, protobuf.Type> = new Map();
  private shortNameCache: Map<string, protobuf.Type> = new Map();
  private readonly has64BitFieldCache = new WeakMap<protobuf.Type, boolean>();
  private loaded = false;
  private loadingPromise?: Promise<ProtoManager>;
  private readonly namespace?: Namespaces;

  /**
   * Creates a new SteamProtoManager instance.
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
   * Loads, parses, and caches all .proto files from the package's protos directory.
   * This method must be called before any encoding or decoding operations.
   * The protos directory is resolved relative to the package root automatically.
   * @throws {SteamProtoError} If protos are already loaded, path is invalid, or no .proto files are found.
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

  private async performLoadProtos(): Promise<ProtoManager> {
    try {
      const resolvedPath = await this.resolveProtoPath();

      const dir = path.join(resolvedPath, this.namespace ?? "");
      const protoFiles = await findFilesRecursive(dir, PROTO_EXTENSION, [
        path.resolve(resolvedPath, GOOGLE_PROTO_DIR),
      ]);

      if (protoFiles.length === 0) {
        throw new SteamProtoError("No .proto files found in the specified path/namespace.");
      }

      const filesByNs = this.groupProtosByNamespace(protoFiles, resolvedPath);

      for (const [ns, nsFiles] of Object.entries(filesByNs)) {
        if (!nsFiles) {
          continue;
        }
        const files = await this.getTopLevelProtoFiles(nsFiles);
        const root = new protobuf.Root();
        root.resolvePath = this.createPathResolver(resolvedPath);
        try {
          await root.load(files, { keepCase: true });
        } catch (error) {
          throw new SteamProtoError(`Failed loading proto namespace '${ns}'`, error);
        }
        root.resolveAll();
        this.cacheProtoNamespace(root);
      }

      this.loaded = true;
      return this;
    } catch (error) {
      this.protoCache.clear();
      this.shortNameCache.clear();
      throw error;
    }
  }

  /**
   * @private Resolves the proto path relative to the package root.
   */
  private async resolveProtoPath(): Promise<string> {
    // Start from the current module's directory
    let dir = dirname(fileURLToPath(import.meta.url));

    // Walk up until we find package.json or reach filesystem root
    while (dir !== "") {
      const packageJsonPath = path.resolve(dir, "package.json");
      if (await pathExists(packageJsonPath)) {
        return path.resolve(dir, "protos");
      }
      const parent = dirname(dir);
      if (parent === dir) {
        break;
      }
      dir = parent;
    }

    throw new SteamProtoError("Could not find package root. Make sure protos directory exists.");
  }

  private createPathResolver(resolvedPath: string): protobuf.Root["resolvePath"] {
    const normalizedRoot = path.resolve(resolvedPath);
    const rootPrefix = normalizedRoot.endsWith(path.sep)
      ? normalizedRoot
      : `${normalizedRoot}${path.sep}`;

    const isWithinRoot = (candidate: string): boolean => {
      const resolved = path.resolve(candidate);
      return resolved === normalizedRoot || resolved.startsWith(rootPrefix);
    };

    return (origin: string, target: string) => {
      if (path.isAbsolute(target)) {
        const resolvedTarget = path.resolve(target);
        if (isWithinRoot(resolvedTarget) && fs.existsSync(resolvedTarget)) {
          return resolvedTarget;
        }
        throw new SteamProtoError(`Could not resolve ${target} from ${origin}`);
      }

      const originDir = path.dirname(origin);
      let targetPath = path.resolve(originDir, target);
      if (isWithinRoot(targetPath) && fs.existsSync(targetPath)) {
        return targetPath;
      }

      if (target.startsWith(GOOGLE_PROTO_DIR)) {
        targetPath = path.resolve(normalizedRoot, target);
        if (isWithinRoot(targetPath) && fs.existsSync(targetPath)) {
          return targetPath;
        }
      }

      throw new SteamProtoError(`Could not resolve ${target} from ${origin}`);
    };
  }

  /**
   * Verifies and encodes a payload object into a binary buffer using a specified proto definition.
   * @param protoName The fully qualified name of the message type to use for encoding.
   * @param body The JavaScript object to encode.
   * @throws {SteamProtoError} If the payload fails validation or if encoding fails.
   */
  public encodeRaw(protoName: string, body: Record<string, unknown>): Buffer {
    const proto = this.getProtoType(protoName);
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
      throw new SteamProtoError(
        `Encoding failed for ${protoName}, data: ${this.formatValueForError(body)}`,
        error,
      );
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
    const normalizedBody = this.typeHas64BitFields(proto)
      ? (this.normalizeForEncode(proto, body, new Set<object>()) as Record<string, unknown>)
      : body;
    try {
      const encoded = proto.encode(normalizedBody).finish();
      return Buffer.isBuffer(encoded)
        ? encoded
        : Buffer.from(encoded.buffer, encoded.byteOffset, encoded.byteLength);
    } catch (error) {
      throw new SteamProtoError(
        `Encoding failed for ${protoName}, data: ${this.formatValueForError(body)}`,
        error,
      );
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
    try {
      const message = proto.decode(buffer);
      const obj = proto.toObject(message) as Record<string, unknown>;
      if (!this.typeHas64BitFields(proto)) {
        return obj;
      }
      return this.normalizeForDecodeInPlace(proto, obj) as Record<string, unknown>;
    } catch (error) {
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

  /**
   * @private Retrieves a cached protobuf.Type instance by its name.
   * @throws {SteamProtoError} If protos are not loaded or the type name is not found.
   */
  private getProtoType(protoName: string): protobuf.Type {
    if (!this.loaded) {
      throw new SteamProtoError("Proto types not loaded. Call loadProtos() first.");
    }

    if (!protoName) {
      throw new SteamProtoError("Proto type cannot be undefined.");
    }

    let proto = this.shortNameCache.get(protoName) ?? this.protoCache.get(protoName);
    // Fallback for direct cache entries without populated shortNameCache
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

  /**
   * @private Recursively traverses a loaded protobuf.Root and caches all message types.
   */
  private cacheProtoNamespace(obj: ReflectionObject, parentTypePath = ""): void {
    if ("nested" in obj && obj.nested) {
      for (const [name, nested] of Object.entries(obj.nested)) {
        let nextParentPath = parentTypePath;
        if (nested instanceof protobuf.Type) {
          const filePath = nested.filename;
          if (!filePath) {
            throw new SteamProtoError(`Error occurred while caching ${name}`);
          }

          const namespaceDirName = path.basename(path.dirname(filePath));
          if (namespaceDirName === "google" || namespaceDirName === "protobuf") {
            continue;
          }

          const qualifiedName = parentTypePath ? `${parentTypePath}.${name}` : name;
          nextParentPath = qualifiedName;

          const fullName = `${namespaceDirName}.${qualifiedName}`;
          if (!this.protoCache.has(fullName)) {
            this.protoCache.set(fullName, nested);
          }
          if (!parentTypePath && !this.shortNameCache.has(name)) {
            this.shortNameCache.set(name, nested);
          }
        }

        if (nested && typeof nested === "object" && "nested" in nested) {
          // Structural runtime check for nested namespaces / objects
          this.cacheProtoNamespace(nested as unknown as ReflectionObject, nextParentPath);
        }
      }
    }
  }

  /**
   * @private Groups a list of file paths by their top-level subdirectory relative to a base path.
   */
  private groupProtosByNamespace(
    protoFiles: string[],
    protoPath: string,
  ): Record<string, string[]> {
    const result: Record<string, string[]> = Object.create(null);
    for (const file of protoFiles) {
      const firstSubfolder = path.relative(protoPath, file).split(path.sep)[0];
      if (!firstSubfolder) {
        continue;
      }
      const existing = result[firstSubfolder];
      if (existing) {
        existing.push(file);
      } else {
        result[firstSubfolder] = [file];
      }
    }
    return result;
  }

  /**
   * @private Analyzes proto files to find which ones are not imported by any other files,
   * identifying them as top-level definitions for loading.
   */
  private async getTopLevelProtoFiles(protoPaths: string[]): Promise<string[]> {
    const importPromises = protoPaths.map(async (file) => {
      const dir = dirname(file);
      const src = await readFile(file, "utf8");
      return [...src.matchAll(/^\s*import\s+(?:(?:public|weak)\s+)?"([^"]+)";/gm)]
        .map((match) => match[1])
        .filter((imp): imp is string => Boolean(imp))
        .map((imp) => normalize(join(dir, imp)));
    });

    const importArrays = await Promise.all(importPromises);
    const imported = new Set(importArrays.flat());

    return protoPaths.map(normalize).filter((file) => !imported.has(file));
  }

  private typeHas64BitFields(type: protobuf.Type, visiting = new Set<protobuf.Type>()): boolean {
    const cached = this.has64BitFieldCache.get(type);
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

    this.has64BitFieldCache.set(type, has64);
    return has64;
  }

  private normalizeForEncode(type: protobuf.Type, input: unknown, active: Set<object>): unknown {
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
        const value = source[key];
        if (value == null || !Object.hasOwn(type.fields, key)) {
          continue;
        }
        const field = type.fields[key];
        if (!field) {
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
      if (!this.typeHas64BitFields(field.resolvedType)) {
        return value;
      }
      return this.normalizeForEncode(field.resolvedType, value, active);
    }

    if (this.is64BitIntegerField(field) && typeof value === "bigint") {
      return value.toString();
    }

    return value;
  }

  private normalizeForDecodeInPlace(type: protobuf.Type, input: unknown): unknown {
    if (this.isBinaryLike(input) || !input || typeof input !== "object") {
      return input;
    }

    const out = input as Record<string, unknown>;
    for (const key in out) {
      if (!Object.hasOwn(out, key) || !Object.hasOwn(type.fields, key)) {
        continue;
      }
      const value = out[key];
      if (value == null) {
        continue;
      }
      const field = type.fields[key];
      if (field) {
        out[key] = this.decodeFieldInPlace(field, value);
      }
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
      if (!this.typeHas64BitFields(field.resolvedType)) {
        return value;
      }
      return this.normalizeForDecodeInPlace(field.resolvedType, value);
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

  private formatValueForError(value: unknown): string {
    const seen = new WeakSet<object>();

    return (
      JSON.stringify(
        value,
        (_key, currentValue: unknown) => {
          if (typeof currentValue === "bigint") {
            return currentValue.toString();
          }

          if (Buffer.isBuffer(currentValue)) {
            return `Buffer<${formatBufferPreview(currentValue)}>`;
          }

          if (currentValue instanceof Uint8Array) {
            return `Uint8Array<${formatBufferPreview(currentValue)}>`;
          }

          if (typeof currentValue === "object" && currentValue !== null) {
            if (seen.has(currentValue)) {
              return "[Circular]";
            }
            seen.add(currentValue);
          }

          return currentValue;
        },
        2,
      ) ?? String(value)
    );
  }
}
