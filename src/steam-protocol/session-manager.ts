/**
 * Holds per-connection Steam protocol session metadata (`steamId`, `clientId`, and login flag) updated during logon.
 */

import type { SteamProtocolSession } from "./types";

const MAX_UINT64 = 0xffff_ffff_ffff_ffffn;
const MIN_INT32 = -2_147_483_648;
const MAX_INT32 = 2_147_483_647;

/**
 * Manages the session state for a Steam connection, including SteamID, clientID,
 * and login status. The SteamID and clientID are designed to be "write-once"
 * per session to ensure stability after they are established.
 */
export class SessionManager {
  private steamId: bigint = 0n;
  private clientId: number = 0;
  private isLoggedInState: boolean = false;

  /**
   * Retrieves the current user's SteamID for the session.
   */
  public getSteamId(): bigint {
    return this.steamId;
  }

  /**
   * Sets the user's SteamID for the session. Can be updated before login completes
   * (so a failed logon does not permanently lock the session), and becomes immutable
   * once logged in.
   */
  public setSteamId(steamId?: bigint): void {
    if (typeof steamId !== "bigint" || steamId <= 0n || steamId > MAX_UINT64) {
      return;
    }
    if (!this.isLoggedInState || this.steamId === 0n) {
      this.steamId = steamId;
    }
  }

  /**
   * Retrieves the current client session ID.
   */
  public getClientId(): number {
    return this.clientId;
  }

  /**
   * Sets the client session ID. Can be updated before login completes (so a failed
   * logon or re-login does not leave a stale session ID), and becomes immutable once logged in.
   */
  public setClientId(clientId?: number): void {
    if (
      typeof clientId !== "number" ||
      !Number.isInteger(clientId) ||
      clientId === 0 ||
      clientId < MIN_INT32 ||
      clientId > MAX_INT32
    ) {
      return;
    }
    if (!this.isLoggedInState || this.clientId === 0) {
      this.clientId = clientId;
    }
  }

  /**
   * Checks if the user is currently logged in.
   */
  public isLoggedIn(): boolean {
    return this.isLoggedInState;
  }

  /**
   * Sets the user's login status.
   */
  public setLoggedIn(isLoggedIn: boolean): void {
    this.isLoggedInState = isLoggedIn;
  }

  /**
   * Returns a snapshot of the current session state.
   */
  public getSession(): SteamProtocolSession {
    return {
      steamId: this.steamId,
      clientId: this.clientId,
      isLoggedIn: this.isLoggedInState,
    };
  }

  /**
   * Resets the session state to its initial default values, effectively
   * ending the current session.
   */
  public cleanUp(): void {
    this.steamId = 0n;
    this.clientId = 0;
    this.isLoggedInState = false;
  }
}
