"use client";

import { useCloudSync } from "@/cloud/hooks/useCloudSync";
import { getCloudCalendar } from "@/cloud/getCloudCalendar";
import { equalCloudData } from "@/cloud";
import { mergeCloudNestedFields } from "@/helpers/_cloud/mergeCloudFields";

import { useCalendarStore } from "@/stores/useCalendarStore";

import type { CalendarState } from "@/stores/useCalendarStore";

/** Synchronizes calendar preferences with the cloud. */
export function useCloudCalendarSync() {
    useCloudSync<CalendarState>({
        key: "calendar",
        endpoint: "/api/user/calendar",
        getLocal: () => getCloudCalendar(useCalendarStore.getState()),
        subscribe: (onChange) => useCalendarStore.subscribe(onChange),
        applyLocal: (data) =>
            useCalendarStore.getState().setCalendarSettings(data),

        equals: equalCloudData,
        merge: mergeCloudNestedFields,
    });
}
