import "server-only";

import { NextResponse } from "next/server";
import { ConditionalCheckFailedException } from "@aws-sdk/client-dynamodb";
import { GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import type { z } from "zod";

import { auth } from "@/auth";
import { dynamodb, USER_DATA_TABLE } from "@/lib/dynamodb";
import type { CloudDataResponse } from "@/types/_cloud";

interface CloudRecord<T> {
    userId: string;
    dataKey: string;
    data: T;
    revision: number;
    updatedAt: string;
}

interface CloudRouteOptions<T> {
    dataKey: string;
    label: string;
    schema: z.ZodType<{
        data: T;
        revision: number | null;
    }>;
}

function toResponse<T>(record: CloudRecord<T>): CloudDataResponse<T> {
    return {
        data: record.data,
        revision: record.revision,
        updatedAt: record.updatedAt,
    };
}

/**
 * Creates authenticated GET and PUT handlers for a cloud resource.
 * Uses DynamoDB revision checks to prevent overwriting newer data.
 */
export function createCloudRoute<T>({
    dataKey,
    label,
    schema,
}: CloudRouteOptions<T>) {
    async function GET() {
        const session = await auth();

        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 },
            );
        }

        try {
            const result = await dynamodb.send(
                new GetCommand({
                    TableName: USER_DATA_TABLE,
                    Key: {
                        userId: session.user.id,
                        dataKey,
                    },
                    ConsistentRead: true,
                }),
            );

            if (!result.Item) {
                return NextResponse.json(
                    { error: `${label} not found` },
                    { status: 404 },
                );
            }

            return NextResponse.json(toResponse(result.Item as CloudRecord<T>));
        } catch (error) {
            console.error(`Failed to retrieve ${label}:`, error);

            return NextResponse.json(
                { error: `Failed to retrieve ${label}` },
                { status: 500 },
            );
        }
    }

    async function PUT(request: Request) {
        const session = await auth();

        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 },
            );
        }

        let body: unknown;

        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                { error: "Invalid JSON" },
                { status: 400 },
            );
        }

        const parsed = schema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json(
                {
                    error: `Invalid ${label}`,
                    details: parsed.error.flatten(),
                },
                { status: 400 },
            );
        }

        const { data, revision } = parsed.data;

        const record: CloudRecord<T> = {
            userId: session.user.id,
            dataKey,
            data,
            revision: revision === null ? 1 : revision + 1,
            updatedAt: new Date().toISOString(),
        };

        try {
            await dynamodb.send(
                new PutCommand({
                    TableName: USER_DATA_TABLE,
                    Item: record,
                    ConditionExpression:
                        revision === null
                            ? "attribute_not_exists(#userId)"
                            : "#revision = :expectedRevision",
                    ExpressionAttributeNames:
                        revision === null
                            ? { "#userId": "userId" }
                            : { "#revision": "revision" },
                    ...(revision !== null && {
                        ExpressionAttributeValues: {
                            ":expectedRevision": revision,
                        },
                    }),
                }),
            );

            return NextResponse.json(toResponse(record));
        } catch (error) {
            if (error instanceof ConditionalCheckFailedException) {
                return NextResponse.json(
                    {
                        error: `${label} have changed on another device`,
                        code: "REVISION_CONFLICT",
                    },
                    { status: 409 },
                );
            }

            console.error(`Failed to save ${label}:`, error);

            return NextResponse.json(
                { error: `Failed to save ${label}` },
                { status: 500 },
            );
        }
    }

    return { GET, PUT };
}
