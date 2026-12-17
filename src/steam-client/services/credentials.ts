/**
 * Stub implementation of Steam's `ICredentials` unified service reserving typed method signatures for future expansion.
 */

import type {
  CCredentials_GetAccountAuthSecret_Request,
  CCredentials_GetAccountAuthSecret_Response,
  CCredentials_GetSteamGuardDetails_Request,
  CCredentials_GetSteamGuardDetails_Response,
  CCredentials_LastCredentialChangeTime_Request,
  CCredentials_LastCredentialChangeTime_Response,
  CCredentials_SteamGuardPhishingReport_Request,
  CCredentials_SteamGuardPhishingReport_Response,
  CCredentials_ValidateEmailAddress_Request,
  CCredentials_ValidateEmailAddress_Response,
} from "@/common/steam-language/steam/protos";
import type { CredentialsService } from "@/common/steam-language/steam/services";
import { SteamClientError } from "@/steam-client/error";

export class Credentials implements CredentialsService {
  GetSteamGuardDetails(
    _request: CCredentials_GetSteamGuardDetails_Request,
  ): Promise<CCredentials_GetSteamGuardDetails_Response> {
    return this.notImplemented();
  }
  ValidateEmailAddress(
    _request: CCredentials_ValidateEmailAddress_Request,
  ): Promise<CCredentials_ValidateEmailAddress_Response> {
    return this.notImplemented();
  }
  SteamGuardPhishingReport(
    _request: CCredentials_SteamGuardPhishingReport_Request,
  ): Promise<CCredentials_SteamGuardPhishingReport_Response> {
    return this.notImplemented();
  }
  GetCredentialChangeTimeDetails(
    _request: CCredentials_LastCredentialChangeTime_Request,
  ): Promise<CCredentials_LastCredentialChangeTime_Response> {
    return this.notImplemented();
  }
  GetAccountAuthSecret(
    _request: CCredentials_GetAccountAuthSecret_Request,
  ): Promise<CCredentials_GetAccountAuthSecret_Response> {
    return this.notImplemented();
  }

  private notImplemented(): Promise<never> {
    return Promise.reject(new SteamClientError("Method not implemented.", "services"));
  }
}
