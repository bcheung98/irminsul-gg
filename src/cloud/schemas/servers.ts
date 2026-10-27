import { z } from "zod";

import { createCloudUpdateSchema } from "@/cloud/createCloudUpdateSchema";

export const cloudServersSchema = z.strictObject({
    genshin: z.enum(["NA", "EU", "Asia"]),
    hsr: z.enum(["NA", "EU", "Asia"]),
    wuwa: z.enum(["NA", "EU", "Asia"]),
    zzz: z.enum(["NA", "EU", "Asia"]),
    uma: z.enum(["NA", "EU", "Asia"]),
    endfield: z.enum(["NA", "EU", "Asia"]),
    nte: z.enum(["NA", "EU", "Asia"]),
});

export const updateCloudServersSchema =
    createCloudUpdateSchema(cloudServersSchema);
