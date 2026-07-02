import { redirect } from "next/navigation";
import { getPublicSupabaseConfig, isProductionRuntime } from "@/lib/config";
import { demoProfile } from "@/lib/mock-data";
import type { Profile, UserRole } from "@/lib/types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getCurrentProfile(): Promise<Profile | null> {
  const config = getPublicSupabaseConfig();
  if (!config.configured) {
    if (isProductionRuntime()) return null;
    return demoProfile;
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase.from("profiles").select("id, full_name, email, role, country").eq("id", user.id).maybeSingle();
  if (!data) {
    return {
      id: user.id,
      fullName: user.email ?? "Faminga user",
      email: user.email ?? "",
      role: "farmer",
      country: "Rwanda",
    };
  }

  return {
    id: data.id,
    fullName: data.full_name,
    email: data.email,
    role: data.role as UserRole,
    country: data.country,
  };
}

export async function requireProfile() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  return profile;
}

export function canAccessAdmin(role: UserRole) {
  return role === "admin" || role === "organization_admin";
}
