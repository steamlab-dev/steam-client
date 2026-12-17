/**
 * Subsystem-scoped error thrown when incoming transport framing or payload parsing fails.
 */

import { ConnectionError } from "../error";

export class DataParserError extends ConnectionError {
  constructor(messageOrCause: string | unknown, cause?: unknown) {
    super(messageOrCause, "parser", cause);
  }
}
