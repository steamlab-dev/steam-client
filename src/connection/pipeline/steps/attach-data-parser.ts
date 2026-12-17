/**
 * Pipeline step that attaches the inbound frame parser once the transport handshake completes.
 */

import type { ConnectionContext } from "@/connection/types";
import type { ConnectionStep } from "../types";

export class AttachDataParserStep implements ConnectionStep {
  readonly name = "data-parser";

  shouldExecute(context: ConnectionContext): boolean {
    return context.stateManager.getState().transportReady;
  }

  async execute(context: ConnectionContext): Promise<void> {
    if (context.socket) {
      // Parser listens on the transport-ready socket to decode framed messages.
      context.parser.attach(context.socket);
    }
  }
}
