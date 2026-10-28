import { createCloudRoute } from "@/cloud/createCloudRoute";
import { updateCloudCalendarSchema } from "@/cloud/schemas/calendar";

import type { CalendarState } from "@/stores/useCalendarStore";

export const { GET, PUT } = createCloudRoute<CalendarState>({
    dataKey: "calendar",
    label: "calendar settings",
    schema: updateCloudCalendarSchema,
});
