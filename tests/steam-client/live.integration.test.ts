import { describe, expect, it } from "vitest";
import { EResult, isValidRefreshToken, SteamClient, type SteamClientOptions } from "@/.";
import type { SteamProtos } from "@/common/steam-language";
import type { SteamAuthTokens } from "@/steam-client/services/authentication";
import { applyToProcessEnv, loadTokens, saveTokens, TOKEN_ENV_PATH } from "./load-tokens";
import { renderQrTerminal } from "./qr-terminal";

const LIVE_TEST_TIMEOUT_MS = 180_000;

async function authenticateViaQr(
  steamClient: SteamClient,
): Promise<SteamProtos["CMsgClientLogOnResponse"]> {
  let capturedTokens: SteamAuthTokens | undefined;

  const qrHandler = ({ challengeUrl }: { challengeUrl: string }) => {
    const qrText = renderQrTerminal(challengeUrl);
    process.stdout.write(
      [
        "",
        "--- Steam QR Login (scan with the Steam Mobile App) ---",
        qrText,
        `URL: ${challengeUrl}`,
        `Tokens will be saved to ${TOKEN_ENV_PATH} after login.`,
        "",
      ].join("\n"),
    );
  };

  const tokenHandler = ({ tokens }: { tokens: SteamAuthTokens }) => {
    capturedTokens = tokens;
  };

  steamClient.emitter.on("authentication-qr", qrHandler);
  steamClient.emitter.once("steam-auth-tokens", tokenHandler);

  try {
    const loginRes = await steamClient.services.authentication.loginViaQr();

    if (loginRes.eresult === EResult.OK && capturedTokens?.refreshToken) {
      saveTokens(capturedTokens);
      applyToProcessEnv(capturedTokens);
      process.stdout.write(`Saved auth tokens to ${TOKEN_ENV_PATH}\n`);
    }

    return loginRes;
  } finally {
    steamClient.emitter.off("authentication-qr", qrHandler);
    steamClient.emitter.off("steam-auth-tokens", tokenHandler);
  }
}

describe("Steam-Client (Live Integration)", () => {
  it(
    "should connect, authenticate via QR or cached .env tokens, and retrieve owned games",
    async () => {
      const cmHost = process.env.STEAM_CM_HOST;
      const cmPort = process.env.STEAM_CM_PORT ? Number.parseInt(process.env.STEAM_CM_PORT, 10) : 0;
      const options: SteamClientOptions = {
        timeout: 15_000,
        ...(cmHost && Number.isInteger(cmPort) && cmPort > 0
          ? { steamCM: { host: cmHost, port: cmPort } }
          : {}),
      };

      let steamClient = new SteamClient(options);

      const attachLogging = (client: SteamClient) => {
        client.emitter.on("steam-message-error", (error) => {
          console.error("Message error:", error);
        });

        client.emitter.on("disconnected", (msg) => {
          console.log("Disconnected:", msg);
        });
      };

      attachLogging(steamClient);

      try {
        await steamClient.connect();

        const existing = loadTokens();
        let loginRes: SteamProtos["CMsgClientLogOnResponse"] | undefined;
        let attemptedTokenLogon = false;

        if (existing.refreshToken && isValidRefreshToken(existing.refreshToken)) {
          process.stdout.write(
            `Found valid refresh token in ${TOKEN_ENV_PATH} — skipping QR login.\n`,
          );
          applyToProcessEnv(existing);
          attemptedTokenLogon = true;
          try {
            loginRes = await steamClient.logonRequest({
              access_token: existing.refreshToken,
            });
          } catch (err) {
            console.warn("Saved refresh token logon failed; falling back to QR login:", err);
          }
        }

        if (!loginRes || loginRes.eresult !== EResult.OK) {
          if (attemptedTokenLogon) {
            // Re-establish a clean session before falling back to QR authentication.
            steamClient.disconnect();
            steamClient = new SteamClient(options);
            attachLogging(steamClient);
            await steamClient.connect();
          }
          loginRes = await authenticateViaQr(steamClient);
        }

        expect(loginRes.eresult).toBe(EResult.OK);

        const ownedGames = await steamClient.services.player.GetOwnedGames();
        expect(ownedGames).toBeDefined();
        expect(typeof ownedGames).toBe("object");
        process.stdout.write(
          `Authenticated! Owned games count: ${ownedGames.game_count ?? ownedGames.games?.length ?? 0}\n`,
        );
      } finally {
        steamClient.disconnect();
      }
    },
    LIVE_TEST_TIMEOUT_MS,
  );
});
