import { useEffect, useMemo, useState } from "react";

// Component imports
import RatingCalculatorSkillSelector from "./RatingCalculatorSkillSelector";
import RatingCalculatorSkill from "./RatingCalculatorSkill";
import FlexBox from "@/components/FlexBox";
import Text from "@/components/Text";
import Switch from "@/components/Switch";
import InfoButton from "@/components/InfoButton";

// MUI imports
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import DeleteIcon from "@mui/icons-material/Delete";

// Helper imports
import { useUmaContext } from "@/context";
import { useTEHelperData } from "../TEHelper/TEHelper.utils";
import { useServerStore, useRatingCalculatorStore } from "@/stores";
import {
    createSkillOptions,
    getUniqueSkill,
    sortSkills,
} from "@/helpers/uma/calculator";

// Type imports
import type { UmaSkill } from "@/types/uma/skill";
import type { UmaSkillOption } from "@/types/uma/calculator";
import type { UmaCharacterEvoSkills } from "@/types/uma/character";

export default function RatingCalculatorSkills() {
    const { characters } = useTEHelperData();
    const { skills, evolutions } = useUmaContext();

    const skillLookup = new Map(skills.map((skill) => [skill.id, skill]));

    const evoLookup = new Map(
        (evolutions || []).flatMap((evo) =>
            evo.evolutions.map((e) => [e.new, e.old]),
        ),
    );

    const server = useServerStore((state) => state.uma);
    const hideUnreleasedContent = server === "NA";

    const character = useRatingCalculatorStore((state) => state.character);

    const stats = useRatingCalculatorStore((state) => state.stats);

    const selectedSkills = useRatingCalculatorStore((state) => state.skills);
    const setSelectedSkills = useRatingCalculatorStore(
        (state) => state.setSkills,
    );

    const hiddenSkills = useRatingCalculatorStore(
        (state) => state.hiddenSkills,
    );
    const setHiddenSkills = useRatingCalculatorStore(
        (state) => state.setHiddenSkills,
    );

    const orderByInput = useRatingCalculatorStore(
        (state) => state.orderByInput,
    );
    const setOrderByInput = useRatingCalculatorStore(
        (state) => state.setOrderByInput,
    );

    const [skillData, setSkillData] = useState<UmaSkill[]>([]);

    useEffect(() => {
        let items = [...skills];
        items = items.filter((item) => item.rarity !== 3);
        if (hideUnreleasedContent) {
            items = items.filter((item) => item.global);
        }
        setSkillData(items);
    }, [skills, server]);

    const handleChange = (newValue: UmaSkillOption[] | null) => {
        if (newValue) {
            setSelectedSkills(newValue);
            const newHidden = hiddenSkills.filter(
                (skill) => !newValue.map((item) => item.id).includes(skill),
            );
            newHidden.forEach((skill) => setHiddenSkills(skill));
        }
    };

    const clearInput = () => {
        setSelectedSkills([]);
        hiddenSkills.forEach((skill) => setHiddenSkills(skill));
    };

    const uniqueSkills = useMemo(() => {
        return skills.filter((item) => item.unique === character);
    }, [character]);

    const characterEvoSkills = useMemo(() => {
        return getCharacterEvoList(character, evolutions);
    }, [character, evolutions]);

    useEffect(() => {
        // When the selected character is changed,
        // remove their Unique Skill from the list of selected skills
        uniqueSkills.forEach((skill) => {
            const index = selectedSkills.findIndex(
                (item) => item.id === skill.id,
            );

            if (index !== -1) {
                const newValues = selectedSkills.toSpliced(index, 1);
                setSelectedSkills(newValues);
            }

            if (hiddenSkills.includes(skill.id)) {
                setHiddenSkills(skill.id);
            }
        });

        // When the selected character is changed,
        // revert any evolved skills back to their gold versions
        const updatedSkills = selectedSkills.map((skill) => {
            if (skill.rarity === 6) {
                const newID = evoLookup.get(skill.id);

                if (newID) {
                    const newSkill = skillLookup.get(newID);

                    if (newSkill) {
                        return createSkillOptions([newSkill])[0];
                    }
                }
            }

            return skill;
        });

        setSelectedSkills(updatedSkills);
    }, [character]);

    const [uniqueSkill, setUniqueSkill] = useState<UmaSkillOption | null>(null);
    useEffect(() => {
        const skill = getUniqueSkill(characters, character, skills, stats);
        if (skill) {
            setUniqueSkill(() => skill);
        }
    }, [character, stats[5]]);

    const options = useMemo(() => {
        return createSkillOptions(skillData);
    }, [skillData]);

    const handleSwitchChange = () => {
        setOrderByInput(!orderByInput);
    };

    let displayedSkills = [...selectedSkills];
    if (!orderByInput) {
        displayedSkills = sortSkills(displayedSkills);
    }

    return (
        <Stack spacing={2} sx={{ px: 1 }}>
            <Stack spacing={{ xs: 2, md: 1 }}>
                <FlexBox sx={{ justifyContent: "space-between" }}>
                    <Text variant="h6" weight="highlight">
                        Skills
                    </Text>
                    <InfoButton
                        title="Clear All Skills"
                        onClick={clearInput}
                        icons={{ start: DeleteIcon }}
                    />
                </FlexBox>
            </Stack>
            <Grid container spacing={2}>
                {uniqueSkill && (
                    <Grid size={{ xs: 12, md: 6 }}>
                        <RatingCalculatorSkill
                            unique
                            skill={uniqueSkill}
                            options={options}
                            values={selectedSkills}
                            handleChange={handleChange}
                        />
                    </Grid>
                )}
                {selectedSkills.length > 0 &&
                    displayedSkills.map((skill) => (
                        <Grid key={skill.id} size={{ xs: 12, md: 6 }}>
                            <RatingCalculatorSkill
                                skill={skill}
                                options={options}
                                values={selectedSkills}
                                handleChange={handleChange}
                            />
                        </Grid>
                    ))}
            </Grid>
            <RatingCalculatorSkillSelector
                character={character}
                options={options}
                values={selectedSkills}
                handleChange={handleChange}
                evoSkills={characterEvoSkills}
            />
            <FlexBox spacing={2}>
                <Switch
                    checked={orderByInput}
                    onChange={handleSwitchChange}
                    size="small"
                />
                <Text variant="body2" weight="highlight">
                    Show Skills in Input Order
                </Text>
            </FlexBox>
        </Stack>
    );
}

function getCharacterEvoList(
    character: number | null,
    evolutions?: UmaCharacterEvoSkills[],
) {
    if (!character || !evolutions) return [];

    const evos = evolutions.find((evo) => evo.id === character);

    if (!evos) return [];

    return evos.evolutions;
}
