/**
 * Shared common TypeScript interfaces used across library layers.
 */

export interface SteamJWT {
  header: {
    /** Token type - always "JWT" */
    typ: "JWT";
    /** Signature algorithm - EdDSA for Steam tokens */
    alg: "EdDSA";
  };
  payload: {
    /** Issuer - "steam" for refresh tokens, "r:ID_PATTERN" for access tokens */
    iss: string;
    /** Subject - Steam ID (e.g. "76561197960410044") */
    sub: string;
    /** Audience - e.g. ["client", "web", "renew", "derive"] for client refresh tokens */
    aud: string[];
    /** Expiration time - Unix timestamp when token expires */
    exp: number;
    /** Not before - Unix timestamp when token becomes valid */
    nbf: number;
    /** Issued at - Unix timestamp when token was created */
    iat: number;
    /** JWT ID - Unique token identifier (format: "XXXX_XXXXXXXX_XXXXX") */
    jti: string;
    /** Original auth time - Unix timestamp of initial authentication */
    oat: number;
    /** Session persistence (ESessionPersistence): 1 for persistent, 0 for ephemeral */
    per: number;
    /** IP subject - IP address of the authenticated user */
    ip_subject: string;
    /** IP confirmer - IP address that confirmed authentication */
    ip_confirmer: string;
    /** Refresh token expiration - Only present in access tokens */
    rt_exp?: number;
  };
}
