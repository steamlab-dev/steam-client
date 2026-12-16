import { EMsg, type SteamProtos } from "@/common/steam-language";
import type Connection from "@/connection/connection";
import { SteamProtocolError } from "../error";
import type SteamProtoManager from "../proto-manager";
import type SessionManager from "../session-manager";
import PendingRequestMap from "./common/pending-request-map";
import type ProtoHeaderBuilder from "./common/proto-header-builder";
import type {
  Messenger,
  ServiceCallNamesWithResponse,
  ServiceCallRequest,
  ServiceCallRequestWithResponse,
  ServiceCallResponsePayload,
} from "./types";

export class ServiceCallMessengerError extends SteamProtocolError {
  constructor(messageOrCause: unknown, cause?: unknown) {
    super(messageOrCause, "service-call-messenger", cause);
  }
}

const PENDING_REQUEST_TIMEOUT_MS = 30_000;
const CLEANUP_ERROR_MESSAGE = "Cancelled by ServiceCallMessenger";

/**
 * Explicit RPC target_job_name overrides for Steam service calls whose
 * proto request name does not map 1:1 to `Service.Method#1`.
 */
const SERVICE_RPC_NAME_OVERRIDES: Readonly<Record<string, string>> = {
  CAuthentication_Token_Revoke_Request: "Authentication.RevokeToken#1",
  CAuthentication_AccessToken_GenerateForApp_Request: "Authentication.GenerateAccessTokenForApp#1",
  CAuthentication_RefreshToken_Enumerate_Request: "Authentication.EnumerateTokens#1",
  CAuthentication_RefreshToken_Revoke_Request: "Authentication.RevokeRefreshToken#1",
};

export default class ServiceCallMessenger implements Messenger {
  private lastGeneratedId = 0n;

  constructor(
    private readonly protos: SteamProtoManager,
    private readonly connection: Connection,
    private readonly session: SessionManager,
    private readonly headerBuilder: ProtoHeaderBuilder,

    private readonly pendingRequest: PendingRequestMap<string, unknown> = new PendingRequestMap(
      PENDING_REQUEST_TIMEOUT_MS,
    ),
  ) {}

  public async sendWithResponse<K extends ServiceCallNamesWithResponse>(
    req: ServiceCallRequestWithResponse<K>,
  ): Promise<ServiceCallResponsePayload<K>> {
    const targetJobName = this.buildTargetJobName(req.message);
    const jobIdSource = this.genUniqueJobIdSource();
    const eMsg = this.resolveCallEMsg();

    const header = this.headerBuilder.build(eMsg, {
      target_job_name: targetJobName,
      jobid_source: jobIdSource,
    });
    const buffer = this.protos.encode(req.message, req.payload as Record<string, unknown>);
    const packet = Buffer.concat([header, buffer]);

    const key = jobIdSource.toString();
    const promise = this.pendingRequest.add(key) as Promise<ServiceCallResponsePayload<K>>;

    try {
      Promise.resolve(this.connection.send(packet)).catch((err) => {
        this.pendingRequest.reject(
          key,
          err instanceof Error
            ? err
            : new ServiceCallMessengerError("Failed to send service call", err),
        );
      });
    } catch (err) {
      this.pendingRequest.reject(
        key,
        err instanceof Error
          ? err
          : new ServiceCallMessengerError("Failed to send service call", err),
      );
    }

    return promise;
  }

  public send(_req: ServiceCallRequest): void {
    // TODO
  }

  public resolveRequest(
    jobIdTarget: SteamProtos["CMsgProtoBufHeader"]["jobid_target"],
    body: unknown,
  ): boolean {
    if (!jobIdTarget) {
      return false;
    }

    const key = jobIdTarget.toString();
    return this.pendingRequest.resolve(key, body);
  }

  public rejectRequest(
    jobIdTarget: SteamProtos["CMsgProtoBufHeader"]["jobid_target"],
    error: Error,
  ): boolean {
    if (!jobIdTarget) {
      return false;
    }

    const key = jobIdTarget.toString();
    return this.pendingRequest.reject(key, error);
  }

  public cleanUp(): void {
    this.pendingRequest.cleanUp(new ServiceCallMessengerError(CLEANUP_ERROR_MESSAGE));
  }

  private splitServiceAndMethod(input: string): { service: string; method: string } {
    const match = /^C([A-Za-z0-9]+)_([A-Za-z0-9_]+)_Request$/.exec(input);
    const service = match?.[1];
    const method = match?.[2];
    if (!service || !method) {
      throw new ServiceCallMessengerError(`Invalid proto message format: '${input}'`);
    }
    return { service, method };
  }

  private buildTargetJobName(protoMessageName: string): string {
    if (Object.hasOwn(SERVICE_RPC_NAME_OVERRIDES, protoMessageName)) {
      return SERVICE_RPC_NAME_OVERRIDES[protoMessageName] as string;
    }
    const { service, method } = this.splitServiceAndMethod(protoMessageName);
    return `${service}.${method}#1`;
  }

  private resolveCallEMsg(): EMsg {
    return this.session.isLoggedIn()
      ? EMsg.k_EMsgServiceMethodCallFromClient
      : EMsg.k_EMsgServiceMethodCallFromClientNonAuthed;
  }

  private genUniqueJobIdSource(): bigint {
    this.lastGeneratedId += 1n;
    return this.lastGeneratedId;
  }
}
