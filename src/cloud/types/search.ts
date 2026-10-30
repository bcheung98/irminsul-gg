import type { SiteSearchState } from "@/stores/useSiteSearchStore";
import type { CloudDataResponse } from ".";

export type CloudSearch = Pick<SiteSearchState, "pinned">;

export interface CloudSearchRecord {
    userId: string;
    dataKey: "search";
    data: CloudSearch;
    revision: number;
    updatedAt: string;
}

export type CloudSearchResponse = CloudDataResponse<CloudSearch>;
