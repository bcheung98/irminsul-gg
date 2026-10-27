import { createCloudRoute } from "@/cloud/createCloudRoute";
import { updateCloudServersSchema } from "@/cloud/schemas/servers";
import { CloudServers } from "@/cloud/types/servers";

export const { GET, PUT } = createCloudRoute<CloudServers>({
    dataKey: "servers",
    label: "servers",
    schema: updateCloudServersSchema,
});
