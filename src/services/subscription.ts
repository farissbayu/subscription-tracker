import { SubscriptionSchema, type Subscription } from "../schema";
import seed from "../data/subscriptions.json";

// ponytail: seed dari JSON, masih in-memory — POST gak nulis balik ke file
const subscriptions: Subscription[] = seed.map((s) => SubscriptionSchema.parse(s));

function list(): Subscription[] {
    return subscriptions;
}

function create(body: Omit<Subscription, "id">): Subscription {
    const sub: Subscription = {
        id: Math.max(0, ...subscriptions.map((s) => s.id)) + 1,
        ...body,
    };
    subscriptions.push(sub);
    return sub;
}

export { list, create };
