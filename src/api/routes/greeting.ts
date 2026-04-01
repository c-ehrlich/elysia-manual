import { Elysia, t } from "elysia";

export const greetingRoute = new Elysia({ prefix: "greeting" }).get(
  "/",
  ({ params }) => {
    return { greeting: `hello ${params.name}` };
  },
  {
    params: t.Object({ name: t.String() }),
    response: {
      200: t.Object({ greeting: t.String() }),
    },
  },
);
