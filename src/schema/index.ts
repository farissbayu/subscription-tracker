import { z } from "@hono/zod-openapi";

const SubscriptionSchema = z.object({
    id: z.number().int(),
    name: z.string(),
    price: z.number(),
    cycle: z.enum(["weekly", "monthly", "yearly"]),
    nextDueDate: z.string(),
    payment: z.string(),
    category: z.string(),
    status: z.enum(["active", "paused", "canceled"]),
});

const CreateSubscriptionSchema = SubscriptionSchema.omit({ id: true });

interface Subscription extends z.infer<typeof SubscriptionSchema> {}

export { SubscriptionSchema, CreateSubscriptionSchema, Subscription };
