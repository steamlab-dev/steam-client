/**
 * Unit tests for JWT parsing (`jwtToJson`) and refresh-token validation (`isValidRefreshToken`).
 */

import { describe, expect, it } from "vitest";
import { isValidRefreshToken, isValidWebAccessToken, jwtToJson } from "@/common/utils";

const toBase64Url = (value: string) => Buffer.from(value, "utf8").toString("base64url");

describe("common/utils", () => {
  it("parses valid JWT and throws for invalid format", () => {
    const header = { typ: "JWT", alg: "EdDSA" };
    const payload = { iss: "steam", per: 1, exp: 9999999999, nbf: 0, sub: "1" };
    const token = `${toBase64Url(JSON.stringify(header))}.${toBase64Url(JSON.stringify(payload))}.sig`;

    const parsed = jwtToJson(token);
    expect(parsed.header.typ).toBe("JWT");
    expect(parsed.payload.iss).toBe("steam");

    expect(() => jwtToJson("invalid-token")).toThrow("Invalid JWT format");
  });

  it("validates refresh token objects and token strings", () => {
    const now = Math.floor(Date.now() / 1000);
    const valid = {
      header: { typ: "JWT", alg: "EdDSA" },
      payload: {
        iss: "steam",
        aud: ["client", "web", "renew", "derive"],
        per: 1,
        exp: now + 300,
        nbf: now - 1,
      },
    };
    expect(isValidRefreshToken(valid as never)).toBe(true);

    // Ephemeral refresh tokens (per: 0) are valid
    expect(
      isValidRefreshToken({
        ...valid,
        payload: { ...valid.payload, per: 0 },
      } as never),
    ).toBe(true);

    const token = `${toBase64Url(JSON.stringify(valid.header))}.${toBase64Url(JSON.stringify(valid.payload))}.sig`;
    expect(isValidRefreshToken(token)).toBe(true);

    expect(
      isValidRefreshToken({
        ...valid,
        payload: { ...valid.payload, iss: "other" },
      } as never),
    ).toBe(false);
    // Web-only / mobile-only tokens without "client" audience are rejected
    expect(
      isValidRefreshToken({
        ...valid,
        payload: { ...valid.payload, aud: ["web", "renew"] },
      } as never),
    ).toBe(false);
    expect(
      isValidRefreshToken({
        ...valid,
        payload: { ...valid.payload, aud: undefined },
      } as never),
    ).toBe(false);
    // Invalid persistence value is rejected
    expect(
      isValidRefreshToken({
        ...valid,
        payload: { ...valid.payload, per: 2 },
      } as never),
    ).toBe(false);
    expect(
      isValidRefreshToken({
        ...valid,
        payload: { ...valid.payload, exp: now - 1 },
      } as never),
    ).toBe(false);
    expect(
      isValidRefreshToken({
        ...valid,
        payload: { ...valid.payload, nbf: now + 100 },
      } as never),
    ).toBe(false);

    // Malformed strings return false instead of throwing
    expect(isValidRefreshToken("not-a-jwt")).toBe(false);
    expect(isValidRefreshToken("only.two")).toBe(false);
    expect(() => jwtToJson("only.two")).toThrow("Invalid JWT format");
    expect(() => jwtToJson(`${toBase64Url("123")}.${toBase64Url("456")}.sig`)).toThrow(
      "Invalid JWT format",
    );
  });

  it("validates web access token objects and token strings", () => {
    const now = Math.floor(Date.now() / 1000);
    const valid = {
      header: { typ: "JWT", alg: "EdDSA" },
      payload: {
        iss: "steam",
        aud: ["client", "web"],
        exp: now + 300,
        nbf: now - 1,
      },
    };
    expect(isValidWebAccessToken(valid as never)).toBe(true);

    const token = `${toBase64Url(JSON.stringify(valid.header))}.${toBase64Url(JSON.stringify(valid.payload))}.sig`;
    expect(isValidWebAccessToken(token)).toBe(true);

    // Accepts real Steam web access token issuer ("r:<refresh_token_jti>")
    const realIssuerPayload = { ...valid.payload, iss: "r:1234_567890AB_CDEF" };
    expect(isValidWebAccessToken({ ...valid, payload: realIssuerPayload } as never)).toBe(true);
    const realIssuerToken = `${toBase64Url(JSON.stringify(valid.header))}.${toBase64Url(JSON.stringify(realIssuerPayload))}.sig`;
    expect(isValidWebAccessToken(realIssuerToken)).toBe(true);

    // Rejects bare "r:" issuer without refresh token JTI
    expect(
      isValidWebAccessToken({
        ...valid,
        payload: { ...valid.payload, iss: "r:" },
      } as never),
    ).toBe(false);

    // Rejects refresh tokens (contain "renew" audience)
    expect(
      isValidWebAccessToken({
        ...valid,
        payload: { ...valid.payload, aud: ["client", "web", "renew", "derive"] },
      } as never),
    ).toBe(false);

    // Rejects client-only tokens missing "web" audience
    expect(
      isValidWebAccessToken({
        ...valid,
        payload: { ...valid.payload, aud: ["client"] },
      } as never),
    ).toBe(false);

    // Respects minRemainingSeconds buffer
    expect(
      isValidWebAccessToken(
        {
          ...valid,
          payload: { ...valid.payload, exp: now + 30 },
        } as never,
        60,
      ),
    ).toBe(false);
    expect(
      isValidWebAccessToken(
        {
          ...valid,
          payload: { ...valid.payload, exp: now + 30 },
        } as never,
        10,
      ),
    ).toBe(true);

    // Rejects invalid issuer, future nbf, expired token, non-object payload, and malformed strings
    expect(
      isValidWebAccessToken({
        ...valid,
        payload: { ...valid.payload, iss: "other" },
      } as never),
    ).toBe(false);
    expect(
      isValidWebAccessToken({
        ...valid,
        payload: { ...valid.payload, nbf: now + 10 },
      } as never),
    ).toBe(false);
    expect(
      isValidWebAccessToken({
        ...valid,
        payload: { ...valid.payload, exp: now - 10 },
      } as never),
    ).toBe(false);
    expect(isValidWebAccessToken({ header: {}, payload: null } as never)).toBe(false);
    expect(isValidWebAccessToken("not-a-jwt")).toBe(false);
  });
});
