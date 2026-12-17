/**
 * Pipeline step that hooks socket and parser error/close listeners after transport setup succeeds.
 */

import type { ConnectionContext } from "@/connection/types";
import type { ConnectionStep } from "../types";

export class EventManagerStep implements ConnectionStep {
  readonly name = "event-manager";

  shouldExecute(context: ConnectionContext): boolean {
    return context.stateManager.getState().transportReady;
  }

  async execute(context: ConnectionContext): Promise<void> {
    // Event attachment is deferred until transport readiness to avoid early noise.
    context.eventManager.attachEvents(context);
  }
}
