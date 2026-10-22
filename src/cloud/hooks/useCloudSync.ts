"use client";

import { useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import type { CloudDataResponse, UseCloudSyncProps } from "@/types/_cloud";

const DEFAULT_DEBOUNCE = 1000;
const DEFAULT_RETRY = 5000;

/**
 * Synchronizes local data with the cloud for an authenticated user.
 *
 * Downloads cloud data on initialization, saves local changes,
 * and reconciles updates from other tabs or devices.
 *
 * Uses revision numbers to detect conflicting writes and
 * merge changes before retrying.
 */
export function useCloudSync<T>({
    key,
    endpoint,
    getLocal,
    subscribe,
    applyLocal,
    equals,
    merge,
    shouldIgnoreChange,
    debounceMs = DEFAULT_DEBOUNCE,
    retryMs = DEFAULT_RETRY,
}: UseCloudSyncProps<T>) {
    // Only synchronize when the user is authenticated.
    const { data: session, status } = useSession();
    const userId = session?.user?.id;

    // Keep callbacks current without restarting synchronization
    // whenever the caller renders.
    const optionsRef = useRef({
        getLocal,
        subscribe,
        applyLocal,
        equals,
        merge,
        shouldIgnoreChange,
    });

    optionsRef.current = {
        getLocal,
        subscribe,
        applyLocal,
        equals,
        merge,
        shouldIgnoreChange,
    };

    useEffect(() => {
        if (status !== "authenticated" || !userId) {
            return;
        }

        // Abort pending requests and communicate updates to other tabs.
        const controller = new AbortController();
        const channel = new BroadcastChannel(`irminsul-cloud-${key}`);

        let active = true;
        let initialized = false;

        // Track the latest known cloud revision and its data.
        let revision: number | null = null;
        let lastSynced: T | null = null;

        // Track pending changes and prevent overlapping writes.
        let timer: ReturnType<typeof setTimeout> | undefined;
        let writing = false;
        let dirty = false;
        let applying = false;

        // Track writes and updates received while synchronization is busy.
        let writeGeneration = 0;
        let pendingDelay = debounceMs;
        let pendingRemote: CloudDataResponse<T> | null = null;

        let unsubscribe: (() => void) | undefined;

        /** Reads the latest local data. */
        const getCurrent = () => optionsRef.current.getLocal();

        /** Compares two data snapshots. */
        const isEqual = (a: T, b: T) => optionsRef.current.equals(a, b);

        /** Checks whether local data differs from the last cloud snapshot. */
        const hasLocalChanges = () =>
            lastSynced === null || !isEqual(getCurrent(), lastSynced);

        /** Applies cloud data without treating it as a user-initiated change. */
        const apply = (data: T) => {
            if (isEqual(getCurrent(), data)) return;

            applying = true;

            try {
                optionsRef.current.applyLocal(data);
            } finally {
                applying = false;
            }
        };

        /** Fetches the current cloud record, or null if none exists. */
        const fetchCloud = async () => {
            const response = await fetch(endpoint, {
                cache: "no-store",
                signal: controller.signal,
            });

            if (response.status === 404) {
                return null;
            }

            if (!response.ok) {
                throw new Error(`Cloud GET failed: ${response.status}`);
            }

            return (await response.json()) as CloudDataResponse<T>;
        };

        /** Notifies other tabs after a successful cloud save. */
        const broadcast = (cloud: CloudDataResponse<T>) => {
            channel.postMessage({
                userId,
                ...cloud,
            });
        };

        /**
         * Schedules a cloud save after a delay.
         * Repeated changes reset the timer to avoid excessive requests.
         */
        const scheduleSave = (delay = debounceMs) => {
            if (!active || !initialized) return;

            dirty = true;
            pendingDelay = delay;

            clearTimeout(timer);
            timer = undefined;

            // Wait for the current write to finish before scheduling another.
            if (writing) return;

            timer = setTimeout(() => {
                timer = undefined;
                void flush();
            }, pendingDelay);
        };

        /**
         * Reconciles newer cloud data with the current local data.
         * Preserves independent local changes using the provided merge function.
         */
        const reconcile = (remote: CloudDataResponse<T>) => {
            if (!active) return;

            // Ignore revisions already received or processed.
            if (revision !== null && remote.revision <= revision) {
                return;
            }

            const local = getCurrent();

            const merged =
                lastSynced === null
                    ? remote.data
                    : optionsRef.current.merge(lastSynced, local, remote.data);

            // Update the known cloud state before applying merged data.
            revision = remote.revision;
            lastSynced = remote.data;

            apply(merged);

            // Save again only if the merged result differs from the cloud.
            if (hasLocalChanges()) {
                scheduleSave();
            } else {
                dirty = false;
                clearTimeout(timer);
                timer = undefined;
            }
        };

        /** Processes the newest broadcast queued during another operation. */
        const processPendingRemote = () => {
            if (!active || !pendingRemote) return;

            const remote = pendingRemote;
            pendingRemote = null;

            if (revision === null || remote.revision > revision) {
                reconcile(remote);
            }
        };

        /**
         * Refreshes cloud data when the browser window regains focus.
         * Discards the response if a write started during the request.
         */
        const refresh = async () => {
            if (!active || !initialized || writing) return;

            const generation = writeGeneration;

            try {
                const remote = await fetchCloud();

                if (!active || writing || generation !== writeGeneration) {
                    return;
                }

                if (remote) {
                    reconcile(remote);
                }
            } catch (error) {
                if (!active || controller.signal.aborted) return;

                console.error(`Failed to refresh cloud data (${key}):`, error);
            }
        };

        /**
         * Saves local changes using optimistic concurrency control.
         *
         * The server checks the expected revision before accepting a `PUT`.
         * On a `409` conflict, fetches newer data and merges before retrying.
         */
        const flush = async () => {
            if (!active || !initialized || writing || !dirty) {
                return;
            }

            // Skip the request if there is nothing new to save.
            if (!hasLocalChanges()) {
                dirty = false;
                return;
            }

            writing = true;
            writeGeneration++;
            dirty = false;

            // Capture the data and revision used for this specific write.
            const snapshot = getCurrent();
            const expectedRevision = revision;

            try {
                const response = await fetch(endpoint, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        data: snapshot,
                        revision: expectedRevision,
                    }),
                    signal: controller.signal,
                });

                if (!active) return;

                if (response.status === 409) {
                    // Another device saved first. Fetch its changes
                    // and reconcile them with our unsaved local data.
                    const latest = await fetchCloud();

                    if (!active) return;

                    if (latest) {
                        reconcile(latest);
                    } else {
                        revision = null;
                        lastSynced = null;
                        scheduleSave();
                    }

                    return;
                }

                if (!response.ok) {
                    throw new Error(`Cloud PUT failed: ${response.status}`);
                }

                const saved = (await response.json()) as CloudDataResponse<T>;

                if (!active) return;

                // The server accepted this snapshot as the new cloud state.
                revision = saved.revision;
                lastSynced = saved.data;

                broadcast(saved);

                // Local changes may have occurred while the PUT
                // was in flight.
                if (hasLocalChanges()) {
                    dirty = true;
                }
            } catch (error) {
                if (!active || controller.signal.aborted) return;

                console.error(`Failed to save cloud data (${key}):`, error);

                // Retry temporary failures after the configured delay.
                scheduleSave(retryMs);
            } finally {
                writing = false;

                // Reconcile any broadcast received during the PUT.
                processPendingRemote();

                // Save remaining changes once the current write is finished.
                if (active && dirty && !timer) {
                    scheduleSave(pendingDelay);
                }
            }
        };

        /**
         * Initializes synchronization by loading existing cloud data
         * and subscribing to future local changes.
         */
        const initialize = async () => {
            // Detect local edits made while the initial GET is in progress.
            const initialLocal = getCurrent();

            try {
                const remote = await fetchCloud();

                if (!active) return;

                initialized = true;

                // Watch the local store for changes that need to be uploaded.
                unsubscribe = optionsRef.current.subscribe(() => {
                    if (
                        !active ||
                        applying ||
                        optionsRef.current.shouldIgnoreChange?.()
                    ) {
                        return;
                    }

                    if (hasLocalChanges()) {
                        scheduleSave();
                    }
                });

                if (remote) {
                    if (revision === null || remote.revision >= revision) {
                        revision = remote.revision;
                        lastSynced = remote.data;

                        // Don't overwrite local edits made while
                        // the initial GET was in flight.
                        if (isEqual(getCurrent(), initialLocal)) {
                            apply(remote.data);
                        } else {
                            scheduleSave();
                        }
                    }
                } else if (revision === null) {
                    // First sign-in: upload existing local data.
                    scheduleSave(0);
                }

                // Apply broadcasts received before initialization completed.
                processPendingRemote();
            } catch (error) {
                if (!active || controller.signal.aborted) return;

                console.error(
                    `Failed to initialize cloud data (${key}):`,
                    error,
                );
            }
        };

        // Listen for successful saves from other tabs using the same account.
        channel.onmessage = (
            event: MessageEvent<CloudDataResponse<T> & { userId: string }>,
        ) => {
            if (!active || event.data.userId !== userId) {
                return;
            }

            const remote = event.data;

            if (revision !== null && remote.revision <= revision) {
                return;
            }

            // Queue broadcasts while initializing or writing to avoid
            // changing the merge base during an in-flight operation.
            if (!initialized || writing) {
                if (
                    !pendingRemote ||
                    remote.revision > pendingRemote.revision
                ) {
                    pendingRemote = remote;
                }

                return;
            }

            reconcile(remote);
        };

        // Refresh settings when returning to this browser window.
        const handleFocus = () => {
            void refresh();
        };

        window.addEventListener("focus", handleFocus);

        // Start synchronization once the authenticated hook mounts.
        void initialize();

        // Stop synchronization and release resources on unmount/sign-out.
        return () => {
            active = false;

            controller.abort();
            channel.close();

            clearTimeout(timer);
            unsubscribe?.();

            window.removeEventListener("focus", handleFocus);
        };
    }, [status, userId, key, endpoint, debounceMs, retryMs]);
}
