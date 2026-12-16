/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CProductImpressionsFromClient_Notification {
  impressions?: CProductImpressionsFromClient_Notification_Impression[];
}

export interface CProductImpressionsFromClient_Notification_Impression {
  type?: number;
  appid?: number;
  num_impressions?: number;
}

export abstract class ExperimentServiceService {
  abstract ReportProductImpressionsFromClient(
    request: CProductImpressionsFromClient_Notification,
  ): Promise<void>;
}
