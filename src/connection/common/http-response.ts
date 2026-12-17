/**
 * Shared HTTP head-reading and header-parsing helpers used by HTTP proxy tunnels and WebSocket handshakes.
 */

import type { Socket } from "node:net";
import type { ParsedHttpHead } from "@/connection/types";

export const HTTP_HEADER_TERMINATOR = Buffer.from("\r\n\r\n");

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
        : new Error("HTTP header read aborted"),
    );
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalLength = 0;
    let settled = false;

    const cleanup = () => {
      socket.removeListener("data", onData);
      socket.removeListener("end", onEnd);
      options?.signal?.removeEventListener("abort", onAbort);
    };

    const fail = (err: Error) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      reject(err);
    };

    const onAbort = () => {
      const reason = options?.signal?.reason;
      fail(reason instanceof Error ? reason : new Error("HTTP header read aborted"));
    };

    const onEnd = () => {
      fail(options?.onEndError?.() ?? new Error("Socket ended before HTTP headers completed"));
    };

    const onData = (chunk: Buffer) => {
      chunks.push(chunk);
      totalLength += chunk.length;

      const receivedBuffer =
        chunks.length === 1 ? (chunks[0] ?? Buffer.alloc(0)) : Buffer.concat(chunks, totalLength);
      const headerEnd = receivedBuffer.indexOf(HTTP_HEADER_TERMINATOR);
      if (headerEnd !== -1) {
        const headerByteLength = headerEnd + HTTP_HEADER_TERMINATOR.length;
        if (headerByteLength > maxHeaderSize) {
          fail(onTooLarge());
          return;
        }
        settled = true;
        cleanup();
        const headerText = receivedBuffer.subarray(0, headerByteLength).toString(encoding);
        const trailing =
          headerByteLength < receivedBuffer.length
            ? receivedBuffer.subarray(headerByteLength)
            : Buffer.alloc(0);
        resolve({ headerText, trailing });
        return;
      }

      if (totalLength > maxHeaderSize) {
        fail(onTooLarge());
      }
    };

    options?.signal?.addEventListener("abort", onAbort, { once: true });
    socket.on("data", onData);
    socket.once("end", onEnd);
  });
}
