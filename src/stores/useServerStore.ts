import { create } from "zustand";
import { persist, PersistOptions } from "zustand/middleware";

import { getCloudServers } from "@/cloud/getCloudServers";
import { Game, GameData, Server } from "@/types";

export type ServerState = GameData<Server>;

export interface ServerActions {
    setServer: (game: Game, server: Server) => void;
    setServers: (servers: ServerState) => void;
}

export type ServerStore = ServerState & ServerActions;

export const initialState: ServerState = {
    genshin: "NA",
    hsr: "NA",
    wuwa: "NA",
    zzz: "NA",
    uma: "NA",
    endfield: "NA",
    nte: "NA",
};

const persistOptions: PersistOptions<ServerStore, ServerState> = {
    name: "v2/server",
    partialize: getCloudServers,
};

export const useServerStore = create<ServerStore>()(
    persist(
        (set) => ({
            ...initialState,
            setServer: (game, server) => {
                set({ [game]: server });
            },
            setServers: (servers) => {
                set(servers);
            },
        }),
        persistOptions,
    ),
);
