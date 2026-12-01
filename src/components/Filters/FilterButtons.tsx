import { memo, useMemo } from "react";

// Component imports
import FilterButtonsRoot from "./FilterButtonsRoot";
import FilterOption from "./FilterOption";
import FilterAdvanced from "./FilterAdvanced";
import Dropdown from "@/components/Dropdown";

// MUI imports
import { useTheme } from "@mui/material/styles";
import Stack from "@mui/material/Stack";

// Helper imports
import { useFilterStore } from "@/stores";
import { getFilterValue } from "./Filters.utils";

// Type imports
import type { FilterButtonsProps } from "./Filters.types";
import type { FilterButtons } from "@/types/filters";

const FilterButtonsComponent = memo(function FilterButtons({
    filterKey,
    filter,
}: FilterButtonsProps) {
    const theme = useTheme();

    const { tag, name, buttons, variant } = filter;

    const value = useFilterStore((state) => state[filterKey][tag]);
    const setFilterState = useFilterStore((state) => state.setFilterState);

    const handleChangeAdvanced = (newValues: (string | number)[]) => {
        setFilterState(filterKey, tag, newValues);
    };

    const handleChange = (
        _: React.BaseSyntheticEvent,
        newValues: (string | number)[],
    ) => {
        handleChangeAdvanced(newValues);
    };

    const selected = useMemo(() => {
        if (variant !== "list" && variant !== "quantizedList") {
            return [];
        }

        const lookup = new Map(
            buttons.map((button) => [button.value.toString(), button]),
        );

        return value
            .map((item) => lookup.get(getFilterValue(item)))
            .filter((item): item is FilterButtons => item !== undefined);
    }, [buttons, value, variant]);

    return (
        <Dropdown
            title={name}
            titleColor={
                value.length > 0
                    ? theme.text.selected
                    : theme.drawer.color.primary
            }
            contentPadding="4px 0px 4px 24px"
        >
            {filter.option && (
                <FilterOption filterKey={filterKey} option={filter.option} />
            )}
            {variant === "list" || variant === "quantizedList" ? (
                <FilterAdvanced
                    tag={tag}
                    description={filter.description}
                    options={buttons}
                    selected={selected}
                    values={value}
                    handleChange={handleChangeAdvanced}
                    quantized={variant === "quantizedList"}
                    maxValues={filter.maxValues}
                />
            ) : (
                <>
                    {filter.groupButtons ? (
                        <Stack spacing={1}>
                            {filter.groupButtons.map((group) =>
                                group.dropdown ? (
                                    <Dropdown
                                        key={group.label}
                                        img={group.icon}
                                        imgStyle={{ borderRadius: "4px" }}
                                        title={group.label}
                                        titleColor={theme.text.primary}
                                    >
                                        <FilterButtonsRoot
                                            filter={filter}
                                            buttons={group.buttons}
                                            value={value}
                                            onChange={handleChange}
                                        />
                                    </Dropdown>
                                ) : (
                                    <FilterButtonsRoot
                                        key={group.label}
                                        filter={filter}
                                        buttons={group.buttons}
                                        value={value}
                                        onChange={handleChange}
                                    />
                                ),
                            )}
                        </Stack>
                    ) : (
                        <FilterButtonsRoot
                            filter={filter}
                            buttons={buttons}
                            value={value}
                            onChange={handleChange}
                        />
                    )}
                </>
            )}
        </Dropdown>
    );
});

export default FilterButtonsComponent;
