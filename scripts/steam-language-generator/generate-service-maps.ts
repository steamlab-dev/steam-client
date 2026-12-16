import path from "node:path";
import { writeFileAsync } from "./common/util";
import { LANGUAGE_OUTPUT_ROOT, type LoadedNamespaceAST } from "./proto-ast-loader";

const GENERATED_HEADER = "/**\n * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!\n */";

export default async function generateServiceMaps(
  steamAst: LoadedNamespaceAST,
  outputRoot: string = LANGUAGE_OUTPUT_ROOT,
): Promise<void> {
  const mappings = new Map<string, string>();
  const targetJobNames = new Map<string, { targetJobName: string; isClientService: boolean }>();
  const requestsWithoutResponse = new Set<string>();

  for (const service of steamAst.services) {
    const isClientService = service.name.endsWith("Client");

    for (const method of service.methodsArray) {
      const reqType = method.requestType.replace(/^\./, "");
      const resType = method.responseType.replace(/^\./, "");
      const targetJobName = `${service.name}.${method.name}#1`;

      const existingTarget = targetJobNames.get(reqType);
      if (!existingTarget || (existingTarget.isClientService && !isClientService)) {
        targetJobNames.set(reqType, { targetJobName, isClientService });
      }

      if (resType === "NoResponse") {
        requestsWithoutResponse.add(reqType);
      } else if (!mappings.has(reqType)) {
        mappings.set(reqType, resType);
      }
    }
  }

  const lines: string[] = [GENERATED_HEADER, "", "export const ServiceCallToResMap = {"];
  for (const [req, res] of [...mappings.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    lines.push(`  "${req}": "${res}",`);
  }
  lines.push("} as const;", "", "export const ServiceCallTargetJobNameMap = {");
  for (const [req, info] of [...targetJobNames.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    lines.push(`  "${req}": "${info.targetJobName}",`);
  }
  lines.push("} as const;", "");

  const noResList = [...requestsWithoutResponse].sort();
  if (noResList.length > 0) {
    lines.push("export type ServiceCallsWithOutRes =");
    for (const req of noResList) {
      lines.push(`  | "${req}"`);
    }
    lines[lines.length - 1] = `${lines[lines.length - 1]};`;
  } else {
    lines.push("export type ServiceCallsWithOutRes = never;");
  }
  lines.push("");

  const outPath = path.join(outputRoot, "steam", "ServiceReqtoResMap.ts");
  await writeFileAsync(outPath, lines.join("\n"));
}
