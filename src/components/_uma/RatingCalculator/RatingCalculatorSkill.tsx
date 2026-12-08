import { useState } from "react";

// Component imports
import FlexBox from "@/components/FlexBox";
import Text from "@/components/Text";
import Image from "@/components/Image";
import ContentDialog from "@/components/ContentDialog";
import SkillPopup from "../SkillPopup";
import RatingCalculatorSkillActions from "./RatingCalculatorSkillActions";

// MUI imports
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";

// Helper imports
import { useUmaContext } from "@/context";
import { useRatingCalculatorStore, useServerStore } from "@/stores";
import {
    calculateSkillScore,
    calculateUniqueLevelScore,
    createSkillOptions,
} from "@/helpers/uma/calculator";
import { getUmaSkillRarityColor } from "@/helpers/uma/rarityColors";
import { getRelatedSkills } from "@/helpers/uma/skills";

// Type imports
import type { UmaSkillOption } from "@/types/uma/calculator";
import type { UmaSkill } from "@/types/uma/skill";

export default function RatingCalculatorSkill({
    skill,
    unique,
}: {
    skill: UmaSkillOption;
    unique?: boolean;
}) {
    const theme = useTheme();

    const { skills } = useUmaContext();

    const server = useServerStore((state) => state.uma);

    const charID = useRatingCalculatorStore((state) => state.character);
    const stats = useRatingCalculatorStore((state) => state.stats);
    const aptitude = useRatingCalculatorStore((state) => state.aptitude);

    const skillLookup = new Map(skills.map((s) => [s.id, s]));
    const currentSkillData = skillLookup.get(skill.id);
    const relatedSkills = getRelatedSkills(skill.id, skillLookup, {
        charID,
        server,
    });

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

    const [skillPopupOpen, setSkillPopupOpen] = useState(false);
    const handleSkillPopupClickOpen = () => {
        currentSkillData && setSkillPopupOpen(true);
    };

    const [hidden, setHidden] = useState(hiddenSkills.includes(skill.id));
    const handleHiddenChange = () => {
        setHidden(!hidden);
        setHiddenSkills(skill.id);
    };

    const handleDeleteSkill = () => {
        if (hidden) setHiddenSkills(skill.id);
        const newValues = selectedSkills.filter((i) => skill.id !== i.id);
        setSelectedSkills(newValues);
    };

    const canEvolve = (() => {
        if (!charID || !currentSkillData) return false;

        if (currentSkillData.evolutions) {
            return currentSkillData.evolutions
                .map((evo) => evo.cardID)
                .includes(charID);
        }

        if (currentSkillData.preEvo) {
            return currentSkillData.preEvo.charID === charID;
        }
    })();

    const handleUpdateSkill = (skill: UmaSkill) => {
        if (!currentSkillData) return;

        const newValues = [...selectedSkills];

        const option = createSkillOptions([skill])[0];

        const index = newValues.findIndex(
            (item) => item.id === currentSkillData.id,
        );

        if (index !== -1) {
            newValues.splice(index, 1, option);
        }

        setSelectedSkills(Array.from(new Set(newValues)));

        const newHidden = hiddenSkills.filter(
            (skill) => !newValues.map((item) => item.id).includes(skill),
        );
        newHidden.forEach((skill) => setHiddenSkills(skill));
    };

    const opacity = hidden ? 0.35 : 1;

    const skillName = skill.name || skill.nameJP || skill.nameJPNative;
    const score = unique
        ? calculateUniqueLevelScore(stats[5], stats[6])
        : calculateSkillScore(aptitude, skill);

    let rarity = skill.rarity;
    const isInheritedUnique = !unique && [3, 4, 5].includes(skill.rarity);
    if (isInheritedUnique) {
        rarity = 1;
    }

    return (
        <>
            <FlexBox
                key={skill.id}
                sx={{
                    p: "4px 8px",
                    justifyContent: "space-between",
                    borderRadius: theme.contentBox.border.radius,
                    backgroundColor: theme.background(0),
                    backgroundImage: hidden
                        ? "transparent"
                        : getUmaSkillRarityColor(rarity),
                    height: "40px",
                }}
                spacing={[1, 0.75]}
            >
                <Stack
                    spacing={1.5}
                    direction="row"
                    alignItems="center"
                    sx={{ opacity, textWrap: "pretty" }}
                >
                    <FlexBox sx={{ position: "relative" }}>
                        <Image
                            src={`uma/skills/${skill?.icon}`}
                            alt={skill.id.toString()}
                            size={28}
                            style={{ cursor: "pointer" }}
                            onClick={handleSkillPopupClickOpen}
                        />
                        <Box
                            sx={{
                                display:
                                    canEvolve && skill.rarity === 2
                                        ? "block"
                                        : "none",
                                position: "absolute",
                                top: -1.25,
                                right: -2.5,
                                backgroundColor: "#fc47b0",
                                width: "7px",
                                height: "7px",
                                borderRadius: "50%",
                            }}
                        />
                    </FlexBox>
                    <Text
                        variant="body2"
                        weight="highlight"
                        sx={{
                            color:
                                !hidden && rarity >= 2
                                    ? "rgb(121, 64, 22)"
                                    : theme.text.primary,
                            cursor: "pointer",
                            "&:hover": {
                                textDecoration: "dotted underline",
                            },
                        }}
                        onClick={handleSkillPopupClickOpen}
                    >
                        {skillName}
                    </Text>
                </Stack>
                <FlexBox spacing={unique ? 2 : 0.5}>
                    {unique ? (
                        <Text
                            variant="subtitle1"
                            weight="highlight"
                            sx={{ color: "rgb(121, 64, 22)" }}
                        >
                            {`(Lvl ${stats[6]})`}
                        </Text>
                    ) : (
                        <RatingCalculatorSkillActions
                            hidden={hidden}
                            skillLookup={skillLookup}
                            relatedSkills={relatedSkills}
                            handleUpdateSkill={handleUpdateSkill}
                            handleHiddenChange={handleHiddenChange}
                            handleDeleteSkill={handleDeleteSkill}
                        />
                    )}
                    <Box
                        sx={{
                            py: 0.5,
                            borderRadius: "4px",
                            border: `1px solid ${theme.border.color.primary}`,
                            backgroundColor:
                                theme.contentBox.backgroundColor.headerHover,
                            maxHeight: "28px",
                            width: "52px",
                        }}
                    >
                        <Text
                            variant="body3"
                            weight="highlight"
                            sx={{
                                textAlign: "center",
                                opacity,
                                userSelect: "none",
                            }}
                        >
                            {`${score >= 0 ? "+" : ""}${score}`}
                        </Text>
                    </Box>
                </FlexBox>
            </FlexBox>
            <ContentDialog
                open={skillPopupOpen}
                setOpen={setSkillPopupOpen}
                header="Skill Details"
                sx={{
                    ".MuiDialog-paper": {
                        maxWidth: "900px",
                        maxHeight: { md: "600px" },
                    },
                }}
            >
                {currentSkillData && (
                    <SkillPopup
                        skill={currentSkillData}
                        showSources
                        defaultInherited={isInheritedUnique}
                    />
                )}
            </ContentDialog>
        </>
    );
}
