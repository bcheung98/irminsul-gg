"use client";

import useSWR from "swr";

// Component imports
import { InfoPageRoot } from "@/components/PageRoot";
import CharacterInfo from "@/components/_uma/CharacterInfo";
import CharacterSkills from "@/components/_uma/CharacterSkills";
import CharacterEvents from "@/components/_uma/CharacterEvents";
import InfoSplash from "@/components/InfoSplash";
import Loader from "@/components/Loader";
import UmaBetaTag from "@/components/_uma/UmaBetaTag";

// MUI imports
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Grid from "@mui/material/Grid";

// Helper imports
import { UmaContext } from "@/context";
import { useServerStore } from "@/stores";
import { urls } from "@/api";

// Type imports
import type { AttributeData } from "@/types";
import type {
    UmaCharacter,
    UmaCharacterProfile,
    UmaCharacterSkills,
} from "@/types/uma/character";
import type { EventList } from "@/types/uma/event";
import type { UmaSkill } from "@/types/uma/skill";
import type { UmaCharacterEvoSkills } from "@/types/uma/character";

export default function CharacterPage({
    character,
    profile,
    skills,
    evolutions,
    events,
}: {
    character: UmaCharacter;
    profile: UmaCharacterProfile;
    skills: UmaSkill[];
    evolutions: UmaCharacterEvoSkills[];
    events: Partial<EventList>;
}) {
    const profiles: UmaCharacterProfile[] = useSWR(
        urls["uma/character-profiles"],
        (url: string) => fetch(url).then((r) => r.json()),
    ).data;

    const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.up("md"));

    const server = useServerStore((state) => state.uma);

    const attributes: AttributeData = {
        ...character,
        displayName: character.name,
        title: `[${character.title}]`,
        colors: {
            primary: profile.colors[0],
            secondary: profile.colors[1],
            accent: theme.text.selected,
        },
    };

    let awakeningSkills = character.skills.awakening;
    if (server === "Asia" && character.skills.awakeningJP)
        awakeningSkills = character.skills.awakeningJP;

    let eventSkills = character.skills.event;
    if (server === "Asia" && character.skills.eventJP)
        eventSkills = character.skills.eventJP;

    const evoSkills = getEvoSkills(evolutions, skills, character.id);

    const charSkills: UmaCharacterSkills = {
        ...character.skills,
        awakening: awakeningSkills,
        event: eventSkills,
        evo: evoSkills,
    };

    delete charSkills.awakeningJP;
    delete charSkills.eventJP;

    const Splash = (
        <InfoSplash
            src={`uma/characters/${character.id}`}
            width="96px"
            height="96px"
            maxWidth="512px"
            backgroundColor={theme.background(2)}
            hideBorder
        />
    );

    const InfoMain = (
        <CharacterInfo
            attributes={attributes}
            stats={character.stats}
            aptitude={character.aptitude}
            image={Splash}
        />
    );

    const Skills = (
        <CharacterSkills skills={charSkills} release={character.release} />
    );

    const Events = <CharacterEvents character={character} />;

    const leftColumn = [];
    if (matches) leftColumn.push(Splash);

    const rightColumn = [];
    rightColumn.push(InfoMain);

    const header = <UmaBetaTag release={character.release} />;

    if (!profiles) return <Loader />;

    return (
        <UmaContext value={{ skills, events, profiles, evolutions }}>
            <InfoPageRoot
                header={header}
                leftColumn={leftColumn.length > 0 && leftColumn}
                rightColumn={rightColumn.length > 0 && rightColumn}
                columnSizes={[{ xs: 4, xl: "auto" }, "grow"]}
            >
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, lg: 6 }}>{Skills}</Grid>
                    <Grid size={{ xs: 12, lg: 6 }}>{Events}</Grid>
                </Grid>
            </InfoPageRoot>
        </UmaContext>
    );
}

function getEvoSkills(
    e: UmaCharacterEvoSkills[],
    skills: UmaSkill[],
    charID: number,
) {
    const evolutions = e.find((evo) => evo.id === charID)?.evolutions || [];

    return evolutions.map((evo) => {
        let isGlobal = false;

        const skill = skills.find((s) => s.id === evo.new);

        if (skill) {
            isGlobal = skill.global;
        }

        return {
            ...evo,
            global: isGlobal,
        };
    });
}
