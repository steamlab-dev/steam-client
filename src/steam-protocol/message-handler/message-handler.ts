import { EMsg } from "@/common/steam-language";
import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type Connection from "@/connection/connection";
import { SteamProtocolError, UnsupportedSteamMessageError } from "../error";
import type MessageParser from "./parser";
import type {
  MessageHandlerEvents,
  MsgHandler,
  ParsedMessage,
  PublicSteamMessage,
  SteamMessage,
  SteamMessageName,
  SteamMessages,
} from "./types";

export class MessageHandlerError extends SteamProtocolError {
  constructor(
    messageOrCause: unknown,
    public readonly rawMessage: ParsedMessage | undefined,
    cause?: unknown,
  ) {
    super(messageOrCause, "handler", cause);
  }
}

const RESOLVED_PROMISE: Promise<void> = Promise.resolve();

export default class MessageHandler {
  private readonly handlers: MsgHandler[] = [];
  private cleanedUp = false;
  private processingTail: Promise<void> | null = null;

  constructor(
    private readonly connection: Connection,
    private readonly emitter: TypedEventEmitter<MessageHandlerEvents>,
    private readonly parser: MessageParser,
  ) {
    this.handleIncomingData = this.handleIncomingData.bind(this);
    this.connection.on("data", this.handleIncomingData);
  }

  public addHandler(...items: MsgHandler[]): void {
    this.handlers.push(...items);
  }

  public cleanUp() {
    this.cleanedUp = true;
    this.connection.off("data", this.handleIncomingData);
    this.handlers.length = 0;
  }

  /**
   * Processes incoming WebSocket frames synchronously when idle and serializes
   * through a promise queue only when an async gunzip/parse is in flight.
   */
  private handleIncomingData(data: Buffer): Promise<void> {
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
              "steam-message-error",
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
        "steam-message-error",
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
        "steam-message-error",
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

    let currentBatch: SteamMessages | null = null;

    for (let i = 0; i < messages.length; i++) {
      if (this.cleanedUp) {
        return;
      }
      const message = messages[i];
      if (!message) {
        continue;
      }

      let currentMessage: ParsedMessage = message;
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
          if (this.isPublicMessage(decoded)) {
            const msgName = decoded.msgName as SteamMessageName;
            // Flush current batch before overwriting an existing msgName so no messages are lost.
            if (currentBatch !== null && msgName in currentBatch) {
              this.emitMessageBatch(currentBatch);
              if (this.cleanedUp) {
                return;
              }
              currentBatch = null;
            }
            if (currentBatch === null) {
              currentBatch = Object.create(null) as SteamMessages;
            }
            currentBatch[msgName] = decoded as never;
          }
        } catch (error) {
          if (error instanceof UnsupportedSteamMessageError) {
            this.emitter.emit("steam-message-warning", {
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
          this.emitter.emit("steam-message-error", handlerError);
          break;
        }
      }
    }

    if (!this.cleanedUp && currentBatch !== null) {
      this.emitMessageBatch(currentBatch);
    }
  }

  private emitMessageBatch(batch: SteamMessages): void {
    try {
      this.emitter.emit("steam-messages", batch);
    } catch (error) {
      if (!this.cleanedUp) {
        this.emitter.emit(
          "steam-message-error",
          new MessageHandlerError("Unhandled error in steam-messages listener", undefined, error),
        );
      }
    }
  }

  // Service calls are resolved directly on their pending RPC promises by ServiceCallMessenger.
  private isPublicMessage(message: SteamMessage): message is PublicSteamMessage {
    return (
      message.eMsg !== EMsg.k_EMsgServiceMethod && message.eMsg !== EMsg.k_EMsgServiceMethodResponse
    );
  }
}
