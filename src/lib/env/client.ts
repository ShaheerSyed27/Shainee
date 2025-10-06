import { z } from "zod";
import type { ZodIssue } from "zod";

const maybe = (value: string | undefined) => (value && value.length > 0 ? value : undefined);

const clientEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  NEXT_PUBLIC_SENTRY_DSN: z.string().url().optional(),
});

type ClientEnv = z.infer<typeof clientEnvSchema>;

const parseResult = clientEnvSchema.safeParse({
  NEXT_PUBLIC_APP_URL: maybe(process.env["NEXT_PUBLIC_APP_URL"]),
  NEXT_PUBLIC_SUPABASE_URL: maybe(process.env["NEXT_PUBLIC_SUPABASE_URL"]),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: maybe(process.env["NEXT_PUBLIC_SUPABASE_ANON_KEY"]),
  NEXT_PUBLIC_SENTRY_DSN: maybe(process.env["NEXT_PUBLIC_SENTRY_DSN"]),
});

const formatIssues = (issues: ZodIssue[]) =>
  issues.map((issue) => `${issue.path.join(".") || "root"}: ${issue.message}`).join("\n");

if (!parseResult.success) {
  throw new Error(
    `Invalid client environment variables:\n${formatIssues(parseResult.error.issues)}`,
  );
}

export const clientEnv: ClientEnv = Object.freeze(parseResult.data);
export type { ClientEnv };
export { clientEnvSchema };
