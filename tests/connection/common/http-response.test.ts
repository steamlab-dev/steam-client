/**
 * Unit tests for HTTP header reading, header parsing, and remote text sanitization helpers.
 */

import { EventEmitter } from "node:events";
import type { Socket } from "node:net";
import { PassThrough } from "node:stream";
import { describe, expect, it } from "vitest";
import {
  parseHttpHead,
  parseHttpHeaders,
  readHttpHeadBytes,
  sanitizeRemoteText,
} from "@/connection/common/http-response";

describe("http-response helpers", () => {
  it("sanitizes ASCII control characters and truncates overly long strings", () => {
    expect(sanitizeRemoteText("hello\x00\r\n\x7fworld")).toBe("hello    world");
    expect(sanitizeRemoteText("abcdef", 4)).toBe("abcd...");
    expect(sanitizeRemoteText("ok", 10)).toBe("ok");
  });

  it("parses HTTP heads, skips invalid lines, and joins duplicate headers", () => {
    const parsed = parseHttpHead(
      "HTTP/1.1 200 OK\r\nX-Custom: one\r\ninvalid-line\r\nx-custom: two\r\n",
    );
    expect(parsed.statusLine).toBe("HTTP/1.1 200 OK");
    expect(parsed.headers.get("x-custom")).toBe("one, two");
    expect(parseHttpHeaders(["no-colon"]).size).toBe(0);
  });

  it("handles pre-aborted and mid-flight AbortSignal cancellations in readHttpHeadBytes", async () => {
    const socket = new EventEmitter() as unknown as Socket;

    const errAbort = new AbortController();
    errAbort.abort(new Error("custom abort"));
    await expect(
      readHttpHeadBytes(socket, 1024, () => new Error("too large"), "latin1", {
        signal: errAbort.signal,
      }),
    ).rejects.toThrow("custom abort");

    const strAbort = new AbortController();
    strAbort.abort("string reason");
    await expect(
      readHttpHeadBytes(socket, 1024, () => new Error("too large"), "latin1", {
        signal: strAbort.signal,
      }),
    ).rejects.toThrow("HTTP header read aborted");

    const midAbort = new AbortController();
    const pending = readHttpHeadBytes(socket, 1024, () => new Error("too large"), "latin1", {
      signal: midAbort.signal,
    });
    midAbort.abort("cancelled");
    await expect(pending).rejects.toThrow("HTTP header read aborted");
  });

  it("handles split header terminators, empty chunks, close/end errors, and size caps", async () => {
    const s1 = new EventEmitter() as unknown as Socket;
    const p1 = readHttpHeadBytes(s1, 1024, () => new Error("too large"));
    s1.emit("data", Buffer.alloc(0));
    s1.emit("data", Buffer.from("HTTP/1.1 200 OK\r\n\r"));
    s1.emit("data", Buffer.from("\ntrailing"));
    const res = await p1;
    expect(res.headerText).toBe("HTTP/1.1 200 OK\r\n\r\n");
    expect(res.trailing.toString("latin1")).toBe("trailing");

    const s2 = new EventEmitter() as unknown as Socket;
    const p2 = readHttpHeadBytes(s2, 1024, () => new Error("too large"));
    s2.emit("end");
    await expect(p2).rejects.toThrow("Socket ended before HTTP headers completed");

    const s3 = new EventEmitter() as unknown as Socket;
    const p3 = readHttpHeadBytes(s3, 1024, () => new Error("too large"), "latin1", {
      onEndError: () => new Error("custom end"),
    });
    s3.emit("close");
    await expect(p3).rejects.toThrow("custom end");

    const s4 = new EventEmitter() as unknown as Socket;
    const p4 = readHttpHeadBytes(s4, 10, () => new Error("too large"));
    s4.emit("data", Buffer.from("01234567890"));
    await expect(p4).rejects.toThrow("too large");

    const s5 = new EventEmitter() as unknown as Socket;
    const p5 = readHttpHeadBytes(s5, 10, () => new Error("too large"));
    s5.emit("data", Buffer.from("0123456789\r\n\r\n"));
    await expect(p5).rejects.toThrow("too large");

    // Terminator split across 4 separate single-byte chunks
    const s6 = new EventEmitter() as unknown as Socket;
    const p6 = readHttpHeadBytes(s6, 1024, () => new Error("too large"));
    s6.emit("data", Buffer.from("HTTP/1.1 200 OK\r"));
    s6.emit("data", Buffer.from("\n"));
    s6.emit("data", Buffer.from("\r"));
    s6.emit("data", Buffer.from("\n"));
    s6.emit("data", Buffer.from("tail"));
    const res6 = await p6;
    expect(res6.headerText).toBe("HTTP/1.1 200 OK\r\n\r\n");
    expect(res6.trailing.toString("latin1")).toBe("");
  });

  it("resumes a paused Node stream in readHttpHeadBytes", async () => {
    const stream = new PassThrough();
    stream.pause();
    expect(stream.readableFlowing).toBe(false);
    stream.push("HTTP/1.1 200 OK\r\n\r\ntrailing");

    const res = await readHttpHeadBytes(
      stream as unknown as Socket,
      1024,
      () => new Error("too large"),
    );

    expect(res.headerText).toBe("HTTP/1.1 200 OK\r\n\r\n");
    expect(res.trailing.toString("latin1")).toBe("trailing");
    stream.destroy();
  });
});
