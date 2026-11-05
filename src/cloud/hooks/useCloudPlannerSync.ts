import { useCallback, useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import isEqual from "fast-deep-equal";

import { usePlannerStore } from "@/stores";
import {
    getCloudPlanner,
    getPlannerSyncDecision,
} from "@/cloud/getCloudPlanner";

import type { GameNoUma } from "@/types";
import { CloudDataResponse } from "@/cloud/types";
import type {
    PlannerSyncStatus,
    PlannerSyncConflict,
    PlannerSyncChoice,
    CloudPlanner,
} from "@/cloud/types/planner";

export interface UseCloudPlannerSyncProps {
    game: GameNoUma;
}

export interface UseCloudPlannerSyncResult {
    status: PlannerSyncStatus;
    conflict: PlannerSyncConflict | null;
    resolve: (choice: PlannerSyncChoice) => Promise<void>;
    pause: () => void;
}

interface SyncController {
    resolve: (choice: PlannerSyncChoice) => Promise<void>;
    pause: () => void;
}

function getLocal(game: GameNoUma): CloudPlanner {
    return getCloudPlanner(usePlannerStore.getState(), game);
}

function applyLocal(game: GameNoUma, data: CloudPlanner) {
    usePlannerStore.getState()[`${game}/setCloudPlanner`](data);
}

/** Synchronizes a game's Ascension Planner with the cloud. */
export function useCloudPlannerSync({
    game,
}: UseCloudPlannerSyncProps): UseCloudPlannerSyncResult {
    const { data: session, status: sessionStatus } = useSession();
    const userId = session?.user?.id;

    const [status, setStatus] = useState<PlannerSyncStatus>("loading");
    const [conflict, setConflict] = useState<PlannerSyncConflict | null>(null);

    const controllerRef = useRef<SyncController | null>(null);

    const resolve = useCallback(
        (choice: PlannerSyncChoice) =>
            controllerRef.current?.resolve(choice) ?? Promise.resolve(),
        [],
    );

    const pause = useCallback(() => {
        controllerRef.current?.pause();
    }, []);

    useEffect(() => {
        if (sessionStatus !== "authenticated" || !userId) {
            controllerRef.current = null;
            setConflict(null);
            setStatus("paused");
            return;
        }

        const endpoint = `/api/user/planner/${game}`;
        const abortController = new AbortController();

        let active = true;
        let resolving = false;
        let pendingConflict: PlannerSyncConflict | null = null;

        setStatus("loading");
        setConflict(null);

        const current = () => getLocal(game);

        const updateConflict = (
            remote: CloudDataResponse<CloudPlanner>,
            reason: PlannerSyncConflict["reason"],
        ) => {
            if (!active) return;

            pendingConflict = {
                reason,
                local: structuredClone(current()),
                cloud: structuredClone(remote.data),
                revision: remote.revision,
                updatedAt: remote.updatedAt,
            };

            setConflict(pendingConflict);
            setStatus("awaiting-choice");
        };

        const fetchCloud = async () => {
            const response = await fetch(endpoint, {
                cache: "no-store",
                signal: abortController.signal,
            });

            if (response.status === 404) {
                return null;
            }

            if (!response.ok) {
                throw new Error(`Cloud GET failed: ${response.status}`);
            }

            return (await response.json()) as CloudDataResponse<CloudPlanner>;
        };

        const saveCloud = async (
            data: CloudPlanner,
            revision: number | null,
        ) => {
            const response = await fetch(endpoint, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ data, revision }),
                signal: abortController.signal,
            });

            if (response.status === 409) {
                return null;
            }

            if (!response.ok) {
                throw new Error(`Cloud PUT failed: ${response.status}`);
            }

            return (await response.json()) as CloudDataResponse<CloudPlanner>;
        };

        const initialize = async () => {
            try {
                const remote = await fetchCloud();

                if (!active) return;

                if (remote === null) {
                    // No cloud record exists. Create one from the latest
                    // local data without replacing the local planner.
                    const snapshot = structuredClone(current());
                    const saved = await saveCloud(snapshot, null);

                    if (!active) return;

                    if (!saved) {
                        // Another session created the record first.
                        const latest = await fetchCloud();

                        if (!active) return;

                        if (latest) {
                            updateConflict(latest, "concurrent");
                        } else {
                            setStatus("error");
                        }

                        return;
                    }

                    // Changes made during the PUT haven't been saved.
                    if (!isEqual(current(), snapshot)) {
                        updateConflict(saved, "concurrent");
                        return;
                    }

                    setStatus("synced");
                    return;
                }

                const decision = getPlannerSyncDecision(current(), remote.data);

                if (decision.type === "equal") {
                    setStatus("synced");
                } else {
                    updateConflict(remote, "initial");
                }
            } catch (error) {
                if (!active || abortController.signal.aborted) return;

                console.error(
                    `Failed to initialize planner sync (${game}):`,
                    error,
                );
                setStatus("error");
            }
        };

        const resolveConflict = async (choice: PlannerSyncChoice) => {
            if (!active || resolving || !pendingConflict) return;

            resolving = true;
            setStatus("loading");

            try {
                const selected = pendingConflict;

                // Check whether the local data changed while the
                // user was deciding.
                if (!isEqual(current(), selected.local)) {
                    const latest = await fetchCloud();

                    if (!active) return;

                    if (latest) {
                        updateConflict(latest, "concurrent");
                    } else {
                        pendingConflict = null;
                        setConflict(null);
                        setStatus("error");
                    }

                    return;
                }

                // Refresh the cloud record before resolving.
                const latest = await fetchCloud();

                if (!active) return;

                if (!latest || latest.revision !== selected.revision) {
                    if (latest) {
                        updateConflict(latest, "concurrent");
                    } else {
                        pendingConflict = null;
                        setConflict(null);
                        setStatus("error");
                    }

                    return;
                }

                if (choice === "cloud") {
                    // Recheck local data after the asynchronous GET.
                    if (!isEqual(current(), selected.local)) {
                        updateConflict(latest, "concurrent");
                        return;
                    }

                    applyLocal(game, latest.data);

                    pendingConflict = null;
                    setConflict(null);
                    setStatus("synced");
                    return;
                }

                // Save the latest local snapshot using optimistic
                // concurrency protection.
                const snapshot = structuredClone(current());
                const saved = await saveCloud(snapshot, latest.revision);

                if (!active) return;

                if (!saved) {
                    const newer = await fetchCloud();

                    if (!active) return;

                    if (newer) {
                        updateConflict(newer, "concurrent");
                    } else {
                        setStatus("error");
                    }

                    return;
                }

                pendingConflict = null;
                setConflict(null);

                // The local planner may have changed during the PUT.
                if (!isEqual(current(), snapshot)) {
                    updateConflict(saved, "concurrent");
                } else {
                    setStatus("synced");
                }
            } catch (error) {
                if (!active || abortController.signal.aborted) return;

                console.error(
                    `Failed to resolve planner sync (${game}):`,
                    error,
                );
                setStatus("error");
            } finally {
                resolving = false;
            }
        };

        const pauseSync = () => {
            if (!active || resolving) return;

            pendingConflict = null;
            setConflict(null);
            setStatus("paused");
        };

        controllerRef.current = {
            resolve: resolveConflict,
            pause: pauseSync,
        };

        void initialize();

        return () => {
            active = false;
            abortController.abort();

            controllerRef.current = null;
        };
    }, [game, sessionStatus, userId]);

    return { status, conflict, resolve, pause };
}
