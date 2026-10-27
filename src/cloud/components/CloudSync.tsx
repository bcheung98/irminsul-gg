"use client";

import { StoreSync } from "./StoreSync";

import { useSettingsStore } from "@/stores/useSettingsStore";
import { useServerStore } from "@/stores/useServerStore";

import { useCloudSettingsSync } from "@/cloud/hooks/useCloudSettingsSync";
import { useCloudServerSync } from "@/cloud/hooks/useCloudServerSync";

function SettingsSync() {
    useCloudSettingsSync();
    return null;
}

function ServerSync() {
    useCloudServerSync();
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
        </>
    );
}
