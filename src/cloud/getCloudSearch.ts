import type { SiteSearchStore } from "@/stores/useSiteSearchStore";
import type { CloudSearch } from "@/cloud/types/search";

/** Extracts pinned searches for cloud synchronization. */
export function getCloudSearch(state: SiteSearchStore): CloudSearch {
    return {
        pinned: state.pinned,
    };
}
