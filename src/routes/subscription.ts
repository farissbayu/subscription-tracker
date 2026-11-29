import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { CreateSubscriptionSchema, SubscriptionSchema } from "../schema";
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

subscriptionRoutes.openapi(listRoute, async (c) => c.json({ data: await subscriptionService.list() }));

// Create new data
const postRoute = createRoute({
    method: "post",
    path: "/subscriptions",
    request: {
        body: {
            content: {
                "application/json": { schema: CreateSubscriptionSchema },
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

export { subscriptionRoutes };
