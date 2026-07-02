import { notFound } from "next/navigation";
import { CloudSun, Satellite } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFarmBundle, satelliteImages } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default async function SatellitePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bundle = getFarmBundle(id);
  if (!bundle.farm) notFound();
  const imagery = satelliteImages.filter((image) => image.farmId === id);

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="accent">Copernicus-ready adapter</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal">Satellite intelligence</h1>
        <p className="mt-2 text-muted-foreground">Retrieve Sentinel-2-style imagery, flag clouds, and feed NDVI analysis.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
        <Card>
          <CardHeader>
            <CloudSun className="h-5 w-5 text-primary" />
            <CardTitle>Latest acquisition</CardTitle>
            <CardDescription>{bundle.farm.name}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-background p-4">
              <p className="text-sm text-muted-foreground">Cloud cover</p>
              <p className="font-mono text-4xl font-semibold">{bundle.satellite?.cloudCover ?? 0}%</p>
            </div>
            <Button disabled>
              <Satellite className="h-4 w-4" />
              Refresh live imagery after credentials
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Imagery catalog</CardTitle>
            <CardDescription>Local deterministic results until Copernicus credentials are configured.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Cloud cover</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {imagery.map((image) => (
                  <TableRow key={image.id}>
                    <TableCell>{formatDate(image.acquisitionDate)}</TableCell>
                    <TableCell>{image.source}</TableCell>
                    <TableCell>
                      <Badge variant={image.status === "cloud_flagged" ? "destructive" : "secondary"}>{image.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono">{image.cloudCover}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
