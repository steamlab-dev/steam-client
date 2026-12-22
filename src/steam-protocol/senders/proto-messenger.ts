/**
 * Encodes and dispatches standard protobuf Steam messages, matching responses by job ID or response EMsg.
 */

import { EMsg, EMsgMapToProtoName, EMsgMapToResponse } from "@/common/steam-language";
import type { Connection } from "@/connection/connection";
import { SteamProtoConstants } from "@/steam-protocol/constants";
import { ProtoMessengerError } from "@/steam-protocol/error";
import type { ProtoManager } from "@/steam-protocol/proto-manager";
import { JobIdGenerator } from "./common/job-id-generator";
import type { ProtoHeaderBuilder } from "./common/proto-header-builder";
import type { MessengerRequestOptions, ProtoRequestMessage, ProtoResponseMessage } from "./types";

const PENDING_REQUEST_TIMEOUT_MS = 30_000;
const MAX_TIMER_DELAY_MS = 2_147_483_647;
const MAX_PENDING_REQUESTS = 1_000;
const CLEANUP_ERROR_MESSAGE = "Cancelled by ProtoMessenger";

type PendingProtoEntry = {
  jobId: bigint;
  eMsgRes: EMsg;
  resolve: (value: Record<string, unknown>) => void;
  reject: (reason?: unknown) => void;
  timeout: NodeJS.Timeout;
  abortCleanup?: () => void;
};

export class ProtoMessenger {
  private readonly pendingByJobId = new Map<bigint, PendingProtoEntry>();
  private readonly pendingByEMsg = new Map<EMsg, PendingProtoEntry[]>();
  private readonly protos: ProtoManager;
  private readonly connection: Connection;
  private readonly headerBuilder: ProtoHeaderBuilder;
  private readonly jobIdGenerator: JobIdGenerator;

  constructor(
    protos: ProtoManager,
    connection: Connection,
    headerBuilder: ProtoHeaderBuilder,
    jobIdGenerator: JobIdGenerator = new JobIdGenerator(),
  ) {
    this.protos = protos;
    this.connection = connection;
    this.headerBuilder = headerBuilder;
    this.jobIdGenerator = jobIdGenerator;
  }

  public async sendWithResponse<K extends EMsg, T extends EMsg | undefined = undefined>(
    req: ProtoRequestMessage<K, T>,
    options?: MessengerRequestOptions,
  ): Promise<ProtoResponseMessage<K, T>> {
    if (options?.signal?.aborted) {
      throw new ProtoMessengerError(`Request aborted for eMsg: ${req.eMsg}`, options.signal.reason);
    }

    const eMsgRes = this.resolveResponseEMsg(req);
    const effectiveTimeout = options?.timeoutMs ?? PENDING_REQUEST_TIMEOUT_MS;
    if (
      typeof effectiveTimeout !== "number" ||
      !Number.isFinite(effectiveTimeout) ||
      effectiveTimeout <= 0 ||
      effectiveTimeout > MAX_TIMER_DELAY_MS
    ) {
      throw new ProtoMessengerError(
        `timeoutMs must be a positive finite number <= ${MAX_TIMER_DELAY_MS}`,
      );
    }
    if (this.pendingByJobId.size >= MAX_PENDING_REQUESTS) {
      throw new ProtoMessengerError(`Maximum pending requests (${MAX_PENDING_REQUESTS}) exceeded`);
    }

    const jobIdSource = this.nextJobId();
    const packet = this.encodeProtoPacket(req.eMsg, req.payload, jobIdSource);

    // Steam echoes `jobid_target` on some proto responses and omits it on others.
    // Track each request by both its unique jobId and a FIFO queue per expected eMsgRes,
    // removing from both synchronously on settlement so concurrent calls never collide.
    let registeredEntry: PendingProtoEntry | undefined;
    const resultPromise = new Promise<Record<string, unknown>>((resolve, reject) => {
      const entry: PendingProtoEntry = {
        jobId: jobIdSource,
        eMsgRes,
        resolve,
        reject,
        timeout: setTimeout(() => {
          if (!this.pendingByJobId.has(jobIdSource)) {
            return;
          }
          this.removeEntry(entry);
          reject(
            new ProtoMessengerError(
              `Timeout waiting for response for eMsg ${eMsgRes} (jobId ${jobIdSource}) after ${effectiveTimeout}ms`,
            ),
          );
        }, effectiveTimeout),
      };
      entry.timeout?.unref?.();

      if (options?.signal) {
        const signal = options.signal;
        const onAbort = () => {
          if (!this.pendingByJobId.has(jobIdSource)) {
            return;
          }
          this.removeEntry(entry);
          reject(new ProtoMessengerError(`Request aborted for eMsg: ${req.eMsg}`, signal.reason));
        };
        signal.addEventListener("abort", onAbort, { once: true });
        entry.abortCleanup = () => {
          signal.removeEventListener("abort", onAbort);
        };
      }

      registeredEntry = entry;
      this.pendingByJobId.set(jobIdSource, entry);
      const queue = this.pendingByEMsg.get(eMsgRes);
      if (queue) {
        queue.push(entry);
      } else {
        this.pendingByEMsg.set(eMsgRes, [entry]);
      }
    });

    const failPending = (err: unknown) => {
      if (!this.pendingByJobId.has(jobIdSource) || !registeredEntry) {
        return;
      }
      const sendErr =
        err instanceof Error ? err : new ProtoMessengerError("Failed to send proto message", err);
      this.removeEntry(registeredEntry);
      registeredEntry.reject(sendErr);
    };

    try {
      const sendResult = this.connection.send(packet);
      if (sendResult && typeof sendResult.catch === "function") {
        sendResult.catch(failPending);
      }
    } catch (err) {
      failPending(err);
    }

    return resultPromise as Promise<ProtoResponseMessage<K, T>>;
  }

  public send<K extends EMsg>(req: Omit<ProtoRequestMessage<K>, "eMsgRes">): void {
    const packet = this.encodeProtoPacket(req.eMsg, req.payload);
    const sendResult = this.connection.send(packet);
    if (sendResult && typeof sendResult.catch === "function") {
      sendResult.catch(() => {
        // Transport disconnect/error handling surfaces send failures on fire-and-forget writes.
      });
    }
  }

  public resolveRequest(
    eMsg: EMsg,
    payload: Record<string, unknown>,
    jobIdTarget?: bigint,
  ): boolean {
    const entry = this.takeEntry(eMsg, jobIdTarget);
    if (!entry) {
      return false;
    }
    entry.resolve(payload);
    return true;
  }

  public rejectRequest(eMsg: EMsg, error: Error, jobIdTarget?: bigint): boolean {
    const entry = this.takeEntry(eMsg, jobIdTarget);
    if (!entry) {
      return false;
    }
    entry.reject(error);
    return true;
  }

  public cleanUp(error?: Error): void {
    const entries = [...this.pendingByJobId.values()];
    this.pendingByJobId.clear();
    this.pendingByEMsg.clear();
    const err = error ?? new ProtoMessengerError(CLEANUP_ERROR_MESSAGE);
    for (const entry of entries) {
      clearTimeout(entry.timeout);
      entry.abortCleanup?.();
      entry.reject(err);
    }
  }

  /** Cancels pending proto requests and clears timers for `using` cleanup. */
  public [Symbol.dispose](): void {
    this.cleanUp();
  }

  private takeEntry(eMsg: EMsg, jobIdTarget?: bigint): PendingProtoEntry | undefined {
    if (
      jobIdTarget !== undefined &&
      jobIdTarget > 0n &&
      jobIdTarget !== SteamProtoConstants.JobNone
    ) {
      const byJob = this.pendingByJobId.get(jobIdTarget);
      if (byJob && byJob.eMsgRes === eMsg) {
        this.removeEntry(byJob);
        return byJob;
      }
      // Do not steal an unrelated FIFO entry when an explicit jobIdTarget was targeted.
      return undefined;
    }

    const queue = this.pendingByEMsg.get(eMsg);
    const oldest = queue?.[0];
    if (!oldest) {
      return undefined;
    }
    this.removeEntry(oldest);
    return oldest;
  }

  private removeEntry(entry: PendingProtoEntry): void {
    this.pendingByJobId.delete(entry.jobId);
    clearTimeout(entry.timeout);
    entry.abortCleanup?.();

    const queue = this.pendingByEMsg.get(entry.eMsgRes);
    if (!queue) {
      return;
    }
    if (queue[0] === entry) {
      queue.shift();
    } else {
      const idx = queue.indexOf(entry);
      if (idx !== -1) {
        queue.splice(idx, 1);
      }
    }
    if (queue.length === 0) {
      this.pendingByEMsg.delete(entry.eMsgRes);
    }
  }

  private encodeProtoPacket(eMsg: EMsg, payload: unknown, jobIdSource?: bigint): Buffer {
    const protoName = this.getProtoName(eMsg);
    const body = this.protos.encode(protoName, payload as Record<string, unknown>);
    const header = jobIdSource ? { jobid_source: jobIdSource } : undefined;
    if (typeof this.headerBuilder.buildPacket === "function") {
      return this.headerBuilder.buildPacket(eMsg, body, header);
    }
    const builtHeader = this.headerBuilder.build(eMsg, header ?? {});
    return Buffer.concat([builtHeader, body]);
  }

  private nextJobId(): bigint {
    return this.jobIdGenerator.next();
  }

  private resolveResponseEMsg<K extends EMsg, T extends EMsg | undefined>(
    req: ProtoRequestMessage<K, T>,
  ): EMsg {
    const eMsgRes =
      req.eMsgRes ??
      (Object.hasOwn(EMsgMapToResponse, req.eMsg)
        ? EMsgMapToResponse[req.eMsg as keyof typeof EMsgMapToResponse]
        : undefined);
    if (eMsgRes === undefined) {
      throw new ProtoMessengerError(`Missing response mapping for eMsg: ${req.eMsg}`);
    }
    return eMsgRes;
  }

  private getProtoName(eMsg: EMsg): string {
    if (
      eMsg === EMsg.k_EMsgClientGamesPlayedWithDataBlob ||
      eMsg === EMsg.k_EMsgClientGamesPlayedNoDataBlob
    ) {
      eMsg = EMsg.k_EMsgClientGamesPlayed;
    }

    const protoName = Object.hasOwn(EMsgMapToProtoName, eMsg)
      ? EMsgMapToProtoName[eMsg as keyof typeof EMsgMapToProtoName]
      : undefined;

    if (!protoName) {
      throw new ProtoMessengerError(`Missing proto mapping for eMsg: ${eMsg}`);
    }
    return protoName;
  }
}
