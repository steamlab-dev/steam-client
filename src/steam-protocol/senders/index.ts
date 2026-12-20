/**
 * Creates the paired `ProtoMessenger` and `ServiceCallMessenger` instances sharing one header builder.
 */

import type { Connection } from "@/connection/connection";
import type { ProtoManager } from "../proto-manager";
import type { SessionManager } from "../session-manager";
import { JobIdGenerator } from "./common/job-id-generator";
import { ProtoHeaderBuilder } from "./common/proto-header-builder";
import { ProtoMessenger } from "./proto-messenger";
import { ServiceCallMessenger } from "./service-call-messenger";

export function MessengerFactory({
  connection,
  protos,
  session,
  headerBuilder = new ProtoHeaderBuilder(protos, session),
  jobIdGenerator = new JobIdGenerator(),
}: {
  connection: Connection;
  protos: ProtoManager;
  session: SessionManager;
  headerBuilder?: ProtoHeaderBuilder;
  jobIdGenerator?: JobIdGenerator;
}) {
  return {
    protoMessenger: new ProtoMessenger(protos, connection, headerBuilder, jobIdGenerator),
    serviceCallMessenger: new ServiceCallMessenger(
      protos,
      connection,
      session,
      headerBuilder,
      undefined,
      jobIdGenerator,
    ),
  };
}
