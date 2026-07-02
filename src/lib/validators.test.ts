import { describe, expect, it } from "vitest";
import { boundaryFeatureSchema, farmFormSchema, sensorReadingSchema, validatePolygonClosed } from "@/lib/validators";

describe("farmFormSchema", () => {
  it("accepts valid farm input", () => {
    expect(
      farmFormSchema.parse({
        name: "Kigali Maize Demonstration Plot",
        crop: "Maize",
        locationText: "Kicukiro, Kigali",
        plantingDate: "2026-03-18",
        status: "active",
      }),
    ).toMatchObject({ crop: "Maize" });
  });
});

describe("boundary validation", () => {
  const feature = {
    type: "Feature",
    properties: {},
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [30.1, -1.97],
          [30.11, -1.97],
          [30.11, -1.96],
          [30.1, -1.96],
          [30.1, -1.97],
        ],
      ],
    },
  };

  it("accepts closed polygons", () => {
    expect(boundaryFeatureSchema.parse(feature).geometry.type).toBe("Polygon");
    expect(validatePolygonClosed(feature).valid).toBe(true);
  });

  it("rejects open polygons", () => {
    const open = structuredClone(feature);
    open.geometry.coordinates[0][4] = [30.2, -1.9];
    expect(validatePolygonClosed(open)).toMatchObject({ valid: false });
  });
});

describe("sensorReadingSchema", () => {
  it("accepts authenticated sensor payload shape", () => {
    expect(
      sensorReadingSchema.parse({
        sensorId: "sensor-1",
        farmId: "farm-1",
        readingType: "soil_moisture",
        value: 21.3,
        unit: "%",
        timestamp: "2026-07-02T08:00:00.000Z",
        batteryPct: 91,
        connectivity: "online",
      }),
    ).toMatchObject({ readingType: "soil_moisture" });
  });
});
