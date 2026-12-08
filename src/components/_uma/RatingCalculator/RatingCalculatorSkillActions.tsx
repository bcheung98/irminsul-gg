import { useState } from "react";

// Component imports
import Text from "@/components/Text";
import TextLabel from "@/components/TextLabel";
import Tooltip from "@/components/Tooltip";
import MenuItem from "@mui/material/MenuItem";

// MUI imports
import { useTheme } from "@mui/material/styles";
import Menu from "@mui/material/Menu";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import CachedIcon from "@mui/icons-material/Cached";
import type { SvgIconProps } from "@mui/material/SvgIcon";

// Type imports
import type { UmaSkill } from "@/types/uma/skill";

interface RatingCalculatorSkillActionsProps {
    hidden: boolean;
    skillLookup: Map<number, UmaSkill>;
    relatedSkills: number[];
    handleUpdateSkill: (skill: UmaSkill) => void;
    handleHiddenChange: () => void;
    handleDeleteSkill: () => void;
}

export default function RatingCalculatorSkillActions({
    hidden,
    skillLookup,
    relatedSkills,
    handleUpdateSkill,
    handleHiddenChange,
    handleDeleteSkill,
}: RatingCalculatorSkillActionsProps) {
    const theme = useTheme();

    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    const handleClickOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);

    const iconButtonProps: IconButtonProps = {
        sx: {
            p: 0.5,
            color: theme.contentBox.color.header,
            borderRadius: "4px",
            border: `1px solid ${theme.border.color.primary}`,
            backgroundColor: theme.contentBox.backgroundColor.headerHover,
            "&:hover": {
                backgroundColor:
                    theme.contentBox.backgroundColor.headerSelectedHover,
            },
        },
    };

    const iconProps: SvgIconProps = {
        sx: {
            fontSize: {
                xs: "14px",
                sm: "16px",
            },
        },
    };

    return (
        <>
            {relatedSkills.length > 0 && (
                <>
                    <Tooltip title="Switch Skill Variant" placement="top">
                        <IconButton
                            onClick={handleClickOpen}
                            {...iconButtonProps}
                        >
                            <CachedIcon {...iconProps} />
                        </IconButton>
                    </Tooltip>
                    <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        sx={(theme) => ({
                            "& .MuiMenu-paper": {
                                outline: `1px solid ${theme.border.color.secondary}`,
                            },
                            "& .MuiMenu-list": {
                                px: 0,
                                pt: 0,
                                pb: 0.5,
                                minWidth: "200px",
                            },
                        })}
                        anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "right",
                        }}
                        transformOrigin={{
                            vertical: "top",
                            horizontal: "right",
                        }}
                    >
                        <Text variant="body2" weight="highlight" sx={{ m: 1 }}>
                            Switch Skill Variant
                        </Text>
                        {relatedSkills.map((skill) => (
                            <MenuItemSkill
                                key={skill}
                                skill={skillLookup.get(skill)}
                                handleUpdateSkill={handleUpdateSkill}
                            />
                        ))}
                    </Menu>
                </>
            )}
            <Tooltip title="Toggle" placement="top">
                <IconButton onClick={handleHiddenChange} {...iconButtonProps}>
                    {hidden ? (
                        <VisibilityIcon {...iconProps} />
                    ) : (
                        <VisibilityOffIcon {...iconProps} />
                    )}
                </IconButton>
            </Tooltip>
            <Tooltip title="Remove" placement="top">
                <IconButton onClick={handleDeleteSkill} {...iconButtonProps}>
                    <DeleteIcon {...iconProps} />
                </IconButton>
            </Tooltip>
        </>
    );
}

function MenuItemSkill({
    skill,
    handleUpdateSkill,
}: {
    skill?: UmaSkill;
    handleUpdateSkill: (skill: UmaSkill) => void;
}) {
    const theme = useTheme();

    if (!skill) return;

    return (
        <MenuItem
            sx={{
                "&.MuiMenuItem-root": {
                    "&:hover": {
                        backgroundColor: theme.menu.backgroundColor.primary,
                    },
                    "&.Mui-focused": {
                        backgroundColor: theme.menu.backgroundColor.hover,
                    },
                    "&.Mui-selected": {
                        backgroundColor: theme.palette.info.main,
                        "&:hover, &.Mui-focused": {
                            backgroundColor: theme.palette.info.light,
                        },
                    },
                },
            }}
            onClick={() => handleUpdateSkill(skill)}
        >
            <TextLabel
                icon={`uma/skills/${skill.icon}`}
                iconProps={{ size: 24 }}
                title={
                    skill.name.global || skill.name.jp || skill.name.jpNative
                }
                titleProps={{ variant: "subtitle2" }}
                spacing={1.5}
            />
        </MenuItem>
    );
}
