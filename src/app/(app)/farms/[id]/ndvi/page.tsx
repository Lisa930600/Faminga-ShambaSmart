import { notFound } from "next/navigation";
import { Activity, Leaf } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getFarmBundle } from "@/lib/mock-data";

export default async function NdviPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bundle = getFarmBundle(id);
  if (!bundle.farm || !bundle.ndvi) notFound();
  const ndvi = bundle.ndvi;

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="accent">Vegetation health</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal">NDVI analytics</h1>
        <p className="mt-2 text-muted-foreground">Classify healthy, moderate, and stressed field zones.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Mean", ndvi.mean.toFixed(2)],
          ["Minimum", ndvi.min.toFixed(2)],
          ["Maximum", ndvi.max.toFixed(2)],
          ["Stressed area", `${ndvi.stressedAreaPct}%`],
        ].map(([label, value]) => (
          <Card key={label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">{label}</CardTitle>
            </CardHeader>
            <CardContent className="font-mono text-2xl font-semibold">{value}</CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <Leaf className="h-5 w-5 text-primary" />
          <CardTitle>Classified NDVI layer</CardTitle>
          <CardDescription>Mock raster layer representing the management-zone output.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid min-h-96 grid-cols-6 gap-2 rounded-lg border bg-background p-3">
            {Array.from({ length: 72 }, (_, index) => {
              const stressed = index % 11 === 0 || index % 17 === 0;
              const moderate = index % 5 === 0;
              return (
                <div
                  key={index}
                  className={
                    stressed
                      ? "rounded-sm bg-destructive/80"
                      : moderate
                        ? "rounded-sm bg-accent/80"
                        : "rounded-sm bg-primary/80"
                  }
                />
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-primary" /> Healthy</span>
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-accent" /> Moderate</span>
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-destructive" /> Stressed</span>
          </div>
          <Button className="mt-4" disabled>
            <Activity className="h-4 w-4" />
            Regenerate after Copernicus setup
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
