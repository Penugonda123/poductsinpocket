import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.identifier || !body?.password) {
    return NextResponse.json({ ok: false, message: "Identifier and password are required." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message: "Login successful.",
    token: "mock.jwt.access.token",
    refreshToken: body.rememberMe ? "mock.jwt.refresh.token" : null,
    user: {
      id: "u1",
      name: "Pocket Customer",
      email: String(body.identifier).includes("@") ? body.identifier : "customer@example.com",
      role: body.identifier === "admin@productsinpocket.in" ? "Admin" : "Customer"
    },
    securityNotes: ["Use bcrypt for password encryption.", "Store JWT securely.", "Enable HTTPS in production."]
  });
}
