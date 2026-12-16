import { randomFillSync } from "node:crypto";
import type { Socket } from "node:net";
import DataSenderError from "./error";
import type { DataSender } from "./types";

const RESOLVED_PROMISE: Promise<void> = Promise.resolve();
const MASK_POOL_SIZE = 8192;
const maskPool = Buffer.allocUnsafe(MASK_POOL_SIZE);
let maskPoolOffset = MASK_POOL_SIZE;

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
export default class WebSocketDataSender implements DataSender {
  private socket: Socket | null = null;
  private drainHandler: (() => void) | null = null;
  private drainAbortHandler: ((err?: Error) => void) | null = null;
  private drainReject: ((err: DataSenderError) => void) | null = null;

  /**
   * Attaches a socket to the sender for future data transmission.
   */
  public attach(socket: Socket): void {
    this.socket = socket;
  }

  /**
   * Detaches the socket and removes any event listeners to prevent memory leaks.
   */
  public cleanUp(): void {
    const socket = this.socket;
    const drainHandler = this.drainHandler;
    const drainAbortHandler = this.drainAbortHandler;
    const drainReject = this.drainReject;

    if (socket && drainHandler) {
      socket.off("drain", drainHandler);
    }
    if (socket && drainAbortHandler) {
      socket.off("close", drainAbortHandler);
      socket.off("error", drainAbortHandler);
    }

    this.drainHandler = null;
    this.drainAbortHandler = null;
    this.drainReject = null;
    this.socket = null;

    if (drainReject) {
      drainReject(new DataSenderError("Socket cleaned up while awaiting drain."));
    }
  }

  /**
   * Frames, masks, and sends a data buffer over the attached socket.
   * Returns a cached resolved Promise on the synchronous fast path and awaits
   * 'drain' only under socket backpressure.
   */
  public send(data: Buffer): Promise<void> {
    const socket = this.socket;
    if (!socket) {
      return Promise.reject(new DataSenderError("Socket is not attached"));
    }

    if (this.drainHandler) {
      return Promise.reject(new DataSenderError("Cannot send new data while awaiting drain."));
    }

    if (!socket.writable) {
      return Promise.reject(new DataSenderError("Socket is not writable"));
    }

    let frame: Buffer;
    try {
      frame = this.createClientFrame(data);
    } catch (error) {
      return Promise.reject(error);
    }

    if (socket.write(frame)) {
      return RESOLVED_PROMISE;
    }

    return new Promise<void>((resolve, reject) => {
      const clearDrainListeners = () => {
        if (this.drainHandler) {
          socket.off("drain", this.drainHandler);
        }
        if (this.drainAbortHandler) {
          socket.off("close", this.drainAbortHandler);
          socket.off("error", this.drainAbortHandler);
        }
        this.drainHandler = null;
        this.drainAbortHandler = null;
        this.drainReject = null;
      };

      this.drainReject = reject;
      this.drainHandler = () => {
        clearDrainListeners();
        resolve();
      };
      this.drainAbortHandler = (err?: Error) => {
        clearDrainListeners();
        reject(new DataSenderError("Socket closed or errored while awaiting drain.", err));
      };

      socket.once("drain", this.drainHandler);
      socket.once("close", this.drainAbortHandler);
      socket.once("error", this.drainAbortHandler);
    });
  }

  /**
   * Creates a WebSocket frame with a masked payload for client-to-server communication.
   */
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

    // 4-byte unrolled XOR masking loop avoids per-byte modulo/branching overhead.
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
