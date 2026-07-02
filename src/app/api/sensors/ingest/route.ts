import { NextResponse } from "next/server";
import { summarizeSensorReading, validateSensorToken } from "@/lib/adapters";
import { sensorReadingSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const token = request.headers.get("x-sensor-token");
  const auth = validateSensorToken(token);
  if (!auth.ok) return NextResponse.json({ error: auth.reason }, { status: auth.status });

  const parsed = sensorReadingSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  return NextResponse.json({
    ...summarizeSensorReading(parsed.data),
    mode: auth.reason,
  });
}
