export function mergeCloudFields<T extends object>(
    base: T,
    local: T,
    remote: T,
): T {
    const merged = { ...remote };

    for (const key of Object.keys(base) as (keyof T)[]) {
        const localChanged = !Object.is(local[key], base[key]);
        const remoteChanged = !Object.is(remote[key], base[key]);

        if (localChanged && !remoteChanged) {
            merged[key] = local[key];
        }
    }

    return merged;
}
