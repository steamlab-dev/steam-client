/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CAccountHardwarePromotions_RedeemFramePromoPackage_Request {
  serial?: string;
  component_serial?: string;
}

export type CAccountHardwarePromotions_RedeemFramePromoPackage_Response = Record<string, never>;

export abstract class AccountHardwarePromotionsService {
  abstract RedeemFramePromoPackage(
    request: CAccountHardwarePromotions_RedeemFramePromoPackage_Request,
  ): Promise<CAccountHardwarePromotions_RedeemFramePromoPackage_Response>;
}
