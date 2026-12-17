/**
 * Pipeline step that binds the outbound frame sender once the transport socket is ready.
 */

import type { ConnectionContext } from "@/connection/types";
import type { ConnectionStep } from "../types";

export class AttachDataSenderStep implements ConnectionStep {
  readonly name = "data-sender";

  shouldExecute(context: ConnectionContext): boolean {
    return context.stateManager.getState().transportReady;
  }

  async execute(context: ConnectionContext): Promise<void> {
    if (context.socket) {
      // Sender attaches only after transport handshake has finalized the socket.
      context.sender.attach(context.socket);
    }
  }
}
