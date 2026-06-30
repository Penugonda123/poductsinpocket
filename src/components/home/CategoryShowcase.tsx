import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/data";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function CategoryShowcase() {
  return (
    <section className="container-page py-16">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Shop category wise"
          title="Everything customers expect in a modern store"
          description="Electronics, Fashion, Books, Groceries, and Home Appliances with mobile-first browsing."
        />
        <Link href="/products" className="btn-secondary">
          View all products <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link key={category.id} href={`/products?category=${category.id}`} className="group surface overflow-hidden rounded-md border shadow-line transition hover:-translate-y-1 hover:shadow-soft">
            <div className="relative h-48 overflow-hidden">
              <Image src={category.image} alt={`${category.name} at products in pocket`} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <span className={`${category.accent} rounded-full px-3 py-1 text-xs font-bold`}>{category.name}</span>
              <p className="mt-4 text-sm leading-6 text-muted">{category.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
