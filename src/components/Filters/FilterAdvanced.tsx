import { matchSorter } from "match-sorter";

// Component imports
import Text from "@/components/Text";
import TextLabel from "@/components/TextLabel";
import FlexBox from "@/components/FlexBox";
import CloseButton from "@/components/CloseButton";
import SearchBar from "@/components/SearchBar";
import MenuItem from "@/components/MenuItem";
import {
    createVirtualizedListbox,
    useVirtualizedAutocomplete,
    VirtualizedAutocompletePopper,
    VirtualizedRowProps,
} from "@/components/VirtualizedAutocomplete";

// MUI imports
import { useTheme, styled } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import Autocomplete from "@mui/material/Autocomplete";
import InputBase from "@mui/material/InputBase";

// Helper imports
import { formatSupportEffectValue } from "../_uma/SupportEffects/SupportEffects.utils";
import {
    getFilterValue,
    parseFilterValue,
    serializeFilterValue,
} from "./Filters.utils";

// Type imports
import type { FilterButtons } from "@/types/filters";
import type {
    Comparator,
    ComparatorOptions,
    FilterAdvancedProps,
    SetValueQuantity,
} from "./Filters.types";

export default function FilterAdvanced({
    tag,
    description,
    options,
    values,
    selected,
    handleChange,
    quantized,
    maxValues,
}: FilterAdvancedProps) {
    return (
        <Stack spacing={1}>
            <FilterAdvancedSelector
                options={options}
                selected={selected}
                values={values}
                handleChange={handleChange}
            />
            <Text variant="body2" sx={{ px: 1, fontStyle: "italic" }}>
                {description}
            </Text>
            <FilterAdvancedValue
                tag={tag}
                values={values}
                selected={selected}
                maxValues={maxValues}
                handleChange={handleChange}
                quantized={quantized}
            />
        </Stack>
    );
}

function FilterAdvancedValue({
    tag,
    values,
    selected,
    maxValues = {},
    handleChange,
    quantized,
}: Pick<
    FilterAdvancedProps,
    "tag" | "values" | "selected" | "maxValues" | "handleChange" | "quantized"
>) {
    const handleDelete = (option: FilterButtons) => {
        handleChange(
            values.filter(
                (value) => getFilterValue(value) !== option.value.toString(),
            ),
        );
    };

    const setValueQuantity: SetValueQuantity = (option, compare, quantity) => {
        handleChange(
            values.map((value) =>
                getFilterValue(value) === option.value.toString()
                    ? serializeFilterValue(option.value, compare, quantity)
                    : value,
            ),
        );
    };

    const lookup = new Map(
        values.map((value) => [getFilterValue(value), value]),
    );

    return selected.map((option) => {
        const currentValue =
            lookup.get(option.value.toString()) ?? option.value;

        const { compare, quantity } = parseFilterValue(currentValue);
        const quantities = maxValues[option.value] ?? [];

        return (
            <FilterAdvancedValueRow
                key={option.value}
                tag={tag}
                value={option}
                compare={compare}
                quantity={quantity ?? quantities[0] ?? 0}
                quantities={quantities}
                handleDelete={handleDelete}
                setValueQuantity={setValueQuantity}
                quantized={quantized}
            />
        );
    });
}

const SelectInput = styled(InputBase)(({ theme }) => ({
    "& .MuiInputBase-input": {
        backgroundColor: theme.menu.backgroundColor.primary,
        borderRadius: "4px",
        border: `1px solid ${theme.border.color.primary}`,
        padding: "4px 8px 2px 8px",
        "&:focus": {
            borderRadius: "4px",
            backgroundColor: theme.menu.backgroundColor.selectedHover,
        },
    },
}));

const comparatorOptions: ComparatorOptions[] = [
    { value: "__", label: "All" },
    { value: "==", label: "==" },
    { value: ">=", label: ">=" },
    { value: "<=", label: "<=" },
];

interface FilterAdvancedValueRowProps {
    tag: string;
    value: FilterButtons;
    compare: Comparator;
    quantity: number;
    quantities: number[];
    handleDelete: (value: FilterButtons) => void;
    setValueQuantity: SetValueQuantity;
    quantized: boolean;
}

function FilterAdvancedValueRow({
    tag,
    value,
    compare,
    quantity,
    quantities,
    handleDelete,
    setValueQuantity,
    quantized,
}: FilterAdvancedValueRowProps) {
    const theme = useTheme();

    const handleComparatorChange = (event: SelectChangeEvent<Comparator>) => {
        setValueQuantity(value, event.target.value, quantity);
    };

    const handleQuantityChange = (event: SelectChangeEvent<number>) => {
        setValueQuantity(value, compare, Number(event.target.value));
    };

    return (
        <FlexBox
            spacing={quantized ? 0.5 : 2}
            sx={{
                backgroundColor: theme.background(0),
                width: "max-content",
                borderRadius: "64px",
                px: 2,
                py: 0.5,
            }}
        >
            <FlexBox spacing={1}>
                <TextLabel
                    title={value.label}
                    titleProps={{
                        variant: "subtitle2",
                    }}
                    icon={value.icon}
                    iconProps={{ size: 24 }}
                    spacing={1}
                />
                {quantized && (
                    <FlexBox spacing={0.5}>
                        <Select
                            value={compare}
                            onChange={handleComparatorChange}
                            input={<SelectInput />}
                            MenuProps={{
                                disableScrollLock: true,
                            }}
                            sx={{ minWidth: "24px", p: 0 }}
                        >
                            {comparatorOptions.map(({ value, label }) => (
                                <MenuItem key={value} value={value}>
                                    <Text variant="subtitle2">{label}</Text>
                                </MenuItem>
                            ))}
                        </Select>
                        {compare !== "__" && (
                            <Select
                                value={quantity}
                                onChange={handleQuantityChange}
                                input={<SelectInput />}
                                MenuProps={{
                                    disableScrollLock: true,
                                }}
                                sx={{ minWidth: "24px", p: 0 }}
                            >
                                {quantities.map((n) => (
                                    <MenuItem key={n} value={n}>
                                        <Text variant="subtitle2">
                                            {tag === "supportEffect"
                                                ? formatSupportEffectValue(
                                                      value.value.toString(),
                                                      n,
                                                  )
                                                : n}
                                        </Text>
                                    </MenuItem>
                                ))}
                            </Select>
                        )}
                    </FlexBox>
                )}
            </FlexBox>
            <CloseButton
                onClick={() => handleDelete(value)}
                textVariant="h6"
                tooltip="Remove"
                textColor={theme.drawer.color.primary}
                hoverColor={theme.palette.error.dark}
                padding={0}
            />
        </FlexBox>
    );
}

const OptionListbox = createVirtualizedListbox<FilterButtons>({
    desktopRowHeight: 36,
    listboxPadding: 0,
    renderRow: OptionRow,
});

function FilterAdvancedSelector({
    options,
    selected,
    values,
    handleChange,
}: Omit<FilterAdvancedProps, "tag" | "maxValues" | "quantized">) {
    const theme = useTheme();

    const { listRef, handleItemsBuilt, handleHighlightChange } =
        useVirtualizedAutocomplete<FilterButtons>();

    return (
        <Autocomplete
            fullWidth
            multiple
            autoComplete
            disableListWrap
            disableClearable
            filterSelectedOptions
            options={options}
            getOptionLabel={(option) => option.value.toString()}
            filterOptions={(options, { inputValue }) =>
                filterOptions(options, inputValue)
            }
            value={selected}
            isOptionEqualToValue={(option, value) =>
                option.value === value.value
            }
            noOptionsText="No matches"
            renderInput={(params) => (
                <SearchBar params={params} inputIcon={<></>} />
            )}
            renderOption={(props, option) => [props, option] as React.ReactNode}
            onHighlightChange={handleHighlightChange}
            onChange={(event, newValues, reason) => {
                // Prevent removing options with Backspace/Delete
                if (
                    event.type === "keydown" &&
                    ((event as React.KeyboardEvent).key === "Backspace" ||
                        (event as React.KeyboardEvent).key === "Delete") &&
                    reason === "removeOption"
                ) {
                    return;
                }

                const lookup = new Map(
                    values.map((value) => [getFilterValue(value), value]),
                );

                const nextValues = newValues.map(
                    (option) =>
                        lookup.get(option.value.toString()) ?? option.value,
                );

                handleChange(nextValues);
            }}
            slots={{
                popper: VirtualizedAutocompletePopper,
            }}
            slotProps={{
                listbox: {
                    component: OptionListbox,
                    internalListRef: listRef,
                    onItemsBuilt: handleItemsBuilt,
                } as any,
            }}
            renderValue={() => null}
            sx={{
                "& .MuiAutocomplete-inputRoot": {
                    borderRadius: theme.contentBox.border.radius,
                    p: 0,
                },
            }}
        />
    );
}

function OptionRow({
    option,
    optionProps,
    disabled,
    style,
}: VirtualizedRowProps<FilterButtons>) {
    const theme = useTheme();

    return (
        <MenuItem
            {...optionProps}
            disabled={disabled}
            sx={{
                ...style,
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
        >
            <TextLabel
                title={option.label}
                titleProps={{ variant: "subtitle2" }}
                icon={option.icon}
                iconProps={{ size: 24 }}
            />
        </MenuItem>
    );
}

function filterOptions(options: FilterButtons[], searchValue: string) {
    if (searchValue === "") return options;
    return matchSorter(options, searchValue, {
        keys: ["value"],
        threshold: matchSorter.rankings.WORD_STARTS_WITH,
    });
}
