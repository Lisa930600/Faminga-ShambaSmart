"use client";

import dynamic from "next/dynamic";
import type { Boundary, Farm, Sensor } from "@/lib/types";

const MapClient = dynamic(() => import("@/components/maps/map-client"), {
  ssr: false,
  loading: () => <div className="flex h-full min-h-80 items-center justify-center text-sm text-muted-foreground">Loading map...</div>,
});

export function MapPanel({
  farms,
  boundaries,
  sensors = [],
}: {
  farms: Farm[];
  boundaries: Boundary[];
  sensors?: Sensor[];
}) {
  return <MapClient farms={farms} boundaries={boundaries} sensors={sensors} />;
}
