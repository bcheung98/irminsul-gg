// Component imports
import Text from "@/components/Text";
import EventText from "@/components/_uma/TrainingEvents/EventText";

// MUI imports
import { useTheme } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";

// Type imports
import type { EventRewards } from "@/types/uma/event";

export default function SkillEvoConditions({
    conditions,
}: {
    conditions: EventRewards[][];
}) {
    const theme = useTheme();

    return (
        <Stack spacing={1} sx={{ px: 1, pt: 1, pb: 2 }}>
            <Text variant="body2" weight="highlight">
                Conditions:
            </Text>
            <Card sx={{ borderRadius: "8px" }}>
                <Stack
                    sx={{ backgroundColor: theme.background(0), px: 1 }}
                    divider={<Divider />}
                >
                    {conditions.map((condition, index) => (
                        <Grid
                            key={index}
                            container
                            spacing={2}
                            sx={{ p: 1, alignItems: "baseline" }}
                        >
                            <Grid size={0.375}>
                                <Text variant="body2" weight="highlight">
                                    {`${index + 1})`}
                                </Text>
                            </Grid>
                            <Grid size="grow">
                                {condition.map((con, i) => (
                                    <Box key={i}>
                                        <EventText outcome={con} />
                                        {i < condition.length - 1 && (
                                            <Text
                                                variant="body2"
                                                sx={{ fontStyle: "italic" }}
                                            >
                                                or
                                            </Text>
                                        )}
                                    </Box>
                                ))}
                            </Grid>
                        </Grid>
                    ))}
                </Stack>
            </Card>
        </Stack>
    );
}
