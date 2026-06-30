import { NextResponse } from "next/server";
import { notifications } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ ok: true, notifications });
}
