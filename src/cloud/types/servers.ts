import type { ServerState } from "@/stores/useServerStore";
import type { CloudDataResponse } from ".";

export type CloudServers = ServerState;

export interface CloudServersRecord {
    userId: string;
    dataKey: "servers";
    data: CloudServers;
    revision: number;
    updatedAt: string;
}

export type CloudServersResponse = CloudDataResponse<CloudServers>;
