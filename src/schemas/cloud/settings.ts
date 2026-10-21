import { z } from "zod";
import { THEME_IDS } from "@/data/theme";
import { createCloudUpdateSchema } from "@/lib/cloud/createCloudUpdateSchema";

const validThemeIds: ReadonlySet<number> = new Set(Object.values(THEME_IDS));

export const cloudSettingsSchema = z.strictObject({
    theme: z
        .number()
        .int()
        .refine((id) => validThemeIds.has(id), { error: "Invalid theme ID" }),
    statDisplay: z.enum(["slider", "table"]),
    gender: z.enum(["Male", "Female"]),
    hideUnreleasedContent: z.boolean(),
});

export const updateCloudSettingsSchema =
    createCloudUpdateSchema(cloudSettingsSchema);
