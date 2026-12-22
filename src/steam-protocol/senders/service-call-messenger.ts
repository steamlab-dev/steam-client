/**
 * Sends Steam unified service RPC requests/notifications (`k_EMsgServiceMethod*`) and correlates responses by job ID.
 */

import {
  EMsg,
  type ServiceCallsWithOutRes,
  ServiceCallTargetJobNameMap,
  ServiceCallToResMap,
  type SteamProtos,
} from "@/common/steam-language";
import type { Connection } from "@/connection/connection";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import { ServiceCallMessengerError } from "@/steam-protocol/error";
import type { ProtoManager } from "@/steam-protocol/proto-manager";
import type { SessionManager } from "@/steam-protocol/session-manager";
import { JobIdGenerator } from "./common/job-id-generator";
import { PendingRequestMap } from "./common/pending-request-map";
import type { ProtoHeaderBuilder } from "./common/proto-header-builder";
import type {
  MessengerRequestOptions,
  ServiceCallNamesWithResponse,
  ServiceCallRequest,
  ServiceCallRequestWithResponse,
  ServiceCallResponsePayload,
} from "./types";

const PENDING_REQUEST_TIMEOUT_MS = 30_000;
const CLEANUP_ERROR_MESSAGE = "Cancelled by ServiceCallMessenger";

export class ServiceCallMessenger {
  private readonly protos: ProtoManager;
  private readonly connection: Connection;
  private readonly session: SessionManager;
  private readonly headerBuilder: ProtoHeaderBuilder;
  private readonly pendingRequest: PendingRequestMap<string, unknown>;
  private readonly jobIdGenerator: JobIdGenerator;
  private readonly pendingResponseProtos = new Map<string, string>();

  constructor(
    protos: ProtoManager,
    connection: Connection,
    session: SessionManager,
    headerBuilder: ProtoHeaderBuilder,
    pendingRequest: PendingRequestMap<string, unknown> = new PendingRequestMap(
      PENDING_REQUEST_TIMEOUT_MS,
    ),
    jobIdGenerator: JobIdGenerator = new JobIdGenerator(),
  ) {
    this.protos = protos;
    this.connection = connection;
    this.session = session;
    this.headerBuilder = headerBuilder;
    this.pendingRequest = pendingRequest;
    this.jobIdGenerator = jobIdGenerator;
  }

  public async sendWithResponse<K extends ServiceCallNamesWithResponse>(
    req: ServiceCallRequestWithResponse<K>,
    options?: MessengerRequestOptions,
  ): Promise<ServiceCallResponsePayload<K>> {
    if (options?.signal?.aborted) {
      throw new ServiceCallMessengerError(
        `Service call aborted for message: '${req.message}'`,
        options.signal.reason,
      );
    }

    if (!Object.hasOwn(ServiceCallToResMap, req.message)) {
      throw new ServiceCallMessengerError(
        `Service call message does not expect a response: '${req.message}'`,
      );
    }

    const jobIdSource = this.genUniqueJobIdSource();
    const packet = this.buildServiceCallPacket(req.message, req.payload, jobIdSource);

    const key = jobIdSource.toString();
    const expectedResProto = ServiceCallToResMap[req.message];
    if (expectedResProto) {
      this.pendingResponseProtos.set(key, expectedResProto);
    }

    let promise: Promise<ServiceCallResponsePayload<K>>;
    try {
      promise = this.pendingRequest.add(key, options) as Promise<ServiceCallResponsePayload<K>>;
    } catch (err) {
      this.pendingResponseProtos.delete(key);
      throw err;
    }

    const failPending = (err: unknown) => {
      this.rejectRequest(
        jobIdSource,
        err instanceof Error
          ? err
          : new ServiceCallMessengerError("Failed to send service call", err),
      );
    };

    try {
      const sendResult = this.connection.send(packet);
      if (sendResult && typeof sendResult.catch === "function") {
        sendResult.catch(failPending);
      }
    } catch (err) {
      failPending(err);
    }

    try {
      return await promise;
    } finally {
      this.pendingResponseProtos.delete(key);
    }
  }

  public send<K extends ServiceCallsWithOutRes>(req: ServiceCallRequest<K>): void {
    const packet = this.buildServiceCallPacket(req.message, req.payload);
    const sendResult = this.connection.send(packet);
    if (sendResult && typeof sendResult.catch === "function") {
      sendResult.catch(() => {
        // Transport disconnect/error handling surfaces send failures on fire-and-forget writes.
      });
    }
  }

  /**
   * Returns the expected response protobuf type name registered for a pending `jobid_target`.
   */
  public getExpectedResponseProto(
    jobIdTarget: SteamProtos["CMsgProtoBufHeader"]["jobid_target"],
  ): string | undefined {
    if (!jobIdTarget || jobIdTarget === SteamProtoConstants.JobNone) {
      return undefined;
    }
    return this.pendingResponseProtos.get(jobIdTarget.toString());
  }

  public resolveRequest(
    jobIdTarget: SteamProtos["CMsgProtoBufHeader"]["jobid_target"],
    body: unknown,
  ): boolean {
    if (!jobIdTarget || jobIdTarget === SteamProtoConstants.JobNone) {
      return false;
    }

    const key = jobIdTarget.toString();
    this.pendingResponseProtos.delete(key);
    return this.pendingRequest.resolve(key, body);
  }

  public rejectRequest(
    jobIdTarget: SteamProtos["CMsgProtoBufHeader"]["jobid_target"],
    error: Error,
  ): boolean {
    if (!jobIdTarget || jobIdTarget === SteamProtoConstants.JobNone) {
      return false;
    }

    const key = jobIdTarget.toString();
    this.pendingResponseProtos.delete(key);
    return this.pendingRequest.reject(key, error);
  }

  public cleanUp(error?: Error): void {
    this.pendingResponseProtos.clear();
    this.pendingRequest.cleanUp(error ?? new ServiceCallMessengerError(CLEANUP_ERROR_MESSAGE));
  }

  /** Cancels pending service calls and clears timers for `using` cleanup. */
  public [Symbol.dispose](): void {
    this.cleanUp();
  }

  private buildServiceCallPacket(message: string, payload: unknown, jobIdSource?: bigint): Buffer {
    const targetJobName = this.buildTargetJobName(message);
    const eMsg = this.resolveCallEMsg();
    const body = this.protos.encode(message, payload as Record<string, unknown>);
    const header: Partial<SteamProtos["CMsgProtoBufHeader"]> = jobIdSource
      ? { target_job_name: targetJobName, jobid_source: jobIdSource }
      : { target_job_name: targetJobName };

    return typeof this.headerBuilder.buildPacket === "function"
      ? this.headerBuilder.buildPacket(eMsg, body, header)
      : Buffer.concat([this.headerBuilder.build(eMsg, header), body]);
  }

  private buildTargetJobName(protoMessageName: string): string {
    const targetJobName = Object.hasOwn(ServiceCallTargetJobNameMap, protoMessageName)
      ? ServiceCallTargetJobNameMap[protoMessageName as keyof typeof ServiceCallTargetJobNameMap]
      : undefined;
    if (!targetJobName) {
      throw new ServiceCallMessengerError(`Unknown service call message: '${protoMessageName}'`);
    }
    return targetJobName;
  }

  private resolveCallEMsg(): EMsg {
    return this.session.isLoggedIn()
      ? EMsg.k_EMsgServiceMethodCallFromClient
      : EMsg.k_EMsgServiceMethodCallFromClientNonAuthed;
  }

  private genUniqueJobIdSource(): bigint {
    return this.jobIdGenerator.next();
  }
}
