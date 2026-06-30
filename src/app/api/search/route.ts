import { NextResponse } from "next/server";
import { categories, products } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase() ?? "";

  const productResults = products.filter((product) =>
    [product.name, product.brand, product.category, ...product.tags].join(" ").toLowerCase().includes(q)
  );
  const categoryResults = categories.filter((category) => category.name.toLowerCase().includes(q));
  const suggestions = productResults.slice(0, 6).map((product) => product.name);

  return NextResponse.json({
    ok: true,
    query: q,
    products: productResults,
    categories: categoryResults,
    suggestions,
    recentSearches: ["rice", "headphones", "shoes", "kettle"]
  });
}
