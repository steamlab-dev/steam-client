/**
 * Serializes inbound socket payloads through the parser and ordered handler chain, emitting decoded Steam messages.
 */

import { EMsg } from "@/common/steam-language";
import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type { Connection } from "@/connection/connection";
import { MessageHandlerError, UnsupportedSteamMessageError } from "../error";
import { isServiceNotificationEMsg } from "./handlers/common/util";
import type { MessageParser } from "./parser";
import type {
  DecodedServiceMethodMessage,
  MessageHandlerEvents,
  MsgHandler,
  ParsedMessage,
  PublicSteamMessage,
  SteamMessage,
  SteamMessageName,
} from "./types";

const RESOLVED_PROMISE: Promise<void> = Promise.resolve();

export class MessageHandler {
  private readonly handlers: MsgHandler[] = [];
  private cleanedUp = false;
  private processingTail: Promise<void> | null = null;
  private readonly connection: Connection;
  private readonly emitter: TypedEventEmitter<MessageHandlerEvents>;
  private readonly parser: MessageParser;

  constructor(
    connection: Connection,
    emitter: TypedEventEmitter<MessageHandlerEvents>,
    parser: MessageParser,
  ) {
    this.connection = connection;
    this.emitter = emitter;
    this.parser = parser;
    this.handleIncomingData = this.handleIncomingData.bind(this);
    this.connection.on("data", this.handleIncomingData);
  }

  public addHandler(...items: MsgHandler[]): void {
    this.handlers.push(...items);
  }

  /** Detaches socket data listener without tearing down in-flight async parsing. */
  public stopListening(): void {
    this.connection.off("data", this.handleIncomingData);
  }

  /** Whether an async message parse/dispatch task is currently in flight. */
  public hasPendingWork(): boolean {
    return this.processingTail !== null;
  }

  /** Resolves once all currently queued async parse/dispatch tasks complete. */
  public waitForIdle(): Promise<void> {
    return this.processingTail ?? RESOLVED_PROMISE;
  }

  public cleanUp() {
    this.cleanedUp = true;
    this.stopListening();
    this.handlers.length = 0;
  }

  /** Unsubscribes from incoming connection data for `using` cleanup. */
  public [Symbol.dispose](): void {
    this.cleanUp();
  }

  /**
   * Processes incoming WebSocket frames synchronously when idle and serializes
   * through a promise queue only when an async gunzip/parse is in flight.
   */
  private handleIncomingData(data: Buffer): Promise<void> {
    if (this.cleanedUp) {
      return RESOLVED_PROMISE;
    }

    if (this.processingTail === null) {
      const parser = this.parser as MessageParser & {
        parseSyncOrAsync?: (buf: Buffer) => ParsedMessage[] | Promise<ParsedMessage[]>;
      };
      if (typeof parser.parseSyncOrAsync === "function") {
        try {
          const parsed = parser.parseSyncOrAsync(data);
          if (!(parsed instanceof Promise)) {
            this.dispatchParsedMessages(parsed);
            return RESOLVED_PROMISE;
          }
          return this.trackAsyncTask(this.consumeParsedPromise(parsed));
        } catch (error) {
          if (!this.cleanedUp) {
            this.emitter.emit(
              "messageError",
              new MessageHandlerError("Failed to parse incoming steam message", undefined, error),
            );
          }
          return RESOLVED_PROMISE;
        }
      }
    }

    const base = this.processingTail ?? RESOLVED_PROMISE;
    return this.trackAsyncTask(base.then(() => this.processIncomingData(data)));
  }

  private trackAsyncTask(task: Promise<void>): Promise<void> {
    const clearTail = () => {
      if (this.processingTail === tail) {
        this.processingTail = null;
      }
    };
    const tail = task.then(clearTail, clearTail);
    this.processingTail = tail;
    return task;
  }

  private async consumeParsedPromise(parsedPromise: Promise<ParsedMessage[]>): Promise<void> {
    if (this.cleanedUp) {
      return;
    }

    let parsedMessages: ParsedMessage[];
    try {
      parsedMessages = await parsedPromise;
    } catch (error) {
      if (this.cleanedUp) {
        return;
      }
      this.emitter.emit(
        "messageError",
        new MessageHandlerError("Failed to parse incoming steam message", undefined, error),
      );
      return;
    }

    this.dispatchParsedMessages(parsedMessages);
  }

  private async processIncomingData(data: Buffer): Promise<void> {
    if (this.cleanedUp) {
      return;
    }

    let parsedMessages: ParsedMessage[];

    try {
      parsedMessages = await this.parser.parse(data);
    } catch (error) {
      if (this.cleanedUp) {
        return;
      }
      this.emitter.emit(
        "messageError",
        new MessageHandlerError("Failed to parse incoming steam message", undefined, error),
      );
      return;
    }

    this.dispatchParsedMessages(parsedMessages);
  }

  private dispatchParsedMessages(messages: ParsedMessage[]): void {
    if (this.cleanedUp || messages.length === 0) {
      return;
    }

    for (let i = 0; i < messages.length; i++) {
      if (this.cleanedUp) {
        return;
      }
      const message = messages[i];
      if (!message) {
        continue;
      }

      let currentMessage: ParsedMessage = message;
      let publicMessage: PublicSteamMessage | undefined;
      let serviceNotification: DecodedServiceMethodMessage | undefined;
      let failed = false;

      for (let h = 0; h < this.handlers.length; h++) {
        const handler = this.handlers[h];
        if (!handler?.canHandle(currentMessage)) {
          continue;
        }

        try {
          const decoded = handler.handle(currentMessage);
          if (!decoded) {
            continue;
          }
          currentMessage = decoded;
          if (this.isServiceNotification(decoded)) {
            serviceNotification = decoded;
          } else if (this.isPublicMessage(decoded)) {
            publicMessage = decoded;
          }
        } catch (error) {
          failed = true;
          if (error instanceof UnsupportedSteamMessageError) {
            this.emitter.emit("messageWarning", {
              eMsg: message.eMsg,
              msgName: message.msgName,
              isProto: message.isProto,
              rawBody: message.rawBody,
              message: error.message,
            });
            break;
          }

          const handlerError =
            error instanceof MessageHandlerError
              ? error
              : new MessageHandlerError("Failed to process steam message", message, error);
          this.emitter.emit("messageError", handlerError);
          break;
        }
      }

      if (!failed && serviceNotification) {
        this.emitServiceNotification(serviceNotification);
      } else if (!failed && publicMessage) {
        this.emitPublicMessage(publicMessage);
      }
    }
  }

  private emitPublicMessage(message: PublicSteamMessage): void {
    const msgName = message.msgName as SteamMessageName;
    const hasListeners =
      typeof this.emitter.listenerCount === "function"
        ? this.emitter.listenerCount(msgName) > 0
        : true;
    if (!hasListeners) {
      return;
    }

    try {
      this.emitter.emit(msgName, message as never);
    } catch (error) {
      if (!this.cleanedUp) {
        this.emitter.emit(
          "messageError",
          new MessageHandlerError(`Unhandled error in ${msgName} listener`, message, error),
        );
      }
    }
  }

  private emitServiceNotification(message: DecodedServiceMethodMessage): void {
    const hasListeners =
      typeof this.emitter.listenerCount === "function"
        ? this.emitter.listenerCount("serviceNotification") > 0
        : true;
    if (!hasListeners) {
      return;
    }

    try {
      this.emitter.emit("serviceNotification", message);
    } catch (error) {
      if (!this.cleanedUp) {
        this.emitter.emit(
          "messageError",
          new MessageHandlerError(
            `Unhandled error in serviceNotification listener (${message.msgName})`,
            message,
            error,
          ),
        );
      }
    }
  }

  private isServiceNotification(message: SteamMessage): message is DecodedServiceMethodMessage {
    return isServiceNotificationEMsg(message.eMsg);
  }

  // Service calls are resolved directly on their pending RPC promises by ServiceCallMessenger.
  private isPublicMessage(message: SteamMessage): message is PublicSteamMessage {
    return (
      message.eMsg !== EMsg.k_EMsgServiceMethod &&
      message.eMsg !== EMsg.k_EMsgServiceMethodSendToClient &&
      message.eMsg !== EMsg.k_EMsgServiceMethodResponse
    );
  }
}
