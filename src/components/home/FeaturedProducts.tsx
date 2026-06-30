import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function FeaturedProducts() {
  const featured = products.filter((product) => product.badge).slice(0, 8);

  return (
    <section className="surface-soft py-16">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Popular now"
            title="Featured products, best sellers, and special offers"
            description="Indian rupee pricing, correct product imagery, stock status, ratings, and category-wise deals."
          />
          <Link href="/products" className="btn-primary">
            Shop full catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
