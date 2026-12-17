import { EMsg, type ServiceCallsWithOutRes } from "@/common/steam-language";
import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type { ConnectionOptions, DisconnectMsg } from "@/connection/types";
import SteamProtoConstants from "./constants";
import ContextCreator from "./context-creator";
import { SteamProtocolError } from "./error";
import type { MsgHandler } from "./message-handler/types";
import type {
  MessengerRequestOptions,
  ProtoRequestMessage,
  ProtoResponseMessage,
  ServiceCallNamesWithResponse,
  ServiceCallRequest,
  ServiceCallRequestWithResponse,
  ServiceCallResponsePayload,
} from "./senders/types";
import type SessionManager from "./session-manager";
import type { SteamProtocolSession } from "./session-manager";
import type {
  SteamProtoContext,
  SteamProtoContextImplementations,
  SteamProtocolEvents,
} from "./types";

export { SteamProtocolError } from "./error";

/**
 * Protocol-level orchestrator between `Connection` and `steam-client` services.
 *
 * Incoming message flow (from transport to protocol consumers):
 * 1. `Connection` emits `"data"` with a parsed WebSocket payload buffer.
 * 2. `MessageHandler` listens to `connection.on("data", ...)` and parses that buffer
 *    into one or more Steam protocol envelopes.
 * 3. Each parsed envelope runs through the default handler chain:
 *    error -> proto response -> service-call response -> non-proto response -> logon side effects.
 * 4. Decoded messages are emitted on the protocol emitter as `"steam-messages"`.
 * 5. Handler failures are emitted as `"steam-message-error"`.
 * 6. Transport/parser failures from `Connection` become `"disconnected"` and trigger protocol cleanup.
 *
 * Protocol events exposed via `getEmitter()`:
 * - `"steam-messages"`: `SteamMessages` keyed by decoded message name.
 * - `"steam-message-error"`: `MessageHandlerError` when a handler fails for a parsed message.
 * - `"disconnected"`: `DisconnectMsg` from the underlying connection (`source` is `"socket"` or `"parser"`).
 *
 * Consumer usage (typically `src/steam-client/*`):
 * 1. Construct once with options.
 * 2. Subscribe to `"steam-messages"`, `"steam-message-error"`, and `"disconnected"` via `getEmitter()`.
 * 3. Call `connect()`; this loads protos, opens transport, and sends initial `ClientHello`.
 * 4. Use `send`, `sendWithResponse`, `sendServiceCall`, and `sendServiceCallWithRes` for outbound traffic.
 * 5. Read session state via `getSession()` / `isLoggedIn()` as protocol messages update it.
 * 6. Optionally add custom handlers via `addMessageHandler(...)`.
 * 7. Treat disconnect as terminal and create a new instance for reconnect.
 */
export default class SteamProtocol {
  private context?: SteamProtoContext;
  private disconnectHandler: (msg: DisconnectMsg) => void;
  private session: SessionManager;
  private connecting = false;

  /**
   * @param options Connection options
   * @param instances
   */
  constructor(
    private readonly options: ConnectionOptions,
    private readonly instances?: SteamProtoContextImplementations,
  ) {
    this.disconnectHandler = this.cleanUp.bind(this);
    this.session = this.createContext().session;
  }

  public async connect(): Promise<void> {
    const context = this.requireContext();

    // 1. Validate no active transport/session connection is already present.
    if (this.connecting || context.connection.hasActiveConnection()) {
      throw new SteamProtocolError("There's an active connection", "protocol");
    }

    this.connecting = true;
    try {
      // 2. Ensure protos are loaded before any protocol-level send/decode.
      if (!context.protos.isLoaded()) {
        await context.protos.loadProtos();
      }

      if (this.context !== context) {
        throw new SteamProtocolError("Connection was disconnected while connecting", "protocol");
      }

      // 3. Connect to Steam.
      await context.connection.connect();

      if (this.context !== context) {
        context.connection.disconnect();
        throw new SteamProtocolError("Connection was disconnected while connecting", "protocol");
      }

      // 4. Send initial hello after transport is connected.
      try {
        this.send({
          eMsg: EMsg.k_EMsgClientHello,
          payload: { protocol_version: SteamProtoConstants.ProtocolVersion },
        });
      } catch (error) {
        this.disconnect();
        throw error;
      }
    } finally {
      this.connecting = false;
    }
  }

  private createContext(): SteamProtoContext {
    if (this.context) {
      throw new SteamProtocolError("SteamProtoContext is already defined", "protocol");
    }

    // 1. create context
    const context = ContextCreator.create(this.options, this.instances);
    this.context = context;

    // 2. persist the session manager
    this.session = context.session;

    // 3. Listen to connection disconnect
    context.connection.once("disconnected", this.disconnectHandler);
    return context;
  }

  private cleanUp(msg?: DisconnectMsg): void {
    const context = this.context;
    if (!context) {
      return;
    }

    // Clear context reference immediately so cleanup is idempotent and non-reentrant.
    this.context = undefined;

    // Detach and release session/protocol resources before notifying listeners.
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

    if (msg) {
      context.emitter.emit("disconnected", msg);
    }
  }

  addMessageHandler(...msgHandler: MsgHandler[]) {
    this.requireContext().messageHandler.addHandler(...msgHandler);
  }

  getEmitter(): TypedEventEmitter<SteamProtocolEvents> {
    return this.requireContext().emitter;
  }

  getSession(): SteamProtocolSession {
    return this.session.getSession();
  }

  isLoggedIn(): boolean {
    return this.session.isLoggedIn();
  }

  disconnect(): void {
    const context = this.context;
    if (!context) {
      return;
    }

    context.heartBeat.cleanUp();
    try {
      context.connection.disconnect();
    } finally {
      this.cleanUp();
    }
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

  private requireContext(): SteamProtoContext {
    const context = this.context;
    if (!context) {
      throw new SteamProtocolError("SteamProtoContext is undefined", "protocol");
    }
    return context;
  }

  private requireConnectedContext(): SteamProtoContext {
    const context = this.requireContext();
    if (!context.connection.getState().connected) {
      throw new SteamProtocolError("Not Connected", "protocol");
    }
    return context;
  }
}
