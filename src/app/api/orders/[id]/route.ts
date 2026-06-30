import { NextResponse } from "next/server";
import { sampleOrders } from "@/lib/data";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = sampleOrders.find((item) => item.id === id);

  if (!order) {
    return NextResponse.json({ ok: false, message: "Order not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, order });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json().catch(() => ({}));

  return NextResponse.json({
    ok: true,
    message: "Order status updated.",
    order: {
      id,
      status: body.status ?? "Cancelled"
    }
  });
}
