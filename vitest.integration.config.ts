/**
 * Dedicated Vitest configuration for running Docker/Podman-backed proxy connector integration tests sequentially.
 */

import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: false,
    globalSetup: ["./tests/global-setup.ts"],
    include: ["tests/steam-client/connectors.integration.test.ts"],
    hookTimeout: 120_000,
    testTimeout: 30_000,
    maxWorkers: 1,
    fileParallelism: false,
    disableConsoleIntercept: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      "@tests": path.resolve(import.meta.dirname, "./tests"),
    },
  },
});
