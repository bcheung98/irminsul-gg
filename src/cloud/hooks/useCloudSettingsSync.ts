"use client";

import { useCloudSync } from "./useCloudSync";
import { getCloudSettings } from "@/cloud/getCloudSettings";
import { mergeCloudFields } from "@/cloud";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { isCrossTabSyncing } from "@/helpers/crossTabSync";
import type { CloudSettings } from "@/cloud/types/settings";

function settingsEqual(a: CloudSettings, b: CloudSettings): boolean {
    return (
        a.theme === b.theme &&
        a.statDisplay === b.statDisplay &&
        a.gender === b.gender &&
        a.hideUnreleasedContent === b.hideUnreleasedContent
    );
}

/** Synchronizes user preferences with the cloud. */
export function useCloudSettingsSync() {
    useCloudSync<CloudSettings>({
        key: "settings",
        endpoint: "/api/user/settings",
        getLocal: () => getCloudSettings(useSettingsStore.getState()),
        subscribe: (onChange) => useSettingsStore.subscribe(onChange),
        applyLocal: (data) => useSettingsStore.getState().setSettings(data),
        equals: settingsEqual,
        merge: mergeCloudFields,
        shouldIgnoreChange: isCrossTabSyncing,
    });
}
