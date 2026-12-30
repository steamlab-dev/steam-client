# @steamlab/steam-client

A lightweight TypeScript Steam client for Node.js. It handles WebSocket CM connections (direct or proxied), automatic CM server discovery, Steam authentication, protobuf framing, and session heartbeats—giving you a typed foundation to build Steam tools on top of.

## Features

- Typed Steam protobuf definitions, enums, and service interfaces
- Automatic WebSocket CM discovery with health-aware selection and TTL caching (or bring your own CM)
- Built-in multi-client outage coordination & fast staggered reconnects (single-canary circuit breaking with zero wiring)
- Unified `client.login()` for QR code, credential + Steam Guard, and refresh-token flows
- Reusable `SteamClient` with explicit lifecycle state and fast transient auto-reconnect (`maxAttempts: 3`, `maxDelayMs: 10_000`; re-applies the session's `personaState` from `login()` / `setPersonaState()`, unless `null`, and leaves gameplay/activity restoration to the application layer)
- HTTP, HTTPS, and SOCKS5 proxy support
- Direct typed events and `client.waitForMessage()` on `SteamClient`

## Requirements

- Node.js `>= 22`
- npm `>= 9.5.1`

## Installation

```sh
npm install @steamlab/steam-client
```

## Quick Start

`steamCM` is optional—if you leave it out, the client queries Steam's directory API (through your proxy, if configured) and picks one of the top 5 WebSocket CM servers.

```ts
import { SteamClient } from "@steamlab/steam-client";

const client = new SteamClient();

client.on("disconnected", (msg) => {
  console.log("Disconnected:", msg);
});

client.on("ClientAccountInfo", (msg) => {
  console.log("Persona name:", msg.body.persona_name);
});

await client.connect();
await client.login({ refreshToken });
```

## Authentication

### QR Login

Pass `{ qr: { onChallenge } }` to `client.login()` after `client.connect()`. The call polls Steam in the background, logs on once approved, and returns `{ logon, tokens }`.

```ts
await client.connect();
const { logon, tokens } = await client.login({
  qr: {
    onChallenge: (challengeUrl) => {
      console.log("Scan this QR URL:", challengeUrl);
    },
  },
});

// Save tokens.refreshToken for future sessions
console.log("Refresh token:", tokens?.refreshToken);
```

### Credential Login

Pass `{ accountName, password }` with optional `onGuardCode` / `onConfirmationRequired` callbacks after `client.connect()`. `onGuardCode` is only called if Steam requests `"device_code"` or `"email_code"`.

```ts
await client.connect();
const { logon, tokens } = await client.login({
  accountName: "your-username",
  password: "your-password",
  onConfirmationRequired: (guardType) => {
    console.log("Approve login on device/email:", guardType);
  },
  onGuardCode: async (guardType) => {
    // Prompt your user or fetch a 2FA code for `guardType`
    return "AB123";
  },
});

console.log("Refresh token:", tokens?.refreshToken, "Guard data:", tokens?.guardData);
```

### Reusing a Refresh Token

If you already saved a refresh token from an earlier login, check its validity locally and pass `{ refreshToken }` to `client.login()`:

```ts
import { isValidRefreshToken } from "@steamlab/steam-client";

if (isValidRefreshToken(refreshToken)) {
  await client.connect();
  const { logon } = await client.login({ refreshToken });
}
```

## Options & Proxies

Pass optional `SteamClientOptions` to `new SteamClient(options?, context?)`:

| Option          | Type                          | Default  | Description                                                                                  |
| --------------- | ----------------------------- | -------- | -------------------------------------------------------------------------------------------- |
| `timeout`       | `number`                      | `15_000` | Connection and directory lookup timeout in milliseconds (`1000`–`45000`)                     |
| `idleTimeoutMs` | `number`                      | none     | Optional socket idle timeout in milliseconds (`>= 1000`)                                     |
| `steamCM`       | `SteamCMServer`               | auto     | Explicit `{ host, port }` CM server. Uses automatic CM discovery when omitted                |
| `proxy`         | `ProxyConfiguration`          | none     | HTTP, HTTPS, or SOCKS5 proxy configuration                                                   |
| `reconnect`     | `boolean \| ReconnectOptions` | `true`   | Fast transient auto-reconnect (`maxAttempts: 3`, `baseDelayMs: 1_000`, `maxDelayMs: 10_000`) |

```ts
const client = new SteamClient({
  timeout: 10_000,
  proxy: {
    protocol: "socks5",
    host: "127.0.0.1",
    port: 1080,
    username: "user", // optional
    password: "pass", // optional
  },
});
```

You can also pass an optional second `context` argument (`{ protos, cmDiscovery, coordinator }`) to isolate caches/coordinators or share resources explicitly across clients. By default, all `SteamClient` instances share `defaultCMDiscovery` and `defaultConnectionCoordinator` to avoid reconnect storms during Steam outages.

## Client API

Properties / getters:

- `client.state` (`"disconnected" | "connecting" | "connected" | "loggingIn" | "loggedIn" | "reconnecting"`)
- `client.isConnected`, `client.isLoggedIn`, `client.steamId`, `client.currentCM`, `client.playingGames`, `client.customGame`, `client.playingBlocked`, `client.playingStateKnown`

| Method                                              | Description                                                                                                                                                                  |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `client.connect(signal?)`                           | Resolves a CM (if needed), opens the WebSocket connection, and sends `ClientHello`                                                                                           |
| `client.disconnect()`                               | Disconnects, cancels auto-reconnect, settles pending `waitForMessage()` calls, and resets local client state                                                                 |
| `client.login(credentials, options?)`               | Authenticates (refresh token, QR, or credentials) and logs onto Steam                                                                                                        |
| `client.setPersonaState(personaState)`              | Updates online persona state (`EPersonaState.*`) and reconnect state (also works while `"reconnecting"`)                                                                     |
| `client.waitForMessage(name, options?)`             | Waits for the next matching incoming Steam message with timeout / abort / filter                                                                                             |
| `client.setPlayingGames(gameId, options?)`          | Atomically replaces currently played AppIDs and optional `customGame` (`[]` without `customGame` stops all; supports `allowKick`, `onlyStopGame`, `kickTimeoutMs`, `signal`) |
| `client.stopPlaying(gameId?)`                       | Stops reporting specific AppIDs (preserving `customGame`), or clears all games and `customGame` when omitted                                                                 |
| `client.getWebAccessToken(options?)`                | Lazily returns a cached or freshly generated Steam web `access_token` (supports `renewalType` for token rotation)                                                            |
| `client.send(req)`                                  | Sends a typed fire-and-forget Steam protobuf message                                                                                                                         |
| `client.sendWithResponse(req, options?)`            | Sends a typed Steam protobuf request and awaits its correlated response                                                                                                      |
| `client.sendServiceCall(req)`                       | Sends a typed fire-and-forget Steam unified service notification                                                                                                             |
| `client.sendServiceCallWithResponse(req, options?)` | Sends a typed Steam unified service RPC request and awaits its response                                                                                                      |
| `client.addMsgHandler(...handlers)`                 | Attaches custom protocol `MsgHandler`s (preserved across reconnects)                                                                                                         |

`SteamClient` also implements `[Symbol.dispose]()` so it works with TypeScript `using` declarations.

### Custom Non-Steam Game Title

You can display a custom non-Steam game title (`game_extra_info`) standalone or alongside up to 31 Steam AppIDs (32 entries total). `client.playingGames` and the array returned by `setPlayingGames()` / `stopPlaying()` always contain only numeric Steam AppIDs; read `client.customGame` for the active custom title.

- When setting `customGame` while already playing games or another custom title, the client clears the active session (`[]`) and waits `500ms` before sending the new payload so Steam refreshes `game_extra_info`. Pass `options.signal` to cancel this wait (or the kick request).
- `NON_STEAM_GAME_ID` (`(0xffff_ffffn << 32n) | (2n << 24n)`) is reserved for `options.customGame`; passing it directly as a `gameId` to `setPlayingGames()` or `stopPlaying()` throws a validation `SteamClientError`.
- Custom non-Steam titles render on the Steam desktop and mobile friends lists, while Steam's web friends list may not display non-Steam shortcut titles identically.

```ts
// Standalone custom game title
await client.setPlayingGames([], { customGame: "AFK — DM on Discord" });
console.log(client.customGame); // "AFK — DM on Discord"
console.log(client.playingGames); // []

// Display a custom title on the profile while playing real AppIDs
await client.setPlayingGames([730, 570], { customGame: "AFK — DM on Discord" });
console.log(client.playingGames); // ["730", "570"]

// Stop only AppID 730 (keeps the custom title active)
client.stopPlaying(730);

// Clear the custom title while keeping AppID 730
await client.setPlayingGames([730]); // or { customGame: null }

// Stop everything (both Steam AppIDs and custom title)
client.stopPlaying();
```

## Sending Custom Protocol Messages & Service Calls

Beyond the high-level wrappers on `client.services`, you can call any typed Steam protobuf message or unified service RPC directly:

```ts
import { EMsg, EPersonaState } from "@steamlab/steam-client";

// Update persona state
client.setPersonaState(EPersonaState.Away);

// Call any typed unified service RPC
const nicknames = await client.sendServiceCallWithResponse({
  message: "CPlayer_GetNicknameList_Request",
  payload: {},
});

// Send any typed protobuf message
client.send({
  eMsg: EMsg.k_EMsgClientChangeStatus,
  payload: { persona_state: EPersonaState.Online },
});
```

## Error Handling & Utilities

The package exports typed error classes and helpers for handling Steam failures:

- `SteamClientError` (`subsystem`: `"client" | "session" | "gameplay" | "validation" | "protocol" | "services"`)
- `SteamProtocolEResultError` (`eresultCode`, `eresultName`, `protoName`, `response`)
- `SteamProtocolError`, `SteamProtoError`, `MessageHandlerError`, `UnsupportedSteamMessageError`, `ConnectionError`
- `EPersonaState`, `classifyEResult(code)`, `classifyFailure(error)`, `createMachineId()`, `createMachineName()`
- `isValidRefreshToken(token)`, `isValidWebAccessToken(token)`, `jwtToJson(token)`, `resolveEResultName(code)`

## Services

Available on `client.services`:

- `client.services.authentication` — `GetPasswordRSAPublicKey()`, `BeginAuthSessionViaQR()`, `BeginAuthSessionViaCredentials()`, `PollAuthSessionStatus()`, `UpdateAuthSessionWithSteamGuardCode()`, `GenerateAccessTokenForApp()`, `RevokeToken()`, `NotifyRiskQuizResults()`, `GetAuthSessionInfo()`
- `client.services.player` — `GetOwnedGames()`
- `client.services.store` — `RegisterCDKey()`

## Events

Listen directly on `client` (`client.on(...)` / `client.once(...)` / `client.off(...)`):

| Event                 | Payload                            | Description                                                                  |
| --------------------- | ---------------------------------- | ---------------------------------------------------------------------------- |
| `<MessageName>`       | `SteamMessagesByName[MessageName]` | Typed incoming Steam protocol message (e.g. `ClientAccountInfo`)             |
| `stateChange`         | `StateChangeEvent`                 | Emitted on lifecycle state transitions (`previous`, `current`)               |
| `reconnecting`        | `ReconnectingEvent`                | Emitted before scheduling a background reconnect attempt                     |
| `reconnected`         | `LoginResult`                      | Emitted after auto-reconnect restores the Steam session                      |
| `reconnectFailed`     | `unknown`                          | Emitted when auto-reconnect stops due to fatal error, rate limit, or max cap |
| `refreshTokenRotated` | `RefreshTokenRotatedEvent`         | Emitted when Steam returns a rotated refresh token during token generation   |
| `messageError`        | `MessageHandlerError`              | Emitted when parsing, handling, or a listener throws                         |
| `messageWarning`      | `SteamMessageWarning`              | Emitted when an unsupported/unmapped Steam message arrives                   |
| `serviceNotification` | `DecodedServiceMethodMessage`      | Emitted when an incoming Steam unified service notification arrives          |
| `loggedOff`           | `CMsgClientLoggedOff`              | Emitted when Steam sends `k_EMsgClientLoggedOff`                             |
| `disconnected`        | `DisconnectMsg`                    | Emitted when the connection drops                                            |

## Subpath Exports

Secondary entrypoints are available for CS:GO and WebUI protobuf/service definitions:

- `@steamlab/steam-client/csgo` (`csgoEnums`, `CsgoProtos`, `CsgoServices`)
- `@steamlab/steam-client/webui` (`WebuiProtos`, `WebuiServices`)

## License

[ISC](https://opensource.org/licenses/ISC) — © steamlab-dev
