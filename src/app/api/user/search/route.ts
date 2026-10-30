import { createCloudRoute } from "@/cloud/createCloudRoute";
import { updateCloudSearchSchema } from "@/cloud/schemas/search";

import type { CloudSearch } from "@/cloud/types/search";

export const { GET, PUT } = createCloudRoute<CloudSearch>({
    dataKey: "search",
    label: "search data",
    schema: updateCloudSearchSchema,
});
