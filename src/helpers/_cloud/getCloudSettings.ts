import type { SettingsState } from "@/stores/useSettingsStore";
import type { CloudSettings } from "@/cloud/types/settings";

export function getCloudSettings(state: SettingsState): CloudSettings {
    return {
        theme: state.theme,
        statDisplay: state.statDisplay,
        gender: state.gender,
        hideUnreleasedContent: state.hideUnreleasedContent,
    };
}
