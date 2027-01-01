// Component imports
import ContentBox from "@/components/ContentBox";
import Text from "@/components/Text";
import SkillInfo from "../SkillInfo";
import SkillEvoConditions from "../SkillEvoConditions";

// MUI imports
import { useTheme } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Card from "@mui/material/Card";

// Helper imports
import { useServerStore } from "@/stores";
import { toTitleCase } from "@/utils";
import DateObject from "@/helpers/dates";

// Type imports
import type {
    UmaCharacterEvoSkill,
    UmaCharacterSkills,
    UmaSkillKey,
} from "@/types/uma/character";
import type { UmaVersion } from "@/types/version";

export default function CharacterSkills({
    skills,
    release,
}: {
    skills: UmaCharacterSkills;
    release: UmaVersion;
}) {
    const shouldShowSkill = (key: UmaSkillKey) => {
        if (skills[key]?.length === 0) return false;
        return true;
    };

    return (
        <ContentBox header="Skills">
            <Grid container spacing={2}>
                {Object.entries(skills).map(
                    ([key, skills]) =>
                        shouldShowSkill(key as UmaSkillKey) && (
                            <Grid
                                key={key}
                                size={
                                    ["unique", "evo"].includes(key)
                                        ? 12
                                        : { xs: 12, sm: 6, md: 4 }
                                }
                            >
                                <SkillContent
                                    skillKey={key as UmaSkillKey}
                                    skills={skills}
                                    release={release}
                                />
                            </Grid>
                        ),
                )}
            </Grid>
        </ContentBox>
    );
}

function SkillContent({
    skillKey,
    skills,
    release,
}: {
    skillKey: UmaSkillKey;
    skills: number[] | UmaCharacterEvoSkill[];
    release: UmaVersion;
}) {
    const server = useServerStore((state) => state.uma);

    const getEvoSkills = (evos: UmaCharacterEvoSkill[]) => {
        const globalReleaseDate = new DateObject(release.global, server, "uma");

        if (server === "Asia" || globalReleaseDate.checkDate === 1) return evos;

        return evos.filter((skill) => skill.global);
    };

    const skillList =
        skillKey === "evo"
            ? getEvoSkills(skills as UmaCharacterEvoSkill[])
            : skills;

    return (
        <Stack spacing={1}>
            {skillList.length > 0 && (
                <Text weight="highlight">{formatTitle(skillKey)}</Text>
            )}
            {skillKey !== "evo" ? (
                <Skill
                    skillKey={skillKey as UmaSkillKey}
                    skills={skillList as number[]}
                />
            ) : (
                <EvoSkill skills={skillList as UmaCharacterEvoSkill[]} />
            )}
        </Stack>
    );
}

function Skill({
    skillKey,
    skills,
}: {
    skillKey: UmaSkillKey;
    skills: number[];
}) {
    return (
        <Grid container spacing={2}>
            {skills.map((skill, index) => (
                <Grid key={index} size={12}>
                    <SkillInfo skillID={skill} expand={skillKey === "unique"} />
                </Grid>
            ))}
        </Grid>
    );
}

function EvoSkill({ skills }: { skills: UmaCharacterEvoSkill[] }) {
    const theme = useTheme();

    return (
        <Stack spacing={3}>
            {skills.map((skill) => (
                <Card
                    key={skill.new}
                    sx={{
                        backgroundColor: theme.background(2),
                        borderRadius: "8px",
                    }}
                >
                    <Stack divider={<Divider />}>
                        <Stack spacing={1} sx={{ px: 1, pt: 1, pb: 2 }}>
                            <Grid
                                container
                                columnSpacing={2}
                                sx={{ alignItems: "center" }}
                            >
                                <Grid size={{ xs: 10, sm: 4 }}>
                                    <SkillInfo skillID={skill.old} />
                                </Grid>
                                <Grid size="auto">{<Text>❯❯❯</Text>}</Grid>
                            </Grid>
                            <SkillInfo skillID={skill.new} expand />
                        </Stack>
                        <SkillEvoConditions conditions={skill.conditions} />
                    </Stack>
                </Card>
            ))}
        </Stack>
    );
}

function formatTitle(key: string) {
    return `${key === "evo" ? "Evolved" : toTitleCase(key)} Skills`;
}
