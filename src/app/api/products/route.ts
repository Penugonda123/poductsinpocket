import { NextResponse } from "next/server";
import { products } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase() ?? "";
  const category = searchParams.get("category") ?? "all";
  const brand = searchParams.get("brand") ?? "all";
  const maxPrice = Number(searchParams.get("maxPrice") ?? "999999");
  const minRating = Number(searchParams.get("minRating") ?? "0");
  const sort = searchParams.get("sort") ?? "featured";

  const filtered = products
    .filter((product) => {
      const queryMatch =
        !q ||
        [product.name, product.brand, product.category, product.description, ...product.tags]
          .join(" ")
          .toLowerCase()
          .includes(q);

      return (
        queryMatch &&
        (category === "all" || product.category === category) &&
        (brand === "all" || product.brand === brand) &&
        product.price <= maxPrice &&
        product.rating >= minRating
      );
    })
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sort === "best-selling") return b.sales - a.sales;
      if (sort === "rating") return b.rating - a.rating;
      return Number(Boolean(b.badge)) - Number(Boolean(a.badge));
    });

  return NextResponse.json({ ok: true, count: filtered.length, products: filtered });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.name || !body?.category || !body?.brand || !body?.price) {
    return NextResponse.json({ ok: false, message: "Name, category, brand, and price are required." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message: "Product payload accepted. Connect database insert in production.",
    product: { id: "new-product-demo", ...body }
  });
}
