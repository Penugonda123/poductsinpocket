import { NextResponse } from "next/server";
import { products } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const seed = category ? products.filter((product) => product.category === category) : products;

  return NextResponse.json({
    ok: true,
    strategy: "AI-ready ranking by rating, sales, and category similarity.",
    recommendations: [...seed].sort((a, b) => b.rating + b.sales / 1000 - (a.rating + a.sales / 1000)).slice(0, 6)
  });
}
