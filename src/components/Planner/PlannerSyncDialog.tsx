import { type Dispatch, type SetStateAction } from "react";

// Component imports
import ContentDialog from "@/components/ContentDialog";
import Text from "@/components/Text";

// Helper imports
import { games } from "@/data/games";
import { usePlannerStore } from "@/stores";

// Type imports
import type { GameNoUma } from "@/types";
import type {
    PlannerSyncChoice,
    PlannerSyncConflict,
} from "@/cloud/types/planner";

export default function PlannerSyncDialog({
    game,
    open,
    setOpen,
    conflict,
    onResolve,
    onClose,
}: {
    game: GameNoUma;
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
    conflict: PlannerSyncConflict | null;
    onResolve: (choice: PlannerSyncChoice) => Promise<void>;
    onClose: () => void;
}) {
    const items = usePlannerStore((state) => state[`${game}/items`]);
    const teams = usePlannerStore((state) => state[`${game}/teams`]);

    return (
        <ContentDialog
            open={open}
            setOpen={setOpen}
            header="Cloud Sync Conflict"
            maxWidth="md"
        >
            <Text>
                {`Your ${games[game].name} local and cloud planner data are different. Choose which
                version you'd like to keep:`}
            </Text>
        </ContentDialog>
    );
}
