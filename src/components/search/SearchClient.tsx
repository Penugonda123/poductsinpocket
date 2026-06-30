"use client";

import Link from "next/link";
import { Clock3, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { categories, products } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export function SearchClient() {
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>(["rice", "headphones", "shoes"]);

  const results = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return products.slice(0, 8);
    return products.filter((product) =>
      [product.name, product.brand, product.category, ...product.tags]
        .join(" ")
        .toLowerCase()
        .includes(clean)
    );
  }, [query]);

  const categoryResults = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return categories;
    return categories.filter((category) => category.name.toLowerCase().includes(clean));
  }, [query]);

  function remember(value: string) {
    const clean = value.trim();
    if (!clean) return;
    setRecent((current) => [clean, ...current.filter((item) => item !== clean)].slice(0, 5));
  }

  return (
    <section className="container-page py-16">
      <div className="surface rounded-md border p-5 shadow-soft">
        <label className="text-sm font-semibold" htmlFor="advanced-search">Advanced Search</label>
        <div className="relative mt-2">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input
            id="advanced-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onBlur={() => remember(query)}
            placeholder="Search products, categories, brands..."
            className="focus-ring w-full rounded-md border bg-transparent py-4 pl-11 pr-4"
            style={{ borderColor: "var(--border)" }}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {recent.map((item) => (
            <button key={item} type="button" className="chip" onClick={() => setQuery(item)}>
              <Clock3 className="h-3.5 w-3.5" />
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="surface h-fit rounded-md border p-5 shadow-line">
          <h2 className="text-xl font-black">Search Categories</h2>
          <div className="mt-4 grid gap-2">
            {categoryResults.map((category) => (
              <Link key={category.id} href={`/products?category=${category.id}`} className="rounded-md border px-3 py-2 text-sm font-semibold hover:border-leaf-500" style={{ borderColor: "var(--border)" }}>
                {category.name}
              </Link>
            ))}
          </div>
        </aside>
        <div>
          <h2 className="text-xl font-black">Auto Suggestions</h2>
          <div className="mt-4 grid gap-3">
            {results.map((product) => (
              <Link key={product.id} href={`/products/${product.slug}`} className="surface flex items-center justify-between gap-4 rounded-md border p-4 hover:border-leaf-500" style={{ borderColor: "var(--border)" }}>
                <span>
                  <span className="block font-black">{product.name}</span>
                  <span className="text-sm text-muted">{product.brand} · {product.category}</span>
                </span>
                <span className="font-black text-leaf-700 dark:text-leaf-300">{formatPrice(product.price)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
