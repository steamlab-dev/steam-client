/**
 * Frames and masks outbound Steam payloads as WebSocket binary frames with backpressure queuing.
 */

import { randomFillSync } from "node:crypto";
import type { Socket } from "node:net";
import { DataSenderError } from "./error";
import type { DataSender } from "./types";

const RESOLVED_PROMISE: Promise<void> = Promise.resolve();
const MASK_POOL_SIZE = 8192;
const MAX_FRAME_PAYLOAD_SIZE = 64 * 1024 * 1024;
const MAX_QUEUED_BYTES = 16 * 1024 * 1024;
const maskPool = Buffer.allocUnsafe(MASK_POOL_SIZE);
let maskPoolOffset = MASK_POOL_SIZE;

interface QueuedWrite {
  frame: Buffer;
  resolve: () => void;
  reject: (err: DataSenderError) => void;
}

function nextMaskOffset(): number {
  if (maskPoolOffset >= MASK_POOL_SIZE) {
    randomFillSync(maskPool);
    maskPoolOffset = 0;
  }
  const offset = maskPoolOffset;
  maskPoolOffset += 4;
  return offset;
}

/**
 * Handles sending data over a WebSocket connection by properly framing
 * and masking the payload according to the WebSocket protocol.
 */
export class WebSocketDataSender implements DataSender {
  private socket: Socket | null = null;
  private drainHandler: (() => void) | null = null;
  private drainCloseHandler: ((hadError: boolean) => void) | null = null;
  private drainErrorHandler: ((err: Error) => void) | null = null;
  private drainReject: ((err: DataSenderError) => void) | null = null;
  private writeQueue: (QueuedWrite | undefined)[] = [];
  private writeQueueIndex = 0;
  private queuedBytes = 0;

  /**
   * Attaches a socket to the sender for future data transmission.
   * @throws {DataSenderError} If already attached or socket is invalid.
   */
  public attach(socket: Socket): void {
    if (!socket) {
      throw new DataSenderError("Socket is required to attach sender");
    }
    if (this.socket) {
      throw new DataSenderError(
        "Sender is already attached. Call cleanUp() before attaching again.",
      );
    }
    this.socket = socket;
  }

  /**
   * Frames, masks, and sends a data buffer over the attached socket.
   * Returns a cached resolved Promise on the synchronous fast path, awaits
   * 'drain' under socket backpressure, and queues concurrent writes in order.
   */
  public send(data: Buffer): Promise<void> {
    if (!Buffer.isBuffer(data)) {
      return Promise.reject(new DataSenderError("Payload must be a Buffer"));
    }

    if (data.length > MAX_FRAME_PAYLOAD_SIZE) {
      return Promise.reject(
        new DataSenderError(
          `Payload length ${data.length} exceeds maximum allowed size of ${MAX_FRAME_PAYLOAD_SIZE} bytes`,
        ),
      );
    }

    const socket = this.socket;
    if (!socket) {
      return Promise.reject(new DataSenderError("Socket is not attached"));
    }

    if (!socket.writable || socket.destroyed) {
      return Promise.reject(new DataSenderError("Socket is not writable"));
    }

    let frame: Buffer;
    try {
      frame = this.createClientFrame(data);
    } catch (error) {
      return Promise.reject(error);
    }

    if (this.drainHandler) {
      if (this.queuedBytes + frame.length > MAX_QUEUED_BYTES) {
        return Promise.reject(
          new DataSenderError(`Send queue exceeded maximum size of ${MAX_QUEUED_BYTES} bytes`),
        );
      }
      return new Promise<void>((resolve, reject) => {
        this.queuedBytes += frame.length;
        this.writeQueue.push({ frame, resolve, reject });
      });
    }

    let wrote: boolean;
    try {
      wrote = socket.write(frame);
    } catch (error) {
      return Promise.reject(
        error instanceof DataSenderError
          ? error
          : new DataSenderError("Failed to write WebSocket frame.", error),
      );
    }

    if (wrote) {
      return RESOLVED_PROMISE;
    }

    if (!socket.writable || socket.destroyed) {
      return Promise.reject(new DataSenderError("Socket closed or errored while awaiting drain."));
    }

    return new Promise<void>((resolve, reject) => {
      this.awaitDrain(socket, resolve, reject);
    });
  }

  /**
   * Detaches the socket and removes any event listeners to prevent memory leaks.
   */
  public cleanUp(): void {
    const socket = this.socket;
    const drainHandler = this.drainHandler;
    const drainCloseHandler = this.drainCloseHandler;
    const drainErrorHandler = this.drainErrorHandler;
    const drainReject = this.drainReject;

    if (socket && drainHandler) {
      socket.off("drain", drainHandler);
    }
    if (socket && drainCloseHandler) {
      socket.off("close", drainCloseHandler);
    }
    if (socket && drainErrorHandler) {
      socket.off("error", drainErrorHandler);
    }

    this.drainHandler = null;
    this.drainCloseHandler = null;
    this.drainErrorHandler = null;
    this.drainReject = null;
    this.socket = null;

    const cleanupError = new DataSenderError("Socket cleaned up while awaiting drain.");
    if (drainReject) {
      drainReject(cleanupError);
    }
    this.rejectQueue(cleanupError);
  }

  /** Detaches socket drain listeners and rejects pending writes for `using` cleanup. */
  public [Symbol.dispose](): void {
    this.cleanUp();
  }

  private awaitDrain(
    socket: Socket,
    resolve: () => void,
    reject: (err: DataSenderError) => void,
  ): void {
    const clearDrainListeners = () => {
      if (this.drainHandler) {
        socket.off("drain", this.drainHandler);
      }
      if (this.drainCloseHandler) {
        socket.off("close", this.drainCloseHandler);
      }
      if (this.drainErrorHandler) {
        socket.off("error", this.drainErrorHandler);
      }
      this.drainHandler = null;
      this.drainCloseHandler = null;
      this.drainErrorHandler = null;
      this.drainReject = null;
    };

    this.drainReject = reject;
    this.drainHandler = () => {
      clearDrainListeners();
      resolve();
      this.flushQueue();
    };
    this.drainCloseHandler = () => {
      clearDrainListeners();
      const abortError = new DataSenderError("Socket closed while awaiting drain.");
      reject(abortError);
      this.rejectQueue(abortError);
    };
    this.drainErrorHandler = (err: Error) => {
      clearDrainListeners();
      const abortError = new DataSenderError("Socket errored while awaiting drain.", err);
      reject(abortError);
      this.rejectQueue(abortError);
    };

    socket.once("drain", this.drainHandler);
    socket.once("close", this.drainCloseHandler);
    socket.once("error", this.drainErrorHandler);
  }

  private flushQueue(): void {
    while (this.writeQueueIndex < this.writeQueue.length && !this.drainHandler) {
      const socket = this.socket;
      if (!socket?.writable || socket.destroyed) {
        this.rejectQueue(new DataSenderError("Socket is not writable"));
        return;
      }

      const idx = this.writeQueueIndex++;
      const next = this.writeQueue[idx];
      this.writeQueue[idx] = undefined;
      if (this.writeQueueIndex >= this.writeQueue.length) {
        this.writeQueue.length = 0;
        this.writeQueueIndex = 0;
      } else if (this.writeQueueIndex >= 16 && this.writeQueueIndex * 2 >= this.writeQueue.length) {
        this.writeQueue = this.writeQueue.slice(this.writeQueueIndex);
        this.writeQueueIndex = 0;
      }
      if (!next) {
        continue;
      }
      this.queuedBytes = Math.max(0, this.queuedBytes - next.frame.length);

      let wrote: boolean;
      try {
        wrote = socket.write(next.frame);
      } catch (error) {
        const writeError =
          error instanceof DataSenderError
            ? error
            : new DataSenderError("Failed to write WebSocket frame.", error);
        next.reject(writeError);
        this.rejectQueue(writeError);
        return;
      }

      if (wrote) {
        next.resolve();
      } else if (!socket.writable || socket.destroyed) {
        const abortError = new DataSenderError("Socket closed or errored while awaiting drain.");
        next.reject(abortError);
        this.rejectQueue(abortError);
        return;
      } else {
        this.awaitDrain(socket, next.resolve, next.reject);
        return;
      }
    }
  }

  private rejectQueue(error: DataSenderError): void {
    if (this.writeQueueIndex >= this.writeQueue.length) {
      this.writeQueue.length = 0;
      this.writeQueueIndex = 0;
      this.queuedBytes = 0;
      return;
    }
    const pending =
      this.writeQueueIndex === 0 ? this.writeQueue : this.writeQueue.slice(this.writeQueueIndex);
    this.writeQueue = [];
    this.writeQueueIndex = 0;
    this.queuedBytes = 0;
    for (const item of pending) {
      item?.reject(error);
    }
  }

  private createClientFrame(data: Buffer): Buffer {
    const payloadLength = data.length;
    let headerLength: number;
    let offset = 2;
    if (payloadLength <= 125) {
      headerLength = 6;
    } else if (payloadLength <= 65535) {
      headerLength = 8;
    } else {
      headerLength = 14;
    }

    const frame = Buffer.allocUnsafe(headerLength + payloadLength);
    frame[0] = 0x82; // FIN bit set, binary frame
    if (payloadLength <= 125) {
      frame[1] = 0x80 | payloadLength; // MASK bit set
    } else if (payloadLength <= 65535) {
      frame[1] = 0x80 | 126; // MASK bit set, 126 indicates 16-bit length
      frame.writeUInt16BE(payloadLength, offset);
      offset += 2;
    } else {
      frame[1] = 0x80 | 127; // MASK bit set, 127 indicates 64-bit length
      frame.writeBigUInt64BE(BigInt(payloadLength), offset);
      offset += 8;
    }

    const poolPos = nextMaskOffset();
    const m0 = maskPool[poolPos] as number;
    const m1 = maskPool[poolPos + 1] as number;
    const m2 = maskPool[poolPos + 2] as number;
    const m3 = maskPool[poolPos + 3] as number;

    frame[offset] = m0;
    frame[offset + 1] = m1;
    frame[offset + 2] = m2;
    frame[offset + 3] = m3;
    offset += 4;

    const alignedLength = payloadLength & ~3;
    let i = 0;
    let dst = offset;
    for (; i < alignedLength; i += 4, dst += 4) {
      frame[dst] = (data[i] as number) ^ m0;
      frame[dst + 1] = (data[i + 1] as number) ^ m1;
      frame[dst + 2] = (data[i + 2] as number) ^ m2;
      frame[dst + 3] = (data[i + 3] as number) ^ m3;
    }
    if (i < payloadLength) {
      frame[dst] = (data[i] as number) ^ m0;
      if (i + 1 < payloadLength) {
        frame[dst + 1] = (data[i + 1] as number) ^ m1;
        if (i + 2 < payloadLength) {
          frame[dst + 2] = (data[i + 2] as number) ^ m2;
        }
      }
    }

    return frame;
  }
}
