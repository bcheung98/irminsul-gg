import isEqual from "fast-deep-equal";

import type { GameNoUma } from "@/types";
import type { CombinedPlannerSlice } from "@/stores/usePlannerStore";
import type { CloudPlanner, PlannerSyncDecision } from "@/cloud/types/planner";

export function getCloudPlanner(
    state: CombinedPlannerSlice,
    game: GameNoUma,
): CloudPlanner {
    return {
        items: state[`${game}/items`],
        hidden: state[`${game}/hidden`],
        completed: state[`${game}/completed`],
        teams: state[`${game}/teams`],
    };
}

export function getPlannerSyncDecision(
    local: CloudPlanner,
    cloud: CloudPlanner | null,
): PlannerSyncDecision {
    if (cloud === null) {
        return { type: "cloud-missing" };
    }

    if (isEqual(local, cloud)) {
        return { type: "equal" };
    }

    return {
        type: "conflict",
        local,
        cloud,
    };
}
