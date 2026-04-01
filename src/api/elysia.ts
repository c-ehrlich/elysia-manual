import { Elysia } from "elysia";
import { fooRoute } from "./routes/foo";
import { indexRoute } from "./routes";

export const elysiaRouter = new Elysia({
  prefix: "/api",
})
  .get("/", indexRoute)
  .get("/foo", fooRoute);

export type ElysiaRouter = typeof elysiaRouter;
