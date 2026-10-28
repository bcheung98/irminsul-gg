import { z } from "zod";

import { createCloudUpdateSchema } from "@/cloud/createCloudUpdateSchema";

const calendarGameSettingsSchema = z.strictObject({
    enabled: z.boolean(),
    fullDuration: z.boolean(),
});

export const cloudCalendarSchema = z.strictObject({
    view: z.enum(["dayGridMonth", "listMonth"]),
    firstDay: z.number().int().min(0).max(6),
    genshin: calendarGameSettingsSchema,
    hsr: calendarGameSettingsSchema,
    wuwa: calendarGameSettingsSchema,
    zzz: calendarGameSettingsSchema,
    uma: calendarGameSettingsSchema,
    endfield: calendarGameSettingsSchema,
    nte: calendarGameSettingsSchema,
});

export const updateCloudCalendarSchema =
    createCloudUpdateSchema(cloudCalendarSchema);
