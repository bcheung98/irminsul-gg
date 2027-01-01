import useSWR from "swr";

// Component imports
import TextLabel from "@/components/TextLabel";
import Text from "@/components/Text";
import SkillInfo from "@/components/_uma/SkillInfo";

// MUI imports
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import LinearProgress from "@mui/material/LinearProgress";

// Helper imports
import { urls } from "@/api";
import { formatHref } from "@/utils";
import { useServerStore } from "@/stores";
import { useUmaContext } from "@/context";

// Type imports
import type { Server } from "@/types";
import type { UmaCharacter } from "@/types/uma";
import type { UmaSkill, UmaSkillEvolution } from "@/types/uma/skill";

export default function SkillEvo({
    evolutions,
    handleClick,
}: {
    evolutions?: UmaSkillEvolution[];
    handleClick?: (arg: any) => void;
}) {
    const characters: UmaCharacter[] = useSWR(
        urls["uma/characters"],
        (url: string) => fetch(url).then((r) => r.json()),
    ).data;

    const server = useServerStore((state) => state.uma);

    const { skills } = useUmaContext();

    if (!evolutions || evolutions.length === 0) return <></>;

    if (!characters) return <LinearProgress color="info" />;

    const evoSkills = getEvoSkillData(evolutions, skills, server);

    if (evoSkills.length === 0) return <></>;

    return (
        <Stack spacing={1}>
            <Text weight="highlight">Evolutions:</Text>
            <Stack spacing={2}>
                {evoSkills.map((evo, index) => (
                    <Box key={index}>
                        {evo.cardID && (
                            <SkillEvoRow
                                server={server}
                                characters={characters}
                                charID={evo.cardID}
                                evos={evo.evos}
                                handleClick={handleClick}
                            />
                        )}
                    </Box>
                ))}
            </Stack>
        </Stack>
    );
}

function SkillEvoRow({
    server,
    characters,
    charID,
    evos,
    handleClick,
}: {
    server: Server;
    characters: UmaCharacter[];
    charID: number;
    evos: number[];
    handleClick?: (arg: any) => void;
}) {
    const character = characters.find((char) => char.id === charID);

    if (!character) return <></>;

    const { name, outfit, url, release } = character;

    if (evos.length === 0 || (server === "NA" && !release.global)) return <></>;

    return (
        <Stack spacing={1}>
            <TextLabel
                icon={`uma/characters/${charID}_icon`}
                iconProps={{ styles: { width: "48px", height: "auto" } }}
                title={`${name} (${outfit || "Original"})`}
                href={`/uma/characters/${formatHref(url)}`}
            />
            <Stack spacing={1}>
                {evos.map((skill) => (
                    <SkillInfo
                        key={skill}
                        skillID={skill}
                        handleClick={handleClick}
                        disablePopup={!Boolean(handleClick)}
                    />
                ))}
            </Stack>
        </Stack>
    );
}

function getEvoSkillData(
    evolutions: UmaSkillEvolution[],
    skills: UmaSkill[],
    server: Server,
) {
    if (server === "Asia") return evolutions;

    return evolutions
        .map((evo) => {
            return {
                ...evo,
                evos: evo.evos
                    .map((skillID) =>
                        skills.find((skill) => skill.id === skillID),
                    )
                    .map((skill) => {
                        if (!skill) return false;
                        return skill.global && skill.id;
                    })
                    .filter(Boolean) as number[],
            };
        })
        .filter((evo) => evo.evos.length > 0);
}
