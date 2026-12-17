/**
 * Emits TypeScript enums, protobuf message interfaces, and service contracts into `src/common/steam-language/`.
 */

import path from "node:path";
import protobuf from "protobufjs";
import { writeFileAsync } from "./common/util";
import {
  LANGUAGE_OUTPUT_ROOT,
  type LanguageNamespace,
  type LoadedNamespaceAST,
} from "./proto-ast-loader";

const GENERATED_HEADER = "/**\n * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!\n */";

const PROTO_SCALAR_TO_TS: Record<string, string> = {
  float: "number",
  double: "number",
  int32: "number",
  uint32: "number",
  sint32: "number",
  fixed32: "number",
  sfixed32: "number",
  int64: "bigint",
  uint64: "bigint",
  sint64: "bigint",
  fixed64: "bigint",
  sfixed64: "bigint",
  bool: "boolean",
  string: "string",
  bytes: "Buffer",
};

const PROTO_MAP_KEY_TO_TS: Record<string, string> = {
  int32: "number",
  uint32: "number",
  sint32: "number",
  fixed32: "number",
  sfixed32: "number",
  int64: "string",
  uint64: "string",
  sint64: "string",
  fixed64: "string",
  sfixed64: "string",
  bool: "string",
  string: "string",
};

const capitalize = (value: string): string =>
  value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : "";

const emitEnumDeclaration = (enumObj: protobuf.Enum, indent = ""): string[] => {
  const lines: string[] = [];
  if (enumObj.comment) {
    lines.push(`${indent}/** ${enumObj.comment.replace(/\*\//g, "* /")} */`);
  }
  lines.push(`${indent}export const ${enumObj.name} = {`);
  for (const [key, value] of Object.entries(enumObj.values)) {
    lines.push(`${indent}  ${key}: ${value},`);
  }
  lines.push(`${indent}} as const;`, "");
  lines.push(
    `${indent}export type ${enumObj.name} = (typeof ${enumObj.name})[keyof typeof ${enumObj.name}];`,
  );
  return lines;
};

const resolveFieldTsType = (
  field: protobuf.Field,
  topLevelEnumNames: Set<string>,
): { tsType: string; usesTopLevelEnum: boolean } => {
  let usesTopLevelEnum = false;

  const resolveValueType = (): string => {
    if (field.resolvedType) {
      const cleanName = field.resolvedType.fullName.replace(/^\./, "");
      if (field.resolvedType instanceof protobuf.Enum && !cleanName.includes(".")) {
        if (topLevelEnumNames.has(cleanName)) {
          usesTopLevelEnum = true;
          return `Enums.${cleanName}`;
        }
      }
      return cleanName;
    }

    return PROTO_SCALAR_TO_TS[field.type] ?? field.type.replace(/^\./, "");
  };

  const valueType = resolveValueType();

  if (field instanceof protobuf.MapField) {
    const keyType = PROTO_MAP_KEY_TO_TS[field.keyType] ?? "string";
    return { tsType: `Record<${keyType}, ${valueType}>`, usesTopLevelEnum };
  }

  if (field.repeated) {
    return { tsType: `${valueType}[]`, usesTopLevelEnum };
  }

  return { tsType: valueType, usesTopLevelEnum };
};

const emitTypeDeclaration = (
  typeObj: protobuf.Type,
  topLevelEnumNames: Set<string>,
  indent = "",
): { lines: string[]; usesEnums: boolean } => {
  const lines: string[] = [];
  let usesEnums = false;

  if (typeObj.comment) {
    lines.push(`${indent}/** ${typeObj.comment.replace(/\*\//g, "* /")} */`);
  }

  if (typeObj.fieldsArray.length === 0) {
    lines.push(`${indent}export type ${typeObj.name} = Record<string, never>;`);
  } else {
    lines.push(`${indent}export interface ${typeObj.name} {`);
    for (const field of typeObj.fieldsArray) {
      const comments: string[] = [];
      if (field.comment) {
        comments.push(field.comment.replace(/\*\//g, "* /"));
      }
      if (field.partOf) {
        comments.push(`oneof ${field.partOf.name}`);
      }
      if (comments.length > 0) {
        lines.push(`${indent}  /** ${comments.join(" | ")} */`);
      }

      const { tsType, usesTopLevelEnum } = resolveFieldTsType(field, topLevelEnumNames);
      if (usesTopLevelEnum) {
        usesEnums = true;
      }
      const optionalFlag = field.required ? "" : "?";
      lines.push(`${indent}  ${field.name}${optionalFlag}: ${tsType};`);
    }
    lines.push(`${indent}}`);
  }

  const nestedEnums = typeObj.nestedArray.filter(
    (obj): obj is protobuf.Enum => obj instanceof protobuf.Enum,
  );
  const nestedTypes = typeObj.nestedArray.filter(
    (obj): obj is protobuf.Type => obj instanceof protobuf.Type,
  );

  if (nestedEnums.length > 0 || nestedTypes.length > 0) {
    lines.push("", `${indent}export namespace ${typeObj.name} {`);
    for (const nestedEnum of nestedEnums) {
      lines.push(...emitEnumDeclaration(nestedEnum, `${indent}  `), "");
    }
    for (const nestedType of nestedTypes) {
      const nestedResult = emitTypeDeclaration(nestedType, topLevelEnumNames, `${indent}  `);
      if (nestedResult.usesEnums) {
        usesEnums = true;
      }
      lines.push(...nestedResult.lines, "");
    }
    lines.push(`${indent}}`);
  }

  return { lines, usesEnums };
};

const emitEnumsFile = (nsAst: LoadedNamespaceAST): string => {
  const lines: string[] = [GENERATED_HEADER, ""];

  for (const enumObj of nsAst.enums) {
    lines.push(...emitEnumDeclaration(enumObj), "");
  }

  lines.push(`export const ${nsAst.namespace}Enums = {`);
  for (const enumObj of nsAst.enums) {
    lines.push(`  ${enumObj.name},`);
  }
  lines.push("} as const;", "");

  return lines.join("\n");
};

const emitProtosFile = (nsAst: LoadedNamespaceAST): string => {
  const topLevelEnumNames = new Set(nsAst.enums.map((e) => e.name));
  const bodyLines: string[] = [];
  let usesEnums = false;

  for (const typeObj of nsAst.types) {
    const result = emitTypeDeclaration(typeObj, topLevelEnumNames);
    if (result.usesEnums) {
      usesEnums = true;
    }
    bodyLines.push(...result.lines, "");
  }

  const nsPrefix = capitalize(nsAst.namespace);
  bodyLines.push(`export interface ${nsPrefix}Protos {`);
  for (const typeObj of nsAst.types) {
    bodyLines.push(`  ${typeObj.name}: ${typeObj.name};`);
  }
  bodyLines.push("}", "");

  const headerLines: string[] = [GENERATED_HEADER, ""];
  if (usesEnums && nsAst.enums.length > 0) {
    headerLines.push('import type * as Enums from "./enums";', "");
  }

  return [...headerLines, ...bodyLines].join("\n");
};

const emitServicesFile = (nsAst: LoadedNamespaceAST): string => {
  const lines: string[] = [GENERATED_HEADER, ""];
  const referencedProtoRoots = new Set<string>();
  const serviceLines: string[] = [];

  for (const service of nsAst.services) {
    const interfaceName = service.name.endsWith("Service")
      ? service.name
      : `${service.name}Service`;

    if (service.comment) {
      serviceLines.push(`/** ${service.comment.replace(/\*\//g, "* /")} */`);
    }
    serviceLines.push(`export interface ${interfaceName} {`);

    for (const method of service.methodsArray) {
      const reqType = method.requestType.replace(/^\./, "");
      const resType = method.responseType.replace(/^\./, "");

      const reqRoot = reqType.split(".")[0];
      if (reqRoot) {
        referencedProtoRoots.add(reqRoot);
      }

      const returnType = resType === "NoResponse" ? "void" : resType;
      if (resType !== "NoResponse") {
        const resRoot = resType.split(".")[0];
        if (resRoot) {
          referencedProtoRoots.add(resRoot);
        }
      }

      if (method.comment) {
        serviceLines.push(`  /** ${method.comment.replace(/\*\//g, "* /")} */`);
      }
      serviceLines.push(`  ${method.name}(request: ${reqType}): Promise<${returnType}>;`);
    }

    serviceLines.push("}", "");
  }

  const nsPrefix = capitalize(nsAst.namespace);
  serviceLines.push(`export interface ${nsPrefix}Services {`);
  for (const service of nsAst.services) {
    const interfaceName = service.name.endsWith("Service")
      ? service.name
      : `${service.name}Service`;
    serviceLines.push(`  ${interfaceName}: ${interfaceName};`);
  }
  serviceLines.push("}", "");

  if (referencedProtoRoots.size > 0) {
    lines.push("import type {");
    for (const typeName of [...referencedProtoRoots].sort()) {
      lines.push(`  ${typeName},`);
    }
    lines.push('} from "./protos";', "");
  }

  return [...lines, ...serviceLines].join("\n");
};

const emitRootIndexFile = (namespaces: LoadedNamespaceAST[]): string => {
  const lines: string[] = [GENERATED_HEADER, ""];

  lines.push('export { EResult } from "./EResult";');
  lines.push('export * from "./steam/EMsgMapping";');
  lines.push('export * from "./steam/ServiceReqtoResMap";');

  for (const nsAst of namespaces) {
    const ns = nsAst.namespace;
    const nsPrefix = capitalize(ns);

    if (nsAst.enums.length > 0) {
      if (ns === "steam") {
        lines.push(`export { EMsg, ${ns}Enums } from "./${ns}/enums";`);
      } else {
        lines.push(`export { ${ns}Enums } from "./${ns}/enums";`);
      }
    }
    if (nsAst.types.length > 0) {
      lines.push(`export type { ${nsPrefix}Protos } from "./${ns}/protos";`);
    }
    if (nsAst.services.length > 0) {
      lines.push(`export type { ${nsPrefix}Services } from "./${ns}/services";`);
    }
  }

  lines.push("");
  return lines.join("\n");
};

export async function generateSteamLanguage(
  namespaces: LoadedNamespaceAST[],
  outputRoot: string = LANGUAGE_OUTPUT_ROOT,
): Promise<void> {
  console.log(" Generating TypeScript language definitions from protobuf AST...");

  for (const nsAst of namespaces) {
    const nsDir = path.join(outputRoot, nsAst.namespace as LanguageNamespace);

    if (nsAst.enums.length > 0) {
      await writeFileAsync(path.join(nsDir, "enums.ts"), emitEnumsFile(nsAst));
    }
    if (nsAst.types.length > 0) {
      await writeFileAsync(path.join(nsDir, "protos.ts"), emitProtosFile(nsAst));
    }
    if (nsAst.services.length > 0) {
      await writeFileAsync(path.join(nsDir, "services.ts"), emitServicesFile(nsAst));
    }

    console.log(
      `  - ${nsAst.namespace}: ${nsAst.enums.length} enums, ${nsAst.types.length} protos, ${nsAst.services.length} services`,
    );
  }

  await writeFileAsync(path.join(outputRoot, "index.ts"), emitRootIndexFile(namespaces));
}
