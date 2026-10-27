"use client";

import { useCloudSync } from "@/cloud/hooks/useCloudSync";
import { getCloudServers, SERVER_KEYS } from "@/cloud/getCloudServers";

import { useServerStore } from "@/stores/useServerStore";
import { mergeCloudFields } from "@/helpers/_cloud/mergeCloudFields";

import type { CloudServers } from "@/cloud/types/servers";

/** Synchronizes game server preferences with the cloud. */
export function useCloudServerSync() {
    useCloudSync<CloudServers>({
        key: "servers",
        endpoint: "/api/user/servers",
        getLocal: () => getCloudServers(useServerStore.getState()),
        subscribe: (onChange) => useServerStore.subscribe(onChange),
        applyLocal: (data) => useServerStore.getState().setServers(data),
        equals: (a, b) => SERVER_KEYS.every((key) => a[key] === b[key]),
        merge: mergeCloudFields,
    });
}
