import { createCloudRoute } from "@/cloud/createCloudRoute";
import { updateCloudSettingsSchema } from "@/cloud/schemas/settings";

export const { GET, PUT } = createCloudRoute({
    dataKey: "settings",
    label: "settings",
    schema: updateCloudSettingsSchema,
});
