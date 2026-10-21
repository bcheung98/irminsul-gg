"use client";

import { useCloudSync } from "@/hooks/useCloudSync";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { getCloudSettings } from "@/helpers/_cloud/getCloudSettings";
import { mergeCloudFields } from "@/helpers/_cloud/mergeCloudFields";
import { isCrossTabSyncing } from "@/helpers/crossTabSync";
import type { CloudSettings } from "@/types/_cloud/settings";

function settingsEqual(a: CloudSettings, b: CloudSettings): boolean {
    return (
        a.theme === b.theme &&
        a.statDisplay === b.statDisplay &&
        a.gender === b.gender &&
        a.hideUnreleasedContent === b.hideUnreleasedContent
    );
}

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
