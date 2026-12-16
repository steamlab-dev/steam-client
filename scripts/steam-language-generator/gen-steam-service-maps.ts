/**
 * Builds the generated service request-to-response mapping used by the Steam client.
 *
 * The script loads the generated `SteamServices` interface, uses the TypeScript
 * type checker to inspect each service method signature, extracts request and
 * response payload type pairs, and writes the result to
 * `src/common/steam-language/steam/ServiceReqtoResMap.ts`.
 */

import fs from "node:fs";
import path from "node:path";
import { extractInterfaceProperties, writeFileSync } from "./common/util";

const SERVICE_INTERFACE_BUNDLE_PATH = "./src/common/steam-language/steam/serviceInterfaceBundle.ts";
const SERVICE_MAPPING_OUTPUT_PATH = "./src/common/steam-language/steam/ServiceReqtoResMap.ts";
const SERVICE_INTERFACE_NAME = "SteamServices";
const GENERATED_FILE_HEADER = "/**\n * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!\n */";

type ServiceMappingsResult = {
  mappings: Record<string, string>;
  requestsWithoutResponse: string[];
};

/**
 * Resolves imported symbol names to their absolute `.ts` file paths from a bundle file.
 */
function parseImportedSymbols(bundlePath: string, bundleContent: string): Map<string, string> {
  const bundleDir = path.dirname(path.resolve(bundlePath));
  const symbolToFile = new Map<string, string>();
  const importPattern = /import\s+(?:type\s+)?\{([^}]+)\}\s+from\s+["']([^"']+)["'];/g;

  for (const match of bundleContent.matchAll(importPattern)) {
    const rawNames = match[1];
    const modulePath = match[2];
    if (!rawNames || !modulePath) {
      continue;
    }

    const resolvedFile = path.resolve(
      bundleDir,
      modulePath.endsWith(".ts") ? modulePath : `${modulePath}.ts`,
    );

    for (const part of rawNames.split(",")) {
      const name = part.trim().replace(/^type\s+/, "");
      if (name) {
        symbolToFile.set(name, resolvedFile);
      }
    }
  }

  return symbolToFile;
}

/**
 * Extracts request-response method mappings from a generated abstract service class.
 */
function extractMethodMappingsFromClass(
  classFileContent: string,
  serviceName: string,
): ServiceMappingsResult {
  const mappings: Record<string, string> = {};
  const requestsWithoutResponse: string[] = [];

  const classStartRegex = new RegExp(
    `export\\s+(?:abstract\\s+)?class\\s+${serviceName}\\b[^{]*\\{`,
  );
  const startMatch = classStartRegex.exec(classFileContent);
  if (!startMatch) {
    return { mappings, requestsWithoutResponse };
  }

  // Extract the class body by matching braces
  const bodyStart = startMatch.index + startMatch[0].length;
  let depth = 1;
  let bodyEnd = bodyStart;
  while (bodyEnd < classFileContent.length && depth > 0) {
    const ch = classFileContent[bodyEnd];
    if (ch === "{") {
      depth++;
    } else if (ch === "}") {
      depth--;
    }
    bodyEnd++;
  }

  const classBody = classFileContent.slice(bodyStart, bodyEnd - 1);
  const methodPattern =
    /abstract\s+[A-Za-z_$][\w$]*\s*\(\s*[A-Za-z_$][\w$]*\??\s*:\s*([^)]+)\)\s*:\s*([^;]+);/g;

  for (const match of classBody.matchAll(methodPattern)) {
    const requestTypeName = match[1]?.trim();
    const returnType = match[2]?.trim();
    if (!requestTypeName || !returnType) {
      continue;
    }

    const promiseMatch = /^Promise<(.+)>$/.exec(returnType);
    const responseTypeName = promiseMatch?.[1]?.trim();

    if (responseTypeName && requestTypeName.includes("_") && responseTypeName.includes("_")) {
      mappings[requestTypeName] = responseTypeName;
    } else {
      requestsWithoutResponse.push(requestTypeName);
    }
  }

  return { mappings, requestsWithoutResponse };
}

/**
 * Extracts request-response mappings by reading the generated service interface bundle
 * and inspecting each imported service class definition.
 */
function parseServiceMappings(filePath: string, interfaceName: string): ServiceMappingsResult {
  const bundleContent = fs.readFileSync(filePath, "utf8");
  const symbolToFile = parseImportedSymbols(filePath, bundleContent);
  const serviceNames = extractInterfaceProperties(filePath, interfaceName);

  const mappings: Record<string, string> = {};
  const requestsWithoutResponse: string[] = [];
  const fileCache = new Map<string, string>();

  for (const serviceName of serviceNames) {
    const targetFile = symbolToFile.get(serviceName);
    if (!targetFile || !fs.existsSync(targetFile)) {
      continue;
    }

    let content = fileCache.get(targetFile);
    if (content === undefined) {
      content = fs.readFileSync(targetFile, "utf8");
      fileCache.set(targetFile, content);
    }

    const { mappings: methodMappings, requestsWithoutResponse: newRequests } =
      extractMethodMappingsFromClass(content, serviceName);
    Object.assign(mappings, methodMappings);
    requestsWithoutResponse.push(...newRequests);
  }

  return { mappings, requestsWithoutResponse };
}

function buildGeneratedContent({
  mappings,
  requestsWithoutResponse,
}: ServiceMappingsResult): string {
  const mappingEntries = Object.entries(mappings)
    .map(([request, response]) => `  "${request}": "${response}",`)
    .join("\n");

  const requestsWithoutResponseUnion = requestsWithoutResponse
    .map((name) => `'${name}'`)
    .join(" | ");

  return [
    GENERATED_FILE_HEADER,
    "",
    "export const ServiceCallToResMap = {",
    mappingEntries,
    "} as const;",
    "",
    `export type ServiceCallsWithOutRes = ${requestsWithoutResponseUnion}`,
    "",
  ].join("\n");
}

/**
 * Main function that processes the Steam services interface
 * and writes the extracted mappings to a TypeScript file
 */
export default function main(): void {
  if (!fs.existsSync(SERVICE_INTERFACE_BUNDLE_PATH)) {
    throw new Error(`File not found: ${SERVICE_INTERFACE_BUNDLE_PATH}`);
  }

  const result = parseServiceMappings(SERVICE_INTERFACE_BUNDLE_PATH, SERVICE_INTERFACE_NAME);

  if (Object.keys(result.mappings).length === 0 && result.requestsWithoutResponse.length === 0) {
    return;
  }

  writeFileSync(SERVICE_MAPPING_OUTPUT_PATH, buildGeneratedContent(result));
}
