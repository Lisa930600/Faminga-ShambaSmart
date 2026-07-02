import { NextResponse } from "next/server";
import { notifications } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ notifications });
}

export async function PATCH(request: Request) {
  const body = (await request.json()) as { id?: string; read?: boolean };
  if (!body.id) return NextResponse.json({ error: "id is required" }, { status: 400 });
  const notification = notifications.find((item) => item.id === body.id);
  if (!notification) return NextResponse.json({ error: "Notification not found" }, { status: 404 });
  return NextResponse.json({ notification: { ...notification, read: body.read ?? true } });
}
