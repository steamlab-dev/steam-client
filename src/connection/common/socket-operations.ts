/**
 * Low-level TCP/TLS socket utilities (connect, TLS upgrade, teardown, and IP/host formatting) shared by all connectors.
 */

import { isIP, isIPv4, isIPv6, type Socket } from "node:net";
import {
  type TLSSocket,
  type ConnectionOptions as TlsConnectionOptions,
  connect as tlsConnect,
} from "node:tls";
import { ConnectionError } from "@/connection/error";
import { socketRace } from "./socket-race";

const noopErrorHandler = () => {};
const socketsWithNoopErrorGuard = new WeakSet<Socket>();
const IPV4_LITERAL_REGEX = /^\d{1,3}(?:\.\d{1,3}){3}$/;

export { isIPv4 };

/**
 * Parses a valid IPv6 address literal (with optional `::` compression and optional embedded IPv4)
 * into a 16-byte Buffer, or returns `null` if invalid.
 */
export function parseIPv6Bytes(host: string): Buffer | null {
  const stripped = host.startsWith("[") && host.endsWith("]") ? host.slice(1, -1) : host;
  if (!stripped || stripped.includes("%") || !isIPv6(stripped)) {
    return null;
  }

  const doubleColonParts = stripped.split("::");
  if (doubleColonParts.length > 2) {
    return null;
  }

  const parseGroups = (segment: string): number[] | null => {
    if (segment === "") {
      return [];
    }
    const tokens = segment.split(":");
    const groups: number[] = [];
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (!token) {
        return null;
      }
      if (token.includes(".")) {
        if (i !== tokens.length - 1 || !isIPv4(token)) {
          return null;
        }
        const octets = token.split(".").map((o) => Number.parseInt(o, 10));
        groups.push(((octets[0] ?? 0) << 8) | (octets[1] ?? 0));
        groups.push(((octets[2] ?? 0) << 8) | (octets[3] ?? 0));
      } else {
        if (!/^[0-9a-fA-F]{1,4}$/.test(token)) {
          return null;
        }
        groups.push(Number.parseInt(token, 16));
      }
    }
    return groups;
  };

  const left = parseGroups(doubleColonParts[0] ?? "");
  if (!left) {
    return null;
  }

  let allGroups: number[];
  if (doubleColonParts.length === 2) {
    const right = parseGroups(doubleColonParts[1] ?? "");
    if (!right) {
      return null;
    }
    const missing = 8 - (left.length + right.length);
    if (missing < 1) {
      return null;
    }
    allGroups = [...left, ...new Array<number>(missing).fill(0), ...right];
  } else {
    if (left.length !== 8) {
      return null;
    }
    allGroups = left;
  }

  const buf = Buffer.allocUnsafe(16);
  for (let i = 0; i < 8; i++) {
    buf.writeUInt16BE(allGroups[i] ?? 0, i * 2);
  }
  return buf;
}

/**
 * Checks whether a host string is an IPv4 or IPv6 literal (not a DNS hostname).
 */
export function isIpLiteral(host: string): boolean {
  const stripped = host.startsWith("[") && host.endsWith("]") ? host.slice(1, -1) : host;
  const version = isIP(stripped);
  if (typeof version === "number") {
    return version !== 0;
  }
  return stripped.includes(":") || IPV4_LITERAL_REGEX.test(stripped);
}

/**
 * Formats a host:port authority string, bracketing bare IPv6 literals per RFC 3986.
 */
export function formatHostPort(host: string, port: number): string {
  const formattedHost = host.includes(":") && !host.startsWith("[") ? `[${host}]` : host;
  return `${formattedHost}:${port}`;
}

/**
 * Destroys a socket safely without triggering an uncaught 'error' event if
 * operational listeners are removed during or after teardown.
 */
export function destroySocketSafely(socket: Socket | undefined): void {
  if (!socket) {
    return;
  }
  if (!socketsWithNoopErrorGuard.has(socket) && typeof socket.on === "function") {
    socketsWithNoopErrorGuard.add(socket);
    socket.on("error", noopErrorHandler);
  }
  if (!socket.destroyed && typeof socket.destroy === "function") {
    socket.destroy();
  }
}

/**
 * Opens a socket connection and resolves once Node reports the socket as connected.
 */
export function connectSocket(socket: Socket, host: string, port: number): Promise<void> {
  return new Promise((resolve) => {
    socket.connect(port, host, resolve);
  });
}

/**
 * Waits for a TLSSocket to complete its secure handshake.
 */
export function waitForTlsSecureConnect(tlsSocket: TLSSocket): Promise<TLSSocket> {
  return new Promise<TLSSocket>((resolve, reject) => {
    const cleanup = () => {
      tlsSocket.off("error", onError);
      tlsSocket.off("secureConnect", onSecureConnect);
      tlsSocket.off("close", onClose);
      tlsSocket.off("end", onEnd);
    };

    const onError = (error: unknown) => {
      cleanup();
      reject(error);
    };

    const onClose = (hadError: boolean) => {
      cleanup();
      reject(
        new ConnectionError(
          hadError
            ? "TLS socket closed due to error during handshake"
            : "TLS socket closed before handshake completed",
          "transport",
        ),
      );
    };

    const onEnd = () => {
      cleanup();
      reject(new ConnectionError("TLS socket ended before handshake completed", "transport"));
    };

    const onSecureConnect = () => {
      cleanup();
      resolve(tlsSocket);
    };

    tlsSocket.once("error", onError);
    tlsSocket.once("secureConnect", onSecureConnect);
    tlsSocket.once("close", onClose);
    tlsSocket.once("end", onEnd);
  });
}

/**
 * Upgrades an existing TCP socket to TLS 1.2/1.3 with strict certificate verification
 * and safe teardown on timeout, abort, or handshake failure.
 */
export async function upgradeSocketToTls(
  socket: Socket,
  host: string,
  port: number,
  timeoutMs: number,
  signal?: AbortSignal,
): Promise<TLSSocket> {
  const tlsOptions: TlsConnectionOptions = {
    socket,
    host,
    port,
    servername: isIpLiteral(host) ? undefined : host,
    minVersion: "TLSv1.2",
    maxVersion: "TLSv1.3",
    rejectUnauthorized: true,
  };

  const tlsSocket = tlsConnect(tlsOptions);
  if (!tlsSocket) {
    throw new ConnectionError("TLS socket is unavailable", "transport");
  }

  try {
    await socketRace({
      socket,
      operation: waitForTlsSecureConnect(tlsSocket),
      timeoutMs,
      signal,
    });
    return tlsSocket;
  } catch (err) {
    destroySocketSafely(tlsSocket);
    throw err;
  }
}
