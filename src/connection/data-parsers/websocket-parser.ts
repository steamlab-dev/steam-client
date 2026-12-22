/**
 * Incremental RFC 6455 WebSocket frame parser that decodes incoming socket bytes into complete Steam message buffers.
 */

import { randomBytes } from "node:crypto";
import type { Socket } from "node:net";
import type { TypedEventEmitter } from "@/common/typed-event-emitter";
import { sanitizeRemoteText } from "@/connection/common/http-response";
import { DataParserError as ParserError } from "./error";
import type { DataParser, DataParserCallbacks, DataParserEvents } from "./types";

const WebSocketOpcode = {
  CONTINUATION: 0x0,
  TEXT: 0x1,
  BINARY: 0x2,
  CLOSE: 0x8,
  PING: 0x9,
  PONG: 0xa,
} as const;

const FIN_BIT = 0x80;
const RSV_BITS = 0x70;
const OPCODE_MASK = 0x0f;

const MASK_BIT = 0x80;
const PAYLOAD_LEN_MASK = 0x7f;

const TWO_BYTE_PAYLOAD_LEN = 126;
const EIGHT_BYTE_PAYLOAD_LEN = 127;
const MAX_FRAME_PAYLOAD_SIZE = 64 * 1024 * 1024; // 64 MiB safety cap against OOM DoS
const MAX_BUFFER_SIZE = MAX_FRAME_PAYLOAD_SIZE + 65_536;
const MAX_FRAGMENT_COUNT = 4_096;
const MAX_OUTBOUND_PONG_BACKLOG = 16 * 1024 * 1024;
const SLAB_COMPACT_MAX_REMAINDER = 4096;
const SLAB_COMPACT_MIN_BACKING = 8192;
const EMPTY_BUFFER = Buffer.alloc(0);

function isValidWireCloseCode(code: number): boolean {
  return (
    (code >= 1000 && code <= 1003) ||
    (code >= 1007 && code <= 1014) ||
    (code >= 3000 && code <= 4999)
  );
}

/**
 * Parses raw data from a socket into discrete WebSocket message payloads.
 * Uses an O(1) chunk queue to avoid O(n^2) Buffer.concat copies and compacts
 * small trailing remainders so large backing ArrayBuffers are never pinned.
 */
export class WebSocketDataParser implements DataParser {
  private chunks: Buffer[] = [];
  private chunkIndex = 0;
  private headOffset = 0;
  private bufferedBytes = 0;
  private readonly fragmentChunks: Buffer[] = [];
  private fragmentBytes = 0;
  private fragmentCount = 0;
  private isFragmentedMessage = false;
  private socket: Socket | null = null;
  private dataHandler: ((data: Buffer) => void) | null = null;
  private isAttached = false;
  private readonly onData: (payload: Buffer) => void;
  private readonly onError: (error: ParserError) => void;

  constructor(
    callbacksOrEmitter:
      | DataParserCallbacks
      | TypedEventEmitter<DataParserEvents & { dataParseError?: (error: ParserError) => void }>,
  ) {
    if ("onData" in callbacksOrEmitter) {
      this.onData = callbacksOrEmitter.onData;
      this.onError = callbacksOrEmitter.onError;
    } else {
      this.onData = (payload) => callbacksOrEmitter.emit("data", payload);
      this.onError = (error) =>
        (
          callbacksOrEmitter as TypedEventEmitter<{
            data: (payload: Buffer) => void;
            dataParseError: (err: ParserError) => void;
          }>
        ).emit("dataParseError", error);
    }
  }

  /**
   * Attaches the parser to a socket and starts listening for incoming data.
   * @throws {ParserError} If the parser is already attached to a socket.
   */
  public attach(socket: Socket): void {
    if (this.isAttached) {
      throw new ParserError("Parser is already attached. Call cleanUp() before attaching again.");
    }
    this.socket = socket;
    this.isAttached = true;
    this.setupDataHandler();
  }

  /**
   * Returns the current size of the internal data buffer in bytes.
   */
  public getBufferSize(): number {
    return this.bufferedBytes;
  }

  /**
   * Detaches the parser from the socket, removes event listeners, and resets the internal state.
   */
  public cleanUp(): void {
    if (!this.isAttached) {
      return;
    }

    if (this.socket && this.dataHandler) {
      this.socket.off("data", this.dataHandler);
    }

    this.socket = null;
    this.dataHandler = null;
    this.resetBuffer();
    this.isAttached = false;
  }

  /** Detaches socket listeners and clears buffered frames for `using` cleanup. */
  public [Symbol.dispose](): void {
    this.cleanUp();
  }

  private resetBuffer(): void {
    this.chunks.length = 0;
    this.chunkIndex = 0;
    this.headOffset = 0;
    this.bufferedBytes = 0;
    this.fragmentChunks.length = 0;
    this.fragmentBytes = 0;
    this.fragmentCount = 0;
    this.isFragmentedMessage = false;
  }

  private setupDataHandler(): void {
    this.dataHandler = (data: Buffer) => {
      this.processIncomingChunk(data);
    };

    this.socket?.on("data", this.dataHandler);
    if (typeof this.socket?.resume === "function") {
      this.socket.resume();
    }
  }

  /**
   * Appends incoming data and emits all complete WebSocket frames directly,
   * stopping immediately if a fatal error/CLOSE occurs or a listener detaches the parser.
   */
  private processIncomingChunk(data: Buffer): void {
    if (!this.isAttached || !data.length) {
      return;
    }

    if (this.bufferedBytes + data.length > MAX_BUFFER_SIZE) {
      this.cleanUp();
      this.onError(
        new ParserError(
          "Failed to parse WebSocket frame",
          new ParserError(`WebSocket buffer exceeded maximum size of ${MAX_BUFFER_SIZE} bytes`),
        ),
      );
      return;
    }

    this.chunks.push(data);
    this.bufferedBytes += data.length;

    let pendingPongPayload: Buffer | null = null;

    while (this.isAttached && this.bufferedBytes >= 2) {
      let frame: Buffer | { control: "ping"; payload: Buffer } | "control" | null;
      try {
        frame = this.parseNextFrame();
      } catch (error) {
        this.cleanUp();
        this.onError(new ParserError("Failed to parse WebSocket frame", error));
        return;
      }

      if (frame === null) {
        break;
      }
      if (typeof frame === "object" && "control" in frame) {
        // Coalesce multiple PING frames within the same chunk per RFC 6455 §5.5.2.
        pendingPongPayload = frame.payload;
        continue;
      }
      if (frame !== "control") {
        this.onData(frame);
      }
    }

    if (pendingPongPayload && this.isAttached) {
      this.sendControlFrame(WebSocketOpcode.PONG, pendingPongPayload);
    }

    // Prevent a tiny partial frame tail from pinning a large backing ArrayBuffer.
    if (this.isAttached && this.chunks.length - this.chunkIndex === 1 && this.bufferedBytes > 0) {
      const head = this.chunks[this.chunkIndex];
      if (
        head &&
        this.bufferedBytes <= SLAB_COMPACT_MAX_REMAINDER &&
        head.buffer.byteLength >= SLAB_COMPACT_MIN_BACKING
      ) {
        this.chunks[this.chunkIndex] = Buffer.from(
          head.subarray(this.headOffset, this.headOffset + this.bufferedBytes),
        );
        this.headOffset = 0;
      }
    }
  }

  private peekByte(offset: number): number {
    let remaining = offset;
    for (let i = this.chunkIndex; i < this.chunks.length; i++) {
      const chunk = this.chunks[i];
      if (!chunk) {
        break;
      }
      const start = i === this.chunkIndex ? this.headOffset : 0;
      const available = chunk.length - start;
      if (remaining < available) {
        return chunk[start + remaining] ?? 0;
      }
      remaining -= available;
    }
    return 0;
  }

  private peekUInt16BE(offset: number): number {
    const head = this.chunks[this.chunkIndex];
    if (head && this.headOffset + offset + 2 <= head.length) {
      return head.readUInt16BE(this.headOffset + offset);
    }
    return (this.peekByte(offset) << 8) | this.peekByte(offset + 1);
  }

  private peekBigUInt64BE(offset: number): bigint {
    const head = this.chunks[this.chunkIndex];
    if (head && this.headOffset + offset + 8 <= head.length) {
      return head.readBigUInt64BE(this.headOffset + offset);
    }
    let result = 0n;
    for (let i = 0; i < 8; i++) {
      result = (result << 8n) | BigInt(this.peekByte(offset + i));
    }
    return result;
  }

  private advanceChunk(): void {
    this.chunks[this.chunkIndex] = EMPTY_BUFFER;
    this.chunkIndex += 1;
    this.headOffset = 0;
    if (this.chunkIndex >= this.chunks.length) {
      this.chunks.length = 0;
      this.chunkIndex = 0;
    } else if (this.chunkIndex >= 16 && this.chunkIndex * 2 >= this.chunks.length) {
      this.chunks = this.chunks.slice(this.chunkIndex);
      this.chunkIndex = 0;
    }
  }

  private consume(byteCount: number): void {
    let remaining = byteCount;
    this.bufferedBytes -= byteCount;

    while (remaining > 0 && this.chunkIndex < this.chunks.length) {
      const head = this.chunks[this.chunkIndex];
      if (!head) {
        break;
      }
      const available = head.length - this.headOffset;
      if (remaining < available) {
        this.headOffset += remaining;
        return;
      }
      remaining -= available;
      this.advanceChunk();
    }
  }

  private extractPayload(headerSize: number, payloadLength: number): Buffer {
    if (payloadLength === 0) {
      this.consume(headerSize);
      return EMPTY_BUFFER;
    }

    const totalFrameSize = headerSize + payloadLength;
    const head = this.chunks[this.chunkIndex];
    if (head && this.headOffset + totalFrameSize <= head.length) {
      const payloadStart = this.headOffset + headerSize;
      const payloadEnd = payloadStart + payloadLength;
      const view = head.subarray(payloadStart, payloadEnd);
      const shouldCopy =
        head.buffer.byteLength >= SLAB_COMPACT_MIN_BACKING &&
        head.buffer.byteLength > payloadLength * 2;
      const payload = shouldCopy ? Buffer.from(view) : view;
      this.consume(totalFrameSize);
      return payload;
    }

    this.consume(headerSize);
    const out = Buffer.allocUnsafe(payloadLength);
    let written = 0;

    while (written < payloadLength && this.chunkIndex < this.chunks.length) {
      const chunk = this.chunks[this.chunkIndex];
      if (!chunk) {
        break;
      }
      const available = chunk.length - this.headOffset;
      const toCopy = Math.min(available, payloadLength - written);
      chunk.copy(out, written, this.headOffset, this.headOffset + toCopy);
      written += toCopy;
      this.bufferedBytes -= toCopy;

      if (toCopy === available) {
        this.advanceChunk();
      } else {
        this.headOffset += toCopy;
      }
    }

    return out;
  }

  private parseNextFrame(): Buffer | { control: "ping"; payload: Buffer } | "control" | null {
    if (this.bufferedBytes < 2) {
      return null;
    }

    const head = this.chunks[this.chunkIndex];
    let firstByte: number;
    let secondByte: number;
    if (head && this.headOffset + 2 <= head.length) {
      firstByte = head[this.headOffset] as number;
      secondByte = head[this.headOffset + 1] as number;
    } else {
      firstByte = this.peekByte(0);
      secondByte = this.peekByte(1);
    }

    const isFinal = (firstByte & FIN_BIT) !== 0;
    const opcode = firstByte & OPCODE_MASK;

    if ((firstByte & RSV_BITS) !== 0) {
      throw new ParserError("Reserved bits are set without a negotiated extension");
    }

    const isControlFrame =
      opcode === WebSocketOpcode.CLOSE ||
      opcode === WebSocketOpcode.PING ||
      opcode === WebSocketOpcode.PONG;

    if (isControlFrame && !isFinal) {
      throw new ParserError("WebSocket control frames must not be fragmented");
    }

    const isBinary = opcode === WebSocketOpcode.BINARY;
    const isContinuation = opcode === WebSocketOpcode.CONTINUATION;

    if (!isControlFrame && !isBinary && !isContinuation) {
      throw new ParserError(
        `Unsupported WebSocket frame received. FIN: ${isFinal}, Opcode: 0x${opcode.toString(16)}`,
      );
    }

    if (isBinary && this.isFragmentedMessage) {
      throw new ParserError(
        "Unexpected binary frame received while previous fragmented message is incomplete",
      );
    }

    if (isContinuation && !this.isFragmentedMessage) {
      throw new ParserError("Unexpected continuation frame received without an active fragment");
    }

    if ((secondByte & MASK_BIT) !== 0) {
      throw new ParserError("Received masked frame from server (protocol violation)");
    }

    let payloadLength = secondByte & PAYLOAD_LEN_MASK;
    let headerSize = 2;

    if (isControlFrame && payloadLength > 125) {
      throw new ParserError("WebSocket control frame payload length cannot exceed 125 bytes");
    }

    if (payloadLength === TWO_BYTE_PAYLOAD_LEN) {
      if (this.bufferedBytes < 4) {
        return null;
      }
      payloadLength = this.peekUInt16BE(2);
      if (payloadLength < 126) {
        throw new ParserError("Non-minimal 16-bit WebSocket frame length encoding");
      }
      headerSize = 4;
    } else if (payloadLength === EIGHT_BYTE_PAYLOAD_LEN) {
      if (this.bufferedBytes < 10) {
        return null;
      }
      const bigIntLength = this.peekBigUInt64BE(2);

      if (bigIntLength > BigInt(Number.MAX_SAFE_INTEGER)) {
        throw new ParserError("Frame payload length exceeds maximum safe integer");
      }

      payloadLength = Number(bigIntLength);
      if (payloadLength < 65_536) {
        throw new ParserError("Non-minimal 64-bit WebSocket frame length encoding");
      }
      headerSize = 10;
    }

    if (payloadLength > MAX_FRAME_PAYLOAD_SIZE) {
      throw new ParserError(
        `Frame payload length ${payloadLength} exceeds maximum allowed size of ${MAX_FRAME_PAYLOAD_SIZE} bytes`,
      );
    }

    const totalFrameSize = headerSize + payloadLength;
    if (this.bufferedBytes < totalFrameSize) {
      return null;
    }

    if (isControlFrame) {
      if (opcode === WebSocketOpcode.CLOSE) {
        const closePayload = this.extractPayload(headerSize, payloadLength);
        this.handleCloseFrame(closePayload);
      } else if (opcode === WebSocketOpcode.PING) {
        const pingPayload = this.extractPayload(headerSize, payloadLength);
        return { control: "ping", payload: pingPayload };
      } else {
        this.consume(totalFrameSize);
      }
      return "control";
    }

    const payload = this.extractPayload(headerSize, payloadLength);

    if (!this.isFragmentedMessage && isFinal) {
      return payload;
    }

    this.fragmentCount += 1;
    if (this.fragmentCount > MAX_FRAGMENT_COUNT) {
      throw new ParserError(
        `Fragmented message exceeded maximum fragment count of ${MAX_FRAGMENT_COUNT}`,
      );
    }

    if (this.fragmentBytes + payload.length > MAX_FRAME_PAYLOAD_SIZE) {
      throw new ParserError(
        `Fragmented message length exceeds maximum allowed size of ${MAX_FRAME_PAYLOAD_SIZE} bytes`,
      );
    }

    this.isFragmentedMessage = true;
    if (payload.length > 0) {
      this.fragmentChunks.push(payload);
      this.fragmentBytes += payload.length;
    }

    if (!isFinal) {
      return "control";
    }

    const assembled =
      this.fragmentChunks.length === 0
        ? EMPTY_BUFFER
        : this.fragmentChunks.length === 1
          ? (this.fragmentChunks[0] ?? EMPTY_BUFFER)
          : Buffer.concat(this.fragmentChunks, this.fragmentBytes);
    this.fragmentChunks.length = 0;
    this.fragmentBytes = 0;
    this.fragmentCount = 0;
    this.isFragmentedMessage = false;
    return assembled;
  }

  private handleCloseFrame(payload: Buffer): never {
    if (payload.length === 1) {
      this.sendControlFrame(WebSocketOpcode.CLOSE, EMPTY_BUFFER);
      throw new ParserError("Steam closed the connection (invalid 1-byte close payload).");
    }

    if (payload.length >= 2) {
      const code = payload.readUInt16BE(0);
      const reason =
        payload.length > 2 ? sanitizeRemoteText(payload.subarray(2).toString("utf8"), 128) : "";
      const echoPayload = isValidWireCloseCode(code) ? payload.subarray(0, 2) : EMPTY_BUFFER;
      this.sendControlFrame(WebSocketOpcode.CLOSE, echoPayload);
      const detail = reason ? `code ${code}: ${reason}` : `code ${code}`;
      throw new ParserError(`Steam closed the connection (${detail}).`);
    }

    this.sendControlFrame(WebSocketOpcode.CLOSE, EMPTY_BUFFER);
    throw new ParserError("Steam closed the connection.");
  }

  private sendControlFrame(opcode: number, payload: Buffer): void {
    const socket = this.socket;
    if (!socket?.writable || socket.destroyed || typeof socket.write !== "function") {
      return;
    }
    if (
      opcode === WebSocketOpcode.PONG &&
      typeof socket.writableLength === "number" &&
      socket.writableLength > MAX_OUTBOUND_PONG_BACKLOG
    ) {
      return;
    }

    const len = payload.length;
    const mask = randomBytes(4);
    const frame = Buffer.allocUnsafe(6 + len);
    frame[0] = FIN_BIT | opcode;
    frame[1] = MASK_BIT | len;
    frame[2] = mask[0] as number;
    frame[3] = mask[1] as number;
    frame[4] = mask[2] as number;
    frame[5] = mask[3] as number;
    for (let i = 0; i < len; i++) {
      frame[6 + i] = (payload[i] as number) ^ (mask[i & 3] as number);
    }

    try {
      socket.write(frame);
    } catch {
      // Ignore write errors on a closing socket; disconnect handling cleans up.
    }
  }
}
