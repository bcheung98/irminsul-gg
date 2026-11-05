// Type imports
import type { GameNoUma } from "@/types";
import type {
    PlannerSyncChoice,
    PlannerSyncConflict,
} from "@/cloud/types/planner";

export default function PlannerSyncDialog({
    game,
    open,
    conflict,
    onResolve,
    onClose,
}: {
    game: GameNoUma;
    open: boolean;
    conflict: PlannerSyncConflict | null;
    onResolve: (choice: PlannerSyncChoice) => Promise<void>;
    onClose: () => void;
}) {
    return <></>;
}
