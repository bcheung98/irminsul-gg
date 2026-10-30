import { z } from "zod";

import { createCloudUpdateSchema } from "@/cloud/createCloudUpdateSchema";

export const searchResultSchema = z.strictObject({
    id: z.number(),
    stringId: z.string().optional(),
    name: z.string(),
    displayName: z.string(),
    category: z.string(),
    rarity: z.number(),
    specialty: z.string().optional(),
    outfit: z.string().optional(),
    url: z.string(),
    icon: z.union([z.string(), z.number()]).optional(),
    release: z.strictObject({
        version: z.string(),
        date: z.string().optional(),
    }),
});

export const cloudSearchSchema = z.strictObject({
    pinned: z.array(searchResultSchema),
});

export const updateCloudSearchSchema =
    createCloudUpdateSchema(cloudSearchSchema);
