"use client";

import { MapContainer, Polygon, Popup, TileLayer, CircleMarker } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import type { Boundary, Farm, Sensor } from "@/lib/types";

export default function MapClient({
  farms,
  boundaries,
  sensors,
}: {
  farms: Farm[];
  boundaries: Boundary[];
  sensors: Sensor[];
}) {
  const center: LatLngExpression = farms[0]?.centroid ?? [-1.9403, 29.8739];
  return (
    <div className="h-full min-h-80 overflow-hidden rounded-lg border">
      <MapContainer center={center} zoom={10} scrollWheelZoom className="h-full min-h-80 w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {boundaries.map((boundary) => {
          const positions = boundary.geojson.geometry.coordinates[0].map(([lng, lat]) => [lat, lng]) as LatLngExpression[];
          const farm = farms.find((candidate) => candidate.id === boundary.farmId);
          return (
            <Polygon key={boundary.id} positions={positions} pathOptions={{ color: "#53d58b", fillOpacity: 0.2 }}>
              <Popup>
                <strong>{farm?.name ?? "Farm boundary"}</strong>
                <br />
                {boundary.areaHectares.toFixed(1)} ha, {boundary.validationStatus}
              </Popup>
            </Polygon>
          );
        })}
        {sensors.map((sensor) => (
          <CircleMarker
            key={sensor.id}
            center={sensor.coordinate}
            radius={8}
            pathOptions={{ color: sensor.connectivity === "online" ? "#f0b44c" : "#ef4444", fillOpacity: 0.8 }}
          >
            <Popup>
              <strong>{sensor.name}</strong>
              <br />
              Battery {sensor.batteryPct}% - {sensor.connectivity}
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
