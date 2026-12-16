/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export type CSystemReport_Generate_Request = Record<string, never>;

export interface CSystemReport_Generate_Response {
  report_id?: string;
}

export interface CSystemReport_SaveToDesktop_Request {
  report_id?: string;
}

export type CSystemReport_SaveToDesktop_Response = Record<string, never>;

export interface CSystemReport_Submit_Request {
  report_id?: string;
}

export type CSystemReport_Submit_Response = Record<string, never>;

export abstract class SystemReportService {
  abstract Generate(
    request: CSystemReport_Generate_Request,
  ): Promise<CSystemReport_Generate_Response>;
  abstract SaveToDesktop(
    request: CSystemReport_SaveToDesktop_Request,
  ): Promise<CSystemReport_SaveToDesktop_Response>;
  abstract Submit(request: CSystemReport_Submit_Request): Promise<CSystemReport_Submit_Response>;
}
