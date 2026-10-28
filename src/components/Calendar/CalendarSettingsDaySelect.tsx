import { memo } from "react";

// Component imports
import SettingsItem from "@/components/Settings/SettingsItem";
import SelectInput from "@/components/SelectInput";
import MenuItem from "@/components/MenuItem";
import Text from "@/components/Text";

// MUI imports
import Box from "@mui/material/Box";
import Select, { type SelectChangeEvent } from "@mui/material/Select";

// Helper imports
import { useCalendarStore } from "@/stores";
import { days } from "@/helpers/dates";

const CalendarSettingsDaySelect = memo(function () {
    const firstDay = useCalendarStore((state) => state.firstDay);
    const view = useCalendarStore((state) => state.view);
    const setCalendarStartDay = useCalendarStore(
        (state) => state.setCalendarStartDay,
    );

    const handleChange = (event: SelectChangeEvent) => {
        setCalendarStartDay(Number(event.target.value));
    };

    return (
        <Box
            sx={{
                px: { xs: 2, sm: 1 },
                display: view === "dayGridMonth" ? "block" : "none",
            }}
        >
            <SettingsItem
                label="Start week on"
                alignItems="center"
                textVariant="subtitle1"
                input={
                    <Select
                        value={firstDay.toString()}
                        onChange={handleChange}
                        input={
                            <SelectInput
                                sx={{
                                    "& .MuiInputBase-input": {
                                        padding: "4px 8px 0px 16px",
                                    },
                                }}
                            />
                        }
                        disabled={view === "listMonth"}
                    >
                        {days.map((day, index) => (
                            <MenuItem key={day} value={index}>
                                <Text variant="body2">{day}</Text>
                            </MenuItem>
                        ))}
                    </Select>
                }
            />
        </Box>
    );
});

export default CalendarSettingsDaySelect;
