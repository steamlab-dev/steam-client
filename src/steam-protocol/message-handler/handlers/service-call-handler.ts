/**
 * Decodes unified Steam service call responses/notifications (`k_EMsgServiceMethod*`) and resolves pending RPC calls.
 */

import {
  EMsg,
  EResult,
  ServiceCallNotifProtoByTargetJobName,
  ServiceCallResProtoByTargetJobName,
  type SteamProtos,
} from "@/common/steam-language";
import {
  SteamProtocolEResultError,
  SteamProtoError,
  UnsupportedSteamMessageError,
} from "@/steam-protocol/error";
import type { ProtoManager } from "@/steam-protocol/proto-manager";
import type { ServiceCallMessenger } from "@/steam-protocol/senders/service-call-messenger";
import type {
  DecodedServiceMethodMessage,
  MsgHandler,
  ParsedMessage,
  ProtoMessage,
  SteamMessage,
} from "../types";
import { extractEResult, isServiceCallMessage } from "./common/util";

const MAX_SERVICE_PROTO_CACHE_SIZE = 1024;
const SERVICE_PROTO_NAME_CACHE = new Map<string, string>();

/**
 * Handler that decodes and routes service method calls and responses.
 */
export class ServiceMethodResponseHandler implements MsgHandler {
  private readonly protos: ProtoManager;
  private readonly serviceCallMessenger: ServiceCallMessenger;

  constructor(protos: ProtoManager, serviceCallMessenger: ServiceCallMessenger) {
    this.protos = protos;
    this.serviceCallMessenger = serviceCallMessenger;
  }

  canHandle(message: ParsedMessage): boolean {
    return isServiceCallMessage(message);
  }

  handle(message: ProtoMessage): SteamMessage {
    const targetJobName = message.header?.target_job_name;
    const isNotification = message.eMsg === EMsg.k_EMsgServiceMethod;
    const protoName = targetJobName
      ? this.getProtoName(targetJobName, isNotification)
      : "UnknownServiceMethod";

    const headerEResult = message.header?.eresult;

    let decodedBody: Record<string, unknown>;
    try {
      decodedBody = targetJobName ? this.protos.decode(protoName, message.rawBody) : {};
    } catch (error) {
      // If Steam returned a non-OK header eresult with an empty/undecodable body,
      // reject the awaiting request immediately with SteamProtocolEResultError.
      if (headerEResult !== undefined && headerEResult !== EResult.OK) {
        this.serviceCallMessenger.rejectRequest(
          message.header.jobid_target,
          new SteamProtocolEResultError({
            protoName,
            eresultCode: headerEResult,
            eMsg: message.eMsg,
            jobIdTarget: message.header.jobid_target?.toString(),
            cause: error,
          }),
        );
        return {
          ...message,
          msgName: protoName,
          body: {},
        } as DecodedServiceMethodMessage;
      }

      if (
        isNotification &&
        error instanceof SteamProtoError &&
        error.message.includes("not found")
      ) {
        throw new UnsupportedSteamMessageError(error.message, error);
      }

      if (message.header?.jobid_target) {
        this.serviceCallMessenger.rejectRequest(
          message.header.jobid_target,
          error instanceof Error ? error : new Error(String(error)),
        );
      }
      throw error;
    }

    const decodedMessage = {
      ...message,
      msgName: protoName,
      body: decodedBody,
    } as DecodedServiceMethodMessage;

    const eresult = extractEResult(decodedBody, headerEResult);

    if (eresult !== undefined && eresult !== EResult.OK) {
      this.serviceCallMessenger.rejectRequest(
        message.header.jobid_target,
        new SteamProtocolEResultError({
          protoName,
          eresultCode: eresult,
          eMsg: message.eMsg,
          jobIdTarget: message.header.jobid_target?.toString(),
        }),
      );
      return decodedMessage;
    }

    this.serviceCallMessenger.resolveRequest(message.header?.jobid_target, decodedMessage.body);
    return decodedMessage;
  }

  private getProtoName(
    targetJobName: NonNullable<SteamProtos["CMsgProtoBufHeader"]["target_job_name"]>,
    isNotification: boolean,
  ): string {
    const lookupMap = isNotification
      ? ServiceCallNotifProtoByTargetJobName
      : ServiceCallResProtoByTargetJobName;
    if (Object.hasOwn(lookupMap, targetJobName)) {
      return lookupMap[targetJobName as keyof typeof lookupMap];
    }

    const cacheKey = isNotification ? `N:${targetJobName}` : `R:${targetJobName}`;
    const cached = SERVICE_PROTO_NAME_CACHE.get(cacheKey);
    if (cached !== undefined) {
      return cached;
    }

    const suffix = isNotification ? "_Notification" : "_Response";
    const resolved = `C${targetJobName.replace(".", "_").replace(/#\d+$/, suffix)}`;
    if (SERVICE_PROTO_NAME_CACHE.size >= MAX_SERVICE_PROTO_CACHE_SIZE) {
      const oldestKey = SERVICE_PROTO_NAME_CACHE.keys().next().value;
      if (oldestKey !== undefined) {
        SERVICE_PROTO_NAME_CACHE.delete(oldestKey);
      }
    }
    SERVICE_PROTO_NAME_CACHE.set(cacheKey, resolved);
    return resolved;
  }
}
