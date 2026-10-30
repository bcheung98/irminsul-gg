import type { CloudSearch } from "@/cloud/types/search";

/** Compares ordered pinned searches by URL. */
export function equalCloudSearch(a: CloudSearch, b: CloudSearch): boolean {
    return (
        a.pinned.length === b.pinned.length &&
        a.pinned.every((item, index) => item.url === b.pinned[index].url)
    );
}

/**
 * Merges pinned searches using their URLs as identifiers.
 *
 * Preserves independent additions and removals.
 * Remote ordering takes precedence for existing items.
 */
export function mergeCloudSearch(
    base: CloudSearch,
    local: CloudSearch,
    remote: CloudSearch,
): CloudSearch {
    const baseUrls = new Set(base.pinned.map((item) => item.url));
    const localUrls = new Set(local.pinned.map((item) => item.url));
    const remoteUrls = new Set(remote.pinned.map((item) => item.url));

    const pinned = remote.pinned.filter(
        (item) => !baseUrls.has(item.url) || localUrls.has(item.url),
    );

    // Preserve additions made locally but not present remotely.
    for (const item of local.pinned) {
        if (!baseUrls.has(item.url) && !remoteUrls.has(item.url)) {
            pinned.push(item);
        }
    }

    return { pinned };
}
