export default class SessionManager {
  private _playingBlocked = true;

  get playingBlocked() {
    return this._playingBlocked;
  }

  set playingBlocked(playingBlocked: boolean) {
    this._playingBlocked = playingBlocked;
  }
}
