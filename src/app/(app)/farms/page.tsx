import Link from "next/link";
import { MapPinned, Plus } from "lucide-react";
import { FarmStatusBadge } from "@/components/farm/farm-status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { farms } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default function FarmsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Badge variant="accent">Farm management</Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-normal">My farms</h1>
          <p className="mt-2 text-muted-foreground">Create, inspect, map, and share farm records from a single table.</p>
        </div>
        <Button asChild>
          <Link href="/farms/new" className="inline-flex items-center gap-2 no-underline">
            <Plus className="h-4 w-4" />
            Create farm
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Farm portfolio</CardTitle>
          <CardDescription>Boundary and intelligence workflows start from a registered farm.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Farm</TableHead>
                <TableHead>Crop</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Planting date</TableHead>
                <TableHead className="text-right">Area</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {farms.map((farm) => (
                <TableRow key={farm.id}>
                  <TableCell>
                    <Link href={`/farms/${farm.id}`} className="font-medium no-underline hover:underline">
                      {farm.name}
                    </Link>
                  </TableCell>
                  <TableCell>{farm.crop}</TableCell>
                  <TableCell>{farm.locationText}</TableCell>
                  <TableCell>
                    <FarmStatusBadge status={farm.status} />
                  </TableCell>
                  <TableCell>{formatDate(farm.plantingDate)}</TableCell>
                  <TableCell className="text-right font-mono">{farm.areaHectares.toFixed(1)} ha</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Button variant="outline" asChild>
        <Link href="/farms/kigali-maize-01/map" className="inline-flex items-center gap-2 no-underline">
          <MapPinned className="h-4 w-4" />
          Open map viewer
        </Link>
      </Button>
    </div>
  );
}
