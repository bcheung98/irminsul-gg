"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

// Component imports
import PlannerSyncDialog from "@/components/Planner/PlannerSyncDialog";
import { StoreSync } from "./StoreSync";

// Helper imports
import {
    useSettingsStore,
    useServerStore,
    useCalendarStore,
    useSiteSearchStore,
    usePlannerStore,
} from "@/stores";
import { useCloudSettingsSync } from "@/cloud/hooks/useCloudSettingsSync";
import { useCloudServerSync } from "@/cloud/hooks/useCloudServerSync";
import { useCloudCalendarSync } from "@/cloud/hooks/useCloudCalendarSync";
import { useCloudSearchSync } from "@/cloud/hooks/useCloudSearchSync";
import { useCloudPlannerSync } from "@/cloud/hooks/useCloudPlannerSync";

// Type imports
import type { GameNoUma } from "@/types";

function SettingsSync() {
    useCloudSettingsSync();
    return null;
}

function ServerSync() {
    useCloudServerSync();
    return null;
}

function CalendarSync() {
    useCloudCalendarSync();
    return null;
}

function SearchSync() {
    useCloudSearchSync();
    return null;
}

function PlannerSync({ game }: { game: GameNoUma }) {
    const pathname = usePathname();

    const { status, conflict, resolve, pause } = useCloudPlannerSync({ game });

    const isPlannerPage = pathname === `/${game}/planner`;

    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (
            isPlannerPage &&
            status === "awaiting-choice" &&
            conflict !== null
        ) {
            setOpen(true);
        }
    }, [game, status, conflict]);

    return (
        <PlannerSyncDialog
            game={game}
            open={open}
            setOpen={setOpen}
            conflict={conflict}
            onResolve={resolve}
            onClose={pause}
        />
    );
}

/** Manages cloud synchronization for persisted user data. */
export function CloudSync() {
    return (
        <>
            <StoreSync store={useSettingsStore}>
                <SettingsSync />
            </StoreSync>

            <StoreSync store={useServerStore}>
                <ServerSync />
            </StoreSync>

            <StoreSync store={useCalendarStore}>
                <CalendarSync />
            </StoreSync>

            <StoreSync store={useSiteSearchStore}>
                <SearchSync />
            </StoreSync>

            <StoreSync store={usePlannerStore}>
                <PlannerSync game="genshin" />
            </StoreSync>
        </>
    );
}
