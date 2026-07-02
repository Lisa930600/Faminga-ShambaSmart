import Link from "next/link";
import { notFound } from "next/navigation";
import { Activity, Brain, FileText, MapPinned, Radar, Satellite } from "lucide-react";
import { FarmStatusBadge } from "@/components/farm/farm-status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getFarmBundle } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default async function FarmDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bundle = getFarmBundle(id);
  if (!bundle.farm) notFound();
  const { farm, ndvi, recommendations } = bundle;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <FarmStatusBadge status={farm.status} />
          <h1 className="mt-3 text-3xl font-semibold tracking-normal">{farm.name}</h1>
          <p className="mt-2 text-muted-foreground">
            {farm.crop} in {farm.locationText}. Planted {formatDate(farm.plantingDate)}.
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href={`/farms/${farm.id}/boundary`} className="no-underline">
            Draw boundary
          </Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Area", `${farm.areaHectares.toFixed(1)} ha`],
          ["Health score", `${farm.latestHealthScore}%`],
          ["Mean NDVI", ndvi?.mean.toFixed(2) ?? "Pending"],
          ["Water risk", farm.waterRisk],
        ].map(([label, value]) => (
          <Card key={label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">{label}</CardTitle>
            </CardHeader>
            <CardContent className="font-mono text-2xl font-semibold">{value}</CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[
          [MapPinned, "Map viewer", "Visualize farm boundaries and field context.", `/farms/${farm.id}/map`],
          [Satellite, "Satellite imagery", "Retrieve and review cloud-filtered imagery.", `/farms/${farm.id}/satellite`],
          [Activity, "NDVI analytics", "Inspect vegetation health zones and trends.", `/farms/${farm.id}/ndvi`],
          [Radar, "Sensors", "Monitor soil moisture, pH, NPK, and connectivity.", `/farms/${farm.id}/sensors`],
          [Brain, "AI recommendations", "Review explainable irrigation and crop actions.", `/farms/${farm.id}/recommendations`],
          [FileText, "Reports", "Export a farm brief for field teams or partners.", "/reports"],
        ].map(([Icon, title, description, href]) => (
          <Link key={title as string} href={href as string} className="no-underline">
            <Card className="h-full transition-colors hover:bg-secondary">
              <CardHeader>
                <Icon className="h-5 w-5 text-primary" />
                <CardTitle>{title as string}</CardTitle>
                <CardDescription>{description as string}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Current recommendation</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{recommendations[0]?.explanation}</p>
          <p className="mt-3 font-medium">{recommendations[0]?.suggestedAction}</p>
        </CardContent>
      </Card>
    </div>
  );
}
