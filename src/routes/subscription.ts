import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { SubscriptionBodySchema, SubscriptionSchema } from "../schema";
import * as subscriptionService from "../services/subscription";

const subscriptionRoutes = new OpenAPIHono();

// Get all data
const listRoute = createRoute({
    method: "get",
    path: "/subscriptions",
    responses: {
        200: {
            description: "List all subscriptions",
            content: {
                "application/json": {
                    schema: z.object({ data: z.array(SubscriptionSchema) }),
                },
            },
        },
    },
});

subscriptionRoutes.openapi(listRoute, async (c) =>
    c.json({ data: await subscriptionService.list() }),
);

// Create new data
const postRoute = createRoute({
    method: "post",
    path: "/subscriptions",
    request: {
        body: {
            content: {
                "application/json": { schema: SubscriptionBodySchema },
            },
            description: "Subscription to create",
        },
    },
    responses: {
        201: {
            description: "Created",
            content: {
                "application/json": { schema: SubscriptionSchema },
            },
        },
    },
});

subscriptionRoutes.openapi(postRoute, async (c) => {
    const body = c.req.valid("json");
    const sub = await subscriptionService.create(body);
    return c.json(sub, 201);
});

// Update existing data

const UpdateParamsSchema = z.object({
    id: z.coerce
        .number()
        .string()
        .openapi({
            param: {
                name: "id",
                in: "path",
            },
            example: 1,
        }),
});

const updateRoute = createRoute({
    method: "put",
    path: "/subscriptions/{id}",
    request: {
        params: UpdateParamsSchema,
        body: {
            content: {
                "application/json": { schema: SubscriptionBodySchema },
            },
            description: "Subscription to update",
        },
    },
    responses: {
        201: {
            description: "Updated",
            content: {
                "application/json": { schema: SubscriptionSchema },
            },
        },
    },
});

subscriptionRoutes.openapi(updateRoute, async (c) => {
    const { id } = c.req.valid("param");
    const body = c.req.valid("json");
    const sub = await subscriptionService.update(body, Number(id));
    return c.json(sub, 201);
});

export { subscriptionRoutes };
