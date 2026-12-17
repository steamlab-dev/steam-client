# @steamlab/steam-client

A lightweight TypeScript Steam client for Node.js. It handles WebSocket CM connections (direct or proxied), automatic CM server discovery, Steam authentication, protobuf framing, and session heartbeats—giving you a typed foundation to build Steam tools on top of.

## Features

- Typed Steam protobuf definitions, enums, and service interfaces
- Automatic WebSocket CM discovery with health-aware selection and TTL caching (or bring your own CM)
- Built-in multi-client outage coordination & staggered reconnects (single-canary circuit breaking with zero wiring)
- Unified `client.login()` for QR code, credential + Steam Guard, and refresh-token flows
- Reusable `SteamClient` with explicit lifecycle state and automatic reconnect (restores `personaState` & `gamesPlayed`)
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

const client = new SteamClient({
  timeout: 15_000,
});

client.on("disconnected", (msg) => {
  console.log("Disconnected:", msg);
});

client.on("ClientAccountInfo", (msg) => {
  console.log("Persona name:", msg.body.persona_name);
});

await client.connect();
```

## Authentication

### QR Login

Pass `{ qr: { onChallenge } }` to `client.login()`. The call polls Steam in the background, logs on once approved, and returns `{ logon, tokens }`.

```ts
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

Pass `{ accountName, password }` with optional `onGuardCode` / `onConfirmationRequired` callbacks. `onGuardCode` is only called if Steam requests `"device_code"` or `"email_code"`.

```ts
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
  const { logon } = await client.login({ refreshToken });
}
```

## Options & Proxies

Pass `SteamClientOptions` to `new SteamClient(options, context?)`:

| Option      | Type                          | Required | Description                                                                           |
| ----------- | ----------------------------- | -------- | ------------------------------------------------------------------------------------- |
| `timeout`   | `number`                      | Yes      | Connection and directory lookup timeout in milliseconds                               |
| `steamCM`   | `SteamCMServer`               | No       | Explicit `{ host, port }` CM server. Uses automatic CM discovery when omitted         |
| `proxy`     | `ProxyConfiguration`          | No       | HTTP, HTTPS, or SOCKS5 proxy configuration                                            |
| `reconnect` | `boolean \| ReconnectOptions` | No       | Auto-reconnect policy (enabled by default, restores `personaState` and `gamesPlayed`) |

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
- `client.isConnected`, `client.isLoggedIn`, `client.steamId`, `client.playingGames`, `client.playingBlocked`

| Method                                  | Description                                                                          |
| --------------------------------------- | ------------------------------------------------------------------------------------ |
| `client.connect(signal?)`               | Resolves a CM (if needed), opens the WebSocket connection, and sends `ClientHello`   |
| `client.disconnect()`                   | Disconnects, cancels auto-reconnect, and resets local client state                   |
| `client.login(credentials, options?)`   | Authenticates (refresh token, QR, or credentials) and logs onto Steam                |
| `client.waitForMessage(name, options?)` | Waits for the next matching incoming Steam message with timeout / abort / filter     |
| `client.startPlaying(gameId)`           | Marks one or more AppIDs (`bigint \| number \| string` or array) as currently played |
| `client.stopPlaying(gameId)`            | Stops reporting one or more AppIDs as played                                         |
| `client.addMsgHandler(...handlers)`     | Attaches custom protocol `MsgHandler`s (preserved across reconnects)                 |

## Services

Available on `client.services`:

- `client.services.authentication` — `GetPasswordRSAPublicKey()`, `BeginAuthSessionViaQR()`, `BeginAuthSessionViaCredentials()`, `PollAuthSessionStatus()`, `UpdateAuthSessionWithSteamGuardCode()`, `RevokeToken()`, `NotifyRiskQuizResults()`, `GetAuthSessionInfo()`
- `client.services.player` — `GetOwnedGames()`
- `client.services.store` — `RegisterCDKey()`

## Events

Listen directly on `client` (`client.on(...)` / `client.once(...)` / `client.off(...)`):

| Event             | Payload                            | Description                                                      |
| ----------------- | ---------------------------------- | ---------------------------------------------------------------- |
| `<MessageName>`   | `SteamMessagesByName[MessageName]` | Typed incoming Steam protocol message (e.g. `ClientAccountInfo`) |
| `stateChange`     | `StateChangeEvent`                 | Emitted on lifecycle state transitions (`previous`, `current`)   |
| `reconnecting`    | `ReconnectingEvent`                | Emitted before scheduling a background reconnect attempt         |
| `reconnected`     | `LoginResult`                      | Emitted after auto-reconnect restores the Steam session          |
| `reconnectFailed` | `unknown`                          | Emitted when auto-reconnect stops due to fatal error or max cap  |
| `messageError`    | `MessageHandlerError`              | Emitted when parsing, handling, or a listener throws             |
| `messageWarning`  | `SteamMessageWarning`              | Emitted when an unsupported/unmapped Steam message arrives       |
| `loggedOff`       | `CMsgClientLoggedOff`              | Emitted when Steam sends `k_EMsgClientLoggedOff`                 |
| `disconnected`    | `DisconnectMsg`                    | Emitted when the connection drops                                |

## License

[ISC](https://opensource.org/licenses/ISC) — © steamlab-dev
