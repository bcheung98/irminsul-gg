/** Compares nested objects by value rather than reference. */
export function equalCloudData(a: unknown, b: unknown): boolean {
    if (Object.is(a, b)) return true;

    if (
        typeof a !== "object" ||
        a === null ||
        typeof b !== "object" ||
        b === null
    ) {
        return false;
    }

    if (Array.isArray(a) || Array.isArray(b)) {
        return false;
    }

    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);

    if (aKeys.length !== bKeys.length) {
        return false;
    }

    return aKeys.every(
        (key) =>
            Object.hasOwn(b, key) &&
            equalCloudData(
                (a as Record<string, unknown>)[key],
                (b as Record<string, unknown>)[key],
            ),
    );
}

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

export function isNestedObject(
    value: unknown,
): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
