/**
 * Vitest global setup hook for integration suites that initializes state tracking and tears down Podman/Docker test containers.
 */

import crypto from "node:crypto";
import { teardownIntegrationDockerServices } from "./helpers/integration-docker";

const PODMAN_STATE_FILE_PREFIX = "/tmp/steam-client-vitest-podman-state";

export default async function globalSetup(): Promise<() => Promise<void>> {
  process.env.VITEST_PODMAN_STATE_FILE ??= `${PODMAN_STATE_FILE_PREFIX}-${process.pid}-${Date.now()}-${crypto.randomUUID()}.json`;

  return async () => {
    await teardownIntegrationDockerServices();
  };
}
