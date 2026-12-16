// vitest.config.ts

import path from "node:path";
import { configDefaults, defineConfig } from "vitest/config";

const includeLiveIntegration = process.env.VITEST_INCLUDE_LIVE === "1";
const includeRealIntegration = process.env.VITEST_INCLUDE_REAL === "1";

export default defineConfig({
  test: {
    globals: true,
    exclude: [
      ...configDefaults.exclude,
      ...(includeRealIntegration ? [] : ["**/*.real.test.ts"]),
      ...(includeLiveIntegration ? [] : ["tests/steam-client/live.integration.test.ts"]),
    ],
    coverage: {
      include: ["src/**/*.ts"],
      exclude: ["src/common/steam-language/**", "src/**/types.ts"],
      thresholds: {
        branches: 85,
        lines: 88,
        statements: 88,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
