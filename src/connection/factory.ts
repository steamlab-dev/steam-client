/**
 * Assembles connection dependencies (connector, transport, parser, sender, state) and the ordered setup pipeline.
 */

import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import { ConnectorFactory } from "./connectors/factory";
import { DataParserFactory } from "./data-parsers/factory";
import { DataSenderFactory } from "./data-senders/factory";
import { EventManager } from "./event-manager";
import { ConnectionOptionsValidator } from "./options-validator";
import { ConnectionPipeline } from "./pipeline/pipeline";
import { AttachDataParserStep } from "./pipeline/steps/attach-data-parser";
import { AttachDataSenderStep } from "./pipeline/steps/attach-data-sender";
import { ConnectorStep } from "./pipeline/steps/connector";
import { EventManagerStep } from "./pipeline/steps/event-manager";
import { ConnectionOptionsValidatorStep } from "./pipeline/steps/options-validator";
import { TransportStep } from "./pipeline/steps/transport";
import { TransportFactory } from "./protocol-transports/factory";
import { StateManager as ConnectionStateManager } from "./state-manager";
import type {
  ConnectionContext,
  ConnectionContextImps,
  ConnectionEvents,
  ConnectionOptions,
} from "./types";

const sharedPipeline: ConnectionPipeline = new ConnectionPipeline()
  .addStep(new ConnectionOptionsValidatorStep())
  .addStep(new ConnectorStep())
  .addStep(new TransportStep())
  .addStep(new AttachDataSenderStep())
  .addStep(new EventManagerStep())
  .addStep(new AttachDataParserStep());

/**
 * Initializes the connection pipeline context using provided options and component implementations.
 */
export function createConnectionContext(
  options: ConnectionOptions,
  imps: ConnectionContextImps & {
    emitter: TypedEventEmitter<ConnectionEvents>;
  },
): ConnectionContext {
  const transportType = "ws";

  return {
    options,
    connectionOptionsValidator: imps?.connectionOptionsValidator ?? ConnectionOptionsValidator,
    stateManager: imps?.stateManager ?? new ConnectionStateManager(),
    connector: imps?.connector ?? ConnectorFactory.create(options),
    transport: imps?.transport ?? TransportFactory.create(transportType),
    sender: imps?.sender ?? DataSenderFactory.create(transportType),
    parser: imps?.parser ?? DataParserFactory.create(transportType, imps.emitter),
    eventManager: imps?.eventManager ?? new EventManager(imps.emitter),
    emitter: imps.emitter,
  };
}

/**
 * Returns the shared stateless ConnectionPipeline configured with the default processing steps.
 */
export function createConnectionPipeline(): ConnectionPipeline {
  return sharedPipeline;
}

const ConnectionFactory = {
  createConnection: createConnectionContext,
  createPipeline: createConnectionPipeline,
};

export { ConnectionFactory };
