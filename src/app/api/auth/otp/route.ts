import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.email || !body?.otp) {
    return NextResponse.json({ ok: false, message: "Email and OTP are required." }, { status: 400 });
  }

  if (String(body.otp) !== "123456") {
    return NextResponse.json({ ok: false, message: "Invalid OTP." }, { status: 401 });
  }

  return NextResponse.json({
    ok: true,
    message: "OTP verified successfully.",
    purpose: body.purpose ?? "registration"
  });
}
