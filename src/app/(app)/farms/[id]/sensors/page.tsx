import { notFound } from "next/navigation";
import { BatteryCharging, RadioTower } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFarmBundle } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default async function SensorsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bundle = getFarmBundle(id);
  if (!bundle.farm) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="accent">IoT intelligence</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal">Sensor dashboard</h1>
        <p className="mt-2 text-muted-foreground">Field readings for moisture, pH, battery, and connectivity status.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {bundle.sensors.map((sensor) => (
          <Card key={sensor.id}>
            <CardHeader>
              <CardTitle>{sensor.name}</CardTitle>
              <CardDescription>{sensor.type}</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="rounded-md border bg-background p-3">
                <BatteryCharging className="h-4 w-4 text-primary" />
                <p className="mt-2 font-mono text-2xl font-semibold">{sensor.batteryPct}%</p>
                <p className="text-xs text-muted-foreground">Battery</p>
              </div>
              <div className="rounded-md border bg-background p-3">
                <RadioTower className="h-4 w-4 text-primary" />
                <p className="mt-2 font-mono text-2xl font-semibold">{sensor.connectivity}</p>
                <p className="text-xs text-muted-foreground">Connectivity</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Latest readings</CardTitle>
          <CardDescription>Sensor ingestion endpoint accepts authenticated device payloads.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Connectivity</TableHead>
                <TableHead>Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bundle.readings.map((reading) => (
                <TableRow key={reading.id}>
                  <TableCell>{reading.readingType.replaceAll("_", " ")}</TableCell>
                  <TableCell className="font-mono">
                    {reading.value} {reading.unit}
                  </TableCell>
                  <TableCell>
                    <Badge variant={reading.connectivity === "online" ? "secondary" : "destructive"}>{reading.connectivity}</Badge>
                  </TableCell>
                  <TableCell>{formatDate(reading.timestamp)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
