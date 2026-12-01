// Component imports
import ContentBox from "@/components/ContentBox";
import FlexBox from "@/components/FlexBox";
import Text from "@/components/Text";
import InfoChip from "@/components/InfoChip";
import Tooltip from "@/components/Tooltip";
import UmaAttributes from "../UmaAttributes";

// MUI imports
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";

// Helper imports
import { formatSupportEffectValue } from "../SupportEffects/SupportEffects.utils";

// Type imports
import type { AttributeData } from "@/types";
import type { SupportPerks } from "@/types/uma/support";

interface SupportInfoProps {
    perks: SupportPerks;
    attributes: AttributeData;
    image: React.ReactNode;
}

export default function SupportInfo({
    perks,
    attributes,
    image,
}: SupportInfoProps) {
    const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.up("sm"));

    const uniqueEffects = perks.description
        ? perks.description.map((desc) => desc).join(" and ")
        : perks.effects.map((effect) => effect.effect).join(" and ");

    return (
        <ContentBox
            header={<UmaAttributes attributes={attributes} image={image} />}
            headerProps={{ padding: matches ? "16px 24px" : "8px" }}
            contentProps={{ padding: "16px 24px" }}
        >
            {uniqueEffects.length > 0 && (
                <Stack spacing={0.5} sx={{ width: "100%", maxWidth: "400px" }}>
                    <FlexBox
                        spacing={[0, 1]}
                        wrap
                        sx={{ justifyContent: "space-between" }}
                    >
                        <Text weight="highlight">Unique Perk</Text>
                        <InfoChip
                            title={`Lvl ${perks.unlock}`}
                            chipProps={{
                                height: "24px",
                                background: theme.appbar.backgroundColor.main,
                            }}
                        />
                    </FlexBox>
                    <Card
                        sx={{
                            p: 1,
                            backgroundColor: theme.background(0),
                            display: "flex",
                        }}
                    >
                        <Tooltip
                            title={
                                <Card
                                    sx={{
                                        p: 0.5,
                                        backgroundColor: theme.background(2),
                                    }}
                                >
                                    {perks.effects.map((effect) => (
                                        <Text
                                            key={effect.effect}
                                            variant="subtitle2"
                                            weight="highlight"
                                        >
                                            {`${effect.effect}: ${formatSupportEffectValue(effect.effect, effect.value)}`}
                                        </Text>
                                    ))}
                                </Card>
                            }
                            arrow
                        >
                            <Text
                                variant="body2"
                                weight="highlight"
                                sx={{
                                    cursor: "default",
                                    textDecoration: {
                                        xs: "none",
                                        md: "underline dotted",
                                    },
                                }}
                            >
                                {uniqueEffects}
                            </Text>
                        </Tooltip>
                    </Card>
                </Stack>
            )}
        </ContentBox>
    );
}
