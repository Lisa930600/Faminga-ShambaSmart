import { notFound } from "next/navigation";
import { CheckCircle2, MapPinned } from "lucide-react";
import { MapPanel } from "@/components/maps/map-panel";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { getFarmBundle } from "@/lib/mock-data";
import { validatePolygonClosed } from "@/lib/validators";

export default async function BoundaryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bundle = getFarmBundle(id);
  if (!bundle.farm || !bundle.boundary) notFound();
  const validation = validatePolygonClosed(bundle.boundary.geojson);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-normal">Boundary validation</h1>
        <p className="mt-2 text-muted-foreground">Digitize, inspect, and persist the farm polygon as PostGIS geometry.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>{bundle.farm.name}</CardTitle>
            <CardDescription>Current validated polygon and centroid.</CardDescription>
          </CardHeader>
          <CardContent>
            <MapPanel farms={[bundle.farm]} boundaries={[bundle.boundary]} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>GeoJSON payload</CardTitle>
            <CardDescription>Field teams can paste exported polygons before Supabase persistence is enabled.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <CheckCircle2 className="h-4 w-4" />
              <AlertTitle>{validation.valid ? "Boundary is valid" : "Boundary needs review"}</AlertTitle>
              <AlertDescription>
                {validation.valid
                  ? `Estimated area ${validation.areaHectares?.toFixed(1)} ha.`
                  : validation.reason}
              </AlertDescription>
            </Alert>
            <Textarea defaultValue={JSON.stringify(bundle.boundary.geojson, null, 2)} className="min-h-80 font-mono text-xs" />
            <Button disabled>
              <MapPinned className="h-4 w-4" />
              Save after Supabase setup
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
