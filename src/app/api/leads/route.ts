import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);

  if (!payload?.email || !String(payload.email).includes("@")) {
    return NextResponse.json(
      { ok: false, message: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      payload.source === "newsletter"
        ? "Newsletter subscription saved."
        : "Thanks, products in pocket will contact you soon."
  });
}
