import type { Server } from "@/types";
import type { UmaSkill } from "@/types/uma/skill";

interface RelatedSkillOptions {
    charID?: number;
    server?: Server;
}

export function getRelatedSkills(
    id: number,
    lookup: ReadonlyMap<number, UmaSkill>,
    { charID, server }: RelatedSkillOptions = {},
): number[] {
    const visited = new Set<number>();

    function traverse(skillID: number) {
        if (visited.has(skillID)) return;

        const skill = lookup.get(skillID);
        if (!skill) return;

        visited.add(skillID);

        // Other versions
        for (const version of skill.versions ?? []) {
            traverse(version);
        }

        // Evolutions
        for (const evolution of skill.evolutions ?? []) {
            if (charID !== undefined && evolution.cardID !== charID) {
                continue;
            }

            for (const evo of evolution.evos) {
                traverse(evo);
            }
        }

        // Pre-evolution
        if (skill.preEvo) {
            traverse(skill.preEvo.old);
        }
    }

    traverse(id);
    visited.delete(id);

    const isGlobal = server === "NA" || server === "EU";

    return [...visited].filter(
        (skillID) => !isGlobal || lookup.get(skillID)?.global,
    );
}
