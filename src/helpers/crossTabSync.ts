let crossTabSyncCount = 0;

export function isCrossTabSyncing(): boolean {
    return crossTabSyncCount > 0;
}

export async function runCrossTabSync(
    callback: () => void | Promise<void>,
): Promise<void> {
    crossTabSyncCount++;

    try {
        await callback();
    } finally {
        crossTabSyncCount--;
    }
}
