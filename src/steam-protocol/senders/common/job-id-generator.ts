/**
 * Monotonic 64-bit job ID generator shared across `ProtoMessenger` and `ServiceCallMessenger` on a connection.
 */

import { SteamProtoConstants } from "@/steam-protocol/constants";

export class JobIdGenerator {
  private lastJobId = 0n;

  /** Returns the next unique positive 64-bit `jobid_source` for outbound Steam requests. */
  public next(): bigint {
    if (this.lastJobId >= SteamProtoConstants.JobNone - 1n) {
      this.lastJobId = 0n;
    }
    this.lastJobId += 1n;
    return this.lastJobId;
  }
}
