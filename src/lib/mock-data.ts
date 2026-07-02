import type {
  AiRecommendation,
  Boundary,
  Farm,
  NdviResult,
  NotificationItem,
  Profile,
  ReportSummary,
  SatelliteImage,
  Sensor,
  SensorReading,
} from "@/lib/types";

export const demoProfile: Profile = {
  id: "demo-user",
  fullName: "Jean Claude Akarikumutima",
  email: "demo@faminga.app",
  role: "admin",
  country: "Rwanda",
};

export const farms: Farm[] = [
  {
    id: "kigali-maize-01",
    ownerId: demoProfile.id,
    name: "Kigali Maize Demonstration Plot",
    crop: "Maize",
    locationText: "Kicukiro, Kigali",
    plantingDate: "2026-03-18",
    status: "active",
    areaHectares: 2.4,
    centroid: [-1.9706, 30.1044],
    latestHealthScore: 86,
    latestNdvi: 0.71,
    waterRisk: "moderate",
    postHarvestRisk: "low",
  },
  {
    id: "rwamagana-beans-02",
    ownerId: demoProfile.id,
    name: "Rwamagana Beans Cooperative Field",
    crop: "Beans",
    locationText: "Rwamagana, Eastern Province",
    plantingDate: "2026-04-02",
    status: "attention",
    areaHectares: 4.8,
    centroid: [-1.9485, 30.4347],
    latestHealthScore: 72,
    latestNdvi: 0.58,
    waterRisk: "high",
    postHarvestRisk: "moderate",
  },
  {
    id: "musanze-potato-03",
    ownerId: demoProfile.id,
    name: "Musanze Potato Seed Block",
    crop: "Potato",
    locationText: "Musanze, Northern Province",
    plantingDate: "2026-02-28",
    status: "active",
    areaHectares: 6.1,
    centroid: [-1.4998, 29.6349],
    latestHealthScore: 91,
    latestNdvi: 0.77,
    waterRisk: "low",
    postHarvestRisk: "low",
  },
];

export const boundaries: Boundary[] = farms.map((farm, index) => {
  const [lat, lng] = farm.centroid;
  const offset = 0.006 + index * 0.001;
  const ring: [number, number][] = [
    [lng - offset, lat - offset],
    [lng + offset, lat - offset * 0.8],
    [lng + offset * 0.8, lat + offset],
    [lng - offset * 0.8, lat + offset * 0.7],
    [lng - offset, lat - offset],
  ];
  return {
    id: `${farm.id}-boundary`,
    farmId: farm.id,
    geojson: {
      type: "Feature",
      properties: { farmId: farm.id },
      geometry: { type: "Polygon", coordinates: [ring] },
    },
    areaHectares: farm.areaHectares,
    centroid: farm.centroid,
    validationStatus: "valid",
    lastEditorId: demoProfile.id,
  };
});

export const satelliteImages: SatelliteImage[] = farms.map((farm, index) => ({
  id: `${farm.id}-sentinel`,
  farmId: farm.id,
  acquisitionDate: `2026-06-${18 + index}`,
  cloudCover: [8, 18, 5][index] ?? 12,
  source: "Mock Sentinel-2",
  layerUrl: "mock://sentinel-2/true-color",
  status: index === 1 ? "cloud_flagged" : "available",
}));

export const ndviResults: NdviResult[] = farms.map((farm, index) => ({
  id: `${farm.id}-ndvi`,
  farmId: farm.id,
  satelliteImageId: `${farm.id}-sentinel`,
  acquisitionDate: satelliteImages[index]?.acquisitionDate ?? "2026-06-20",
  mean: farm.latestNdvi,
  min: Math.max(0.18, farm.latestNdvi - 0.31),
  max: Math.min(0.91, farm.latestNdvi + 0.18),
  stressedAreaPct: farm.latestHealthScore < 80 ? 23 : 8,
  healthyAreaPct: farm.latestHealthScore < 80 ? 64 : 84,
  layerUrl: "mock://ndvi/classified",
  status: "complete",
}));

export const sensors: Sensor[] = farms.flatMap((farm) => [
  {
    id: `${farm.id}-soil-01`,
    farmId: farm.id,
    name: "Soil Node A",
    type: "soil-npk-moisture",
    coordinate: [farm.centroid[0] + 0.002, farm.centroid[1] - 0.002],
    batteryPct: 88,
    connectivity: "online",
  },
  {
    id: `${farm.id}-soil-02`,
    farmId: farm.id,
    name: "Soil Node B",
    type: "soil-ph-temperature",
    coordinate: [farm.centroid[0] - 0.002, farm.centroid[1] + 0.002],
    batteryPct: farm.waterRisk === "high" ? 48 : 76,
    connectivity: farm.waterRisk === "high" ? "weak" : "online",
  },
]);

export const sensorReadings: SensorReading[] = sensors.flatMap((sensor, index) => [
  {
    id: `${sensor.id}-moisture`,
    sensorId: sensor.id,
    farmId: sensor.farmId,
    readingType: "soil_moisture",
    value: index % 2 === 0 ? 31.5 : 22.1,
    unit: "%",
    timestamp: "2026-07-02T08:00:00.000Z",
    batteryPct: sensor.batteryPct,
    connectivity: sensor.connectivity,
    stale: false,
  },
  {
    id: `${sensor.id}-ph`,
    sensorId: sensor.id,
    farmId: sensor.farmId,
    readingType: "soil_ph",
    value: index % 2 === 0 ? 6.4 : 5.8,
    unit: "pH",
    timestamp: "2026-07-02T08:05:00.000Z",
    batteryPct: sensor.batteryPct,
    connectivity: sensor.connectivity,
    stale: false,
  },
]);

export const recommendations: AiRecommendation[] = farms.map((farm) => ({
  id: `${farm.id}-rec`,
  farmId: farm.id,
  category: farm.waterRisk === "high" ? "irrigation" : "crop_health",
  priority: farm.status === "attention" ? "high" : "medium",
  confidence: farm.status === "attention" ? 0.82 : 0.9,
  explanation:
    farm.status === "attention"
      ? "NDVI and soil moisture patterns indicate localized stress in the eastern management zone."
      : "Vegetation vigor is stable, but weekly scouting should continue to protect the validated yield gain trajectory.",
  suggestedAction:
    farm.status === "attention"
      ? "Increase irrigation by 12% for three days and inspect for early leaf stress before fertilizer application."
      : "Maintain current irrigation schedule and verify sensor calibration during the next field visit.",
  evidenceSources: ["Farm boundary", "Mock Sentinel-2 NDVI", "IoT soil moisture"],
  state: "new",
  createdAt: "2026-07-02T09:00:00.000Z",
}));

export const notifications: NotificationItem[] = [
  {
    id: "notif-water",
    farmId: "rwamagana-beans-02",
    title: "Low moisture alert",
    body: "Rwamagana Beans Cooperative Field has crossed the irrigation threshold.",
    severity: "high",
    read: false,
    createdAt: "2026-07-02T08:35:00.000Z",
  },
  {
    id: "notif-ndvi",
    farmId: "kigali-maize-01",
    title: "New NDVI layer ready",
    body: "A fresh vegetation health layer is available for the Kigali maize plot.",
    severity: "medium",
    read: false,
    createdAt: "2026-07-02T07:55:00.000Z",
  },
];

export const reports: ReportSummary[] = farms.map((farm) => ({
  id: `${farm.id}-report`,
  farmId: farm.id,
  type: "farm_summary",
  title: `${farm.name} performance brief`,
  generatedAt: "2026-07-02T09:30:00.000Z",
}));

export function getFarm(id: string) {
  return farms.find((farm) => farm.id === id);
}

export function getBoundary(farmId: string) {
  return boundaries.find((boundary) => boundary.farmId === farmId);
}

export function getFarmBundle(farmId: string) {
  const farm = getFarm(farmId);
  return {
    farm,
    boundary: getBoundary(farmId),
    satellite: satelliteImages.find((image) => image.farmId === farmId),
    ndvi: ndviResults.find((result) => result.farmId === farmId),
    sensors: sensors.filter((sensor) => sensor.farmId === farmId),
    readings: sensorReadings.filter((reading) => reading.farmId === farmId),
    recommendations: recommendations.filter((recommendation) => recommendation.farmId === farmId),
    reports: reports.filter((report) => report.farmId === farmId),
  };
}
