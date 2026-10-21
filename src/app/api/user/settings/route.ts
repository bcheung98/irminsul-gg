import { createCloudRoute } from "@/lib/cloud/createCloudRoute";
import { updateCloudSettingsSchema } from "@/schemas/cloud/settings";

export const { GET, PUT } = createCloudRoute({
    dataKey: "settings",
    label: "settings",
    schema: updateCloudSettingsSchema,
});
