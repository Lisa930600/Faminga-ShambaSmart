import Link from "next/link";
import { Activity, Droplets, FileText, Leaf, MapPinned, Users } from "lucide-react";
import { HealthChart } from "@/components/charts/health-chart";
import { MapPanel } from "@/components/maps/map-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { boundaries, farms, notifications, recommendations } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export default function DashboardPage() {
  const mappedArea = farms.reduce((sum, farm) => sum + farm.areaHectares, 0);
  const attentionCount = farms.filter((farm) => farm.status === "attention").length;
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Badge variant="accent">2026 mandate workspace</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal">Operational command dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Monitor the field intelligence needed to move from 7,800+ pilot farmers toward 10,000 active users.
          </p>
        </div>
        <Button asChild>
          <Link href="/farms/new" className="no-underline">
            Add farm
          </Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          [Users, "Mapped farms", farms.length.toString(), "Owner and shared farm records"],
          [MapPinned, "Mapped hectares", formatNumber(mappedArea), "Validated boundary coverage"],
          [Leaf, "Avg. NDVI", formatNumber(farms.reduce((s, f) => s + f.latestNdvi, 0) / farms.length, 2), "Vegetation vigor"],
          [Droplets, "Attention fields", attentionCount.toString(), "Water or crop-health risk"],
        ].map(([Icon, label, value, note]) => (
          <Card key={label as string}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{label as string}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="font-mono text-2xl font-semibold">{value as string}</div>
              <p className="text-xs text-muted-foreground">{note as string}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card>
          <CardHeader>
            <CardTitle>Farm intelligence map</CardTitle>
            <CardDescription>Boundaries, active farms, and management zones remain map-first.</CardDescription>
          </CardHeader>
          <CardContent>
            <MapPanel farms={farms} boundaries={boundaries} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Health trajectory</CardTitle>
            <CardDescription>Health score and NDVI by crop portfolio.</CardDescription>
          </CardHeader>
          <CardContent>
            <HealthChart farms={farms} />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Priority recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recommendations.map((recommendation) => (
              <Link
                href={`/farms/${recommendation.farmId}/recommendations`}
                key={recommendation.id}
                className="block rounded-md border bg-background p-3 no-underline hover:bg-secondary"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">{recommendation.suggestedAction}</p>
                  <Badge variant={recommendation.priority === "high" ? "destructive" : "accent"}>{recommendation.priority}</Badge>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{recommendation.explanation}</p>
              </Link>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>System notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.map((notification) => (
              <div key={notification.id} className="flex gap-3 rounded-md border bg-background p-3">
                <Activity className="mt-0.5 h-4 w-4 text-primary" />
                <div>
                  <p className="text-sm font-medium">{notification.title}</p>
                  <p className="text-xs text-muted-foreground">{notification.body}</p>
                </div>
              </div>
            ))}
            <Button variant="outline" asChild>
              <Link href="/reports" className="inline-flex items-center gap-2 no-underline">
                <FileText className="h-4 w-4" />
                View reports
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
