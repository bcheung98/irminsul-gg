import { BaseData } from ".";

export interface Banner {
    id: number;
    version: string;
    title?: string;
    start: string;
    end: string;
    startJP?: string;
    endJP?: string;
    rateUps: (string | number)[];
    rateUpsJP?: (string | number)[];
}

export interface BannerOption extends BaseData {
    category?: "characters" | "weapons";
    displayName: string;
    fullName?: string;
    rarity: number;
    element?: string;
    weaponType?: string;
    outfit?: string;
    specialty?: string;
}

export interface BannerProps {
    character: Banner[];
    weapon: Banner[];
    chronicled?: Banner[];
}

export type BannerType = keyof BannerProps;

export type ActiveBanners = {
    [Property in keyof BannerProps]: boolean;
};

export interface BannerLookup {
    charactersById: Map<number, BannerOption>;
    charactersByName: Map<string, BannerOption>;
    weaponsById: Map<number, BannerOption>;
    weaponsByName: Map<string, BannerOption>;
}
