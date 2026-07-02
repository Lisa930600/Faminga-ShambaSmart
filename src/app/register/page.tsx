"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, Mail, UserRound } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getPublicSupabaseConfig } from "@/lib/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const roles = [
  ["farmer", "Farmer"],
  ["agronomist", "Agronomist"],
  ["farm_manager", "Farm manager"],
  ["organization_admin", "Organization admin"],
  ["admin", "Admin"],
];

export default function RegisterPage() {
  const configured = getPublicSupabaseConfig().configured;
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("farmer");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{ title: string; message: string; tone: "info" | "error" | "success" } | null>(
    configured
      ? null
      : {
          title: "Local demo mode",
          message: "Registration is ready for Supabase. Add environment variables to create live users.",
          tone: "info",
        },
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured) {
      setNotice({
        title: "Registration is not configured",
        message: "Add Supabase URL and publishable key to enable secure account creation.",
        tone: "error",
      });
      return;
    }

    setLoading(true);
    setNotice(null);
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, role },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setLoading(false);

    if (error) {
      setNotice({ title: "Registration failed", message: error.message, tone: "error" });
      return;
    }

    setNotice({
      title: "Check your email",
      message: "We sent a confirmation link. After confirmation you can access your ShambaSmart workspace.",
      tone: "success",
    });
  }

  return (
    <main className="grid min-h-screen bg-background text-foreground lg:grid-cols-[1.02fr_0.98fr]">
      <section className="flex items-center justify-center px-5 py-10 sm:px-8">
        <Card className="w-full max-w-xl shadow-[var(--landing-shadow)]">
          <CardHeader className="space-y-3">
            <Link href="/" className="inline-flex w-fit no-underline">
              <Image src="/images/faminga-shambasmart-logo.png" alt="Faminga ShambaSmart" width={220} height={92} className="h-14 w-auto" />
            </Link>
            <CardTitle className="text-2xl font-extrabold tracking-normal">Jisajili Bure</CardTitle>
            <CardDescription>Unda akaunti ya ShambaSmart kwa ramani za shamba, NDVI, IoT na mapendekezo ya AI.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4">
              {notice ? (
                <Alert className={notice.tone === "error" ? "border-destructive/40" : notice.tone === "success" ? "border-primary/40" : ""}>
                  <AlertTitle>{notice.title}</AlertTitle>
                  <AlertDescription>{notice.message}</AlertDescription>
                </Alert>
              ) : null}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="fullName">Full name</Label>
                  <div className="relative">
                    <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="fullName" value={fullName} onChange={(event) => setFullName(event.target.value)} className="pl-9" placeholder="Grace Wanjiku" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role">Role</Label>
                  <select
                    id="role"
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                    className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {roles.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="pl-9" placeholder="farmer@example.com" required />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="pl-9" minLength={8} required />
                </div>
                <p className="text-xs text-muted-foreground">Use at least 8 characters.</p>
              </div>

              <Button type="submit" className="h-11 w-full" disabled={!configured || loading}>
                {loading ? "Inatengeneza akaunti..." : "Create account"} <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="h-11 w-full" asChild>
                <Link href="/dashboard" className="no-underline">Open demo workspace</Link>
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Tayari una akaunti?{" "}
              <Link href="/login" className="font-semibold text-primary no-underline hover:underline">
                Ingia
              </Link>
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="relative hidden overflow-hidden lg:block">
        <Image src="/images/persona-cooperative.png" alt="" fill priority className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-l from-primary/92 via-primary/62 to-transparent" />
        <div className="absolute bottom-10 right-10 max-w-sm text-right text-primary-foreground">
          <p className="text-3xl font-extrabold tracking-normal">10,000 farmers by 2026.</p>
          <p className="mt-3 text-sm leading-6 text-primary-foreground/80">
            Build fiscal maturity from day one with data-backed fields, recommendations, reports, and user roles.
          </p>
        </div>
      </section>
    </main>
  );
}
