/**
 * Fetch Steam Protos
 * Build Steam Language (enums, proto types, services, mappings, and descriptors)
 */

import fs from "node:fs/promises";
import { generateEResult as downloadEResult } from "./eresult-downloader";
import { formatDirectory } from "./format-code";
import { generateEMsgProtoMap } from "./generate-emsg-proto-maps";
import { generateServiceMaps } from "./generate-service-maps";
import { generateSteamLanguage } from "./generate-steam-language";
import { generateProtoDescriptors, loadAllNamespaceASTs } from "./proto-ast-loader";
import { fetchProtos as downloadProtos } from "./protos-downloader";

(async () => {
  await fs.rm("protos", { recursive: true, force: true });
  await fs.rm("src/common/steam-language", { recursive: true, force: true });

  await downloadProtos();
  await downloadEResult();

  const namespaces = await loadAllNamespaceASTs();
  const steamAst = namespaces.find((ns) => ns.namespace === "steam");
  if (!steamAst) {
    throw new Error("Missing steam protobuf AST");
  }

  await generateSteamLanguage(namespaces);
  await generateEMsgProtoMap(steamAst);
  await generateServiceMaps(steamAst);
  await generateProtoDescriptors(namespaces);

  formatDirectory("src/common/steam-language");

  console.log("\nDone\n");
})();
