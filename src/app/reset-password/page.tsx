"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getPublicSupabaseConfig } from "@/lib/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const configured = getPublicSupabaseConfig().configured;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{ title: string; message: string; tone: "info" | "error" | "success" } | null>(
    configured
      ? null
      : {
          title: "Local demo mode",
          message: "Password update is ready for Supabase recovery sessions.",
          tone: "info",
        },
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 8) {
      setNotice({ title: "Password is too short", message: "Use at least 8 characters.", tone: "error" });
      return;
    }
    if (password !== confirmPassword) {
      setNotice({ title: "Passwords do not match", message: "Confirm the same password before saving.", tone: "error" });
      return;
    }
    if (!configured) {
      setNotice({
        title: "Reset is not configured",
        message: "Add Supabase project credentials to update passwords securely.",
        tone: "error",
      });
      return;
    }

    setLoading(true);
    setNotice(null);
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      setNotice({ title: "Could not update password", message: error.message, tone: "error" });
      return;
    }

    setNotice({
      title: "Password updated",
      message: "You can now log in with your new password.",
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
          <CardTitle className="text-2xl font-extrabold tracking-normal">Create a new password</CardTitle>
          <CardDescription>Use the secure recovery link from your email, then save a new password.</CardDescription>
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
              <Label htmlFor="password">New password</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="pl-9" minLength={8} required />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <div className="relative">
                <CheckCircle2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="confirmPassword" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="pl-9" minLength={8} required />
              </div>
            </div>

            <Button type="submit" className="h-11 w-full" disabled={!configured || loading}>
              {loading ? "Saving..." : "Save new password"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Remembered it?{" "}
            <Link href="/login" className="font-semibold text-primary no-underline hover:underline">
              Back to login
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
