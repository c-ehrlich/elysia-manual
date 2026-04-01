import { Elysia, t } from "elysia";

export const secretGreetingRoute = new Elysia({
  prefix: "secret-greeting",
}).get(
  "/",
  ({ params }) => {
    return { greeting: `hello ${params.name}` };
  },
  {
    params: t.Object({ name: t.String() }),
    response: {
      200: t.Object({ greeting: t.String() }),
    },
    detail: { hide: true },
  },
);
