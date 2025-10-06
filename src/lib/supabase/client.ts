"use client";

import { createBrowserClient } from "@supabase/ssr";

import { clientEnv } from "@/lib/env/client";
import type { Database } from "@/lib/supabase/types";

const instantiateClient = () =>
  createBrowserClient<Database>(
    clientEnv.NEXT_PUBLIC_SUPABASE_URL,
    clientEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

let browserClient: ReturnType<typeof instantiateClient> | undefined;

export const getSupabaseBrowserClient = () => {
  if (!browserClient) {
    browserClient = instantiateClient();
  }

  return browserClient;
};
