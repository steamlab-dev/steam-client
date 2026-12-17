/**
 * Unit tests for `ErrorResponseHandler` matching and rejecting `k_EMsgInvalid` packets.
 */

import { describe, expect, it } from "vitest";
import { EMsg } from "@/common/steam-language";
import { SteamProtocolError } from "@/steam-protocol/error";
import { ErrorResponseHandler } from "@/steam-protocol/message-handler/handlers/error-handler";

describe("ErrorResponseHandler", () => {
  it("handles only k_EMsgInvalid", () => {
    const handler = new ErrorResponseHandler();

    expect(handler.canHandle({ eMsg: EMsg.k_EMsgInvalid } as never)).toBe(true);
    expect(handler.canHandle({ eMsg: EMsg.k_EMsgClientHello } as never)).toBe(false);
  });

  it("throws SteamProtocolError with safe summary even when header contains BigInt", () => {
    const handler = new ErrorResponseHandler();
    const message = {
      eMsg: EMsg.k_EMsgInvalid,
      msgName: "Invalid",
      isProto: true,
      header: { steamid: 76561197960265729n },
      rawBody: Buffer.from([0x01, 0x02]),
    };

    expect(() => handler.handle(message as never)).toThrow(SteamProtocolError);
    expect(() => handler.handle(message as never)).toThrow(/Invalid request made to Steam/);
  });
});
