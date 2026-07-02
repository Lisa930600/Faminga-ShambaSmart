import { Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requireProfile } from "@/lib/auth";

export default async function SettingsPage() {
  const profile = await requireProfile();
  return (
    <div className="space-y-6">
      <div>
        <Badge variant="accent">User profile</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal">Settings</h1>
        <p className="mt-2 text-muted-foreground">Account, language, theme, units, and notification defaults.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <Settings className="h-5 w-5 text-primary" />
            <CardTitle>Profile</CardTitle>
            <CardDescription>Demo profile shown until Supabase Auth is configured.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" defaultValue={profile.fullName} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" defaultValue={profile.email} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Input id="role" defaultValue={profile.role.replaceAll("_", " ")} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Application preferences</CardTitle>
            <CardDescription>Defaults aligned to farmer accessibility and field visibility.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
              <Input id="language" defaultValue="English, Kinyarwanda-ready" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="units">Units</Label>
              <Input id="units" defaultValue="Hectares, Celsius, RWF/USD" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="theme">Theme</Label>
              <Input id="theme" defaultValue="High-contrast dark field mode" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
