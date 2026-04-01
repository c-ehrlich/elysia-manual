import { Elysia } from "elysia";
import { greetingRoute } from "./routes/greeting";
import { fromTypes, openapi } from "@elysiajs/openapi";
import { opentelemetry } from "@elysiajs/opentelemetry";
import { secretGreetingRoute } from "./routes/secret-greeting";
import { BatchSpanProcessor } from "@opentelemetry/sdk-trace-node";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-proto";

export const elysiaRouter = new Elysia({
  prefix: "/api",
})
  .use(
    opentelemetry({
      spanProcessors: [
        new BatchSpanProcessor(
          new OTLPTraceExporter({
            url: "https://api.dev.axiomtestlabs.co/v1/traces",
            headers: {
              Authorization: `Bearer ${process.env.AXIOM_API_TOKEN}`,
              "X-Axiom-Dataset": "cje-traces-dev",
            },
          }),
        ),
      ],
    }),
  )
  .use(
    openapi({
      references: fromTypes("src/api/elysia.ts"),
    }),
  )
  .use(greetingRoute)
  .use(secretGreetingRoute);

export type ElysiaRouter = typeof elysiaRouter;
