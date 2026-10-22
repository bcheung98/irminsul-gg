import { useEffect, useState } from "react";
import type { StoreApi, UseBoundStore } from "zustand";

type PersistedStore<T> = UseBoundStore<StoreApi<T>> & {
    persist: {
        hasHydrated: () => boolean;
        onFinishHydration: (callback: () => void) => () => void;
    };
};

export function useStoreHydrated<T>(store: PersistedStore<T>): boolean {
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const unsubscribe = store.persist.onFinishHydration(() => {
            setHydrated(true);
        });

        setHydrated(store.persist.hasHydrated());

        return unsubscribe;
    }, [store]);

    return hydrated;
}
