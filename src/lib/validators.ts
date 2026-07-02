import { z } from "zod";

export const roleSchema = z.enum(["farmer", "agronomist", "farm_manager", "organization_admin", "admin"]);

export const farmFormSchema = z.object({
  name: z.string().min(2),
  crop: z.string().min(2),
  locationText: z.string().min(2),
  plantingDate: z.string().date(),
  status: z.enum(["active", "harvested", "fallow", "attention"]).default("active"),
});

export const sensorReadingSchema = z.object({
  sensorId: z.string().min(1),
  farmId: z.string().min(1),
  readingType: z.string().min(1),
  value: z.number().finite(),
  unit: z.string().min(1),
  timestamp: z.string().datetime(),
  batteryPct: z.number().min(0).max(100),
  connectivity: z.enum(["online", "offline", "weak"]),
});

export const recommendationRequestSchema = z.object({
  farmId: z.string().min(1),
  focus: z.enum(["irrigation", "fertilizer", "crop_health", "risk_alert"]).optional(),
});

export const reportRequestSchema = z.object({
  farmId: z.string().min(1),
  type: z.enum(["farm_summary", "ndvi", "sensor", "recommendation"]),
  format: z.enum(["json", "csv"]).default("json"),
});

export const boundaryFeatureSchema = z.object({
  type: z.literal("Feature"),
  properties: z.record(z.string(), z.unknown()).optional(),
  geometry: z.object({
    type: z.literal("Polygon"),
    coordinates: z.array(z.array(z.tuple([z.number(), z.number()]))).min(1),
  }),
});

export function validatePolygonClosed(feature: unknown) {
  const parsed = boundaryFeatureSchema.parse(feature);
  const ring = parsed.geometry.coordinates[0];
  if (ring.length < 4) return { valid: false, reason: "Boundary requires at least four coordinates." };
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (!first || !last || first[0] !== last[0] || first[1] !== last[1]) {
    return { valid: false, reason: "Boundary polygon must be closed." };
  }
  const area = estimatePolygonAreaHectares(ring);
  if (area <= 0) return { valid: false, reason: "Boundary area must be greater than zero." };
  return { valid: true, areaHectares: area };
}

export function estimatePolygonAreaHectares(ring: [number, number][]) {
  let area = 0;
  for (let i = 0; i < ring.length - 1; i += 1) {
    const [x1, y1] = ring[i]!;
    const [x2, y2] = ring[i + 1]!;
    area += x1 * y2 - x2 * y1;
  }
  const squareDegrees = Math.abs(area / 2);
  return squareDegrees * 12_392_000;
}
