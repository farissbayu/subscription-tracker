import { SubscriptionSchema, type Subscription } from "../schema";
import { readJson, writeJson } from "../lib/json";

const DATA_FILE = import.meta.dir + "/../data/subscriptions.json";

async function list(): Promise<Subscription[]> {
    const raw: unknown = await readJson(DATA_FILE);
    if (!Array.isArray(raw)) return [];
    return raw.map((s) => SubscriptionSchema.parse(s));
}

async function create(body: Omit<Subscription, "id">): Promise<Subscription> {
    const subs = await list();
    const sub: Subscription = {
        id: Math.max(0, ...subs.map((s) => s.id)) + 1,
        ...body,
    };
    await writeJson(DATA_FILE, [...subs, sub]);
    return sub;
}

async function update(
    body: Omit<Subscription, "id">,
    id: number,
): Promise<Subscription> {
    const subs = await list();
    const indexSubToEdit = subs.findIndex((sub) => sub.id === id);
    subs[indexSubToEdit] = {
        id: id,
        ...body,
    };
    const sub = subs[indexSubToEdit];
    await writeJson(DATA_FILE, subs);
    return sub;
}

export { list, create, update };
