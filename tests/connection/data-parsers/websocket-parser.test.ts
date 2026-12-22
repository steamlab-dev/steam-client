/**
 * Unit tests for `WebSocketDataParser` frame decoding, fragmentation, control frames, and buffer bounds.
 */

import { EventEmitter } from "node:events";
import type { Socket } from "node:net";
import { PassThrough } from "node:stream";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TypedEventEmitter } from "@/common/typed-event-emitter";
import { DataParserError as ParserError } from "@/connection/data-parsers/error";
import type { DataParserEvents } from "@/connection/data-parsers/types";
import { WebSocketDataParser } from "@/connection/data-parsers/websocket-parser";

// Mock the Socket class to allow for spying on its methods
class MockSocket extends EventEmitter {
  // We use vi.fn() on the methods we want to track (on, off, emit)
  public override on = vi
    .fn()
    .mockImplementation((event: string, handler: (...args: unknown[]) => void) => {
      return super.on(event, handler);
    });

  public override off = vi
    .fn()
    .mockImplementation((event: string, handler: (...args: unknown[]) => void) => {
      return super.off(event, handler);
    });

  public override emit = vi.fn().mockImplementation((event: string, ...args: unknown[]) => {
    return super.emit(event, ...args);
  });
}

// Helper function to create valid WebSocket frames for testing
function createWebSocketFrame(payload: Buffer, opcode = 0x82, masked = false): Buffer {
  const payloadLength = payload.length;
  let headerSize = 2;
  let header: Buffer;

  if (payloadLength < 126) {
    header = Buffer.alloc(headerSize);
    header[0] = opcode;
    header[1] = masked ? payloadLength | 0x80 : payloadLength;
  } else if (payloadLength < 65536) {
    headerSize = 4;
    header = Buffer.alloc(headerSize);
    header[0] = opcode;
    header[1] = masked ? 126 | 0x80 : 126;
    header.writeUInt16BE(payloadLength, 2);
  } else {
    headerSize = 10;
    header = Buffer.alloc(headerSize);
    header[0] = opcode;
    header[1] = masked ? 127 | 0x80 : 127;
    header.writeBigUInt64BE(BigInt(payloadLength), 2);
  }

  if (masked) {
    // This masking logic is simplified for testing and not cryptographically secure
    const maskKey = Buffer.from([0x12, 0x34, 0x56, 0x78]);
    const maskedPayload = Buffer.alloc(payload.length);
    for (let i = 0; i < payload.length; i++) {
      const payloadByte = payload[i];
      const maskByte = maskKey[i % 4];
      if (payloadByte === undefined || maskByte === undefined) {
        throw new Error("Invalid masking input in test frame builder");
      }
      maskedPayload[i] = payloadByte ^ maskByte;
    }
    return Buffer.concat([header, maskKey, maskedPayload]);
  }

  return Buffer.concat([header, payload]);
}

type TestParserEvents = DataParserEvents & {
  dataParseError: (error: ParserError) => void;
};

describe("WebSocketDataParser", () => {
  let parser: WebSocketDataParser;
  let mockSocket: MockSocket;
  let emitter: TypedEventEmitter<TestParserEvents>;

  beforeEach(() => {
    emitter = new TypedEventEmitter<DataParserEvents>();
    parser = new WebSocketDataParser({
      onData: (payload) => emitter.emit("data", payload),
      onError: (error) => emitter.emit("dataParseError", error),
    });
    mockSocket = new MockSocket();
  });

  afterEach(() => {
    // Ensure mocks are cleared after each test to prevent state leakage
    vi.clearAllMocks();
  });

  describe("attach", () => {
    it("should attach to a socket and set up a data handler", () => {
      parser.attach(mockSocket as unknown as Socket);
      // Verify that the parser subscribed to the socket's 'data' event
      expect(mockSocket.on).toHaveBeenCalledWith("data", expect.any(Function));
      expect(mockSocket.on).toHaveBeenCalledTimes(1);
    });

    // --- THIS IS THE FIXED TEST ---
    it("should throw an error if attach is called a second time without cleanup", () => {
      parser.attach(mockSocket as unknown as Socket);

      // The second call to attach should fail because the parser is already active
      expect(() => parser.attach(mockSocket as unknown as Socket)).toThrow(ParserError);
      expect(() => parser.attach(mockSocket as unknown as Socket)).toThrow(
        "Parser is already attached. Call cleanUp() before attaching again.",
      );
    });

    it("should allow attaching to a new socket after cleanUp is called", () => {
      const firstSocket = new MockSocket();
      const secondSocket = new MockSocket();

      // First lifecycle: attach -> cleanUp
      parser.attach(firstSocket as unknown as Socket);
      parser.cleanUp();

      // Second lifecycle: attach should now succeed
      expect(() => parser.attach(secondSocket as unknown as Socket)).not.toThrow();
      expect(secondSocket.on).toHaveBeenCalledWith("data", expect.any(Function));
    });
  });

  // --- THIS IS THE NEW TEST SUITE FOR cleanUp ---
  describe("cleanUp", () => {
    it("should remove the data listener from the attached socket", () => {
      parser.attach(mockSocket as unknown as Socket);
      parser.cleanUp();

      // Verify that the 'off' method was called to remove the listener
      expect(mockSocket.off).toHaveBeenCalledWith("data", expect.any(Function));
      expect(mockSocket.off).toHaveBeenCalledTimes(1);
    });

    it("should reset the internal buffer and state", () => {
      parser.attach(mockSocket as unknown as Socket);
      // Simulate receiving partial data to populate the buffer
      const partialFrame = Buffer.from([0x82, 0x05]);
      mockSocket.emit("data", partialFrame);

      expect(parser.getBufferSize()).toBe(2);

      parser.cleanUp();

      // After cleanup, the buffer should be empty
      expect(parser.getBufferSize()).toBe(0);
    });

    it("should be idempotent and not throw an error if called multiple times", () => {
      parser.attach(mockSocket as unknown as Socket);

      // It should not throw an error on the first or subsequent calls
      expect(() => parser.cleanUp()).not.toThrow();
      expect(() => parser.cleanUp()).not.toThrow();

      // Verify the listener was still only removed once
      expect(mockSocket.off).toHaveBeenCalledTimes(1);
    });

    it("should stop the parser from emitting data events", () => {
      parser.attach(mockSocket as unknown as Socket);
      const dataSpy = vi.fn();
      emitter.on("data", dataSpy);

      parser.cleanUp();

      // Emit data to the socket *after* cleanup
      const frame = createWebSocketFrame(Buffer.from("test"));
      mockSocket.emit("data", frame);

      // The parser's data event should not have been triggered
      expect(dataSpy).not.toHaveBeenCalled();
    });

    it("should handle cleanup even when attached state is inconsistent", () => {
      (parser as unknown as { isAttached: boolean }).isAttached = true;
      (parser as unknown as { socket: Socket | null }).socket = null;
      (parser as unknown as { dataHandler: ((data: Buffer) => void) | null }).dataHandler = null;

      expect(() => parser.cleanUp()).not.toThrow();
      expect(parser.getBufferSize()).toBe(0);
    });
  });

  describe("getBufferSize", () => {
    it("should return 0 for an empty buffer initially", () => {
      expect(parser.getBufferSize()).toBe(0);
    });

    it("should return the correct buffer size after receiving a partial frame", () => {
      parser.attach(mockSocket as unknown as Socket);

      // Send an incomplete frame (header for a 5-byte payload, but no payload)
      const partialFrame = Buffer.from([0x82, 0x05]);
      mockSocket.emit("data", partialFrame);

      expect(parser.getBufferSize()).toBe(2);
    });
  });

  describe("frame parsing", () => {
    beforeEach(() => {
      // Ensure each test in this block starts with a freshly attached parser
      parser.attach(mockSocket as unknown as Socket);
    });

    describe("simple frames", () => {
      it("should parse a simple binary frame", async () => {
        const testData = Buffer.from("Hello World");
        const frame = createWebSocketFrame(testData);

        const dataPromise = new Promise<Buffer>((resolve) => {
          emitter.on("data", resolve);
        });

        mockSocket.emit("data", frame);
        const payload = await dataPromise;
        expect(payload.equals(testData)).toBe(true);
      });

      it("should parse multiple frames in one data chunk", async () => {
        const testData1 = Buffer.from("Frame 1");
        const testData2 = Buffer.from("Frame 2");
        const frame1 = createWebSocketFrame(testData1);
        const frame2 = createWebSocketFrame(testData2);
        const combinedFrames = Buffer.concat([frame1, frame2]);

        const receivedPayloads: Buffer[] = [];
        const dataPromise = new Promise<void>((resolve) => {
          emitter.on("data", (payload: Buffer) => {
            receivedPayloads.push(payload);
            if (receivedPayloads.length === 2) {
              resolve();
            }
          });
        });

        mockSocket.emit("data", combinedFrames);
        await dataPromise;

        expect(receivedPayloads.length).toBe(2);
        const [firstPayload, secondPayload] = receivedPayloads;
        if (!firstPayload || !secondPayload) {
          throw new Error("Expected two payloads to be received");
        }
        expect(firstPayload.equals(testData1)).toBe(true);
        expect(secondPayload.equals(testData2)).toBe(true);
      });

      it("should handle empty payload frames", async () => {
        const testData = Buffer.alloc(0);
        const frame = createWebSocketFrame(testData);

        const dataPromise = new Promise<Buffer>((resolve) => {
          emitter.on("data", resolve);
        });

        mockSocket.emit("data", frame);
        const payload = await dataPromise;
        expect(payload.length).toBe(0);
      });
    });

    describe("fragmented frames", () => {
      it("should handle frame split across multiple data chunks", async () => {
        const testData = Buffer.from("Split frame test");
        const frame = createWebSocketFrame(testData);

        const chunk1 = frame.subarray(0, 5);
        const chunk2 = frame.subarray(5);

        const dataPromise = new Promise<Buffer>((resolve) => {
          emitter.on("data", resolve);
        });

        mockSocket.emit("data", chunk1);
        mockSocket.emit("data", chunk2);

        const payload = await dataPromise;
        expect(payload.equals(testData)).toBe(true);
      });
    });

    describe("error handling", () => {
      it("should emit error when reserved bits are set", async () => {
        const frameWithRsv = Buffer.from([0xc2, 0x00]); // FIN + RSV1 + binary, empty payload

        const errorPromise = new Promise<ParserError>((resolve) => {
          emitter.on("dataParseError", resolve);
        });

        mockSocket.emit("data", frameWithRsv);
        const error = await errorPromise;

        expect(error.message).toContain("Reserved bits are set without a negotiated extension");
      });

      it("should emit error when close opcode is received", async () => {
        const closeFrame = Buffer.from([0x88, 0x00]);

        const errorPromise = new Promise<ParserError>((resolve) => {
          emitter.on("dataParseError", resolve);
        });

        mockSocket.emit("data", closeFrame);
        const error = await errorPromise;

        expect(error.message).toContain("Steam closed the connection.");
      });

      it("should emit error for invalid opcode", async () => {
        const invalidFrame = Buffer.from([0x81, 0x05, 0x48, 0x65, 0x6c, 0x6c, 0x6f]); // Opcode for text frame

        const errorPromise = new Promise<ParserError>((resolve) => {
          emitter.on("dataParseError", resolve);
        });

        mockSocket.emit("data", invalidFrame);
        const error = await errorPromise;

        expect(error.message).toContain(
          "Failed to parse WebSocket frame: Unsupported WebSocket frame received",
        );
        expect(error.message).toContain("0x1");
      });

      it("should emit error for masked frames from server", async () => {
        const testData = Buffer.from("Masked frame");
        const maskedFrame = createWebSocketFrame(testData, 0x82, true);

        const errorPromise = new Promise<ParserError>((resolve) => {
          emitter.on("dataParseError", resolve);
        });

        mockSocket.emit("data", maskedFrame);
        const error = await errorPromise;

        expect(error.message).toContain("Received masked frame from server");
      });

      it("should reassemble fragmented binary frames (FIN=false + CONTINUATION) with interleaved PING", async () => {
        const frag1 = Buffer.concat([Buffer.from([0x02, 0x03]), Buffer.from("abc")]);
        const ping = Buffer.from([0x89, 0x02, 0x68, 0x69]);
        const frag2 = Buffer.concat([Buffer.from([0x00, 0x03]), Buffer.from("def")]);
        const frag3 = Buffer.concat([Buffer.from([0x80, 0x03]), Buffer.from("ghi")]);

        const dataPromise = new Promise<Buffer>((resolve) => {
          emitter.on("data", resolve);
        });

        mockSocket.emit("data", Buffer.concat([frag1, ping, frag2, frag3]));
        const assembled = await dataPromise;

        expect(assembled.toString("utf8")).toBe("abcdefghi");
      });

      it("should reject unexpected CONTINUATION and fragmented control frames", async () => {
        const unexpectedContinuation = Buffer.concat([
          Buffer.from([0x80, 0x03]),
          Buffer.from("abc"),
        ]);
        const firstError = new Promise<ParserError>((resolve) => {
          emitter.once("dataParseError", resolve);
        });
        mockSocket.emit("data", unexpectedContinuation);
        expect((await firstError).message).toContain("Unexpected continuation frame");

        // Parser detaches on error; re-attach for the next frame check.
        parser.attach(mockSocket as unknown as Socket);
        const fragmentedPing = Buffer.from([0x09, 0x00]);
        const secondError = new Promise<ParserError>((resolve) => {
          emitter.once("dataParseError", resolve);
        });
        mockSocket.emit("data", fragmentedPing);
        expect((await secondError).message).toContain("control frames must not be fragmented");
      });

      it("should emit error when 64-bit payload length exceeds safe integer", async () => {
        const hugeLengthFrame = Buffer.alloc(10);
        hugeLengthFrame[0] = 0x82;
        hugeLengthFrame[1] = 0x7f;
        hugeLengthFrame.writeBigUInt64BE(BigInt(Number.MAX_SAFE_INTEGER) + 1n, 2);

        const errorPromise = new Promise<ParserError>((resolve) => {
          emitter.on("dataParseError", resolve);
        });

        mockSocket.emit("data", hugeLengthFrame);
        const error = await errorPromise;

        expect(error.message).toContain("Frame payload length exceeds maximum safe integer");
      });
    });

    describe("buffer management", () => {
      it("should clear buffer after successful frame parsing", async () => {
        const testData = Buffer.from("Buffer clear test");
        const frame = createWebSocketFrame(testData);

        const dataPromise = new Promise<Buffer>((resolve) => {
          emitter.on("data", resolve);
        });

        mockSocket.emit("data", frame);
        await dataPromise;

        expect(parser.getBufferSize()).toBe(0);
      });

      it("should maintain buffer with incomplete frame data", () => {
        const testData = Buffer.from("Incomplete frame test");
        const frame = createWebSocketFrame(testData);
        const partialFrame = frame.subarray(0, frame.length - 5);

        mockSocket.emit("data", partialFrame);

        expect(parser.getBufferSize()).toBe(partialFrame.length);
      });

      it("buffers incomplete extended 16-bit frame headers", () => {
        mockSocket.emit("data", Buffer.from([0x82, 0x7e, 0x00]));

        expect(parser.getBufferSize()).toBe(3);
      });

      it("buffers incomplete extended 64-bit frame headers", () => {
        mockSocket.emit("data", Buffer.from([0x82, 0x7f, 0x00, 0x00, 0x00]));

        expect(parser.getBufferSize()).toBe(5);
      });

      it("parses extended 16-bit and 64-bit payload length frames", async () => {
        const mediumPayload = Buffer.alloc(300, 0x41);
        const largePayload = Buffer.alloc(70000, 0x42);
        const mediumFrame = createWebSocketFrame(mediumPayload);
        const largeFrame = createWebSocketFrame(largePayload);
        const payloads: Buffer[] = [];

        const done = new Promise<void>((resolve) => {
          emitter.on("data", (payload: Buffer) => {
            payloads.push(payload);
            if (payloads.length === 2) {
              resolve();
            }
          });
        });

        mockSocket.emit("data", mediumFrame);
        mockSocket.emit("data", largeFrame);
        await done;

        expect(payloads[0]?.length).toBe(300);
        expect(payloads[1]?.length).toBe(70000);
      });

      it("handles frames split across many small chunks with queue compaction", async () => {
        const payload = Buffer.alloc(60, 0x55);
        const frame = createWebSocketFrame(payload);
        const receivedPromise = new Promise<Buffer>((resolve) => {
          emitter.on("data", resolve);
        });

        // Feed >16 chunks across two sequential frames so advanceChunk compacts the chunk queue.
        for (let i = 0; i < frame.length; i += 2) {
          mockSocket.emit("data", frame.subarray(i, i + 2));
        }
        const first = await receivedPromise;
        expect(first.equals(payload)).toBe(true);

        const secondPromise = new Promise<Buffer>((resolve) => {
          emitter.on("data", resolve);
        });
        for (let i = 0; i < frame.length; i += 2) {
          mockSocket.emit("data", frame.subarray(i, i + 2));
        }
        const second = await secondPromise;
        expect(second.equals(payload)).toBe(true);
        expect(parser.getBufferSize()).toBe(0);
      });

      it("consumes PING and PONG control frames and replies with a masked PONG echoing payload", async () => {
        const pingFrame = Buffer.from([0x89, 0x02, 0x68, 0x69]);
        const pongFrame = Buffer.from([0x8a, 0x00]);
        const dataPayload = Buffer.from("after-control");
        const binaryFrame = createWebSocketFrame(dataPayload);

        const writes: Buffer[] = [];
        Object.assign(mockSocket, {
          writable: true,
          destroyed: false,
          write: vi.fn((chunk: Buffer) => {
            writes.push(chunk);
            return true;
          }),
        });

        const dataPromise = new Promise<Buffer>((resolve) => {
          emitter.on("data", resolve);
        });
        const errorSpy = vi.fn();
        emitter.on("dataParseError", errorSpy);

        mockSocket.emit("data", Buffer.concat([pingFrame, pongFrame, binaryFrame]));
        const received = await dataPromise;

        expect(received.equals(dataPayload)).toBe(true);
        expect(errorSpy).not.toHaveBeenCalled();
        expect(writes).toHaveLength(1);
        const pongReply = writes[0] as Buffer;
        expect(pongReply[0]).toBe(0x8a); // FIN + PONG
        expect(pongReply[1]).toBe(0x82); // MASK + len 2
        const mask = pongReply.subarray(2, 6);
        const unmasked = Buffer.from([
          (pongReply[6] as number) ^ (mask[0] as number),
          (pongReply[7] as number) ^ (mask[1] as number),
        ]);
        expect(unmasked.toString("utf8")).toBe("hi");
      });

      it("emits dataParseError when control frame payload exceeds 125 bytes", async () => {
        const badPing = Buffer.from([0x89, 0x7e, 0x00, 0x80]);
        const errorPromise = new Promise<ParserError>((resolve) => {
          emitter.on("dataParseError", resolve);
        });

        mockSocket.emit("data", badPing);
        const error = await errorPromise;
        expect(error.message).toContain("control frame payload length cannot exceed 125 bytes");
      });

      it("emits dataParseError when frame payload exceeds 64 MiB safety cap", async () => {
        const header = Buffer.alloc(10);
        header[0] = 0x82;
        header[1] = 127;
        header.writeBigUInt64BE(BigInt(65 * 1024 * 1024), 2);
        const errorPromise = new Promise<ParserError>((resolve) => {
          emitter.on("dataParseError", resolve);
        });

        mockSocket.emit("data", header);
        const error = await errorPromise;
        expect(error.message).toContain("exceeds maximum allowed size");
      });

      it("resumes an explicitly paused stream with unshifted frame data on attach", async () => {
        const stream = new PassThrough();
        const earlyHandler = vi.fn();
        stream.on("data", earlyHandler);
        stream.off("data", earlyHandler);
        stream.pause();

        const payload = Buffer.from("resumed-frame");
        stream.unshift(createWebSocketFrame(payload));

        const streamEmitter = new TypedEventEmitter<DataParserEvents>();
        const streamParser = new WebSocketDataParser({
          onData: (payload) => streamEmitter.emit("data", payload),
          onError: () => {},
        });
        const dataPromise = new Promise<Buffer>((resolve) => {
          streamEmitter.on("data", resolve);
        });

        streamParser.attach(stream as unknown as Socket);
        const received = await dataPromise;
        expect(received.equals(payload)).toBe(true);
        streamParser.cleanUp();
        stream.destroy();
      });

      it("does not emit dataParseError or reset buffer when a downstream data listener throws", () => {
        const parseErrorSpy = vi.fn();
        emitter.on("dataParseError", parseErrorSpy);
        emitter.on("data", () => {
          throw new Error("downstream listener error");
        });

        const frame = createWebSocketFrame(Buffer.from("ok"));
        const partialTail = Buffer.from([0x82, 0x05]); // Incomplete second frame

        expect(() => mockSocket.emit("data", Buffer.concat([frame, partialTail]))).toThrow(
          "downstream listener error",
        );
        expect(parseErrorSpy).not.toHaveBeenCalled();
        expect(parser.getBufferSize()).toBe(2);
      });

      it("parses RFC 6455 CLOSE frame code and reason and echoes a masked CLOSE frame", async () => {
        const writeSpy = vi.fn();
        (
          mockSocket as unknown as { writable: boolean; destroyed: boolean; write: unknown }
        ).writable = true;
        (
          mockSocket as unknown as { writable: boolean; destroyed: boolean; write: unknown }
        ).destroyed = false;
        (mockSocket as unknown as { writable: boolean; destroyed: boolean; write: unknown }).write =
          writeSpy;

        const payload = Buffer.concat([Buffer.from([0x03, 0xe8]), Buffer.from("bye", "utf8")]);
        const closeFrame = Buffer.concat([Buffer.from([0x88, payload.length]), payload]);

        const errorPromise = new Promise<ParserError>((resolve) => {
          emitter.on("dataParseError", resolve);
        });
        mockSocket.emit("data", closeFrame);
        const error = await errorPromise;
        expect(error.message).toContain("code 1000: bye");

        expect(writeSpy).toHaveBeenCalledTimes(1);
        const echoed = writeSpy.mock.calls[0]?.[0] as Buffer;
        expect(echoed[0]).toBe(0x88);
        expect(echoed[1]).toBe(0x82); // masked 2-byte status code
        const mask = echoed.subarray(2, 6);
        const echoedCode = Buffer.from([
          (echoed[6] as number) ^ (mask[0] as number),
          (echoed[7] as number) ^ (mask[1] as number),
        ]).readUInt16BE(0);
        expect(echoedCode).toBe(1000);
      });

      it("handles empty and invalid 1-byte RFC 6455 CLOSE payloads", async () => {
        const writeSpy = vi.fn();
        (
          mockSocket as unknown as { writable: boolean; destroyed: boolean; write: unknown }
        ).writable = true;
        (
          mockSocket as unknown as { writable: boolean; destroyed: boolean; write: unknown }
        ).destroyed = false;
        (mockSocket as unknown as { writable: boolean; destroyed: boolean; write: unknown }).write =
          writeSpy;

        const errors: ParserError[] = [];
        emitter.on("dataParseError", (err) => errors.push(err));

        mockSocket.emit("data", Buffer.from([0x88, 0x00]));
        parser.attach(mockSocket as unknown as Socket);
        mockSocket.emit("data", Buffer.from([0x88, 0x01, 0x03]));

        expect(errors).toHaveLength(2);
        expect(errors[0]?.message).toContain("Steam closed the connection.");
        expect(errors[1]?.message).toContain("invalid 1-byte close payload");
        expect(writeSpy).toHaveBeenCalledTimes(2);
      });

      it("detaches immediately on CLOSE and ignores subsequent chunks", () => {
        const errors: ParserError[] = [];
        const payloads: Buffer[] = [];
        emitter.on("dataParseError", (err) => errors.push(err));
        emitter.on("data", (buf) => payloads.push(buf));

        mockSocket.emit("data", Buffer.from([0x88, 0x00]));
        mockSocket.emit("data", createWebSocketFrame(Buffer.from("after-close")));

        expect(errors).toHaveLength(1);
        expect(payloads).toHaveLength(0);
      });

      it("rejects fragmentation bombs exceeding maximum fragment count", async () => {
        const errorPromise = new Promise<ParserError>((resolve) => {
          emitter.once("dataParseError", resolve);
        });
        const firstFrag = Buffer.from([0x02, 0x00]);
        const contFrag = Buffer.from([0x00, 0x00]);
        const flood = Buffer.concat([firstFrag, ...Array.from({ length: 4_100 }, () => contFrag)]);
        mockSocket.emit("data", flood);
        const err = await errorPromise;
        expect(err.message).toContain("exceeded maximum fragment count");
      });

      it("ignores PONG control frames and rejects non-minimal 16-bit and 64-bit length encodings", () => {
        const payloads: Buffer[] = [];
        const errors: ParserError[] = [];
        emitter.on("data", (buf) => payloads.push(buf));
        emitter.on("dataParseError", (err) => errors.push(err));

        // PONG (0x8A) with 2-byte payload followed by valid binary frame
        mockSocket.emit(
          "data",
          Buffer.concat([
            Buffer.from([0x8a, 0x02, 0x01, 0x02]),
            createWebSocketFrame(Buffer.from("ok")),
          ]),
        );
        expect(payloads).toEqual([Buffer.from("ok")]);

        // Non-minimal 16-bit encoding (126 with length 10)
        mockSocket.emit("data", Buffer.from([0x82, 126, 0x00, 10, ...new Array(10).fill(0)]));
        expect(errors[0]?.message).toContain("Non-minimal 16-bit");

        // Re-attach and test non-minimal 64-bit encoding (127 with length 100)
        parser.attach(mockSocket as unknown as Socket);
        const len64 = Buffer.alloc(10 + 100);
        len64[0] = 0x82;
        len64[1] = 127;
        len64.writeBigUInt64BE(100n, 2);
        mockSocket.emit("data", len64);
        expect(errors[1]?.message).toContain("Non-minimal 64-bit");
      });
    });
  });
});
