import { Elysia } from "elysia";
import z from "zod";

export const greetingRoute = new Elysia({ prefix: "greeting" }).get(
  "/",
  async ({ query }) => {
    return { greeting: `hello ${query.name}` };
  },
  {
    query: z.object({ name: z.string().describe("The person to be greeted") }),
    response: {
      200: z.object({ greeting: z.string().describe("The greeting") }),
    },
  },
);
