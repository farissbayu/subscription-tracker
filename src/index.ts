import { Scalar } from "@scalar/hono-api-reference";
import { OpenAPIHono } from "@hono/zod-openapi";
import { subscriptionRoutes } from "./routes/subscription";

const app = new OpenAPIHono();

app.get("/", (c) => {
    return c.json({ message: "Hello from Hono!" });
});

app.route("/", subscriptionRoutes);

app.doc("/doc", {
    openapi: "3.0.0",
    info: {
        version: "1.0.0",
        title: "Subscription Tracker API",
    },
});

app.get("/scalar", Scalar({ url: "/doc" }));

export default app;
