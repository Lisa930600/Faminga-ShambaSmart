import { notFound } from "next/navigation";
import { MapPanel } from "@/components/maps/map-panel";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getFarmBundle } from "@/lib/mock-data";

export default async function FarmMapPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bundle = getFarmBundle(id);
  if (!bundle.farm || !bundle.boundary) notFound();
  return (
    <div className="space-y-6">
      <div>
        <Badge variant="accent">Map-first intelligence</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal">Map viewer</h1>
        <p className="mt-2 text-muted-foreground">View boundaries, sensor positions, and spatial context.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{bundle.farm.name}</CardTitle>
          <CardDescription>{bundle.boundary.areaHectares.toFixed(1)} hectares under validated spatial management.</CardDescription>
        </CardHeader>
        <CardContent>
          <MapPanel farms={[bundle.farm]} boundaries={[bundle.boundary]} sensors={bundle.sensors} />
        </CardContent>
      </Card>
    </div>
  );
}
