import { z } from "zod";

const plannerItemSchema = z.looseObject({
    id: z.number().int().safe(),
    name: z.string(),
    displayName: z.string(),
    rarity: z.number(),
    weaponType: z.string(),
    custom: z.boolean().optional(),
    release: z.looseObject({
        version: z.string(),
        date: z.string().optional(),
    }),
    values: z.record(
        z.string(),
        z.looseObject({
            start: z.number(),
            stop: z.number(),
            selected: z.boolean(),
        }),
    ),
});

const plannerTeamSchema = z.strictObject({
    id: z.string(),
    name: z.string(),
    itemIDs: z.array(z.number().int().safe()),
});

export const cloudPlannerSchema = z.strictObject({
    items: z.array(plannerItemSchema),
    hidden: z.array(z.number().int().safe()),
    completed: z.array(z.string()),
    teams: z.array(plannerTeamSchema),
});
