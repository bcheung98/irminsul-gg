import { create } from "zustand";

// Genshin
import { GenshinCharacterFilterState } from "@/components/_genshin/Filters/CharacterFilters";
import { GenshinWeaponFilterState } from "@/components/_genshin/Filters/WeaponFilters";
import { GenshinTCGFilterState } from "@/components/_genshin/Filters/TCGFilters";

// HSR
import { HSRCharacterFilterState } from "@/components/_hsr/Filters/CharacterFilters";
import { HSRWeaponFilterState } from "@/components/_hsr/Filters/WeaponFilters";

// WuWa
import { WuWaCharacterFilterState } from "@/components/_wuwa/Filters/CharacterFilters";
import { WuWaWeaponFilterState } from "@/components/_wuwa/Filters/WeaponFilters";
import { WuWaEchoFilterState } from "@/components/_wuwa/Filters/EchoFilters";

// ZZZ
import { ZZZCharacterFilterState } from "@/components/_zzz/Filters/CharacterFilters";
import { ZZZWeaponFilterState } from "@/components/_zzz/Filters/WeaponFilters";

// Uma
import { UmaCharacterFilterState } from "@/components/_uma/Filters/CharacterFilters";
import { UmaSupportFilterState } from "@/components/_uma/Filters/SupportFilters";
import { UmaSkillFilterState } from "@/components/_uma/Filters/SkillFilters";

// Endfield
import { EndfieldCharacterFilterState } from "@/components/_endfield/Filters/CharacterFilters";
import { EndfieldWeaponFilterState } from "@/components/_endfield/Filters/WeaponFilters";
import { EndfieldGearFilterState } from "@/components/_endfield/Filters/GearFilters";

// NTE
import { NTECharacterFilterState } from "@/components/_nte/Filters/CharacterFilters";
import { NTEWeaponFilterState } from "@/components/_nte/Filters/WeaponFilters";

export interface FilterState {
    "genshin/characters": GenshinCharacterFilterState;
    "genshin/weapons": GenshinWeaponFilterState;
    "genshin/tcg": GenshinTCGFilterState;
    "hsr/characters": HSRCharacterFilterState;
    "hsr/weapons": HSRWeaponFilterState;
    "wuwa/characters": WuWaCharacterFilterState;
    "wuwa/weapons": WuWaWeaponFilterState;
    "wuwa/echoes": WuWaEchoFilterState;
    "zzz/characters": ZZZCharacterFilterState;
    "zzz/weapons": ZZZWeaponFilterState;
    "uma/characters": UmaCharacterFilterState;
    "uma/supports": UmaSupportFilterState;
    "uma/skills": UmaSkillFilterState;
    "endfield/characters": EndfieldCharacterFilterState;
    "endfield/weapons": EndfieldWeaponFilterState;
    "endfield/gear": EndfieldGearFilterState;
    "nte/characters": NTECharacterFilterState;
    "nte/weapons": NTEWeaponFilterState;
}

export type SetFilterState = (
    key: keyof FilterState,
    tag: string,
    filters: (string | number)[],
) => void;

export type ClearFilterState = (
    key: keyof FilterState,
    initialState: Record<string, (string | number)[]>,
) => void;

export interface FilterActions {
    setFilterState: SetFilterState;
    clearFilterState: ClearFilterState;
}

export type FilterStore = FilterState & FilterActions;

export const genshinCharacterFilters: GenshinCharacterFilterState = {
    element: [],
    weaponType: [],
    rarity: [],
    ascStat: [],
    talentBook: [],
    commonMat: [],
    bossMat: [],
    weeklyBossMat: [],
    localMat: [],
    nation: [],
};

export const genshinWeaponFilters: GenshinWeaponFilterState = {
    weaponType: [],
    rarity: [],
    subStat: [],
    weaponAscensionMat: [],
    eliteMat: [],
    commonMat: [],
};

export const genshinTCGFilters: GenshinTCGFilterState = {
    "tcg-element": [],
    "tcg-weaponType": [],
    "tcg-faction": [],
    "tcg-group": [],
};

export const hsrCharacterFilters: HSRCharacterFilterState = {
    element: [],
    weaponType: [],
    rarity: [],
    calyxMat: [],
    commonMat: [],
    bossMat: [],
    weeklyBossMat: [],
    nation: [],
};

export const hsrWeaponFilters: HSRWeaponFilterState = {
    weaponType: [],
    rarity: [],
    calyxMat: [],
    commonMat: [],
};

export const wuwaCharacterFilters: WuWaCharacterFilterState = {
    element: [],
    weaponType: [],
    rarity: [],
    combatRoles: [],
    _combatRoles: ["true"],
    forgeryMat: [],
    commonMat: [],
    localMat: [],
    bossMat: [],
    weeklyBossMat: [],
};

export const wuwaWeaponFilters: WuWaWeaponFilterState = {
    weaponType: [],
    rarity: [],
    subStat: [],
    forgeryMat: [],
    commonMat: [],
};

export const wuwaEchoFilters: WuWaEchoFilterState = {
    echoRarity: [],
    sonata: [],
    _sonata: ["true"],
};

export const zzzCharacterFilters: ZZZCharacterFilterState = {
    element: [],
    weaponType: [],
    attackType: [],
    rarity: [],
    bossMat: [],
    weeklyBossMat: [],
    nation: [],
};

export const zzzWeaponFilters: ZZZWeaponFilterState = {
    weaponType: [],
    rarity: [],
    subStat: [],
};

export const umaCharacterFilters: UmaCharacterFilterState = {
    aptitude: [],
    rarity: [],
};

export const umaSupportFilters: UmaSupportFilterState = {
    specialty: [],
    rarity: [],
    supportEffect: [],
};

export const umaSkillFilters: UmaSkillFilterState = {
    conditions: [],
    skillRarity: [],
};

export const endfieldCharacterFilters: EndfieldCharacterFilterState = {
    element: [],
    specialty: [],
    weaponType: [],
    rarity: [],
};

export const endfieldWeaponFilters: EndfieldWeaponFilterState = {
    weaponType: [],
    rarity: [],
    mainAttr: [],
    secondaryAttr: [],
    essence: [],
};

export const endfieldGearFilters: EndfieldGearFilterState = {
    type: [],
    set: [],
    rarity: [],
    attributes: [],
    _attributes: ["true"],
};

export const nteCharacterFilters: NTECharacterFilterState = {
    element: [],
    weaponType: [],
    rarity: [],
    combatRoles: [],
    _combatRoles: ["true"],
    skillMat: [],
    commonMat: [],
    bossMat: [],
    weeklyBossMat: [],
};

export const nteWeaponFilters: NTEWeaponFilterState = {
    weaponType: [],
    rarity: [],
    subStat: [],
    weaponMat: [],
};

export const initialState: FilterState = {
    "genshin/characters": genshinCharacterFilters,
    "genshin/weapons": genshinWeaponFilters,
    "genshin/tcg": genshinTCGFilters,
    "hsr/characters": hsrCharacterFilters,
    "hsr/weapons": hsrWeaponFilters,
    "wuwa/characters": wuwaCharacterFilters,
    "wuwa/weapons": wuwaWeaponFilters,
    "wuwa/echoes": wuwaEchoFilters,
    "zzz/characters": zzzCharacterFilters,
    "zzz/weapons": zzzWeaponFilters,
    "uma/characters": umaCharacterFilters,
    "uma/supports": umaSupportFilters,
    "uma/skills": umaSkillFilters,
    "endfield/characters": endfieldCharacterFilters,
    "endfield/weapons": endfieldWeaponFilters,
    "endfield/gear": endfieldGearFilters,
    "nte/characters": nteCharacterFilters,
    "nte/weapons": nteWeaponFilters,
};

export const useFilterStore = create<FilterStore>((set) => ({
    ...initialState,
    setFilterState: function (key, tag, filters) {
        return set((state) => ({
            [`${key}`]: { ...state[key], [`${tag}`]: filters },
        }));
    },
    clearFilterState: function (key, initialState) {
        return set(() => ({ [`${key}`]: initialState }));
    },
}));
