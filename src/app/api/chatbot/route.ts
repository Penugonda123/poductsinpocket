import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const message = String(body.message ?? "").toLowerCase();
  let reply = "I can help with products, orders, delivery, refunds, and support contact details.";

  if (message.includes("order") || message.includes("track")) {
    reply = "Open Orders to track status: Pending, Confirmed, Shipped, Delivered, or Cancelled.";
  } else if (message.includes("refund") || message.includes("cancel")) {
    reply = "You can cancel eligible orders from the Orders page. Refund rules can be connected to your payment gateway.";
  } else if (message.includes("delivery")) {
    reply = "Delivery is free above Rs. 999 in the demo. Otherwise delivery charges are calculated at checkout.";
  } else if (message.includes("coupon") || message.includes("offer")) {
    reply = "Use demo coupon KIRANA10 in the cart for 10% off eligible orders.";
  }

  return NextResponse.json({ ok: true, reply });
}
