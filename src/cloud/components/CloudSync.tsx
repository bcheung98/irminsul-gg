"use client";

import { StoreSync } from "./StoreSync";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useCloudSettingsSync } from "@/cloud/hooks/useCloudSettingsSync";

function SettingsSync() {
    useCloudSettingsSync();
    return null;
}

/** Manages cloud synchronization for all persisted user data. */
export function CloudSync() {
    return (
        <>
            <StoreSync store={useSettingsStore}>
                <SettingsSync />
            </StoreSync>
        </>
    );
}
