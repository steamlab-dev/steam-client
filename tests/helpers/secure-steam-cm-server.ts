/**
 * Local TLS + WebSocket mock Steam CM server that handles logon and Steam protocol framing for integration tests.
 */

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { createServer, type TLSSocket } from "node:tls";
import { fileURLToPath } from "node:url";
import { EMsg } from "@/common/steam-language";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import { ProtoManager } from "@/steam-protocol/proto-manager";

export const MOCK_CM_PERSONA_NAME = "MockSteamCM";

const WS_MAGIC_STRING = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
const CERT_FIXTURES_DIR = fileURLToPath(new URL("../fixtures/certs", import.meta.url));
const DEFAULT_CERT_PATH = path.join(CERT_FIXTURES_DIR, "server-cert.pem");
const DEFAULT_KEY_PATH = path.join(CERT_FIXTURES_DIR, "server-key.pem");
const DEFAULT_CA_PATH = path.join(CERT_FIXTURES_DIR, "ca-cert.pem");

export type SecureSteamCmServerStats = {
  tcpConnections: number;
  handshakeRequests: number;
  successfulHandshakes: number;
  receivedFrames: number;
};

export type SecureSteamCmServer = {
  readonly host: string;
  readonly port: number;
  readonly certPath: string;
  readonly keyPath: string;
  getStats: () => Readonly<SecureSteamCmServerStats>;
  waitForFrames: (expectedCount: number, timeoutMs?: number) => Promise<void>;
  close: () => Promise<void>;
};

export type StartSecureSteamCmServerOptions = {
  host?: string;
  port?: number;
  certPath?: string;
  keyPath?: string;
};

const buildHandshakeResponse = (websocketKey: string): string => {
  const accept = createHash("sha1")
    .update(websocketKey + WS_MAGIC_STRING)
    .digest("base64");

  return [
    "HTTP/1.1 101 Switching Protocols",
    "Upgrade: websocket",
    "Connection: Upgrade",
    `Sec-WebSocket-Accept: ${accept}`,
    "Sec-WebSocket-Protocol: steam",
    "",
    "",
  ].join("\r\n");
};

const parseHeaders = (rawHeaders: string[]): Map<string, string> => {
  const headers = new Map<string, string>();

  for (const headerLine of rawHeaders) {
    const separatorIndex = headerLine.indexOf(":");
    if (separatorIndex <= 0) {
      continue;
    }

    const key = headerLine.slice(0, separatorIndex).trim().toLowerCase();
    const value = headerLine.slice(separatorIndex + 1).trim();

    if (key.length > 0) {
      headers.set(key, value);
    }
  }

  return headers;
};

const validateWebSocketUpgradeRequest = (request: string): string => {
  const lines = request.split("\r\n");
  const requestLine = lines[0] ?? "";
  const statusMatch = requestLine.match(/^GET\s+([^\s]+)\s+HTTP\/1\.1$/u);

  if (!statusMatch) {
    throw new Error(`Invalid handshake request line: ${requestLine}`);
  }

  const requestPath = statusMatch[1];
  if (requestPath !== "/cmsocket/") {
    throw new Error(`Unexpected handshake path: ${requestPath}`);
  }

  const headers = parseHeaders(lines.slice(1));
  const upgrade = headers.get("upgrade")?.toLowerCase() ?? "";
  const connection = headers.get("connection")?.toLowerCase() ?? "";
  const websocketKey = headers.get("sec-websocket-key");

  if (upgrade !== "websocket") {
    throw new Error("Missing or invalid Upgrade header");
  }

  if (!connection.includes("upgrade")) {
    throw new Error("Missing or invalid Connection header");
  }

  if (!websocketKey) {
    throw new Error("Missing Sec-WebSocket-Key header");
  }

  return websocketKey;
};

export const readIntegrationCaCertificate = (): string => {
  return readFileSync(DEFAULT_CA_PATH, "utf8");
};

export const startSecureSteamCmServer = async (
  options: StartSecureSteamCmServerOptions = {},
): Promise<SecureSteamCmServer> => {
  const host = options.host ?? "127.0.0.1";
  const port = options.port ?? 0;
  const certPath = options.certPath ?? DEFAULT_CERT_PATH;
  const keyPath = options.keyPath ?? DEFAULT_KEY_PATH;

  const cert = readFileSync(certPath, "utf8");
  const key = readFileSync(keyPath, "utf8");

  const sockets = new Set<TLSSocket>();
  const stats: SecureSteamCmServerStats = {
    tcpConnections: 0,
    handshakeRequests: 0,
    successfulHandshakes: 0,
    receivedFrames: 0,
  };
  const frameWaiters = new Set<() => void>();

  const notifyFrameWaiters = (): void => {
    for (const notify of frameWaiters) {
      notify();
    }
  };

  const protos = new ProtoManager("steam");
  await protos.loadProtos();

  const buildServerBinaryFrame = (payload: Buffer): Buffer => {
    const len = payload.length;
    if (len <= 125) {
      const frame = Buffer.allocUnsafe(2 + len);
      frame[0] = 0x82;
      frame[1] = len;
      payload.copy(frame, 2);
      return frame;
    }
    const frame = Buffer.allocUnsafe(4 + len);
    frame[0] = 0x82;
    frame[1] = 126;
    frame.writeUInt16BE(len, 2);
    payload.copy(frame, 4);
    return frame;
  };

  const buildSteamProtoPacket = (
    eMsg: EMsg,
    header: Record<string, unknown>,
    body: Buffer,
  ): Buffer => {
    const encodedHeader = protos.encode("CMsgProtoBufHeader", header);
    const packet = Buffer.allocUnsafe(8 + encodedHeader.length + body.length);
    packet.writeUInt32LE((eMsg | SteamProtoConstants.ProtoMask) >>> 0, 0);
    packet.writeUInt32LE(encodedHeader.length, 4);
    encodedHeader.copy(packet, 8);
    body.copy(packet, 8 + encodedHeader.length);
    return packet;
  };

  const handleClientFrame = (socket: TLSSocket, payload: Buffer): void => {
    if (payload.length < 4) {
      return;
    }
    const rawEMsg = payload.readUInt32LE(0);
    const eMsg = (rawEMsg & ~SteamProtoConstants.ProtoMask) as EMsg;

    if (eMsg === EMsg.k_EMsgClientHello) {
      const replyBody = protos.encode("CMsgClientAccountInfo", {
        persona_name: MOCK_CM_PERSONA_NAME,
      });
      const replyPacket = buildSteamProtoPacket(EMsg.k_EMsgClientAccountInfo, {}, replyBody);
      if (!socket.destroyed && socket.writable) {
        socket.write(buildServerBinaryFrame(replyPacket));
      }
    }
  };

  const processClientFrames = (socket: TLSSocket, buf: Buffer): Buffer => {
    let remaining = buf;
    while (remaining.length >= 2) {
      const secondByte = remaining[1] ?? 0;
      const isMasked = (secondByte & 0x80) !== 0;
      let payloadLen = secondByte & 0x7f;
      let offset = 2;
      if (payloadLen === 126) {
        if (remaining.length < 4) {
          break;
        }
        payloadLen = remaining.readUInt16BE(2);
        offset = 4;
      } else if (payloadLen === 127) {
        if (remaining.length < 10) {
          break;
        }
        payloadLen = Number(remaining.readBigUInt64BE(2));
        offset = 10;
      }
      const maskOffset = offset;
      const payloadOffset = offset + (isMasked ? 4 : 0);
      const totalLen = payloadOffset + payloadLen;
      if (remaining.length < totalLen) {
        break;
      }

      const payload = Buffer.allocUnsafe(payloadLen);
      if (isMasked) {
        for (let i = 0; i < payloadLen; i++) {
          payload[i] = (remaining[payloadOffset + i] ?? 0) ^ (remaining[maskOffset + (i & 3)] ?? 0);
        }
      } else {
        remaining.copy(payload, 0, payloadOffset, totalLen);
      }

      stats.receivedFrames += 1;
      notifyFrameWaiters();
      handleClientFrame(socket, payload);
      remaining = remaining.subarray(totalLen);
    }
    return remaining;
  };

  const server = createServer(
    {
      cert,
      key,
      minVersion: "TLSv1.2",
      maxVersion: "TLSv1.3",
    },
    (socket) => {
      stats.tcpConnections += 1;
      sockets.add(socket);

      let handshakeBuffer = Buffer.alloc(0);
      let frameBuffer: Buffer = Buffer.alloc(0);
      let handshakeCompleted = false;

      socket.once("close", () => {
        sockets.delete(socket);
      });

      socket.on("error", () => {
        socket.destroy();
      });

      socket.on("data", (chunk: Buffer) => {
        if (handshakeCompleted) {
          frameBuffer = processClientFrames(
            socket,
            frameBuffer.length === 0 ? chunk : Buffer.concat([frameBuffer, chunk]),
          );
          return;
        }

        handshakeBuffer = Buffer.concat([handshakeBuffer, chunk]);
        const headerEnd = handshakeBuffer.indexOf("\r\n\r\n");

        if (headerEnd === -1) {
          return;
        }

        stats.handshakeRequests += 1;

        const rawRequest = handshakeBuffer.subarray(0, headerEnd + 4).toString("utf8");
        const trailing = handshakeBuffer.subarray(headerEnd + 4);

        try {
          const websocketKey = validateWebSocketUpgradeRequest(rawRequest);
          const response = buildHandshakeResponse(websocketKey);

          handshakeCompleted = true;
          stats.successfulHandshakes += 1;
          socket.write(response);
          if (trailing.length > 0) {
            frameBuffer = processClientFrames(socket, trailing);
          }
        } catch {
          socket.write("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
          socket.end();
        }
      });
    },
  );

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, host, () => resolve());
  });

  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Secure CM server did not bind to an address");
  }

  const resolvedPort = (address as AddressInfo).port;

  return {
    host,
    port: resolvedPort,
    certPath,
    keyPath,
    getStats: () => ({ ...stats }),
    waitForFrames: async (expectedCount: number, timeoutMs = 5_000): Promise<void> => {
      if (stats.receivedFrames >= expectedCount) {
        return;
      }
      await new Promise<void>((resolve, reject) => {
        const timer = setTimeout(() => {
          frameWaiters.delete(check);
          reject(
            new Error(
              `Timed out waiting for ${expectedCount} WebSocket frames (got ${stats.receivedFrames})`,
            ),
          );
        }, timeoutMs);
        const check = () => {
          if (stats.receivedFrames >= expectedCount) {
            clearTimeout(timer);
            frameWaiters.delete(check);
            resolve();
          }
        };
        frameWaiters.add(check);
      });
    },
    close: async () => {
      for (const socket of sockets) {
        socket.destroy();
      }

      await new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      });
    },
  };
};
