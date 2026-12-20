/**
 * Reusable protocol orchestrator bridging the raw `Connection` transport and higher-level `SteamClient` services.
 */

import { EMsg, type ServiceCallsWithOutRes } from "@/common/steam-language";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import type { ConnectionOptions, DisconnectMsg } from "@/connection/types";
import { SteamProtoConstants } from "./constants";
import { ContextCreator } from "./context-creator";
import { SteamProtocolError } from "./error";
import type { MsgHandler } from "./message-handler/types";
import { ProtoManager } from "./proto-manager";
import type {
  MessengerRequestOptions,
  ProtoRequestMessage,
  ProtoResponseMessage,
  ServiceCallNamesWithResponse,
  ServiceCallRequest,
  ServiceCallRequestWithResponse,
  ServiceCallResponsePayload,
} from "./senders/types";
import type {
  SteamProtoContext,
  SteamProtoContextImplementations,
  SteamProtocolEvents,
  SteamProtocolHooks,
  SteamProtocolSession,
} from "./types";

export { SteamProtocolError } from "./error";

const EMPTY_SESSION: SteamProtocolSession = {
  steamId: 0n,
  clientId: 0,
  isLoggedIn: false,
};

const DISCONNECT_DRAIN_TIMEOUT_MS = 1_000;

/**
 * Reusable protocol-level orchestrator between `Connection` and `steam-client` services.
 *
 * Persistent configuration (`options`, `emitter`, `protos`, and registered custom handlers)
 * lives on `SteamProtocol` across disconnects, while per-connection state (`Connection`,
 * `SessionManager`, `MessageHandler`, messengers, and `HeartBeatManager`) is created lazily
 * on each `connect()` call and torn down on disconnect or failure.
 *
 * Protocol events emitted on `emitter`:
 * - `<SteamMessageName>`: Decoded incoming Steam protocol message (e.g. `"ClientLogOnResponse"`).
 * - `"messageError"`: `MessageHandlerError` when parsing, handling, or a listener fails.
 * - `"messageWarning"`: `SteamMessageWarning` when an unsupported/unmapped Steam message arrives.
 * - `"disconnected"`: `DisconnectMsg` from the underlying connection (`source` is `"socket"` or `"parser"`).
 */
export class SteamProtocol {
  private context?: SteamProtoContext;
  private readonly disconnectHandler: (msg: DisconnectMsg) => void;
  private readonly emitter: TypedEventEmitter<SteamProtocolEvents>;
  private readonly protos: ProtoManager;
  private readonly persistentHandlers: MsgHandler[] = [];
  private readonly hasSingleUseOverrides: boolean;
  private hasCreatedContext = false;
  private connecting = false;
  private drainingDisconnect = false;
  private options: ConnectionOptions;
  private readonly instances?: SteamProtoContextImplementations;
  private readonly hooks?: SteamProtocolHooks;

  constructor(
    options: ConnectionOptions,
    instances?: SteamProtoContextImplementations,
    hooks?: SteamProtocolHooks,
  ) {
    this.options = options;
    this.instances = instances;
    this.hooks = hooks;
    this.disconnectHandler = this.cleanUp.bind(this);
    this.emitter = instances?.emitter ?? new TypedEventEmitter<SteamProtocolEvents>();
    this.protos = instances?.protos ?? new ProtoManager("steam");
    this.hasSingleUseOverrides = Boolean(
      instances?.connection ||
        instances?.session ||
        instances?.messageHandler ||
        instances?.protoMessenger ||
        instances?.serviceCallMessenger ||
        instances?.heartBeat,
    );
  }

  public async connect(overrideOptions?: Partial<ConnectionOptions>): Promise<void> {
    if (this.connecting || this.context?.connection.hasActiveConnection()) {
      throw new SteamProtocolError("There's an active connection", "protocol");
    }

    if (overrideOptions) {
      this.options = { ...this.options, ...overrideOptions };
    }

    const context = this.createContext();
    this.connecting = true;

    try {
      if (!context.protos.isLoaded()) {
        await context.protos.loadProtos();
      }

      if (this.context !== context) {
        throw new SteamProtocolError("Connection was disconnected while connecting", "protocol");
      }

      await context.connection.connect();

      if (this.context !== context) {
        context.connection.disconnect();
        throw new SteamProtocolError("Connection was disconnected while connecting", "protocol");
      }

      this.send({
        eMsg: EMsg.k_EMsgClientHello,
        payload: { protocol_version: SteamProtoConstants.ProtocolVersion },
      });
    } catch (error) {
      if (this.context === context) {
        this.cleanUp();
      }
      throw error;
    } finally {
      this.connecting = false;
    }
  }

  private createContext(): SteamProtoContext {
    if (this.context) {
      throw new SteamProtocolError("SteamProtoContext is already defined", "protocol");
    }

    if (this.hasCreatedContext && this.hasSingleUseOverrides) {
      throw new SteamProtocolError(
        "Cannot reconnect with pre-built single-use protocol instances",
        "protocol",
      );
    }

    const overrides: SteamProtoContextImplementations =
      this.hasCreatedContext || !this.instances
        ? { emitter: this.emitter, protos: this.protos }
        : { ...this.instances, emitter: this.emitter, protos: this.protos };

    const context = ContextCreator.create({ ...this.options }, overrides);
    this.hasCreatedContext = true;
    this.context = context;

    if (this.persistentHandlers.length > 0) {
      context.messageHandler.addHandler(...this.persistentHandlers);
    }

    context.connection.once("disconnected", this.disconnectHandler);
    return context;
  }

  private cleanUp(msg?: DisconnectMsg): void {
    const context = this.context;
    if (!context) {
      return;
    }

    // Wait for in-flight async CMsgMulti decompression (which often wraps CMsgClientLoggedOff)
    // before tearing down the message handler and treating the drop as an unexpected disconnect.
    if (
      msg &&
      typeof context.messageHandler.hasPendingWork === "function" &&
      context.messageHandler.hasPendingWork() &&
      !this.drainingDisconnect
    ) {
      this.drainingDisconnect = true;
      context.connection.off("disconnected", this.disconnectHandler);
      if (typeof context.messageHandler.stopListening === "function") {
        context.messageHandler.stopListening();
      }
      context.heartBeat.cleanUp();
      void this.drainAndFinalizeDisconnect(context, msg);
      return;
    }

    this.finalizeCleanUp(context, msg);
  }

  private async drainAndFinalizeDisconnect(
    context: SteamProtoContext,
    msg: DisconnectMsg,
  ): Promise<void> {
    let timer: NodeJS.Timeout | undefined;
    try {
      const idlePromise =
        typeof context.messageHandler.waitForIdle === "function"
          ? context.messageHandler.waitForIdle()
          : Promise.resolve();
      await Promise.race([
        idlePromise,
        new Promise<void>((resolve) => {
          timer = setTimeout(resolve, DISCONNECT_DRAIN_TIMEOUT_MS);
          timer.unref?.();
        }),
      ]);
    } finally {
      if (timer) {
        clearTimeout(timer);
      }
      this.drainingDisconnect = false;
    }

    if (this.context !== context) {
      return;
    }

    this.finalizeCleanUp(context, msg);
  }

  private finalizeCleanUp(context: SteamProtoContext, msg?: DisconnectMsg): void {
    if (this.context !== context) {
      return;
    }

    // Clear context reference immediately so cleanup is idempotent and non-reentrant.
    this.context = undefined;
    this.drainingDisconnect = false;

    try {
      context.connection.off("disconnected", this.disconnectHandler);
    } finally {
      try {
        context.session.cleanUp();
      } finally {
        try {
          context.messageHandler.cleanUp();
        } finally {
          try {
            context.protoMessenger.cleanUp();
          } finally {
            try {
              context.serviceCallMessenger.cleanUp();
            } finally {
              context.heartBeat.cleanUp();
            }
          }
        }
      }
    }

    // Notify internal lifecycle hooks (e.g. SteamClient state reset) before user listeners.
    if (msg) {
      this.hooks?.onDisconnected?.(msg);
      this.emitter.emit("disconnected", msg);
    }
  }

  addMessageHandler(...msgHandler: MsgHandler[]) {
    this.persistentHandlers.push(...msgHandler);
    if (this.context && msgHandler.length > 0) {
      this.context.messageHandler.addHandler(...msgHandler);
    }
  }

  getEmitter(): TypedEventEmitter<SteamProtocolEvents> {
    return this.emitter;
  }

  getSession(): SteamProtocolSession {
    return this.context?.session.getSession() ?? EMPTY_SESSION;
  }

  isLoggedIn(): boolean {
    return this.context?.session.isLoggedIn() ?? false;
  }

  hasActiveConnection(): boolean {
    return this.connecting || (this.context?.connection.hasActiveConnection() ?? false);
  }

  disconnect(): void {
    const context = this.context;
    if (!context) {
      return;
    }

    if (context.connection.getState().connected && context.session.isLoggedIn()) {
      try {
        context.protoMessenger.send({
          eMsg: EMsg.k_EMsgClientLogOff,
          payload: {},
        });
      } catch {
        // Best-effort graceful logoff before closing the underlying transport.
      }
    }

    context.heartBeat.cleanUp();
    try {
      context.connection.disconnect();
    } finally {
      this.cleanUp();
    }
  }

  /** Disconnects transport and protocol resources for `using` cleanup. */
  [Symbol.dispose](): void {
    this.disconnect();
  }

  send<K extends EMsg>(req: Omit<ProtoRequestMessage<K>, "eMsgRes">): void {
    this.requireConnectedContext().protoMessenger.send(req);
  }

  sendWithResponse<K extends EMsg, T extends EMsg | undefined = undefined>(
    req: ProtoRequestMessage<K, T>,
    options?: MessengerRequestOptions,
  ): Promise<ProtoResponseMessage<K, T>> {
    return this.requireConnectedContext().protoMessenger.sendWithResponse(req, options);
  }

  setSteamId(steamId: bigint) {
    this.requireConnectedContext().session.setSteamId(steamId);
  }

  sendServiceCall<K extends ServiceCallsWithOutRes>(req: ServiceCallRequest<K>): void {
    this.requireConnectedContext().serviceCallMessenger.send(req);
  }

  sendServiceCallWithRes<K extends ServiceCallNamesWithResponse>(
    req: ServiceCallRequestWithResponse<K>,
    options?: MessengerRequestOptions,
  ): Promise<ServiceCallResponsePayload<K>> {
    return this.requireConnectedContext().serviceCallMessenger.sendWithResponse(req, options);
  }

  private requireConnectedContext(): SteamProtoContext {
    const context = this.context;
    if (!context?.connection.getState().connected) {
      throw new SteamProtocolError("Not Connected", "protocol");
    }
    return context;
  }
}
