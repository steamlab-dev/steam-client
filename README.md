# @steamlab/steam-client

A lightweight TypeScript Steam client for Node.js. It handles WebSocket CM connections (direct or proxied), automatic CM server discovery, Steam authentication, protobuf framing, and session heartbeats—giving you a typed foundation to build Steam tools on top of.

## Features

- Typed Steam protobuf definitions, enums, and service interfaces
- Automatic WebSocket CM discovery with top-5 per-proxy caching (or bring your own CM)
- QR code, credential + Steam Guard, and refresh-token login flows
- HTTP, HTTPS, and SOCKS5 proxy support
- Typed event emitter for incoming Steam messages, auth events, and disconnects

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

client.emitter.on("disconnected", (msg) => {
  console.log("Disconnected:", msg);
});

await client.connect();
```

## Authentication

### QR Login

Listen for `"authentication-qr"` to get the challenge URL, render it however you want, and await `loginViaQr()`. The client polls Steam in the background and logs on once the QR is approved.

```ts
client.emitter.once("authentication-qr", ({ challengeUrl }) => {
  console.log("Scan this QR URL:", challengeUrl);
});

client.emitter.once("steam-auth-tokens", ({ tokens }) => {
  // Save tokens.refreshToken for future sessions
  console.log("Refresh token:", tokens.refreshToken);
});

await client.services.authentication.loginViaQr();
```

### Credential Login

Pass a callback as the second argument to `loginViaCredentials`. It is only invoked if Steam asks for a device or email Steam Guard code (`"device_code"` or `"email_code"`). If Steam asks for a push/email approval instead (`"device_confirmation"` or `"email_confirmation"`), `"authentication-2fa-required"` still fires and the client polls until you approve it.

```ts
client.emitter.on("authentication-2fa-required", ({ guardType }) => {
  console.log("Steam Guard requested:", guardType);
});

client.emitter.once("steam-auth-tokens", ({ tokens }) => {
  console.log("Refresh token:", tokens.refreshToken);
});

await client.services.authentication.loginViaCredentials(
  { account_name: "your-username", password: "your-password" },
  async (guardType) => {
    // Prompt your user or fetch a 2FA code for `guardType`
    return "AB123";
  },
);
```

### Reusing a Refresh Token

If you already saved a refresh token from an earlier login, you can check its validity locally and log straight in:

```ts
import { isValidRefreshToken } from "@steamlab/steam-client";

if (isValidRefreshToken(refreshToken)) {
  await client.logonRequest({ access_token: refreshToken });
}
```

## Options & Proxies

Pass `SteamClientOptions` to `new SteamClient(options, context?)`:

| Option    | Type                 | Required | Description                                                                   |
| --------- | -------------------- | -------- | ----------------------------------------------------------------------------- |
| `timeout` | `number`             | Yes      | Connection and directory lookup timeout in milliseconds                       |
| `steamCM` | `SteamCMServer`      | No       | Explicit `{ host, port }` CM server. Uses automatic CM discovery when omitted |
| `proxy`   | `ProxyConfiguration` | No       | HTTP, HTTPS, or SOCKS5 proxy configuration                                    |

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

You can also pass an optional second `context` argument (`{ protos, emitter, cmDiscovery }`) to inject a custom `TypedEventEmitter`, isolate `CMServerDiscovery` caches, or share a `ProtoManager` instance across multiple clients.

## Client API

| Method                              | Description                                                                          |
| ----------------------------------- | ------------------------------------------------------------------------------------ |
| `client.connect()`                  | Resolves a CM (if needed), opens the WebSocket connection, and sends `ClientHello`   |
| `client.disconnect()`               | Disconnects and resets local client state                                            |
| `client.logonRequest(payload)`      | Logs onto Steam with a refresh/access token and sets persona state to online         |
| `client.startPlaying(gameId)`       | Marks one or more AppIDs (`bigint \| number \| string` or array) as currently played |
| `client.stopPlaying(gameId)`        | Stops reporting one or more AppIDs as played                                         |
| `client.addMsgHandler(...handlers)` | Attaches custom protocol `MsgHandler`s to the incoming message pipeline              |

## Services

Available on `client.services`:

- `client.services.authentication` — `loginViaQr()`, `loginViaCredentials()`, `RevokeToken()`, `NotifyRiskQuizResults()`, `GetAuthSessionInfo()`, and session/polling helpers
- `client.services.player` — `GetOwnedGames()`
- `client.services.store` — `RegisterCDKey()`

## Events

Listen on `client.emitter`:

| Event                         | Payload                         | Description                                                    |
| ----------------------------- | ------------------------------- | -------------------------------------------------------------- |
| `steam-messages`              | `SteamMessages`                 | Decoded incoming Steam protocol messages keyed by message name |
| `steam-message-error`         | `MessageHandlerError`           | Emitted when parsing or handling an incoming message fails     |
| `disconnected`                | `DisconnectMsg`                 | Emitted when the connection drops                              |
| `authentication-qr`           | `{ challengeUrl: string }`      | QR login URL is ready to display                               |
| `authentication-2fa-required` | `{ guardType: SteamGuardType }` | Steam Guard code or confirmation is required                   |
| `steam-auth-tokens`           | `{ tokens: SteamAuthTokens }`   | Refresh and access tokens received after login                 |

## License

[ISC](https://opensource.org/licenses/ISC) — © steamlab-dev
