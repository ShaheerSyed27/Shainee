import { createClient } from "@supabase/supabase-js";

import { clientEnv } from "@/lib/env/client";
import { serverEnv } from "@/lib/env/server";
import type { Database } from "@/lib/supabase/types";

const instantiateServiceClient = () =>
  createClient<Database>(clientEnv.NEXT_PUBLIC_SUPABASE_URL, serverEnv.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

let serviceClient: ReturnType<typeof instantiateServiceClient> | undefined;

export const getSupabaseServiceRoleClient = () => {
  if (!serverEnv.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is not configured");
  }

  if (!serviceClient) {
    serviceClient = instantiateServiceClient();
  }

  return serviceClient;
};
