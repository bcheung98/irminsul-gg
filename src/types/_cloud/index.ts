export interface CloudDataResponse<T> {
    data: T;
    revision: number;
    updatedAt: string;
}

export interface UseCloudSyncProps<T> {
    /** Identifies the resource for cross-tab messaging. */
    key: string;
    /** API endpoint for GET/PUT. */
    endpoint: string;
    /** Reads current data from the store. */
    getLocal: () => T;
    /** Observes local changes. */
    subscribe: (onChange: () => void) => () => void;
    /** Applies downloaded or merged data. */
    applyLocal: (data: T) => void;
    /** Compares two snapshots. */
    equals: (a: T, b: T) => boolean;
    /** Resolves divergent local and remote changes. */
    merge: (base: T, local: T, remote: T) => T;
    /** Determines whether a local change should be ignored. */
    shouldIgnoreChange?: () => boolean;
    /** Delay in milliseconds before saving local changes. */
    debounceMs?: number;
    /** Delay in milliseconds before retrying a failed save. */
    retryMs?: number;
}

export interface CloudSyncState<T> {
    revision: number | null;
    lastSynced: CloudDataResponse<T> | null;
}
