import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.email) {
    return NextResponse.json({ ok: false, message: "Email is required." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message: "Password reset OTP sent.",
    demoOtp: "123456"
  });
}
