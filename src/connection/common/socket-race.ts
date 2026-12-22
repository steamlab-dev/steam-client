/**
 * Guards async handshake and tunnel steps against hung sockets by racing them with socket error, close, timeout, and abort events.
 */

import type { Socket } from "node:net";
import { ConnectionError } from "@/connection/error";

const MAX_TIMER_DELAY_MS = 2_147_483_647;

/**
 * Races a given asynchronous operation against socket events (error, close), timeout, and optional AbortSignal.
 */
export function socketRace<T>({
  socket,
  operation,
  timeoutMs,
  signal,
}: {
  socket: Socket;
  operation: Promise<T>;
  timeoutMs: number;
  signal?: AbortSignal;
}): Promise<T> {
  const rejectEarly = (error: ConnectionError): Promise<T> => {
    operation.catch(() => {});
    return Promise.reject(error);
  };

  if (signal?.aborted) {
    return rejectEarly(new ConnectionError("Socket operation aborted", "connector", signal.reason));
  }
  if (socket.destroyed) {
    return rejectEarly(new ConnectionError("Socket is already destroyed", "connector"));
  }
  if (
    typeof timeoutMs !== "number" ||
    !Number.isFinite(timeoutMs) ||
    timeoutMs <= 0 ||
    timeoutMs > MAX_TIMER_DELAY_MS
  ) {
    return rejectEarly(
      new ConnectionError(`Invalid socketRace timeoutMs: ${String(timeoutMs)}`, "validator"),
    );
  }

  return new Promise<T>((resolve, reject) => {
    let settled = false;
    let timeoutId: NodeJS.Timeout | null = null;

    function cleanup() {
      socket.off("error", onError);
      socket.off("close", onClose);
      signal?.removeEventListener("abort", onAbort);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    }

    function onError(err: unknown) {
      if (!settled) {
        settled = true;
        cleanup();
        reject(err);
      }
    }

    function onClose(hadError: boolean) {
      if (!settled) {
        settled = true;
        cleanup();
        reject(
          new ConnectionError(
            hadError ? "Socket closed due to error" : "Socket closed by remote end",
            "transport",
          ),
        );
      }
    }

    function onAbort() {
      if (!settled) {
        settled = true;
        cleanup();
        reject(new ConnectionError("Socket operation aborted", "connector", signal?.reason));
      }
    }

    socket.on("error", onError);
    socket.on("close", onClose);
    signal?.addEventListener("abort", onAbort, { once: true });

    timeoutId = setTimeout(() => {
      if (!settled) {
        settled = true;
        cleanup();
        reject(new ConnectionError(`Socket timed out after ${timeoutMs} ms`, "transport"));
      }
    }, timeoutMs);
    timeoutId?.unref?.();

    operation
      .then((result) => {
        if (!settled) {
          settled = true;
          cleanup();
          resolve(result);
        }
      })
      .catch((err) => {
        if (!settled) {
          settled = true;
          cleanup();
          reject(err);
        }
      });
  });
}
