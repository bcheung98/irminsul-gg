"use client";

import type { ReactNode } from "react";
import type { StoreApi, UseBoundStore } from "zustand";
import { useStoreHydrated } from "@/hooks";

interface PersistedStore<T> extends UseBoundStore<StoreApi<T>> {
    persist: {
        hasHydrated: () => boolean;
        onFinishHydration: (callback: () => void) => () => void;
    };
}

interface StoreSyncProps<T> {
    store: PersistedStore<T>;
    children: ReactNode;
}

/** Mounts cloud synchronization only after local data has hydrated. */
export function StoreSync<T>({ store, children }: StoreSyncProps<T>) {
    const hydrated = useStoreHydrated(store);

    if (!hydrated) {
        return null;
    }

    return <>{children}</>;
}
