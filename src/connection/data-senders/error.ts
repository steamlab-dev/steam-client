/**
 * Subsystem-scoped error thrown when encoding or writing outbound transport frames fails.
 */

import { ConnectionError } from "../error";

export class DataSenderError extends ConnectionError {
  constructor(messageOrCause: string | unknown, cause?: unknown) {
    super(messageOrCause, "sender", cause);
  }
}
