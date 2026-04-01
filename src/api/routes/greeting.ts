import { Elysia, t } from "elysia";
import { record } from "@elysiajs/opentelemetry";

export const greetingRoute = new Elysia({ prefix: "greeting" }).get(
  "/",
  async ({ query }) => {
    await record("test.wait", async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
    });
    return { greeting: `hello ${query.name}` };
  },
  {
    query: t.Object({ name: t.String() }),
    response: {
      200: t.Object({ greeting: t.String() }),
    },
  },
);
