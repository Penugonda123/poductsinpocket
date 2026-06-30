import { NextResponse } from "next/server";
import { adminStats, products, sampleOrders, users } from "@/lib/data";

export async function GET() {
  return NextResponse.json({
    ok: true,
    stats: adminStats,
    reports: {
      users: users.length,
      orders: sampleOrders.length,
      revenue: sampleOrders.reduce((sum, order) => sum + order.amount, 0),
      lowStockProducts: products.filter((product) => product.stock <= 15),
      topProducts: [...products].sort((a, b) => b.sales - a.sales).slice(0, 5)
    }
  });
}
