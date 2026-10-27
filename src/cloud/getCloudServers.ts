import type { ServerState, ServerStore } from "@/stores/useServerStore";

export const SERVER_KEYS = [
    "genshin",
    "hsr",
    "wuwa",
    "zzz",
    "uma",
    "endfield",
    "nte",
] as const satisfies readonly (keyof ServerState)[];

/** Extracts the server preferences from the Zustand store. */
export function getCloudServers(state: ServerStore): ServerState {
    return {
        genshin: state.genshin,
        hsr: state.hsr,
        wuwa: state.wuwa,
        zzz: state.zzz,
        uma: state.uma,
        endfield: state.endfield,
        nte: state.nte,
    };
}
