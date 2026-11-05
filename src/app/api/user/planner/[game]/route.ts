import { createCloudRoute } from "@/cloud/createCloudRoute";
import { createCloudUpdateSchema } from "@/cloud/createCloudUpdateSchema";
import { cloudPlannerSchema } from "@/cloud/schemas/planner";
import { gameNames } from "@/data/games";
import type { GameNoUma } from "@/types";

const plannerGameNames = gameNames.filter(
    (game): game is GameNoUma => game !== "uma",
);

function isGameNoUma(game: string): game is GameNoUma {
    return plannerGameNames.some((name) => name === game);
}

const routes = Object.fromEntries(
    plannerGameNames.map((game) => [
        game,
        createCloudRoute({
            dataKey: `planner/${game}`,
            label: `${game} planner`,
            schema: createCloudUpdateSchema(cloudPlannerSchema),
        }),
    ]),
) as Record<GameNoUma, ReturnType<typeof createCloudRoute>>;

type RouteContext = {
    params: Promise<{ game: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
    const { game } = await context.params;

    if (!isGameNoUma(game)) {
        return Response.json({ error: "Invalid game" }, { status: 404 });
    }

    return routes[game].GET();
}

export async function PUT(request: Request, context: RouteContext) {
    const { game } = await context.params;

    if (!isGameNoUma(game)) {
        return Response.json({ error: "Invalid game" }, { status: 404 });
    }

    return routes[game].PUT(request);
}
