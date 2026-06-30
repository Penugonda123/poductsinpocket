import { NextResponse } from "next/server";
import { sampleReviews } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const productSlug = searchParams.get("productSlug");
  const reviews = productSlug ? sampleReviews.filter((review) => review.productSlug === productSlug) : sampleReviews;
  return NextResponse.json({ ok: true, reviews });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.productSlug || !body?.rating || !body?.comment) {
    return NextResponse.json({ ok: false, message: "Product, rating, and comment are required." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message: "Review submitted.",
    review: {
      id: `review-${Date.now()}`,
      helpful: 0,
      date: new Date().toISOString(),
      ...body
    }
  });
}
