export const elements = [
    "Physical",
    "Fire",
    "Ice",
    "Electric",
    "Ether",
    "Wind",
    "Lumiflux",
] as const;

export const weapons = [
    "Attack",
    "Stun",
    "Anomaly",
    "Defense",
    "Support",
    "Rupture",
    "Armorer",
] as const;

export const attackTypes = ["Strike", "Slash", "Pierce"] as const;

export const rarities = [5, 4, 3, 2, 1] as const;

export const rarityMap: Record<number, string> = {
    5: "S",
    4: "A",
    3: "B",
    2: "C",
    1: "D",
};

export const factions = [
    "Cunning Hares",
    "Belobog Heavy Industries",
    "Victoria Housekeeping Co.",
    "New Eridu Defense Force",
    "Criminal Investigation Special Response Team",
    "Sons of Calydon",
    "Hollow Special Operations Section 6",
    "Stars of Lyra",
    "Mockingbird",
    "Yunkui Summit",
    "Spook Shack",
    "Krampus Compliance Authority",
    "Angels of Delusion",
    "Metropolitan Order Division",
    "External Strategy Department",
    "Phaethon",
    "Covenant of Dayat",
    "Airspace Patrol Department",
    "Flint Workshop",
    "Roscaelifer",
    "Unknown Realm",
] as const;
