/**
 * Shared message classification, EResult extraction, and summary-formatting helpers for protocol handlers.
 */

import { EMsg } from "@/common/steam-language";
import { resolveEResultName } from "@/steam-protocol/error";
import type { ParsedMessage } from "../../types";

const isServiceCallMessage = (message: ParsedMessage) =>
  message.isProto &&
  (message.eMsg === EMsg.k_EMsgServiceMethod ||
    message.eMsg === EMsg.k_EMsgServiceMethodSendToClient ||
    message.eMsg === EMsg.k_EMsgServiceMethodResponse);
const isServiceNotificationEMsg = (eMsg: EMsg) =>
  eMsg === EMsg.k_EMsgServiceMethod || eMsg === EMsg.k_EMsgServiceMethodSendToClient;
const isRegularProtoMessage = (message: ParsedMessage) =>
  message.isProto && !isServiceCallMessage(message);
const isNonProtoMessage = (message: ParsedMessage) => !message.isProto;

const isKeyOf = <T extends object>(obj: T, key: PropertyKey): key is keyof T =>
  Object.hasOwn(obj, key);

const formatMessageSummary = (message: ParsedMessage): string => {
  return JSON.stringify({
    eMsg: message.eMsg,
    msgName: message.msgName,
    isProto: message.isProto,
    rawBodyLength: message.rawBody.length,
  });
};

const extractEResult = (
  decodedBody: Record<string, unknown>,
  headerEResult: number | undefined,
): number | undefined => {
  return (decodedBody.eresult as number | undefined) ?? headerEResult;
};

export {
  extractEResult,
  formatMessageSummary,
  isKeyOf,
  isNonProtoMessage,
  isRegularProtoMessage,
  isServiceCallMessage,
  isServiceNotificationEMsg,
  resolveEResultName,
};
