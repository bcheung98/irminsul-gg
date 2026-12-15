"use client";

// Component imports
import RatingCalculator from "./RatingCalculator";

// Helper imports
import { UmaContext } from "@/context";
import { TEHelperDataContext } from "../TEHelper/TEHelper.utils";

// Type imports
import type { UmaCharacter } from "@/types/uma";
import type { UmaSkill } from "@/types/uma/skill";
import type {
    UmaCharacterEvoSkills,
    UmaCharacterProfile,
} from "@/types/uma/character";

export default function RatingCalculatorRoot({
    characters,
    skills,
    evolutions,
    profiles,
}: {
    characters: UmaCharacter[];
    skills: UmaSkill[];
    evolutions: UmaCharacterEvoSkills[];
    profiles: UmaCharacterProfile[];
}) {
    return (
        <UmaContext value={{ skills, events: {}, evolutions, profiles }}>
            <TEHelperDataContext value={{ characters, supports: [] }}>
                <RatingCalculator />
            </TEHelperDataContext>
        </UmaContext>
    );
}
