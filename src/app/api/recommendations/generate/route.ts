import { NextResponse } from "next/server";
import { generateRecommendation } from "@/lib/adapters";
import { recommendationRequestSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const parsed = recommendationRequestSchema.parse(await request.json());
    const recommendation = await generateRecommendation(parsed.farmId);
    return NextResponse.json({ recommendation, provider: "deterministic-local-mock" });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Recommendation generation failed" },
      { status: 400 },
    );
  }
}
