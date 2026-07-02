import { NextResponse } from "next/server";
import { generateNdvi } from "@/lib/adapters";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { farmId?: string };
    if (!body.farmId) return NextResponse.json({ error: "farmId is required" }, { status: 400 });
    const ndvi = await generateNdvi(body.farmId);
    return NextResponse.json({ ndvi });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "NDVI generation failed" }, { status: 500 });
  }
}
