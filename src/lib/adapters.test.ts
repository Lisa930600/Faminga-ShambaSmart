import { describe, expect, it } from "vitest";
import { generateNdvi, generateRecommendation, searchSatelliteImages, validateSensorToken } from "@/lib/adapters";

describe("mock adapters", () => {
  it("returns deterministic satellite results when Copernicus is not configured", async () => {
    const results = await searchSatelliteImages("kigali-maize-01");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]?.source).toContain("Mock");
  });

  it("generates NDVI and recommendation outputs", async () => {
    await expect(generateNdvi("kigali-maize-01")).resolves.toMatchObject({ status: "complete" });
    await expect(generateRecommendation("kigali-maize-01")).resolves.toMatchObject({ state: "new" });
  });

  it("accepts local sensor ingest without a token in non-production", () => {
    expect(validateSensorToken(null)).toMatchObject({ ok: true });
  });
});
