/**
 * Tracks client-level session flags (such as whether another Steam session is blocking gameplay).
 */

export class SessionManager {
  private _playingBlocked = true;

  get playingBlocked() {
    return this._playingBlocked;
  }

  set playingBlocked(playingBlocked: boolean) {
    this._playingBlocked = playingBlocked;
  }
}
