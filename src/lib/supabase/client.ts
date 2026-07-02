"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getPublicSupabaseConfig } from "@/lib/config";

export function createSupabaseBrowserClient() {
  const config = getPublicSupabaseConfig();
  if (!config.url || !config.publishableKey) {
    throw new Error("Supabase browser client is not configured.");
  }
  return createBrowserClient(config.url, config.publishableKey);
}
