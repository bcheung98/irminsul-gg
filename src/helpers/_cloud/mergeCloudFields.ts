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

export function mergeCloudNestedFields<T extends object>(
    base: T,
    local: T,
    remote: T,
): T {
    const merged = { ...remote };

    for (const key of Object.keys(base) as (keyof T)[]) {
        const baseValue = base[key];
        const localValue = local[key];
        const remoteValue = remote[key];

        if (
            isNestedObject(baseValue) &&
            isNestedObject(localValue) &&
            isNestedObject(remoteValue)
        ) {
            merged[key] = mergeCloudNestedFields(
                baseValue,
                localValue,
                remoteValue,
            ) as T[keyof T];
        } else {
            const localChanged = !Object.is(localValue, baseValue);
            const remoteChanged = !Object.is(remoteValue, baseValue);

            if (localChanged && !remoteChanged) {
                merged[key] = localValue;
            }
        }
    }

    return merged;
}

function isNestedObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
