import type { CalendarState, CalendarStore } from "@/stores/useCalendarStore";

export const CALENDAR_GAME_KEYS = [
    "genshin",
    "hsr",
    "wuwa",
    "zzz",
    "uma",
    "endfield",
    "nte",
] as const satisfies readonly (keyof CalendarState)[];

/** Extracts calendar preferences from the Zustand store. */
export function getCloudCalendar(state: CalendarStore): CalendarState {
    return {
        view: state.view,
        firstDay: state.firstDay,
        genshin: state.genshin,
        hsr: state.hsr,
        wuwa: state.wuwa,
        zzz: state.zzz,
        uma: state.uma,
        endfield: state.endfield,
        nte: state.nte,
    };
}
