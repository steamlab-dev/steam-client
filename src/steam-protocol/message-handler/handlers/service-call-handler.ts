/**
 * Decodes unified Steam service call responses/notifications (`k_EMsgServiceMethod*`) and resolves pending RPC calls.
 */

import {
  ServiceCallNotifProtoByTargetJobName,
  ServiceCallResProtoByTargetJobName,
  type SteamProtos,
} from "@/common/steam-language";
import { EResult } from "@/common/steam-language/EResult";
import {
  SteamProtocolEResultError,
  SteamProtoError,
  UnsupportedSteamMessageError,
} from "@/steam-protocol/error";
import type {
  DecodedServiceMethodMessage,
  MsgHandler,
  ParsedMessage,
  ProtoMessage,
  SteamMessage,
} from "@/steam-protocol/message-handler/types";
import type { ProtoManager } from "@/steam-protocol/proto-manager";
import type { ServiceCallMessenger } from "@/steam-protocol/senders/service-call-messenger";
import { extractEResult, isServiceCallMessage, isServiceNotificationEMsg } from "./common/util";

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
    const isNotification = isServiceNotificationEMsg(message.eMsg);
    const resolvedProtoName = targetJobName
      ? this.getProtoName(targetJobName, isNotification)
      : !isNotification
        ? this.serviceCallMessenger.getExpectedResponseProto(message.header?.jobid_target)
        : undefined;
    const protoName = resolvedProtoName ?? "UnknownServiceMethod";
    const headerEResult = message.header?.eresult;

    if (!resolvedProtoName) {
      if (isNotification) {
        throw new UnsupportedSteamMessageError(
          `Service notification missing target_job_name (eMsg=${message.eMsg})`,
        );
      }

      if (headerEResult !== undefined && headerEResult !== EResult.OK) {
        this.serviceCallMessenger.rejectRequest(
          message.header.jobid_target,
          new SteamProtocolEResultError({
            protoName,
            eresultCode: headerEResult,
            eMsg: message.eMsg,
            jobIdTarget: message.header.jobid_target?.toString(),
          }),
        );
        return {
          ...message,
          msgName: protoName,
          body: {},
        } as DecodedServiceMethodMessage;
      }

      if (message.rawBody.length > 0) {
        const err = new SteamProtoError(
          "Missing target_job_name and expected response proto for service call response",
        );
        this.serviceCallMessenger.rejectRequest(message.header?.jobid_target, err);
        throw err;
      }

      this.serviceCallMessenger.resolveRequest(message.header?.jobid_target, {});
      return {
        ...message,
        msgName: protoName,
        body: {},
      } as DecodedServiceMethodMessage;
    }

    if (
      isNotification &&
      typeof this.protos.hasProto === "function" &&
      !this.protos.hasProto(resolvedProtoName)
    ) {
      throw new UnsupportedSteamMessageError(`Protocol buffer type ${resolvedProtoName} not found`);
    }

    let decodedBody: Record<string, unknown>;
    try {
      decodedBody = this.protos.decode(resolvedProtoName, message.rawBody);
    } catch (error) {
      if (!isNotification && headerEResult !== undefined && headerEResult !== EResult.OK) {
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

      if (!isNotification && message.header?.jobid_target) {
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

    if (isNotification) {
      return decodedMessage;
    }

    const eresult = extractEResult(decodedBody, headerEResult);

    if (eresult !== undefined && eresult !== EResult.OK) {
      this.serviceCallMessenger.rejectRequest(
        message.header.jobid_target,
        new SteamProtocolEResultError({
          protoName,
          eresultCode: eresult,
          eMsg: message.eMsg,
          jobIdTarget: message.header.jobid_target?.toString(),
          response: decodedBody,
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
    const base = targetJobName.replace(".", "_").replace(/#\d+$/, "");
    const resolved = `C${base}${suffix}`;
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
