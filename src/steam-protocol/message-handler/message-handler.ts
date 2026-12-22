/**
 * Serializes inbound socket payloads through the parser and ordered handler chain, emitting decoded Steam messages.
 */

import { EMsg } from "@/common/steam-language";
import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import type { Connection } from "@/connection/connection";
import { MessageHandlerError, UnsupportedSteamMessageError } from "@/steam-protocol/error";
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
const MAX_QUEUED_FRAMES = 4_096;

export class MessageHandler {
  private handlers: MsgHandler[] = [];
  private pendingFrames: (Buffer | undefined)[] = [];
  private pendingFrameIndex = 0;
  private cleanedUp = false;
  private activeAsyncTask: Promise<void> | null = null;
  private idleResolvers: (() => void)[] = [];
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
    if (items.length === 0) {
      return;
    }
    this.handlers = [...this.handlers, ...items];
  }

  /** Detaches socket data listener without tearing down in-flight async parsing. */
  public stopListening(): void {
    this.connection.off("data", this.handleIncomingData);
  }

  /** Whether an async message parse/dispatch task is currently in flight. */
  public hasPendingWork(): boolean {
    return this.activeAsyncTask !== null || this.pendingFrameIndex < this.pendingFrames.length;
  }

  /** Resolves once all currently queued async parse/dispatch tasks complete. */
  public waitForIdle(): Promise<void> {
    if (!this.hasPendingWork()) {
      return RESOLVED_PROMISE;
    }
    return new Promise<void>((resolve) => {
      this.idleResolvers.push(resolve);
    });
  }

  public cleanUp(): void {
    this.cleanedUp = true;
    this.stopListening();
    this.handlers = [];
    this.pendingFrames.length = 0;
    this.pendingFrameIndex = 0;
    this.resolveIdleWaiters();
  }

  /** Unsubscribes from incoming connection data for `using` cleanup. */
  public [Symbol.dispose](): void {
    this.cleanUp();
  }

  private handleIncomingData(data: Buffer): void {
    if (this.cleanedUp) {
      return;
    }

    if (this.activeAsyncTask !== null) {
      if (this.pendingFrames.length - this.pendingFrameIndex >= MAX_QUEUED_FRAMES) {
        this.pendingFrames.length = 0;
        this.pendingFrameIndex = 0;
        this.emitter.emit(
          "messageError",
          new MessageHandlerError(
            `Incoming message queue exceeded maximum of ${MAX_QUEUED_FRAMES} frames`,
            undefined,
          ),
        );
        return;
      }
      this.pendingFrames.push(data);
      return;
    }

    try {
      const parsed = this.parser.parseSyncOrAsync(data);
      if (!(parsed instanceof Promise)) {
        this.dispatchParsedMessages(parsed);
        return;
      }
      this.startAsyncDrain(parsed);
    } catch (error) {
      if (!this.cleanedUp) {
        this.emitter.emit(
          "messageError",
          new MessageHandlerError("Failed to parse incoming steam message", undefined, error),
        );
      }
    }
  }

  private startAsyncDrain(firstParsedPromise: Promise<ParsedMessage[]>): void {
    const task = this.drainAsyncQueue(firstParsedPromise).finally(() => {
      if (this.activeAsyncTask === task) {
        this.activeAsyncTask = null;
      }
      if (!this.hasPendingWork()) {
        this.resolveIdleWaiters();
      }
    });
    this.activeAsyncTask = task;
  }

  private async settleParsedPromise(parsedPromise: Promise<ParsedMessage[]>): Promise<void> {
    try {
      const parsedMessages = await parsedPromise;
      if (!this.cleanedUp) {
        this.dispatchParsedMessages(parsedMessages);
      }
    } catch (error) {
      if (!this.cleanedUp) {
        this.emitter.emit(
          "messageError",
          new MessageHandlerError("Failed to parse incoming steam message", undefined, error),
        );
      }
    }
  }

  private async drainAsyncQueue(firstParsedPromise: Promise<ParsedMessage[]>): Promise<void> {
    await this.settleParsedPromise(firstParsedPromise);

    while (!this.cleanedUp && this.pendingFrameIndex < this.pendingFrames.length) {
      const idx = this.pendingFrameIndex++;
      const nextFrame = this.pendingFrames[idx];
      this.pendingFrames[idx] = undefined;
      if (this.pendingFrameIndex >= this.pendingFrames.length) {
        this.pendingFrames.length = 0;
        this.pendingFrameIndex = 0;
      } else if (
        this.pendingFrameIndex >= 16 &&
        this.pendingFrameIndex * 2 >= this.pendingFrames.length
      ) {
        this.pendingFrames = this.pendingFrames.slice(this.pendingFrameIndex);
        this.pendingFrameIndex = 0;
      }
      if (!nextFrame) {
        continue;
      }

      try {
        const parsed = this.parser.parseSyncOrAsync(nextFrame);
        if (parsed instanceof Promise) {
          await this.settleParsedPromise(parsed);
        } else {
          this.dispatchParsedMessages(parsed);
        }
      } catch (error) {
        if (!this.cleanedUp) {
          this.emitter.emit(
            "messageError",
            new MessageHandlerError("Failed to parse incoming steam message", undefined, error),
          );
        }
      }
    }
  }

  private resolveIdleWaiters(): void {
    if (this.idleResolvers.length === 0) {
      return;
    }
    const resolvers = this.idleResolvers;
    this.idleResolvers = [];
    for (const resolve of resolvers) {
      resolve();
    }
  }

  private dispatchParsedMessages(messages: ParsedMessage[]): void {
    if (this.cleanedUp || messages.length === 0) {
      return;
    }

    const handlersSnapshot = this.handlers;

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

      for (let h = 0; h < handlersSnapshot.length; h++) {
        if (this.cleanedUp) {
          return;
        }
        const handler = handlersSnapshot[h];
        if (!handler) {
          continue;
        }

        try {
          if (!handler.canHandle(currentMessage)) {
            continue;
          }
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

      if (this.cleanedUp) {
        return;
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
    if (this.emitter.listenerCount(msgName) === 0) {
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
    if (this.emitter.listenerCount("serviceNotification") === 0) {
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

  private isPublicMessage(message: SteamMessage): message is PublicSteamMessage {
    return (
      message.eMsg !== EMsg.k_EMsgServiceMethod &&
      message.eMsg !== EMsg.k_EMsgServiceMethodSendToClient &&
      message.eMsg !== EMsg.k_EMsgServiceMethodResponse
    );
  }
}
