import { EMsg } from "@/common/steam-language";
import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type Connection from "@/connection/connection";
import { SteamProtocolError } from "../error";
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

export default class MessageHandler {
  private readonly handlers: MsgHandler[] = [];
  private cleanedUp = false;
  private processingQueue: Promise<void> = Promise.resolve();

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
  }

  private handleIncomingData(data: Buffer): Promise<void> {
    const task = this.processingQueue.then(() => this.processIncomingData(data));
    // Keep the queue alive even if a task rejects unexpectedly.
    this.processingQueue = task.catch(() => {});
    return task;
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

    if (this.cleanedUp) {
      return;
    }

    const batches = this.collectPublicMessageBatches(parsedMessages);

    for (const steamMessages of batches) {
      if (this.cleanedUp) {
        return;
      }
      if (this.hasMessages(steamMessages)) {
        this.emitter.emit("steam-messages", steamMessages);
      }
    }
  }

  private collectPublicMessageBatches(messages: ParsedMessage[]): SteamMessages[] {
    const batches: SteamMessages[] = [];
    let currentBatch = Object.create(null) as SteamMessages;

    for (const message of messages) {
      if (this.isFiltered(message)) {
        continue;
      }

      this.runHandlersForMessage(message, (decodedMessage) => {
        if (this.isPublicMessage(decodedMessage)) {
          const msgName = decodedMessage.msgName as SteamMessageName;
          // Flush current batch before overwriting an existing msgName so no messages are lost.
          if (msgName in currentBatch) {
            batches.push(currentBatch);
            currentBatch = Object.create(null) as SteamMessages;
          }
          this.setMessage(currentBatch, decodedMessage);
        }
      });
    }

    if (this.hasMessages(currentBatch)) {
      batches.push(currentBatch);
    }

    return batches;
  }

  /**
   * Executes handler chain for a single parsed message.
   * Stops at the first handler error and emits "steam-message-error".
   */
  private runHandlersForMessage(
    message: ParsedMessage,
    onDecodedMessage: (decodedMessage: SteamMessage) => void,
  ): void {
    let currentMessage: ParsedMessage = message;

    for (const handler of this.handlers) {
      if (!handler.canHandle(currentMessage)) {
        continue;
      }

      try {
        const decoded = handler.handle(currentMessage);
        if (!decoded) {
          continue;
        }
        currentMessage = decoded;
        onDecodedMessage(decoded);
      } catch (error) {
        const handlerError =
          error instanceof MessageHandlerError
            ? error
            : new MessageHandlerError("Failed to process steam message", message, error);
        this.emitter.emit("steam-message-error", handlerError);
        break;
      }
    }
  }

  /**
   * Check if message should be filtered from event emission
   */
  private isFiltered(_message: ParsedMessage): boolean {
    return false;
  }

  private isPublicMessage(message: SteamMessage): message is PublicSteamMessage {
    return (
      message.eMsg !== EMsg.k_EMsgServiceMethod && message.eMsg !== EMsg.k_EMsgServiceMethodResponse
    );
  }

  private hasMessages(messages: SteamMessages): boolean {
    for (const _name in messages) {
      return true;
    }
    return false;
  }

  private setMessage(messages: SteamMessages, message: PublicSteamMessage): void {
    const msgName = message.msgName as SteamMessageName;
    messages[msgName] = message as never;
  }
}
