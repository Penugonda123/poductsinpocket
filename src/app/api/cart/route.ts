import { NextResponse } from "next/server";
import { products } from "@/lib/data";
import { calculateOrderTotals } from "@/lib/utils";

type CartPayloadItem = {
  productId: string;
  quantity?: number;
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const items: CartPayloadItem[] = Array.isArray(body?.items) ? body.items : [];
  const rows = items
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return product ? { product, quantity: Math.max(1, Number(item.quantity ?? 1)) } : null;
    })
    .filter(Boolean) as Array<{ product: (typeof products)[number]; quantity: number }>;

  const totals = calculateOrderTotals(rows.map((row) => ({ price: row.product.price, quantity: row.quantity })), body?.coupon);

  return NextResponse.json({
    ok: true,
    items: rows,
    coupon: body?.coupon ?? null,
    totals
  });
}
