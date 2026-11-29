// Generic JSON file helpers (Bun) — read + write dengan pretty-print konsisten.

async function readJson<T>(path: string): Promise<unknown> {
    return Bun.file(path).json();
}

async function writeJson(path: string, data: unknown): Promise<void> {
    await Bun.write(path, JSON.stringify(data, null, 4) + "\n");
}

export { readJson, writeJson };
