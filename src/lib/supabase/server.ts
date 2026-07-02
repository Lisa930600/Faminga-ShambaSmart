import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { getPublicSupabaseConfig } from "@/lib/config";

export async function createSupabaseServerClient() {
  const config = getPublicSupabaseConfig();
  if (!config.url || !config.publishableKey) {
    throw new Error("Supabase server client is not configured.");
  }

  const cookieStore = await cookies();
  return createServerClient(config.url, config.publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server Components cannot always set cookies; route handlers handle refresh writes.
        }
      },
    },
  });
}
