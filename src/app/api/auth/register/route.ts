import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.fullName || !body?.email || !body?.phone || !body?.password || !body?.acceptedTerms) {
    return NextResponse.json({ ok: false, message: "Full name, email, phone, password, and terms acceptance are required." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message: "Registration started. OTP sent to email/phone.",
    otpChallengeId: "otp-demo-123",
    demoOtp: "123456"
  });
}
