import { Elysia } from "elysia";
import { greetingRoute } from "./routes/greeting";
import { openapi } from "@elysiajs/openapi";

export const elysiaRouter = new Elysia({
  prefix: "/api",
})
  .use(openapi())
  .use(greetingRoute);

export type ElysiaRouter = typeof elysiaRouter;
