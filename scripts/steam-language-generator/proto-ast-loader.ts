/**
 * Parses downloaded `.proto` schemas into protobufjs ASTs and compiles runtime `protoDescriptor.json` bundles.
 */

import fsSync from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import protobuf from "protobufjs";
import { findFilesRecursive, writeFileAsync } from "./common/util";

export const PROTO_ROOT = path.resolve("protos");
export const LANGUAGE_OUTPUT_ROOT = path.resolve("src/common/steam-language");
export const LANGUAGE_NAMESPACES = ["steam", "csgo", "webui"] as const;

export type LanguageNamespace = (typeof LANGUAGE_NAMESPACES)[number];

export interface LoadedNamespaceAST {
  namespace: LanguageNamespace;
  enums: protobuf.Enum[];
  types: protobuf.Type[];
  services: protobuf.Service[];
  root?: protobuf.Root;
}

const createPathResolver = (protoRoot: string): protobuf.Root["resolvePath"] => {
  const normalizedRoot = path.resolve(protoRoot);

  return (origin: string, target: string) => {
    if (path.isAbsolute(target) && fsSync.existsSync(target)) {
      return target;
    }

    const localTarget = path.resolve(path.dirname(origin), target);
    if (fsSync.existsSync(localTarget)) {
      return localTarget;
    }

    if (target.startsWith("google/protobuf")) {
      const googleTarget = path.resolve(normalizedRoot, target);
      if (fsSync.existsSync(googleTarget)) {
        return googleTarget;
      }
    }

    throw new Error(`Could not resolve ${target} from ${origin}`);
  };
};

const getTopLevelProtoFiles = async (protoPaths: string[]): Promise<string[]> => {
  const importArrays = await Promise.all(
    protoPaths.map(async (file) => {
      const dir = path.dirname(file);
      const src = await fs.readFile(file, "utf8");
      return [...src.matchAll(/^\s*import\s+(?:(?:public|weak)\s+)?"([^"]+)";/gm)]
        .map((match) => match[1])
        .filter((imp): imp is string => Boolean(imp))
        .map((imp) => path.normalize(path.join(dir, imp)));
    }),
  );

  const imported = new Set(importArrays.flat());
  return protoPaths.map((p) => path.normalize(p)).filter((file) => !imported.has(file));
};

const collectDeclarations = (
  nestedArray: protobuf.ReflectionObject[],
  buckets: {
    enums: Map<string, protobuf.Enum>;
    types: Map<string, protobuf.Type>;
    services: Map<string, protobuf.Service>;
  },
  ownerFile?: string,
): void => {
  const resolvedOwner = ownerFile ? path.resolve(ownerFile) : null;

  for (const obj of nestedArray) {
    if (obj.name === "google") {
      continue;
    }
    if (resolvedOwner && obj.filename && path.resolve(obj.filename) !== resolvedOwner) {
      continue;
    }

    if (obj instanceof protobuf.Enum) {
      if (!buckets.enums.has(obj.name)) {
        buckets.enums.set(obj.name, obj);
      }
    } else if (obj instanceof protobuf.Type) {
      if (!buckets.types.has(obj.name)) {
        buckets.types.set(obj.name, obj);
      }
    } else if (obj instanceof protobuf.Service) {
      if (!buckets.services.has(obj.name)) {
        buckets.services.set(obj.name, obj);
      }
    }
  }
};

const byName = <T extends { name: string }>(a: T, b: T): number => a.name.localeCompare(b.name);

const compareKeys = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

const sortNestedNamespaces = (
  nested: Record<string, unknown>,
  prioritizeGoogle: boolean,
): Record<string, unknown> => {
  const keys = Object.keys(nested).sort((a, b) => {
    if (prioritizeGoogle) {
      if (a === "google") {
        return -1;
      }
      if (b === "google") {
        return 1;
      }
    }
    return compareKeys(a, b);
  });

  const sorted: Record<string, unknown> = {};
  for (const key of keys) {
    sorted[key] = sortDescriptorNode(nested[key]);
  }
  return sorted;
};

const sortDescriptorNode = (node: unknown): unknown => {
  if (!node || typeof node !== "object" || Array.isArray(node)) {
    return node;
  }
  const record = node as Record<string, unknown>;
  if (!record.nested || typeof record.nested !== "object" || Array.isArray(record.nested)) {
    return record;
  }
  return {
    ...record,
    nested: sortNestedNamespaces(record.nested as Record<string, unknown>, false),
  };
};

export async function loadNamespaceAST(
  namespace: LanguageNamespace,
  protoRoot: string = PROTO_ROOT,
): Promise<LoadedNamespaceAST> {
  const nsDir = path.join(protoRoot, namespace);
  const protoFiles = (await findFilesRecursive(nsDir, "proto", ["google"])).sort();

  const buckets = {
    enums: new Map<string, protobuf.Enum>(),
    types: new Map<string, protobuf.Type>(),
    services: new Map<string, protobuf.Service>(),
  };

  if (namespace === "webui") {
    // WebUI proto files contain a few duplicate top-level definitions across independent services
    // (e.g. CMsgKeyValuePair), so each file must be parsed in its own Root.
    for (const file of protoFiles) {
      const root = new protobuf.Root();
      root.resolvePath = createPathResolver(protoRoot);
      await root.load(file, { keepCase: true });
      root.resolveAll();
      collectDeclarations(root.nestedArray, buckets, file);
    }

    return {
      namespace,
      enums: [...buckets.enums.values()].sort(byName),
      types: [...buckets.types.values()].sort(byName),
      services: [...buckets.services.values()].sort(byName),
    };
  }

  const topLevelFiles = await getTopLevelProtoFiles(protoFiles);
  const root = new protobuf.Root();
  root.resolvePath = createPathResolver(protoRoot);
  // Load synchronously so extensions and cross-file declarations resolve in deterministic order.
  root.loadSync(topLevelFiles, { keepCase: true });
  root.resolveAll();

  collectDeclarations(root.nestedArray, buckets);

  return {
    namespace,
    enums: [...buckets.enums.values()].sort(byName),
    types: [...buckets.types.values()].sort(byName),
    services: [...buckets.services.values()].sort(byName),
    root,
  };
}

export async function loadAllNamespaceASTs(
  protoRoot: string = PROTO_ROOT,
): Promise<LoadedNamespaceAST[]> {
  return Promise.all(LANGUAGE_NAMESPACES.map((ns) => loadNamespaceAST(ns, protoRoot)));
}

export async function generateProtoDescriptors(
  loaded: LoadedNamespaceAST[],
  outputRoot: string = LANGUAGE_OUTPUT_ROOT,
): Promise<void> {
  console.log(" Generating pre-compiled protobuf descriptors...");

  for (const nsAst of loaded) {
    if (!nsAst.root) {
      continue;
    }
    const json = nsAst.root.toJSON();
    // Place `google` first so protobuf.Root.fromJSON resolves extensions in O(1) instead of O(N^2),
    // and sort remaining nested entries so descriptors do not shuffle across generator runs.
    if (json.nested) {
      json.nested = sortNestedNamespaces(json.nested, true) as typeof json.nested;
    }
    const outPath = path.join(outputRoot, nsAst.namespace, "protoDescriptor.json");
    await writeFileAsync(outPath, `${JSON.stringify(json)}\n`);
    console.log(`  - Generated ${path.relative(process.cwd(), outPath)}`);
  }
}
