"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, ShieldCheck } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getPublicSupabaseConfig } from "@/lib/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const configured = getPublicSupabaseConfig().configured;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{ title: string; message: string; tone: "info" | "error" } | null>(
    configured
      ? null
      : {
          title: "Local demo mode",
          message: "Supabase is not configured locally. Open the demo workspace or add environment variables to enable login.",
          tone: "info",
        },
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured) {
      setNotice({
        title: "Login is not configured",
        message: "Add Supabase project credentials to enable secure account login.",
        tone: "error",
      });
      return;
    }

    setLoading(true);
    setNotice(null);
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      setNotice({ title: "Login failed", message: error.message, tone: "error" });
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main className="grid min-h-screen bg-background text-foreground lg:grid-cols-[0.92fr_1.08fr]">
      <section className="relative hidden overflow-hidden lg:block">
        <Image src="/images/shambasmart-hero.png" alt="" fill priority className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent" />
        <div className="absolute bottom-10 left-10 max-w-md text-primary-foreground">
          <Image src="/images/faminga-shambasmart-logo.png" alt="Faminga ShambaSmart" width={260} height={108} className="h-16 w-auto rounded-lg bg-white p-2" />
          <p className="mt-6 text-lg font-semibold">Farm Maps. Better Decisions.</p>
          <p className="mt-3 text-sm leading-6 text-primary-foreground/80">
            Secure access to farm boundaries, satellite intelligence, IoT readings, recommendations, and reports.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-10 sm:px-8">
        <Card className="w-full max-w-md shadow-[var(--landing-shadow)]">
          <CardHeader className="space-y-3">
            <Link href="/" className="inline-flex w-fit no-underline lg:hidden">
              <Image src="/images/faminga-shambasmart-logo.png" alt="Faminga ShambaSmart" width={220} height={92} className="h-14 w-auto" />
            </Link>
            <CardTitle className="text-2xl font-extrabold tracking-normal">Ingia kwenye ShambaSmart</CardTitle>
            <CardDescription>Endelea kwenye dashibodi yako ya ramani, NDVI, vihisi na mapendekezo.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4">
              {notice ? (
                <Alert className={notice.tone === "error" ? "border-destructive/40" : ""}>
                  <AlertTitle>{notice.title}</AlertTitle>
                  <AlertDescription>{notice.message}</AlertDescription>
                </Alert>
              ) : null}

              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="pl-9" placeholder="farmer@example.com" required />
                </div>
              </div>

              <div className="grid gap-2">
                <div className="flex items-center justify-between gap-4">
                  <Label htmlFor="password">Password</Label>
                  <Link href="/forgot-password" className="text-sm font-semibold text-primary no-underline hover:underline">
                    Umesahau password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="pl-9" required />
                </div>
              </div>

              <Button type="submit" className="h-11 w-full" disabled={!configured || loading}>
                {loading ? "Inaingia..." : "Ingia"} <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="h-11 w-full" asChild>
                <Link href="/dashboard" className="no-underline">Open demo workspace</Link>
              </Button>
            </form>

            <div className="mt-6 flex items-center gap-2 rounded-lg bg-secondary p-3 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
              <span>Data yako inalindwa na sera za ufikiaji wa Supabase na RLS.</span>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Huna akaunti?{" "}
              <Link href="/register" className="font-semibold text-primary no-underline hover:underline">
                Jisajili Bure
              </Link>
            </p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
