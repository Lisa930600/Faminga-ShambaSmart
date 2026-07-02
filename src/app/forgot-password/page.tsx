"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getPublicSupabaseConfig } from "@/lib/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const configured = getPublicSupabaseConfig().configured;
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{ title: string; message: string; tone: "info" | "error" | "success" } | null>(
    configured
      ? null
      : {
          title: "Local demo mode",
          message: "Password recovery is ready for Supabase. Add environment variables to send recovery emails.",
          tone: "info",
        },
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured) {
      setNotice({
        title: "Recovery is not configured",
        message: "Add Supabase project credentials to enable reset-password emails.",
        tone: "error",
      });
      return;
    }

    setLoading(true);
    setNotice(null);
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);

    if (error) {
      setNotice({ title: "Could not send reset link", message: error.message, tone: "error" });
      return;
    }

    setNotice({
      title: "Check your email",
      message: "We sent a password reset link. Open it to create a new password.",
      tone: "success",
    });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 py-10 text-foreground">
      <Card className="w-full max-w-md shadow-[var(--landing-shadow)]">
        <CardHeader className="space-y-3">
          <Link href="/" className="inline-flex w-fit no-underline">
            <Image src="/images/faminga-shambasmart-logo.png" alt="Faminga ShambaSmart" width={220} height={92} className="h-14 w-auto" />
          </Link>
          <CardTitle className="text-2xl font-extrabold tracking-normal">Reset your password</CardTitle>
          <CardDescription>Enter your email and we will send a secure reset link.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            {notice ? (
              <Alert className={notice.tone === "error" ? "border-destructive/40" : notice.tone === "success" ? "border-primary/40" : ""}>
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

            <Button type="submit" className="h-11 w-full" disabled={!configured || loading}>
              {loading ? "Sending..." : "Send reset link"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm">
            <Link href="/login" className="inline-flex items-center gap-2 font-semibold text-primary no-underline hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to login
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
