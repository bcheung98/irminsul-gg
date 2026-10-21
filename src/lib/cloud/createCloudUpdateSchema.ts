import { z } from "zod";

/**
 * Creates a schema for validating cloud data updates.
 * Each update contains resource-specific data and an expected revision.
 */
export function createCloudUpdateSchema<T extends z.ZodType>(dataSchema: T) {
    return z.strictObject({
        data: dataSchema,
        revision: z.number().int().nonnegative().nullable(),
    });
}
