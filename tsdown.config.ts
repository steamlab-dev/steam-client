/**
 * Build configuration for bundling ESM/CJS entrypoints, TypeScript declarations, and protobuf descriptors into `dist/`.
 */

import { defineConfig, type UserConfig } from "tsdown";

const sharedConfig: Omit<UserConfig, "entry" | "clean" | "copy"> = {
  format: ["esm", "cjs"],
  platform: "node",
  target: "node22",
  unbundle: false,
  deps: {
    neverBundle: [/node_modules/],
  },
  outDir: "dist",
  sourcemap: true,
  dts: true,
  treeshake: true,
};

export default defineConfig([
  {
    ...sharedConfig,
    entry: ["./src/index.ts"],
    clean: true,
    copy: [
      { from: "src/common/steam-language/steam/protoDescriptor.json", to: "dist/protos/steam" },
      { from: "src/common/steam-language/csgo/protoDescriptor.json", to: "dist/protos/csgo" },
    ],
  },
  {
    ...sharedConfig,
    entry: ["./src/csgo.ts"],
    clean: false,
  },
  {
    ...sharedConfig,
    entry: ["./src/webui.ts"],
    clean: false,
  },
]);
