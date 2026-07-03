import { NextResponse } from "next/server";
import { farms, ndviResults, recommendations, sensorReadings } from "@/lib/mock-data";
import { reportRequestSchema } from "@/lib/validators";
import type { z } from "zod";

type ReportRequest = z.infer<typeof reportRequestSchema>;

function exportReport(data: ReportRequest) {
  const farm = farms.find((candidate) => candidate.id === data.farmId);
  if (!farm) return NextResponse.json({ error: "Farm not found" }, { status: 404 });

  const payload = {
    farm,
    ndvi: ndviResults.find((result) => result.farmId === farm.id),
    recommendations: recommendations.filter((recommendation) => recommendation.farmId === farm.id),
    sensorReadings: sensorReadings.filter((reading) => reading.farmId === farm.id),
    generatedAt: new Date().toISOString(),
  };

  if (data.format === "csv") {
    const csv = [
      "farm,crop,area_hectares,health_score,mean_ndvi,water_risk",
      [
        farm.name,
        farm.crop,
        farm.areaHectares,
        farm.latestHealthScore,
        farm.latestNdvi,
        farm.waterRisk,
      ].join(","),
    ].join("\n");
    return new Response(csv, {
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": `attachment; filename="${farm.id}-${data.type}.csv"`,
      },
    });
  }

  return NextResponse.json(payload);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = reportRequestSchema.safeParse({
    farmId: url.searchParams.get("farmId"),
    type: url.searchParams.get("type") ?? "farm_summary",
    format: url.searchParams.get("format") ?? "json",
  });
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  return exportReport(parsed.data);
}

export async function POST(request: Request) {
  const parsed = reportRequestSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  return exportReport(parsed.data);
}
