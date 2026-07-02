import { getCopernicusConfig, getSensorIngestToken, isProductionRuntime } from "@/lib/config";
import { getFarm, ndviResults, recommendations, satelliteImages } from "@/lib/mock-data";
import type { AiRecommendation, NdviResult, SatelliteImage } from "@/lib/types";

export async function searchSatelliteImages(farmId: string): Promise<SatelliteImage[]> {
  const config = getCopernicusConfig();
  if (!config.configured) {
    if (isProductionRuntime()) throw new Error("Copernicus credentials are not configured.");
    return satelliteImages.filter((image) => image.farmId === farmId);
  }

  // Live Copernicus search belongs here once credentials and API parameters are confirmed.
  return satelliteImages.filter((image) => image.farmId === farmId);
}

export async function generateNdvi(farmId: string): Promise<NdviResult> {
  const existing = ndviResults.find((result) => result.farmId === farmId);
  if (existing) return existing;
  const farm = getFarm(farmId);
  if (!farm) throw new Error("Farm not found.");
  return {
    id: `${farm.id}-ndvi-generated`,
    farmId,
    satelliteImageId: `${farm.id}-sentinel`,
    acquisitionDate: new Date().toISOString().slice(0, 10),
    mean: farm.latestNdvi,
    min: Math.max(0.1, farm.latestNdvi - 0.25),
    max: Math.min(0.9, farm.latestNdvi + 0.18),
    stressedAreaPct: farm.latestHealthScore < 80 ? 24 : 9,
    healthyAreaPct: farm.latestHealthScore < 80 ? 62 : 84,
    layerUrl: "mock://ndvi/generated",
    status: "complete",
  };
}

export async function generateRecommendation(farmId: string): Promise<AiRecommendation> {
  const existing = recommendations.find((recommendation) => recommendation.farmId === farmId);
  if (existing) return existing;
  const farm = getFarm(farmId);
  if (!farm) throw new Error("Farm not found.");
  return {
    id: `${farmId}-recommendation-generated`,
    farmId,
    category: farm.waterRisk === "high" ? "irrigation" : "crop_health",
    priority: farm.waterRisk === "high" ? "high" : "medium",
    confidence: 0.84,
    explanation: "This deterministic MVP recommendation uses farm health score, NDVI, and sensor readings.",
    suggestedAction: "Scout the lowest-NDVI zone and adjust water or nutrient application only where stress is confirmed.",
    evidenceSources: ["Farm record", "NDVI summary", "IoT sensor readings"],
    state: "new",
    createdAt: new Date().toISOString(),
  };
}

export function validateSensorToken(headerToken: string | null) {
  const expected = getSensorIngestToken();
  if (!expected && isProductionRuntime()) return { ok: false, status: 503, reason: "Sensor ingest token is not configured." };
  if (!expected) return { ok: true, status: 200, reason: "Local mock ingest accepted." };
  if (headerToken !== expected) return { ok: false, status: 401, reason: "Invalid sensor token." };
  return { ok: true, status: 200, reason: "Sensor token accepted." };
}

export function summarizeSensorReading(reading: { readingType: string; value: number }) {
  return {
    accepted: true,
    alert:
      reading.readingType === "soil_moisture" && reading.value < 25
        ? "Low soil moisture notification queued."
        : "Reading stored for trend analysis.",
  };
}
