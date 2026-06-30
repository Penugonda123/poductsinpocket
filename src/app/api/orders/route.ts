import { NextResponse } from "next/server";
import { sampleOrders } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ ok: true, orders: sampleOrders });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.items?.length || !body?.shipping || !body?.paymentMethod) {
    return NextResponse.json({ ok: false, message: "Items, shipping details, and payment method are required." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message: "Order created.",
    order: {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      status: "Pending",
      ...body
    }
  });
}
