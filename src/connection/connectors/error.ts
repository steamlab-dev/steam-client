/**
 * Subsystem-scoped error thrown when opening a direct or proxied TCP/TLS socket fails.
 */

import { ConnectionError } from "../error";

export class ConnectorError extends ConnectionError {
  constructor(messageOrCause: string | unknown, cause?: unknown) {
    super(messageOrCause, "connector", cause);
  }
}
