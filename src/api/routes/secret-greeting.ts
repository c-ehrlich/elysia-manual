import { Elysia, t } from "elysia";

export const secretGreetingRoute = new Elysia({
  prefix: "secret-greeting",
}).get(
  "/",
  ({ query }) => {
    return { greeting: `hello ${query.name}` };
  },
  {
    query: t.Object({ name: t.String() }),
    response: {
      200: t.Object({ greeting: t.String() }),
    },
    detail: { hide: true },
  },
);
