import { NextResponse } from "next/server";
import { searchSatelliteImages } from "@/lib/adapters";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { farmId?: string };
    if (!body.farmId) return NextResponse.json({ error: "farmId is required" }, { status: 400 });
    const images = await searchSatelliteImages(body.farmId);
    return NextResponse.json({ images, mode: images.some((image) => image.source.startsWith("Mock")) ? "mock" : "live" });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Satellite search failed" }, { status: 500 });
  }
}
