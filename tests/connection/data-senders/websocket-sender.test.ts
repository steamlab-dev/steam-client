/**
 * Unit tests for `WebSocketDataSender` frame masking, payload length encoding, and backpressure queuing.
 */

import { randomFillSync } from "node:crypto";
import { EventEmitter } from "node:events";
import type { Socket } from "node:net";
import { afterEach, beforeEach, describe, expect, it, type Mock, vi } from "vitest";
import { DataSenderError } from "@/connection/data-senders/error";
import { WebSocketDataSender } from "@/connection/data-senders/websocket-sender";

// --- MOCKS, TYPES & HELPERS ---

// Extend the real Socket type so TS accepts it anywhere a Socket is expected
interface MockSocket extends Socket {
  write: Mock<(chunk: unknown) => boolean>;
  writable: boolean;
}

// Factory for mock sockets
const createMockSocket = (writable = true): MockSocket =>
  Object.assign(new EventEmitter(), {
    write: vi.fn(() => true),
    writable,
    connect: vi.fn(),
    setEncoding: vi.fn(),
    pause: vi.fn(),
    resume: vi.fn(),
    destroy: vi.fn(),
    destroySoon: vi.fn(),
    end: vi.fn(),
    ref: vi.fn(),
    unref: vi.fn(),
  }) as unknown as MockSocket;

// --- MOCKS ---

vi.mock("node:crypto", () => ({
  randomFillSync: vi.fn(),
}));

const mockRandomFillSync = vi.mocked(randomFillSync) as unknown as Mock<(buf: Buffer) => Buffer>;

function fillWithPattern(buf: Buffer, pattern: Buffer): Buffer {
  for (let i = 0; i < buf.length; i++) {
    buf[i] = pattern[i % pattern.length] ?? 0;
  }
  return buf;
}

// --- TESTS ---

describe("WebSocketDataSender", () => {
  let mockSocket: MockSocket;
  let sender: WebSocketDataSender;

  beforeEach(() => {
    mockSocket = createMockSocket();
    sender = new WebSocketDataSender();
    mockRandomFillSync.mockImplementation((buf: Buffer) =>
      fillWithPattern(buf, Buffer.from([0x12, 0x34, 0x56, 0x78])),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("attach method", () => {
    it("should attach a socket and reject duplicate attach without cleanUp", () => {
      sender.attach(mockSocket);
      expect(() => sender.attach(mockSocket)).toThrow(DataSenderError);
      expect(() => sender.attach(mockSocket)).toThrow("Sender is already attached");

      sender.cleanUp();
      expect(() => sender.attach(mockSocket)).not.toThrow();
    });
  });

  describe("cleanUp method", () => {
    it("is safe when no socket was attached", () => {
      expect(() => sender.cleanUp()).not.toThrow();
    });

    it("resets state when socket exists but drain handler does not", () => {
      const offSpy = vi.spyOn(mockSocket, "off");
      sender.attach(mockSocket);

      sender.cleanUp();

      expect(offSpy).not.toHaveBeenCalled();
    });

    it("detaches drain handler when cleanup runs during a pending drain wait", () => {
      const offSpy = vi.spyOn(mockSocket, "off");
      sender.attach(mockSocket);
      const drainHandler = vi.fn();
      (sender as unknown as { drainHandler: () => void }).drainHandler = drainHandler;

      sender.cleanUp();

      expect(offSpy).toHaveBeenCalledWith("drain", drainHandler);
    });
  });

  describe("send method", () => {
    it("should throw DataSenderError when no socket is attached", async () => {
      const testData = Buffer.from("test");

      await expect(sender.send(testData)).rejects.toThrow(DataSenderError);
      await expect(sender.send(testData)).rejects.toThrow("Socket is not attached");
    });

    it("should throw DataSenderError when socket is not writable", async () => {
      mockSocket.writable = false;
      sender.attach(mockSocket);
      const testData = Buffer.from("test");

      await expect(sender.send(testData)).rejects.toThrow(DataSenderError);
      expect(mockSocket.write).not.toHaveBeenCalled();
    });

    it("should write frame to socket when socket is writable", async () => {
      sender.attach(mockSocket);
      const testData = Buffer.from("test");

      await sender.send(testData);

      expect(mockSocket.write).toHaveBeenCalledOnce();
      expect(mockSocket.write).toHaveBeenCalledWith(expect.any(Buffer));
    });

    it("should wait for drain event when write returns false", async () => {
      sender.attach(mockSocket);
      const testData = Buffer.from("test");
      mockSocket.write.mockReturnValue(false);

      const sendPromise = sender.send(testData);

      // Promise should be pending
      const timeoutPromise = new Promise((resolve) => setTimeout(resolve, 10));
      const result = await Promise.race([sendPromise, timeoutPromise]);
      expect(result).toBeUndefined(); // timeout won, send still pending

      // Emit drain event
      mockSocket.emit("drain");

      // Now send should complete
      await sendPromise;
      expect(mockSocket.write).toHaveBeenCalledOnce();
    });

    it("should complete immediately when write returns true", async () => {
      sender.attach(mockSocket);
      const testData = Buffer.from("test");
      mockSocket.write.mockReturnValue(true);

      await sender.send(testData);

      expect(mockSocket.write).toHaveBeenCalledOnce();
    });

    it("should queue concurrent sends while awaiting drain and flush them in order", async () => {
      sender.attach(mockSocket);
      mockSocket.write.mockReturnValueOnce(false).mockReturnValue(true);

      const firstSend = sender.send(Buffer.from("first"));
      const secondSend = sender.send(Buffer.from("second"));
      const thirdSend = sender.send(Buffer.from("third"));

      expect(mockSocket.write).toHaveBeenCalledTimes(1);

      mockSocket.emit("drain");
      await Promise.all([firstSend, secondSend, thirdSend]);

      expect(mockSocket.write).toHaveBeenCalledTimes(3);
    });

    it("rejects queued sends when cleanUp or socket close occurs during drain", async () => {
      sender.attach(mockSocket);
      mockSocket.write.mockReturnValueOnce(false);

      const firstSend = sender.send(Buffer.from("first"));
      const secondSend = sender.send(Buffer.from("second"));

      const cleanupAssertions = Promise.all([
        expect(firstSend).rejects.toThrow("Socket cleaned up while awaiting drain."),
        expect(secondSend).rejects.toThrow("Socket cleaned up while awaiting drain."),
      ]);
      sender.cleanUp();
      await cleanupAssertions;

      const freshSender = new WebSocketDataSender();
      const freshSocket = createMockSocket();
      freshSender.attach(freshSocket);
      freshSocket.write.mockReturnValueOnce(false);

      const s1 = freshSender.send(Buffer.from("a"));
      const s2 = freshSender.send(Buffer.from("b"));
      const closeAssertions = Promise.all([
        expect(s1).rejects.toThrow("Socket closed while awaiting drain."),
        expect(s2).rejects.toThrow("Socket closed while awaiting drain."),
      ]);
      freshSocket.emit("close");
      await closeAssertions;

      const errSender = new WebSocketDataSender();
      const errSocket = createMockSocket();
      errSender.attach(errSocket);
      errSocket.write.mockReturnValueOnce(false);

      const e1 = errSender.send(Buffer.from("x"));
      const errAssertion = expect(e1).rejects.toThrow("Socket errored while awaiting drain.");
      errSocket.emit("error", new Error("EPIPE"));
      await errAssertion;
    });

    it("rejects queued send when queue exceeds maximum buffered size", async () => {
      sender.attach(mockSocket);
      mockSocket.write.mockReturnValue(false);

      const firstSend = sender.send(Buffer.from("init"));
      const oversized = Buffer.alloc(17 * 1024 * 1024);

      await expect(sender.send(oversized)).rejects.toThrow("Send queue exceeded maximum size");

      mockSocket.emit("drain");
      await firstSend;
    });

    it("handles synchronous throws from socket.write in send and flushQueue", async () => {
      sender.attach(mockSocket);
      mockSocket.write.mockImplementationOnce(() => {
        throw new Error("sync write boom");
      });

      await expect(sender.send(Buffer.from("fail-fast"))).rejects.toThrow(
        "Failed to write WebSocket frame.",
      );

      mockSocket.write.mockReturnValueOnce(false).mockImplementationOnce(() => {
        throw new Error("queue write boom");
      });

      const first = sender.send(Buffer.from("first"));
      const second = sender.send(Buffer.from("second"));
      const third = sender.send(Buffer.from("third"));

      mockSocket.emit("drain");
      await expect(first).resolves.toBeUndefined();
      await expect(second).rejects.toThrow("Failed to write WebSocket frame.");
      await expect(third).rejects.toThrow("Failed to write WebSocket frame.");
    });
  });

  describe("WebSocket frame creation", () => {
    const getWrittenFrame = (index: number = 0): Buffer => {
      const callArgs = mockSocket.write.mock.calls[index];
      if (!callArgs) {
        throw new Error(`Expected write call at index ${index}`);
      }
      return callArgs[0] as Buffer;
    };

    beforeEach(() => {
      sender.attach(mockSocket);
    });

    it("should create correct frame for small payload (<= 125 bytes)", async () => {
      const testData = Buffer.from("Hello");

      await sender.send(testData);

      const writtenFrame = getWrittenFrame();

      // Frame structure: [FIN+opcode][MASK+length][mask key 4 bytes][masked payload]
      expect(writtenFrame.length).toBe(11); // 2 + 4 + 5
      expect(writtenFrame[0]).toBe(0x82); // FIN + binary opcode
      expect(writtenFrame[1]).toBe(0x80 | 5); // MASK + length 5

      // Check masking key
      expect(writtenFrame.subarray(2, 6)).toEqual(Buffer.from([0x12, 0x34, 0x56, 0x78]));

      // Check masked payload
      const expectedMaskedPayload = Buffer.from([
        "H".charCodeAt(0) ^ 0x12,
        "e".charCodeAt(0) ^ 0x34,
        "l".charCodeAt(0) ^ 0x56,
        "l".charCodeAt(0) ^ 0x78,
        "o".charCodeAt(0) ^ 0x12,
      ]);
      expect(writtenFrame.subarray(6)).toEqual(expectedMaskedPayload);
    });

    it("should create correct frame for medium payload (126-65535 bytes)", async () => {
      const testData = Buffer.alloc(1000, 0x41); // 1000 bytes of 'A'

      await sender.send(testData);

      const writtenFrame = getWrittenFrame();

      // Frame structure: [FIN+opcode][MASK+126][length 2 bytes][mask key 4 bytes][masked payload]
      expect(writtenFrame.length).toBe(1008); // 2 + 2 + 4 + 1000
      expect(writtenFrame[0]).toBe(0x82); // FIN + binary opcode
      expect(writtenFrame[1]).toBe(0x80 | 126); // MASK + 126 indicator

      // Check 16-bit length
      expect(writtenFrame.readUInt16BE(2)).toBe(1000);

      // Check masking key
      expect(writtenFrame.subarray(4, 8)).toEqual(Buffer.from([0x12, 0x34, 0x56, 0x78]));
    });

    it("should create correct frame for large payload (> 65535 bytes)", async () => {
      const testData = Buffer.alloc(70000, 0x42); // 70000 bytes of 'B'

      await sender.send(testData);

      const writtenFrame = getWrittenFrame();

      // Frame structure: [FIN+opcode][MASK+127][length 8 bytes][mask key 4 bytes][masked payload]
      expect(writtenFrame.length).toBe(70014); // 2 + 8 + 4 + 70000
      expect(writtenFrame[0]).toBe(0x82); // FIN + binary opcode
      expect(writtenFrame[1]).toBe(0x80 | 127); // MASK + 127 indicator

      // Check 64-bit length
      expect(writtenFrame.readBigUInt64BE(2)).toBe(BigInt(70000));

      // Check masking key
      expect(writtenFrame.subarray(10, 14)).toEqual(Buffer.from([0x12, 0x34, 0x56, 0x78]));
    });

    it("should handle empty payload", async () => {
      const testData = Buffer.alloc(0);

      await sender.send(testData);

      const writtenFrame = getWrittenFrame();

      expect(writtenFrame.length).toBe(6); // 2 + 4 + 0
      expect(writtenFrame[0]).toBe(0x82); // FIN + binary opcode
      expect(writtenFrame[1]).toBe(0x80 | 0); // MASK + length 0

      // Check masking key
      expect(writtenFrame.subarray(2, 6)).toEqual(Buffer.from([0x12, 0x34, 0x56, 0x78]));
    });

    it.each([
      { size: 125, fill: 0x43, expectedIndicator: 125, expectedFrameLength: 131 },
      { size: 126, fill: 0x44, expectedIndicator: 126, expectedFrameLength: 134 },
      { size: 65535, fill: 0x45, expectedIndicator: 126, expectedFrameLength: 65543 },
      { size: 65536, fill: 0x46, expectedIndicator: 127, expectedFrameLength: 65550 },
    ])(
      "should handle boundary payload size of $size bytes",
      async ({ size, fill, expectedIndicator, expectedFrameLength }) => {
        await sender.send(Buffer.alloc(size, fill));

        const writtenFrame = getWrittenFrame();
        expect(writtenFrame[1]).toBe(0x80 | expectedIndicator);
        expect(writtenFrame.length).toBe(expectedFrameLength);
        if (expectedIndicator === 126) {
          expect(writtenFrame.readUInt16BE(2)).toBe(size);
        }
      },
    );

    it("should apply masking correctly", async () => {
      const testData = Buffer.from([0x00, 0x01, 0x02, 0x03, 0x04]);

      await sender.send(testData);

      const writtenFrame = getWrittenFrame();
      const mask = writtenFrame.subarray(2, 6);
      const maskedPayload = writtenFrame.subarray(6);

      // Verify each byte is properly masked with the 4-byte frame mask key
      for (let i = 0; i < testData.length; i++) {
        expect(maskedPayload[i]).toBe((testData[i] ?? 0) ^ (mask[i & 3] ?? 0));
      }
    });

    it("should generate different masking keys for different calls", async () => {
      const testData = Buffer.from("test");
      vi.resetModules();
      mockRandomFillSync.mockImplementation((buf: Buffer) => {
        for (let i = 0; i < buf.length; i++) {
          buf[i] = (i * 17 + 1) & 0xff;
        }
        return buf;
      });
      const { WebSocketDataSender: FreshSender } = await import(
        "@/connection/data-senders/websocket-sender"
      );
      const freshSender = new FreshSender();
      freshSender.attach(mockSocket);

      await freshSender.send(testData);
      const firstFrame = getWrittenFrame(0);

      await freshSender.send(testData);
      const secondFrame = getWrittenFrame(1);

      expect(firstFrame).not.toEqual(secondFrame);
      expect(firstFrame.subarray(2, 6)).not.toEqual(secondFrame.subarray(2, 6));
    });

    it("rejects non-Buffer payloads to prevent silent data corruption", async () => {
      await expect(sender.send({ length: 2 } as unknown as Buffer)).rejects.toThrow(
        "Payload must be a Buffer",
      );
      expect(mockSocket.write).not.toHaveBeenCalled();
    });
  });

  describe("error conditions", () => {
    it("should handle drain event only once when write returns false", async () => {
      sender.attach(mockSocket);
      const testData = Buffer.from("test");
      mockSocket.write.mockReturnValue(false);

      const sendPromise = sender.send(testData);

      // Emit multiple drain events
      mockSocket.emit("drain");
      mockSocket.emit("drain");
      mockSocket.emit("drain");

      await sendPromise;

      // Should have completed after first drain
      expect(mockSocket.write).toHaveBeenCalledOnce();
    });

    it("should throw error when socket becomes unwritable after attachment", async () => {
      sender.attach(mockSocket);
      mockSocket.writable = false;
      const testData = Buffer.from("test");

      await expect(sender.send(testData)).rejects.toThrow(DataSenderError);
      expect(mockSocket.write).not.toHaveBeenCalled();
    });

    it("rejects immediately when socket is destroyed or becomes unwritable during backpressured write", async () => {
      sender.attach(mockSocket);
      (mockSocket as unknown as { destroyed: boolean }).destroyed = true;
      await expect(sender.send(Buffer.from("dead"))).rejects.toThrow("Socket is not writable");

      (mockSocket as unknown as { destroyed: boolean }).destroyed = false;
      mockSocket.write.mockImplementationOnce(() => {
        mockSocket.writable = false;
        return false;
      });
      await expect(sender.send(Buffer.from("sync-close"))).rejects.toThrow(
        "Socket closed or errored while awaiting drain.",
      );

      // Same guard during flushQueue
      mockSocket.writable = true;
      mockSocket.write.mockReturnValueOnce(false).mockImplementationOnce(() => {
        mockSocket.writable = false;
        return false;
      });

      const first = sender.send(Buffer.from("first"));
      const second = sender.send(Buffer.from("second"));
      const third = sender.send(Buffer.from("third"));

      mockSocket.emit("drain");
      await expect(first).resolves.toBeUndefined();
      await expect(second).rejects.toThrow("Socket closed or errored while awaiting drain.");
      await expect(third).rejects.toThrow("Socket closed or errored while awaiting drain.");
    });
  });
});
