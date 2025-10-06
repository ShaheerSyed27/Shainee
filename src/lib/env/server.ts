import { z } from "zod";
import type { ZodIssue } from "zod";

import { clientEnv, clientEnvSchema } from "@/lib/env/client";

const maybe = (value: string | undefined) => (value && value.length > 0 ? value : undefined);

const serverEnvSchema = clientEnvSchema.extend({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  DATABASE_URL: z
    .string()
    .min(1)
    .refine((val: string) => /^postgres(ql)?:\/\//.test(val), {
      message: "DATABASE_URL must be a valid PostgreSQL connection string",
    }),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  SUPABASE_JWT_SECRET: z.string().min(1).optional(),
  VAPID_PUBLIC_KEY: z.string().min(1).optional(),
  VAPID_PRIVATE_KEY: z.string().min(1).optional(),
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),
  SENTRY_DSN: z.string().min(1).optional(),
  POSTHOG_API_KEY: z.string().min(1).optional(),
  POSTHOG_HOST: z.string().url().default("https://us.posthog.com"),
  POSTMARK_API_TOKEN: z.string().min(1).optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
});

type ServerEnv = z.infer<typeof serverEnvSchema>;

const formatIssues = (issues: ZodIssue[]) =>
  issues.map((issue) => `${issue.path.join(".") || "root"}: ${issue.message}`).join("\n");

const parseResult = (() => {
  if (typeof window !== "undefined") {
    throw new Error("Attempted to access server environment on the client");
  }

  return serverEnvSchema.safeParse({
    ...clientEnv,
    NODE_ENV: maybe(process.env["NODE_ENV"]),
    DATABASE_URL: maybe(process.env["DATABASE_URL"]),
    SUPABASE_SERVICE_ROLE_KEY: maybe(process.env["SUPABASE_SERVICE_ROLE_KEY"]),
    SUPABASE_JWT_SECRET: maybe(process.env["SUPABASE_JWT_SECRET"]),
    VAPID_PUBLIC_KEY: maybe(process.env["VAPID_PUBLIC_KEY"]),
    VAPID_PRIVATE_KEY: maybe(process.env["VAPID_PRIVATE_KEY"]),
    UPSTASH_REDIS_REST_URL: maybe(process.env["UPSTASH_REDIS_REST_URL"]),
    UPSTASH_REDIS_REST_TOKEN: maybe(process.env["UPSTASH_REDIS_REST_TOKEN"]),
    SENTRY_DSN: maybe(process.env["SENTRY_DSN"]),
    POSTHOG_API_KEY: maybe(process.env["POSTHOG_API_KEY"]),
    POSTHOG_HOST: maybe(process.env["POSTHOG_HOST"]),
    POSTMARK_API_TOKEN: maybe(process.env["POSTMARK_API_TOKEN"]),
    RESEND_API_KEY: maybe(process.env["RESEND_API_KEY"]),
  });
})();

if (!parseResult.success) {
  throw new Error(
    `Invalid server environment variables:\n${formatIssues(parseResult.error.issues)}`,
  );
}

export const serverEnv: ServerEnv = Object.freeze(parseResult.data);
export const isDevelopment = serverEnv.NODE_ENV === "development";
export const isProduction = serverEnv.NODE_ENV === "production";
export const isTest = serverEnv.NODE_ENV === "test";

export type { ServerEnv };
export { serverEnvSchema };
