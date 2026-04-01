import { Elysia } from "elysia";
import { greetingRoute } from "./routes/greeting";
import { fromTypes, openapi } from "@elysiajs/openapi";
import { secretGreetingRoute } from "./routes/secret-greeting";

export const elysiaRouter = new Elysia({
  prefix: "/api",
})
  .use(
    openapi({
      references: fromTypes(""),
    }),
  )
  .use(greetingRoute)
  .use(secretGreetingRoute);

export type ElysiaRouter = typeof elysiaRouter;
