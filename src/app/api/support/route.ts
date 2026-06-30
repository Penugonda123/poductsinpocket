import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.email || !body?.message) {
    return NextResponse.json({ ok: false, message: "Email and message are required." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message: "Support ticket created.",
    ticketId: `SUP-${Date.now()}`
  });
}
