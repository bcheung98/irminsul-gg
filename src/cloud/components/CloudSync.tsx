"use client";

import { StoreSync } from "./StoreSync";
import {
    useSettingsStore,
    useServerStore,
    useCalendarStore,
    useSiteSearchStore,
} from "@/stores";
import { useCloudSettingsSync } from "@/cloud/hooks/useCloudSettingsSync";
import { useCloudServerSync } from "@/cloud/hooks/useCloudServerSync";
import { useCloudCalendarSync } from "@/cloud/hooks/useCloudCalendarSync";
import { useCloudSearchSync } from "@/cloud/hooks/useCloudSearchSync";

function SettingsSync() {
    useCloudSettingsSync();
    return null;
}

function ServerSync() {
    useCloudServerSync();
    return null;
}

function CalendarSync() {
    useCloudCalendarSync();
    return null;
}

function SearchSync() {
    useCloudSearchSync();
    return null;
}

/** Manages cloud synchronization for persisted user data. */
export function CloudSync() {
    return (
        <>
            <StoreSync store={useSettingsStore}>
                <SettingsSync />
            </StoreSync>

            <StoreSync store={useServerStore}>
                <ServerSync />
            </StoreSync>

            <StoreSync store={useCalendarStore}>
                <CalendarSync />
            </StoreSync>

            <StoreSync store={useSiteSearchStore}>
                <SearchSync />
            </StoreSync>
        </>
    );
}
