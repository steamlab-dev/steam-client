/**
 * Wire-protocol magic constants (such as the protobuf mask, protocol version, and unset job ID) shared across packet builders and parsers.
 */

export const SteamProtoConstants = {
  JobNone: 18446744073709551615n,
  ProtoMask: 0x80000000,
  ProtocolVersion: 65581,
  Win11: 20,
} as const;
