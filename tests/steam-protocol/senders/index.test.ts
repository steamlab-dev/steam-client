/**
 * Unit tests for `MessengerFactory` wiring of `ProtoMessenger` and `ServiceCallMessenger`.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";
import { MessengerFactory } from "@/steam-protocol/senders";
import { JobIdGenerator } from "@/steam-protocol/senders/common/job-id-generator";
import { ProtoHeaderBuilder } from "@/steam-protocol/senders/common/proto-header-builder";
import { ProtoMessenger } from "@/steam-protocol/senders/proto-messenger";
import { ServiceCallMessenger } from "@/steam-protocol/senders/service-call-messenger";

vi.mock("@/steam-protocol/senders/common/proto-header-builder", () => ({
  ProtoHeaderBuilder: vi.fn(),
}));
vi.mock("@/steam-protocol/senders/proto-messenger", () => ({
  ProtoMessenger: vi.fn(),
}));
vi.mock("@/steam-protocol/senders/service-call-messenger", () => ({
  ServiceCallMessenger: vi.fn(),
}));

describe("MessengerFactory", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates default header builder when none is provided", () => {
    const headerBuilder = { id: "builder" };
    const protoMessenger = { id: "proto" };
    const serviceCallMessenger = { id: "service" };
    vi.mocked(ProtoHeaderBuilder).mockImplementation(function ProtoHeaderBuilderMock() {
      return headerBuilder as never;
    });
    vi.mocked(ProtoMessenger).mockImplementation(function ProtoMessengerMock() {
      return protoMessenger as never;
    });
    vi.mocked(ServiceCallMessenger).mockImplementation(function ServiceCallMessengerMock() {
      return serviceCallMessenger as never;
    });

    const deps = { connection: {}, protos: {}, session: {} };
    const messengers = MessengerFactory(deps as never);

    expect(ProtoHeaderBuilder).toHaveBeenCalledWith(deps.protos, deps.session);
    expect(ProtoMessenger).toHaveBeenCalledWith(
      deps.protos,
      deps.connection,
      headerBuilder,
      expect.any(JobIdGenerator),
    );
    expect(ServiceCallMessenger).toHaveBeenCalledWith(
      deps.protos,
      deps.connection,
      deps.session,
      headerBuilder,
      undefined,
      expect.any(JobIdGenerator),
    );
    expect(messengers).toEqual({
      protoMessenger,
      serviceCallMessenger,
    });
  });

  it("uses provided header builder", () => {
    const provided = { id: "provided" };
    MessengerFactory({
      connection: {},
      protos: {},
      session: {},
      headerBuilder: provided as never,
    } as never);

    expect(ProtoHeaderBuilder).not.toHaveBeenCalled();
    expect(ProtoMessenger).toHaveBeenCalledWith(
      expect.anything(),
      expect.anything(),
      provided,
      expect.any(JobIdGenerator),
    );
    expect(ServiceCallMessenger).toHaveBeenCalledWith(
      expect.anything(),
      expect.anything(),
      expect.anything(),
      provided,
      undefined,
      expect.any(JobIdGenerator),
    );
  });
});
