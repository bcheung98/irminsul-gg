"use client";

import { useCloudSync } from "@/cloud/hooks/useCloudSync";
import { getCloudSearch } from "@/cloud/getCloudSearch";
import { equalCloudSearch, mergeCloudSearch } from "@/cloud/mergeCloudSearch";

import { useSiteSearchStore } from "@/stores/useSiteSearchStore";

import type { CloudSearch } from "@/cloud/types/search";

/** Synchronizes pinned searches with the cloud. */
export function useCloudSearchSync() {
    useCloudSync<CloudSearch>({
        key: "search",
        endpoint: "/api/user/search",
        getLocal: () => getCloudSearch(useSiteSearchStore.getState()),
        subscribe: (onChange) => useSiteSearchStore.subscribe(onChange),
        applyLocal: (data) =>
            useSiteSearchStore.getState().setPinnedSearches(data.pinned),
        equals: equalCloudSearch,
        merge: mergeCloudSearch,
    });
}
