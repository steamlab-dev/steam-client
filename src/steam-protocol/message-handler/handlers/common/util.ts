/**
 * Shared message classification, EResult extraction, prefix stripping, and summary-formatting helpers for protocol handlers.
 */

import { EMsg, EResult } from "@/common/steam-language";
import type { ParsedMessage } from "@/steam-protocol/message-handler/types";

const STRIPPED_CMSG_CACHE = new Map<string, string>();

const stripCMsgPrefix = (name: string): string => {
  const cached = STRIPPED_CMSG_CACHE.get(name);
  if (cached !== undefined) {
    return cached;
  }
  const stripped = name.startsWith("CMsg") ? name.slice(4) : name;
  STRIPPED_CMSG_CACHE.set(name, stripped);
  return stripped;
};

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
  const bodyEResult = decodedBody.eresult as number | undefined;
  if (bodyEResult !== undefined && bodyEResult !== EResult.OK) {
    return bodyEResult;
  }
  if (headerEResult !== undefined && headerEResult !== EResult.OK) {
    return headerEResult;
  }
  return bodyEResult ?? headerEResult;
};

export {
  extractEResult,
  formatMessageSummary,
  isKeyOf,
  isNonProtoMessage,
  isRegularProtoMessage,
  isServiceCallMessage,
  isServiceNotificationEMsg,
  stripCMsgPrefix,
};
