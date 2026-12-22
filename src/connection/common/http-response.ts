/**
 * Shared HTTP head-reading, header-parsing, and remote-string sanitization helpers.
 */

import type { Socket } from "node:net";
import { ConnectionError } from "@/connection/error";
import type { ParsedHttpHead } from "@/connection/types";

export const HTTP_HEADER_TERMINATOR = Buffer.from("\r\n\r\n");

/**
 * Strips ASCII control characters from untrusted remote strings and caps length before logging/erroring.
 */
export function sanitizeRemoteText(text: string, maxLen = 200): string {
  let out = "";
  const limit = Math.min(text.length, maxLen);
  for (let i = 0; i < limit; i++) {
    const code = text.charCodeAt(i);
    out += code <= 0x1f || code === 0x7f ? " " : text[i];
  }
  return text.length > maxLen ? `${out}...` : out;
}

/**
 * Parses HTTP header lines into a case-insensitive map, joining duplicate header
 * lines with `, ` per RFC 9110 §5.3.
 */
export function parseHttpHeaders(headerLines: readonly string[]): Map<string, string> {
  const headers = new Map<string, string>();

  for (const line of headerLines) {
    const separatorIndex = line.indexOf(":");
    if (separatorIndex <= 0) {
      continue;
    }

    const key = line.substring(0, separatorIndex).trim().toLowerCase();
    const value = line.substring(separatorIndex + 1).trim();
    const existing = headers.get(key);
    headers.set(key, existing !== undefined ? `${existing}, ${value}` : value);
  }

  return headers;
}

/**
 * Splits a raw HTTP response header block (up to `\r\n\r\n`) into status line and headers.
 */
export function parseHttpHead(headerText: string): ParsedHttpHead {
  const [statusLine = "", ...headerLines] = headerText.split("\r\n");
  return {
    statusLine,
    headers: parseHttpHeaders(headerLines),
  };
}

/**
 * Reads data from `socket` until `\r\n\r\n` is encountered, returning the raw header bytes
 * (including `\r\n\r\n`) and any trailing bytes that arrived in the same chunk.
 * Scans incrementally without O(n^2) concatenation and rejects oversized buffers before allocating.
 */
export function readHttpHeadBytes(
  socket: Socket,
  maxHeaderSize: number,
  onTooLarge: () => Error,
  encoding: BufferEncoding = "latin1",
  options?: { signal?: AbortSignal; onEndError?: () => Error },
): Promise<{ headerText: string; trailing: Buffer }> {
  if (options?.signal?.aborted) {
    return Promise.reject(
      options.signal.reason instanceof Error
        ? options.signal.reason
        : new ConnectionError("HTTP header read aborted", "transport"),
    );
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const tailBuf = Buffer.allocUnsafe(6);
    let tailLen = 0;
    let totalLength = 0;
    let settled = false;

    const cleanup = () => {
      socket.removeListener("data", onData);
      socket.removeListener("end", onEnd);
      socket.removeListener("close", onClose);
      options?.signal?.removeEventListener("abort", onAbort);
    };

    const fail = (err: Error) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      chunks.length = 0;
      reject(err);
    };

    const onAbort = () => {
      const reason = options?.signal?.reason;
      fail(
        reason instanceof Error
          ? reason
          : new ConnectionError("HTTP header read aborted", "transport"),
      );
    };

    const onEnd = () => {
      fail(
        options?.onEndError?.() ??
          new ConnectionError("Socket ended before HTTP headers completed", "transport"),
      );
    };

    const onClose = () => {
      fail(
        options?.onEndError?.() ??
          new ConnectionError("Socket closed before HTTP headers completed", "transport"),
      );
    };

    const onData = (chunk: Buffer) => {
      if (chunk.length === 0) {
        return;
      }

      const prevLength = totalLength;
      totalLength += chunk.length;

      // Check for terminator inside the new chunk or across the rolling 3-byte tail boundary.
      let headerEnd = -1;
      const inChunkIdx = chunk.indexOf(HTTP_HEADER_TERMINATOR);
      if (inChunkIdx !== -1) {
        headerEnd = prevLength + inChunkIdx;
      } else if (tailLen > 0) {
        const headCopy = Math.min(3, chunk.length);
        chunk.copy(tailBuf, tailLen, 0, headCopy);
        const boundaryIdx = tailBuf.subarray(0, tailLen + headCopy).indexOf(HTTP_HEADER_TERMINATOR);
        if (boundaryIdx !== -1) {
          headerEnd = prevLength - tailLen + boundaryIdx;
        }
      }

      if (headerEnd === -1) {
        if (totalLength > maxHeaderSize) {
          fail(onTooLarge());
          return;
        }
        // Keep the last up to 3 bytes across arbitrary small chunk splits without allocating.
        if (chunk.length >= 3) {
          chunk.copy(tailBuf, 0, chunk.length - 3, chunk.length);
          tailLen = 3;
        } else {
          const keepFromOld = Math.min(tailLen, 3 - chunk.length);
          if (keepFromOld > 0) {
            tailBuf.copy(tailBuf, 0, tailLen - keepFromOld, tailLen);
          }
          chunk.copy(tailBuf, keepFromOld, 0, chunk.length);
          tailLen = keepFromOld + chunk.length;
        }
        chunks.push(chunk);
        return;
      }

      const headerByteLength = headerEnd + HTTP_HEADER_TERMINATOR.length;
      if (headerByteLength > maxHeaderSize) {
        fail(onTooLarge());
        return;
      }

      chunks.push(chunk);
      settled = true;
      cleanup();

      const receivedBuffer =
        chunks.length === 1 ? (chunks[0] ?? Buffer.alloc(0)) : Buffer.concat(chunks, totalLength);
      chunks.length = 0;

      const headerText = receivedBuffer.subarray(0, headerByteLength).toString(encoding);
      const trailing =
        headerByteLength < receivedBuffer.length
          ? receivedBuffer.subarray(headerByteLength)
          : Buffer.alloc(0);
      resolve({ headerText, trailing });
    };

    options?.signal?.addEventListener("abort", onAbort, { once: true });
    socket.on("data", onData);
    socket.once("end", onEnd);
    socket.once("close", onClose);
    if (typeof socket.resume === "function") {
      socket.resume();
    }
  });
}
