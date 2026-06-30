"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { categories, products } from "@/lib/data";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "@/components/shared/Skeletons";
import { cn } from "@/lib/utils";

type SortMode = "featured" | "price-low" | "price-high" | "rating" | "newest" | "best-selling";

export function ProductsClient({ initialCategory }: { initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory ?? "all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("featured");
  const [brand, setBrand] = useState("all");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [minRating, setMinRating] = useState(0);
  const [loading, setLoading] = useState(false);

  const brands = useMemo(() => Array.from(new Set(products.map((product) => product.brand))).sort(), []);

  const filteredProducts = useMemo(() => {
    const clean = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const categoryMatch = category === "all" || product.category === category;
      const brandMatch = brand === "all" || product.brand === brand;
      const priceMatch = product.price <= maxPrice;
      const ratingMatch = product.rating >= minRating;
      const queryMatch =
        !clean ||
        product.name.toLowerCase().includes(clean) ||
        product.brand.toLowerCase().includes(clean) ||
        product.tags.some((tag) => tag.toLowerCase().includes(clean));

      return categoryMatch && brandMatch && priceMatch && ratingMatch && queryMatch;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "price-low") {
        return a.price - b.price;
      }
      if (sort === "price-high") {
        return b.price - a.price;
      }
      if (sort === "rating") {
        return b.rating - a.rating;
      }
      if (sort === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sort === "best-selling") {
        return b.sales - a.sales;
      }
      return Number(Boolean(b.badge)) - Number(Boolean(a.badge));
    });
  }, [brand, category, maxPrice, minRating, query, sort]);

  function changeCategory(nextCategory: string) {
    setLoading(true);
    setCategory(nextCategory);
    window.setTimeout(() => setLoading(false), 250);
  }

  return (
    <section className="container-page py-12">
      <div className="surface rounded-md border p-4 shadow-line">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <label className="sr-only" htmlFor="product-search">Search products</label>
            <input
              id="product-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products, tags, categories..."
              className="focus-ring w-full rounded-md border bg-transparent py-3 pl-11 pr-4 text-sm"
              style={{ borderColor: "var(--border)" }}
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            <button type="button" className={cn("chip whitespace-nowrap", category === "all" && "bg-leaf-700 text-white dark:bg-leaf-600")} onClick={() => changeCategory("all")}>
              All
            </button>
            {categories.map((item) => (
              <button key={item.id} type="button" className={cn("chip whitespace-nowrap", category === item.id && "bg-leaf-700 text-white dark:bg-leaf-600")} onClick={() => changeCategory(item.id)}>
                {item.name}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold">
            <SlidersHorizontal className="h-4 w-4" />
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortMode)}
              className="focus-ring rounded-md border bg-transparent px-3 py-3 text-sm"
              style={{ borderColor: "var(--border)" }}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Top rated</option>
              <option value="newest">Newest first</option>
              <option value="best-selling">Best selling</option>
            </select>
          </label>
        </div>
        <div className="mt-4 grid gap-4 border-t pt-4 md:grid-cols-3" style={{ borderColor: "var(--border)" }}>
          <label className="text-sm font-semibold">
            Brand Filter
            <select
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              className="focus-ring mt-2 w-full rounded-md border bg-transparent px-3 py-3 text-sm"
              style={{ borderColor: "var(--border)" }}
            >
              <option value="all">All brands</option>
              {brands.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold">
            Price Range: up to Rs. {maxPrice.toLocaleString("en-IN")}
            <input
              type="range"
              min={100}
              max={50000}
              step={100}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="mt-4 w-full accent-leaf-700"
            />
          </label>
          <label className="text-sm font-semibold">
            Rating Filter
            <div className="mt-2 flex flex-wrap gap-2">
              {[0, 3, 4, 4.5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  className={cn("chip", minRating === rating && "bg-leaf-700 text-white dark:bg-leaf-600")}
                  onClick={() => setMinRating(rating)}
                >
                  <Star className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />
                  {rating === 0 ? "All" : `${rating}+`}
                </button>
              ))}
            </div>
          </label>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted">{filteredProducts.length} products available in Indian rupees.</p>

      {loading ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index < 4} />
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      {!loading && !filteredProducts.length ? (
        <div className="surface mt-8 rounded-md border p-10 text-center">
          <p className="text-lg font-bold">No products found</p>
          <p className="mt-2 text-muted">Try another category or search term.</p>
        </div>
      ) : null}
    </section>
  );
}
