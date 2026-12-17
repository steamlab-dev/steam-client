import { Socket } from "node:net";
import {
  connectSocket,
  destroySocketSafely,
  isIPv4,
  parseIPv6Bytes,
} from "../common/socket-operations";
import socketRace from "../common/socket-race";
import type { ConnectionOptions } from "../types";
import ConnectorError from "./error";
import type { Connector } from "./types";

const SOCKS5_CONSTANTS = {
  VERSION: 0x05,
  AUTH_VERSION: 0x01,
  CMD_CONNECT: 0x01,
  RSV: 0x00,
  ATYP_IPV4: 0x01,
  ATYP_DOMAIN: 0x03,
  ATYP_IPV6: 0x04,
  AUTH_METHODS: {
    NO_AUTH: 0x00,
    USER_PASS: 0x02,
    NO_ACCEPTABLE: 0xff,
  },
  STATUS_CODES: {
    SUCCEEDED: 0x00,
    GENERAL_FAILURE: 0x01,
    NOT_ALLOWED: 0x02,
    NET_UNREACHABLE: 0x03,
    HOST_UNREACHABLE: 0x04,
    CONN_REFUSED: 0x05,
    TTL_EXPIRED: 0x06,
    CMD_NOT_SUPPORTED: 0x07,
    ADDR_TYPE_NOT_SUPPORTED: 0x08,
  },
  MAX_BUFFER_SIZE: 1024,
} as const;

const SOCKS5_ERROR_MESSAGES: Readonly<Record<number, string>> = {
  [SOCKS5_CONSTANTS.STATUS_CODES.GENERAL_FAILURE]: "General SOCKS server failure",
  [SOCKS5_CONSTANTS.STATUS_CODES.NOT_ALLOWED]: "Connection not allowed by ruleset",
  [SOCKS5_CONSTANTS.STATUS_CODES.NET_UNREACHABLE]: "Network unreachable",
  [SOCKS5_CONSTANTS.STATUS_CODES.HOST_UNREACHABLE]: "Host unreachable",
  [SOCKS5_CONSTANTS.STATUS_CODES.CONN_REFUSED]: "Connection refused",
  [SOCKS5_CONSTANTS.STATUS_CODES.TTL_EXPIRED]: "TTL expired",
  [SOCKS5_CONSTANTS.STATUS_CODES.CMD_NOT_SUPPORTED]: "Command not supported",
  [SOCKS5_CONSTANTS.STATUS_CODES.ADDR_TYPE_NOT_SUPPORTED]: "Address type not supported",
};

/**
 * Handles the full SOCKS5 proxy connection and handshake process,
 * including authentication and establishing the final tunneled connection.
 */
const Socks5ProxyConnector: Connector = class Socks5ProxyConnector {
  private constructor() {}

  /**
   * Establishes a connection to a target host through a SOCKS5 proxy,
   * handling all handshake and authentication steps.
   * @throws {ConnectorError} If proxy configuration is missing or if any stage of the handshake fails.
   */
  public static async connect(options: ConnectionOptions): Promise<Socket> {
    if (!options.proxy) {
      throw new ConnectorError("Proxy configuration is required for Socks5ProxyConnector.");
    }

    const socket = new Socket();
    const { host, port } = options.steamCM;
    const proxy = options.proxy;

    const startOperation = async () => {
      await connectSocket(socket, proxy.host, proxy.port);
      await Socks5ProxyConnector.performMethodSelection(socket, proxy);

      if (proxy.username && proxy.password) {
        await Socks5ProxyConnector.performAuthentication(socket, proxy.username, proxy.password);
      }

      await Socks5ProxyConnector.performConnectionRequest(socket, host, port);
    };

    try {
      await socketRace({
        socket,
        operation: startOperation(),
        timeoutMs: options.timeout,
      });
    } catch (error) {
      destroySocketSafely(socket);
      throw new ConnectorError(
        `Failed to connect via SOCKS5 proxy ${options.proxy.host}:${options.proxy.port} to ${options.steamCM.host}:${options.steamCM.port}`,
        error,
      );
    }

    return socket;
  }

  /**
   * Reads response bytes from the socket until `getExpectedLength` indicates a complete reply,
   * unshifting any trailing bytes back onto the socket.
   */
  private static readSocks5Response(
    socket: Socket,
    request: Buffer,
    getExpectedLength: (buffer: Buffer) => number | null,
  ): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      let totalLength = 0;

      const cleanup = () => {
        socket.off("data", onData);
        socket.off("end", onEnd);
      };

      const onEnd = () => {
        cleanup();
        reject(new ConnectorError("Socket ended before SOCKS5 response completed."));
      };

      const onData = (chunk: Buffer) => {
        chunks.push(chunk);
        totalLength += chunk.length;

        if (totalLength > SOCKS5_CONSTANTS.MAX_BUFFER_SIZE) {
          cleanup();
          reject(new ConnectorError("SOCKS5 response unexpectedly large."));
          return;
        }

        const receivedBuffer =
          chunks.length === 1 ? (chunks[0] ?? Buffer.alloc(0)) : Buffer.concat(chunks, totalLength);

        try {
          const expectedLength = getExpectedLength(receivedBuffer);
          if (expectedLength === null || receivedBuffer.length < expectedLength) {
            return;
          }

          cleanup();
          if (receivedBuffer.length > expectedLength) {
            if (typeof socket.pause === "function") {
              socket.pause();
            }
            if (typeof socket.unshift === "function") {
              socket.unshift(receivedBuffer.subarray(expectedLength));
            }
          }
          resolve(receivedBuffer.subarray(0, expectedLength));
        } catch (error) {
          cleanup();
          reject(error);
        }
      };

      socket.on("data", onData);
      socket.once("end", onEnd);
      socket.write(request, (err) => {
        if (err) {
          cleanup();
          reject(new ConnectorError("Failed to write SOCKS5 request.", err));
        }
      });
    });
  }

  /**
   * Negotiates the authentication method with the SOCKS5 proxy.
   * @throws {ConnectorError} If the server's response is invalid or no acceptable method is found.
   */
  private static async performMethodSelection(
    socket: Socket,
    proxy: { username?: string; password?: string },
  ): Promise<void> {
    const hasUsername = proxy.username !== undefined;
    const hasPassword = proxy.password !== undefined;
    const needsAuth = hasUsername || hasPassword;
    if (needsAuth && (!proxy.username || !proxy.password)) {
      throw new ConnectorError(
        "SOCKS5 authentication requires both non-empty username and password.",
      );
    }
    const methodRequest = Socks5ProxyConnector.createMethodSelectionRequest(needsAuth);
    const response = await Socks5ProxyConnector.readSocks5Response(socket, methodRequest, (buf) =>
      buf.length >= 2 ? 2 : null,
    );

    const [version, chosenMethod] = response;
    if (version === undefined || chosenMethod === undefined) {
      throw new ConnectorError("SOCKS5 method selection response incomplete.");
    }
    Socks5ProxyConnector.validateMethodSelectionResponse(version, chosenMethod, needsAuth);
  }

  /**
   * Performs username and password authentication if required by the proxy.
   * @throws {ConnectorError} If the server's authentication response is invalid or indicates failure.
   */
  private static async performAuthentication(
    socket: Socket,
    username: string,
    password: string,
  ): Promise<void> {
    const authRequest = Socks5ProxyConnector.createAuthenticationRequest(username, password);
    const response = await Socks5ProxyConnector.readSocks5Response(socket, authRequest, (buf) =>
      buf.length >= 2 ? 2 : null,
    );

    const [authVersion, authStatus] = response;
    if (authVersion === undefined || authStatus === undefined) {
      throw new ConnectorError("SOCKS5 authentication response incomplete.");
    }
    Socks5ProxyConnector.validateAuthenticationResponse(authVersion, authStatus);
  }

  /**
   * Sends the final connection request to the proxy to establish the tunnel.
   * Parses the full RFC 1928 §6 reply so no bound-address bytes remain in the stream.
   * @throws {ConnectorError} If the proxy fails to establish the connection to the target.
   */
  private static async performConnectionRequest(
    socket: Socket,
    targetHost: string,
    targetPort: number,
  ): Promise<void> {
    const connRequest = Socks5ProxyConnector.createConnectionRequest(targetHost, targetPort);
    const response = await Socks5ProxyConnector.readSocks5Response(socket, connRequest, (buf) => {
      if (buf.length < 4) {
        return null;
      }
      const version = buf[0];
      const statusCode = buf[1];
      const rsv = buf[2];
      const atyp = buf[3];

      if (version !== SOCKS5_CONSTANTS.VERSION) {
        throw new ConnectorError(
          `Invalid SOCKS version in connect reply: Expected 0x05, got 0x${(version ?? 0).toString(16)}.`,
        );
      }
      if (statusCode !== undefined && statusCode !== SOCKS5_CONSTANTS.STATUS_CODES.SUCCEEDED) {
        Socks5ProxyConnector.validateConnectionStatus(statusCode);
      }
      if (rsv !== SOCKS5_CONSTANTS.RSV) {
        throw new ConnectorError(
          `Invalid SOCKS5 reserved byte: Expected 0x00, got 0x${(rsv ?? 0).toString(16)}.`,
        );
      }

      switch (atyp) {
        case SOCKS5_CONSTANTS.ATYP_IPV4:
          return 10; // 4 header + 4 IPv4 + 2 port
        case SOCKS5_CONSTANTS.ATYP_IPV6:
          return 22; // 4 header + 16 IPv6 + 2 port
        case SOCKS5_CONSTANTS.ATYP_DOMAIN: {
          if (buf.length < 5) {
            return null;
          }
          const domainLen = buf[4] ?? 0;
          return 4 + 1 + domainLen + 2;
        }
        default:
          throw new ConnectorError(
            `Unsupported SOCKS5 reply address type: 0x${(atyp ?? 0).toString(16)}.`,
          );
      }
    });

    const statusCode = response[1];
    if (statusCode === undefined) {
      throw new ConnectorError("SOCKS5 connection response missing status code.");
    }
    Socks5ProxyConnector.validateConnectionStatus(statusCode);
  }

  /**
   * Creates the initial SOCKS5 method selection request packet.
   */
  private static createMethodSelectionRequest(needsAuth: boolean): Buffer {
    const supportedMethods = needsAuth
      ? [SOCKS5_CONSTANTS.AUTH_METHODS.USER_PASS]
      : [SOCKS5_CONSTANTS.AUTH_METHODS.NO_AUTH];

    return Buffer.from([SOCKS5_CONSTANTS.VERSION, supportedMethods.length, ...supportedMethods]);
  }

  /**
   * Creates the SOCKS5 username/password authentication request packet.
   */
  private static createAuthenticationRequest(user: string, pass: string): Buffer {
    const userBuf = Buffer.from(user, "utf8");
    const passBuf = Buffer.from(pass, "utf8");

    if (userBuf.length < 1 || userBuf.length > 255) {
      throw new ConnectorError("SOCKS5 username must be between 1 and 255 UTF-8 bytes.");
    }
    if (passBuf.length < 1 || passBuf.length > 255) {
      throw new ConnectorError("SOCKS5 password must be between 1 and 255 UTF-8 bytes.");
    }

    return Buffer.concat([
      Buffer.from([SOCKS5_CONSTANTS.AUTH_VERSION, userBuf.length]),
      userBuf,
      Buffer.from([passBuf.length]),
      passBuf,
    ]);
  }

  /**
   * Creates the final SOCKS5 connection request packet for the target destination.
   */
  private static createConnectionRequest(destHost: string, destPort: number): Buffer {
    const portBuf = Buffer.allocUnsafe(2);
    portBuf.writeUInt16BE(destPort, 0);

    let addrBuf: Buffer;
    const ipv6Bytes = parseIPv6Bytes(destHost);
    if (isIPv4(destHost)) {
      const ipBytes = destHost.split(".").map((octet) => Number.parseInt(octet, 10));
      addrBuf = Buffer.from([SOCKS5_CONSTANTS.ATYP_IPV4, ...ipBytes]);
    } else if (ipv6Bytes) {
      addrBuf = Buffer.concat([Buffer.from([SOCKS5_CONSTANTS.ATYP_IPV6]), ipv6Bytes]);
    } else {
      const domainBuf = Buffer.from(destHost, "ascii");
      if (domainBuf.length < 1 || domainBuf.length > 255) {
        throw new ConnectorError("SOCKS5 target domain must be between 1 and 255 bytes.");
      }
      addrBuf = Buffer.concat([
        Buffer.from([SOCKS5_CONSTANTS.ATYP_DOMAIN, domainBuf.length]),
        domainBuf,
      ]);
    }

    return Buffer.concat([
      Buffer.from([SOCKS5_CONSTANTS.VERSION, SOCKS5_CONSTANTS.CMD_CONNECT, SOCKS5_CONSTANTS.RSV]),
      addrBuf,
      portBuf,
    ]);
  }

  /**
   * Validates the server's response to the method selection request.
   * @throws {ConnectorError} If the version is incorrect or the chosen method is not supported.
   */
  private static validateMethodSelectionResponse(
    version: number,
    chosenMethod: number,
    needsAuth: boolean,
  ): void {
    if (version !== SOCKS5_CONSTANTS.VERSION) {
      throw new ConnectorError(
        `Invalid SOCKS version: Expected 0x05, got 0x${version.toString(16)}.`,
      );
    }
    if (chosenMethod === SOCKS5_CONSTANTS.AUTH_METHODS.NO_ACCEPTABLE) {
      throw new ConnectorError("SOCKS5 proxy requires an unsupported authentication method.");
    }
    if (needsAuth && chosenMethod !== SOCKS5_CONSTANTS.AUTH_METHODS.USER_PASS) {
      throw new ConnectorError(
        "SOCKS5 proxy does not support username/password authentication, but credentials were provided.",
      );
    }
    if (!needsAuth && chosenMethod !== SOCKS5_CONSTANTS.AUTH_METHODS.NO_AUTH) {
      throw new ConnectorError(
        "SOCKS5 proxy requires authentication, but no credentials were provided.",
      );
    }
  }

  /**
   * Validates the server's response to the authentication request.
   * @throws {ConnectorError} If the auth version is incorrect or the status indicates failure.
   */
  private static validateAuthenticationResponse(authVersion: number, authStatus: number): void {
    if (authVersion !== SOCKS5_CONSTANTS.AUTH_VERSION) {
      throw new ConnectorError(
        `Invalid SOCKS5 auth version: Expected 0x01, got 0x${authVersion.toString(16)}.`,
      );
    }
    if (authStatus !== 0x00) {
      throw new ConnectorError("SOCKS5 authentication failed: Invalid username or password.");
    }
  }

  /**
   * Validates the status code in the final connection response from the proxy.
   * @throws {ConnectorError} If the status code indicates any type of failure.
   */
  private static validateConnectionStatus(statusCode: number): void {
    if (statusCode === SOCKS5_CONSTANTS.STATUS_CODES.SUCCEEDED) {
      return;
    }

    const errorMessage =
      SOCKS5_ERROR_MESSAGES[statusCode] ?? `Unknown SOCKS5 error code 0x${statusCode.toString(16)}`;
    throw new ConnectorError(`SOCKS5 connection failed: ${errorMessage}.`);
  }
};

export default Socks5ProxyConnector;
