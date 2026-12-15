import type { FilterState } from "@/stores/useFilterStore";

export type Filters = Record<string, (string | number)[]>;
export type FilterKey = keyof FilterState;
export type FilterGroups = Record<string, FilterGroup>;

export interface FilterGroupsProps {
    key: keyof FilterState;
    hideUnreleasedContent?: boolean;
}

export interface FilterGroup {
    tag: string;
    name: string;
    buttons: FilterButtons[];
    option?: FilterOption;
    padding?: string | number;
    width?: string;
    groupButtons?: GroupFilterButtons[];
    customMaterial?: CustomMaterialConfig; // Define material data for Ascension Planner custom materials
    variant?: "button" | "list" | "quantizedList";
    maxValues?: Record<string, number[]>;
    description?: string;
}

export interface FilterButtons {
    value: string | number;
    icon?: React.ReactNode;
    label?: React.ReactNode;
}

export interface GroupFilterButtons {
    buttons: FilterButtons[];
    icon?: string;
    label?: string;
    dropdown?: boolean;
}

export interface FilterOption {
    type: "matchAll";
    tag: string;
    text: string;
}

interface CustomMaterialConfig {
    rarities: number[];
}
