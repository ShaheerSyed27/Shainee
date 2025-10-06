import { createServerClient } from "@supabase/ssr";
import type { CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

import { clientEnv } from "@/lib/env/client";
import type { Database } from "@/lib/supabase/types";

type CookieStore = ReturnType<typeof cookies>;

const createCookieAdapter = (cookieStore: CookieStore) => ({
  get(name: string) {
    return cookieStore.get(name)?.value;
  },
  getAll() {
    return cookieStore.getAll().map((cookie) => ({ name: cookie.name, value: cookie.value }));
  },
  set(name: string, value: string, options: CookieOptions = {}) {
    try {
      cookieStore.set({ name, value, ...options });
    } catch (error) {
      if (process.env.NODE_ENV !== "production") {
        console.warn("Failed to set auth cookie", error);
      }
    }
  },
  remove(name: string, options: CookieOptions = {}) {
    try {
      cookieStore.delete({ name, ...options });
    } catch (error) {
      if (process.env.NODE_ENV !== "production") {
        console.warn("Failed to remove auth cookie", error);
      }
    }
  },
});

export const getSupabaseServerClient = () => {
  const cookieStore = cookies();

  return createServerClient<Database>(
    clientEnv.NEXT_PUBLIC_SUPABASE_URL,
    clientEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: createCookieAdapter(cookieStore),
    },
  );
};
