/**
 * ⚠️ AUTO-GENERATED FILE — DO NOT EDIT!
 */

export interface CHardwareTeam_GetRMAUpdates_Request {
  product_names?: string[];
  last_change_number?: bigint;
  max_results?: number;
}

export interface CHardwareTeam_GetRMAUpdates_Response {
  result?: CHardwareTeam_RMAInformation[];
}

export interface CHardwareTeam_RepairDetails {
  close_date?: string;
  part_number?: string;
  old_component?: string;
  new_component?: string;
  old_serial?: string;
  new_serial?: string;
  fault?: string;
  repair?: string;
  warranty_repair?: string;
  cid?: string;
  nff?: string;
  complaint_matches_fault?: string;
}

export interface CHardwareTeam_RMAInformation {
  steam_rma_id?: bigint;
  change_number?: bigint;
  product_name?: string;
  quantity?: number;
  rma_state?: string;
  rma_type?: string;
  distributor?: string;
  time_created?: number;
  time_updated?: number;
  date_received?: number;
  serial_number?: string;
  rma_reason?: string;
  rma_id?: string;
  issue_code?: string;
  help_request_ref_code?: string;
  repair_details?: CHardwareTeam_RepairDetails[];
}

export abstract class HardwareTeamService {
  abstract GetRMAUpdates(
    request: CHardwareTeam_GetRMAUpdates_Request,
  ): Promise<CHardwareTeam_GetRMAUpdates_Response>;
}
