/**
 * Tracks client-level session flags (such as whether another Steam session is blocking gameplay).
 */

export class SessionManager {
  private _playingBlocked = false;
  private _playingStateKnown = false;

  get playingBlocked() {
    return this._playingBlocked;
  }

  set playingBlocked(playingBlocked: boolean) {
    this._playingBlocked = playingBlocked;
  }

  get playingStateKnown() {
    return this._playingStateKnown;
  }

  set playingStateKnown(known: boolean) {
    this._playingStateKnown = known;
  }

  reset(): void {
    this._playingBlocked = false;
    this._playingStateKnown = false;
  }
}
