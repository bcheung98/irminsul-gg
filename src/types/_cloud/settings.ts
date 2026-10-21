import type { SettingsState } from "@/stores/useSettingsStore";
import type { CloudDataResponse } from ".";

export type CloudSettings = Pick<
    SettingsState,
    "theme" | "statDisplay" | "gender" | "hideUnreleasedContent"
>;

export interface CloudSettingsRecord {
    userId: string;
    dataKey: "settings";
    data: CloudSettings;
    revision: number;
    updatedAt: string;
}

export type CloudSettingsResponse = CloudDataResponse<CloudSettings>;
