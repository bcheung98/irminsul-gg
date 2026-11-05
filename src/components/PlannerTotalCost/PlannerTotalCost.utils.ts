// Helper imports
import { getMaterialCosts } from "@/components/PlannerMaterials/PlannerMaterials.utils";

// Type imports
import type { GameNoUma } from "@/types";
import type { CostValue } from "@/types/costs";
import type { PlannerItemData } from "@/types/planner";

/**
 * Calculates total cost for every planner item
 * regardless of whether it's currently visible or
 * included in the active team.
 */
export function calculatePlannerTotalCosts(
    game: GameNoUma,
    items: PlannerItemData[],
): Record<number, Record<string, CostValue>> {
    return Object.fromEntries(
        items.map((item) => [item.id, getMaterialCosts(game, item)]),
    );
}
