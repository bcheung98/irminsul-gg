"use client";

import { useCloudSettingsSync, useSettingsSync } from "@/hooks";

export function SettingsSync() {
    useSettingsSync();
    useCloudSettingsSync();

    return null;
}
