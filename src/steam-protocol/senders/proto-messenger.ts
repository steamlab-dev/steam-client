import { EMsg, EMsgMapToProtoName, EMsgMapToResponse } from "@/common/steam-language";
import type Connection from "@/connection/connection";
import type SteamProtoManager from "@/steam-protocol/proto-manager";
import { SteamProtocolError } from "../error";
import PendingRequestMap from "./common/pending-request-map";
import type ProtoHeaderBuilder from "./common/proto-header-builder";
import type { Messenger, ProtoRequestMessage, ProtoResponseMessage } from "./types";

export class ProtoMessengerError extends SteamProtocolError {
  constructor(messageOrCause: unknown, cause?: unknown) {
    super(messageOrCause, "proto-messenger", cause);
  }
}

const PENDING_REQUEST_TIMEOUT_MS = 30_000;
const CLEANUP_ERROR_MESSAGE = "Cancelled by ProtoMessenger";

export default class ProtoMessenger implements Messenger {
  private lastJobId = 0n;
  private readonly pendingByJobId = new PendingRequestMap<string, Record<string, unknown>>(
    PENDING_REQUEST_TIMEOUT_MS,
  );

  constructor(
    private readonly protos: SteamProtoManager,
    private readonly connection: Connection,
    private readonly headerBuilder: ProtoHeaderBuilder,
    private readonly pendingRequest: PendingRequestMap<
      EMsg,
      Record<string, unknown>
    > = new PendingRequestMap(PENDING_REQUEST_TIMEOUT_MS),
  ) {}

  sendWithResponse<K extends EMsg, T extends EMsg | undefined = undefined>(
    req: ProtoRequestMessage<K, T>,
  ): Promise<ProtoResponseMessage<K, T>> {
    const eMsgRes = this.resolveResponseEMsg(req);
    const jobIdSource = this.nextJobId();
    const packet = this.encodeProtoPacket(req.eMsg, req.payload, jobIdSource);

    const jobKey = jobIdSource.toString();
    const byJobPromise = this.pendingByJobId.add(jobKey);

    let byEMsgPromise: Promise<Record<string, unknown>> | undefined;
    try {
      byEMsgPromise = this.pendingRequest.add(eMsgRes);
    } catch {
      // Concurrent request for the same eMsgRes: correlate via jobid_target.
    }

    const resultPromise = byEMsgPromise
      ? Promise.race([
          byJobPromise.finally(() => {
            this.pendingRequest.resolve(eMsgRes, {});
          }),
          byEMsgPromise.finally(() => {
            this.pendingByJobId.resolve(jobKey, {});
          }),
        ])
      : byJobPromise;

    try {
      Promise.resolve(this.connection.send(packet)).catch((err) => {
        const sendErr =
          err instanceof Error ? err : new ProtoMessengerError("Failed to send proto message", err);
        this.pendingByJobId.reject(jobKey, sendErr);
        this.pendingRequest.reject(eMsgRes, sendErr);
      });
    } catch (err) {
      const sendErr =
        err instanceof Error ? err : new ProtoMessengerError("Failed to send proto message", err);
      this.pendingByJobId.reject(jobKey, sendErr);
      this.pendingRequest.reject(eMsgRes, sendErr);
    }

    return resultPromise as Promise<ProtoResponseMessage<K, T>>;
  }

  public send<K extends EMsg>(req: Omit<ProtoRequestMessage<K>, "eMsgRes">): void {
    const packet = this.encodeProtoPacket(req.eMsg, req.payload);
    Promise.resolve(this.connection.send(packet)).catch(() => {
      // Transport disconnect/error handling surfaces send failures on fire-and-forget writes.
    });
  }

  public resolveRequest(
    eMsg: EMsg,
    payload: Record<string, unknown>,
    jobIdTarget?: bigint,
  ): boolean {
    if (
      jobIdTarget &&
      jobIdTarget > 0n &&
      this.pendingByJobId.resolve(jobIdTarget.toString(), payload)
    ) {
      return true;
    }
    return this.pendingRequest.resolve(eMsg, payload);
  }

  public rejectRequest(eMsg: EMsg, error: Error, jobIdTarget?: bigint): boolean {
    if (
      jobIdTarget &&
      jobIdTarget > 0n &&
      this.pendingByJobId.reject(jobIdTarget.toString(), error)
    ) {
      return true;
    }
    return this.pendingRequest.reject(eMsg, error);
  }

  public cleanUp(): void {
    const err = new ProtoMessengerError(CLEANUP_ERROR_MESSAGE);
    this.pendingByJobId.cleanUp(err);
    this.pendingRequest.cleanUp(err);
  }

  private encodeProtoPacket(eMsg: EMsg, payload: unknown, jobIdSource?: bigint): Buffer {
    const header = this.headerBuilder.build(eMsg, jobIdSource ? { jobid_source: jobIdSource } : {});
    const protoName = this.getProtoName(eMsg);
    const body = this.protos.encode(protoName, payload as Record<string, unknown>);
    return Buffer.concat([header, body]);
  }

  private nextJobId(): bigint {
    this.lastJobId += 1n;
    return this.lastJobId;
  }

  private resolveResponseEMsg<K extends EMsg, T extends EMsg | undefined>(
    req: ProtoRequestMessage<K, T>,
  ): EMsg {
    const eMsgRes = req.eMsgRes ?? EMsgMapToResponse[req.eMsg as keyof typeof EMsgMapToResponse];
    if (eMsgRes === undefined) {
      throw new ProtoMessengerError(`Missing response mapping for eMsg: ${req.eMsg}`);
    }
    return eMsgRes;
  }

  // Resolve proto message name while applying special rules for certain eMsg types.
  private getProtoName(eMsg: EMsg): string {
    if (
      eMsg === EMsg.k_EMsgClientGamesPlayedWithDataBlob ||
      eMsg === EMsg.k_EMsgClientGamesPlayedNoDataBlob
    ) {
      eMsg = EMsg.k_EMsgClientGamesPlayed;
    }

    const protoName = EMsgMapToProtoName[eMsg as keyof typeof EMsgMapToProtoName];

    if (!protoName) {
      throw new ProtoMessengerError(`Missing proto mapping for eMsg: ${eMsg}`);
    }
    return protoName;
  }
}
