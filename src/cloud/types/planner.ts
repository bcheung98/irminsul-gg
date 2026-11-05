import type { PlannerState } from "@/stores/usePlannerStore";

export type CloudPlanner = Pick<
    PlannerState,
    "items" | "hidden" | "completed" | "teams"
>;

export type PlannerSyncChoice = "local" | "cloud";

export type PlannerSyncStatus =
    | "loading"
    | "synced"
    | "awaiting-choice"
    | "paused"
    | "error";

export type PlannerSyncDecision =
    | { type: "equal" }
    | { type: "cloud-missing" }
    | {
          type: "conflict";
          local: CloudPlanner;
          cloud: CloudPlanner;
      };

export type PlannerSyncConflictReason = "initial" | "concurrent";

export interface PlannerSyncConflict {
    reason: PlannerSyncConflictReason;
    local: CloudPlanner;
    cloud: CloudPlanner;
    revision: number;
    updatedAt: string;
}
