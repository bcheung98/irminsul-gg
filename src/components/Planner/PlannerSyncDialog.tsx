import { useState, type Dispatch, type SetStateAction } from "react";

// Component imports
import ContentDialog from "@/components/ContentDialog";
import FlexBox from "@/components/FlexBox";
import InfoButton from "@/components/InfoButton";
import Text from "@/components/Text";
import TextLabel from "@/components/TextLabel";

// MUI imports
import { useTheme } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Radio from "@mui/material/Radio";

// Helper imports
import { useSettingsStore } from "@/stores";
import { games } from "@/data/games";
import { categoryImgURLs } from "@/data/categories";
import { getCharacterImageURLs } from "@/helpers/characterImage";

// Type imports
import type { GameNoUma } from "@/types";
import type {
    PlannerSyncChoice,
    PlannerSyncConflict,
} from "@/cloud/types/planner";
import type { PlannerItemData } from "@/types/planner";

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
    const theme = useTheme();

    const [selection, setSelection] = useState<PlannerSyncChoice | null>(null);

    const handleSelection = (value: PlannerSyncChoice) => {
        setSelection(value);
    };

    const handleConfirm = () => {
        if (selection) {
            void onResolve(selection);
        }
    };

    if (!conflict) return null;

    const { local, cloud } = conflict;

    return (
        <ContentDialog
            open={open}
            setOpen={setOpen}
            header="Cloud Sync Conflict"
            maxWidth="md"
        >
            <Stack spacing={2}>
                <Text>
                    {`Your ${games[game].name} local and cloud planner data are different. Choose which
                    version you'd like to keep:`}
                </Text>
                <Grid container spacing={2}>
                    <PlannerSyncSelect
                        game={game}
                        type="cloud"
                        selected={selection === "cloud"}
                        handleSelection={handleSelection}
                        items={cloud.items}
                    />
                    <PlannerSyncSelect
                        game={game}
                        type="local"
                        selected={selection === "local"}
                        handleSelection={handleSelection}
                        items={local.items}
                    />
                </Grid>
                <FlexBox spacing={[1, 2]} wrap sx={{ justifyContent: "right" }}>
                    <InfoButton
                        title="Not Now"
                        onClick={onClose}
                        icons={false}
                        color={theme.background(0, "light")}
                        size="small"
                    />
                    <InfoButton
                        title="Confirm"
                        disabled={!selection}
                        onClick={handleConfirm}
                        icons={false}
                        size="small"
                    />
                </FlexBox>
            </Stack>
        </ContentDialog>
    );
}

function PlannerSyncSelect({
    game,
    type,
    selected,
    handleSelection,
    items,
}: {
    game: GameNoUma;
    type: PlannerSyncChoice;
    selected: boolean;
    handleSelection: (value: PlannerSyncChoice) => void;
    items: PlannerItemData[];
}) {
    const theme = useTheme();

    const gender = useSettingsStore((state) => state.gender);

    return (
        <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
                p: 2,
                borderRadius: 2,
                backgroundColor: theme.background(0),
                outline: selected
                    ? `2px solid ${theme.palette.info.main}`
                    : "none",
                transition: "outline 0.25s",
            }}
        >
            <Stack spacing={1}>
                <FlexBox spacing={1}>
                    <Radio
                        size="small"
                        checked={selected}
                        onChange={() => handleSelection(type)}
                        sx={{
                            color: theme.text.primary,
                            "&.Mui-checked": {
                                color: theme.text.selected,
                            },
                        }}
                    />
                    <Text weight="highlight">{`Use ${type} data`}</Text>
                </FlexBox>
                <Box sx={{ px: 1 }}>
                    {items.length > 0 ? (
                        <Stack spacing={2}>
                            {items.map((item) => (
                                <TextLabel
                                    key={item.id}
                                    icon={
                                        item.element
                                            ? getCharacterImageURLs({
                                                  game,
                                                  id: item.id,
                                                  gender,
                                              }).icon
                                            : categoryImgURLs[
                                                  `${game}/${type}`
                                              ](item!.id)
                                    }
                                    iconProps={{
                                        size: 32,
                                        styles: {
                                            border: `1px solid ${theme.border.color.primary}`,
                                            backgroundColor:
                                                theme.background(2),
                                        },
                                        supressLoadImageWarning: item.custom,
                                    }}
                                    title={item.displayName}
                                    titleProps={{
                                        variant: "subtitle1",
                                        sx: { userSelect: "none" },
                                    }}
                                />
                            ))}
                        </Stack>
                    ) : (
                        <Text variant="subtitle1">No items in data</Text>
                    )}
                </Box>
            </Stack>
        </Grid>
    );
}
