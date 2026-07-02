import Link from "next/link";
import { BarChart3, Bell, Map, Radar, Satellite, Settings, Sprout } from "lucide-react";
import type { Profile } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/farms", label: "Farms", icon: Sprout },
  { href: "/farms/kigali-maize-01/map", label: "Maps", icon: Map },
  { href: "/farms/kigali-maize-01/satellite", label: "Satellite", icon: Satellite },
  { href: "/farms/kigali-maize-01/sensors", label: "Sensors", icon: Radar },
  { href: "/notifications", label: "Alerts", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ profile, children }: { profile: Profile; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card/80 px-4 py-5 backdrop-blur lg:block">
        <Link href="/dashboard" className="flex items-center gap-3 no-underline">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold">Faminga ShambaSmart</p>
            <p className="text-xs text-muted-foreground">Farm Maps. Better Decisions.</p>
          </div>
        </Link>
        <Separator className="my-5" />
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground no-underline hover:bg-secondary hover:text-foreground"
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-5 left-4 right-4 rounded-lg border bg-background p-3">
          <p className="truncate text-sm font-medium">{profile.fullName}</p>
          <p className="truncate text-xs text-muted-foreground">{profile.email}</p>
          <Badge className="mt-3" variant="accent">
            {profile.role.replaceAll("_", " ")}
          </Badge>
        </div>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b bg-background/90 px-4 py-3 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="font-semibold no-underline">
              ShambaSmart
            </Link>
            <Badge variant="outline">{profile.role.replaceAll("_", " ")}</Badge>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
