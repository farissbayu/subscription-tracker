import type { Subscription } from "../schema";

const subscriptions: Subscription[] = [
    {
        id: 1,
        name: "Opencode Go",
        price: 190000,
        cycle: "monthly",
        nextDueDate: "2026-12-19",
        payment: "Credit Card",
        category: "work",
        status: "active",
    },
    {
        id: 2,
        name: "Apple Music",
        price: 59000,
        cycle: "monthly",
        nextDueDate: "2026-12-19",
        payment: "E Wallet - Gopay",
        category: "entertainment",
        status: "active",
    },
];

function list(): Subscription[] {
    return subscriptions;
}

function create(body: Omit<Subscription, "id">): Subscription {
    // ponytail: in-memory store, ganti DB (Drizzle dkk) saat butuh persist
    const sub: Subscription = {
        id: Math.max(0, ...subscriptions.map((s) => s.id)) + 1,
        ...body,
    };
    subscriptions.push(sub);
    return sub;
}

export { list, create };
