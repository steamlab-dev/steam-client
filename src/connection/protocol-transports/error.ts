/**
 * Subsystem-scoped error thrown during TLS upgrade or WebSocket handshake setup.
 */

import { ConnectionError } from "../error";

export class TransportError extends ConnectionError {
  constructor(messageOrCause: string | unknown, cause?: unknown) {
    super(messageOrCause, "transport", cause);
  }
}
