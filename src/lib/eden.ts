import type { ElysiaRouter } from "#/api/elysia.ts";
import { edenFetch, treaty } from "@elysiajs/eden";

const baseUrl = process.env.DEMO_API_URL ?? `http://localhost:3000`;

export const edenClient = treaty<ElysiaRouter>(baseUrl);
export const edenFetchClient = edenFetch<ElysiaRouter>(baseUrl);
