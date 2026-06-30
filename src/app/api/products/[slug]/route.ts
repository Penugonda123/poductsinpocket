import { NextResponse } from "next/server";
import { products, sampleReviews } from "@/lib/data";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return NextResponse.json({ ok: false, message: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({
    ok: true,
    product,
    reviews: sampleReviews.filter((review) => review.productSlug === slug),
    recommendations: products.filter((item) => item.category === product.category && item.slug !== slug).slice(0, 4)
  });
}
