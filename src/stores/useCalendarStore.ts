import { create } from "zustand";
import { persist, type PersistOptions } from "zustand/middleware";

import { getCloudCalendar } from "@/cloud/getCloudCalendar";
import type { Game, GameData } from "@/types";
import type { CalendarView } from "@/types/calendar";

export interface CalendarSettings {
    view: CalendarView;
    firstDay: number;
}

export interface CalendarGameSettings {
    enabled: boolean;
    fullDuration: boolean;
}

export type CalendarState = CalendarSettings & GameData<CalendarGameSettings>;

export interface CalendarActions {
    setCalendarView: (newValue: CalendarView) => void;
    setCalendarStartDay: (newValue: number) => void;
    setCalendarGameSettings: (
        game: Game,
        key: keyof CalendarGameSettings,
        newValue: boolean,
    ) => void;
    setCalendarSettings: (settings: CalendarState) => void;
}

export type CalendarStore = CalendarState & CalendarActions;

export const initialState: CalendarState = {
    view: "dayGridMonth",
    firstDay: 0,
    genshin: {
        enabled: true,
        fullDuration: false,
    },
    hsr: {
        enabled: true,
        fullDuration: false,
    },
    wuwa: {
        enabled: true,
        fullDuration: false,
    },
    zzz: {
        enabled: true,
        fullDuration: false,
    },
    uma: {
        enabled: true,
        fullDuration: false,
    },
    endfield: {
        enabled: true,
        fullDuration: false,
    },
    nte: {
        enabled: true,
        fullDuration: false,
    },
};

const persistOptions: PersistOptions<CalendarStore, CalendarState> = {
    name: "v2/calendar",
    partialize: getCloudCalendar,
};

export const useCalendarStore = create<CalendarStore>()(
    persist(
        (set) => ({
            ...initialState,
            setCalendarStartDay: (newValue) => {
                set({ firstDay: newValue });
            },
            setCalendarView: (newValue) => {
                set({ view: newValue });
            },
            setCalendarGameSettings: (game, key, newValue) => {
                set((state) => ({
                    [game]: { ...state[game], [key]: newValue },
                }));
            },
            setCalendarSettings: (settings) => {
                set(settings);
            },
        }),
        persistOptions,
    ),
);
