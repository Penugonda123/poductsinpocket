import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function AboutSection() {
  return (
    <section className="container-page grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
      <div className="relative min-h-[420px] overflow-hidden rounded-md">
        <Image
          src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1000&q=85"
          alt="Well stocked grocery aisle for products in pocket"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <SectionHeading
          eyebrow="About products in pocket"
          title="A local store experience upgraded for modern online shopping"
          description="products in pocket blends the trust of a neighborhood grocery shop with the speed of a modern ecommerce interface."
        />
        <div className="mt-6 grid gap-4">
          {[
            "Fresh vegetables and fruit selected every morning",
            "Staples and household essentials organized by category",
            "Responsive design for easy mobile shopping",
            "Ready for cart, wishlist, account, and admin workflows"
          ].map((item) => (
            <p key={item} className="flex gap-3 text-sm font-semibold">
              <CheckCircle2 className="h-5 w-5 text-leaf-700 dark:text-leaf-300" />
              {item}
            </p>
          ))}
        </div>
        <Link href="/about" className="btn-secondary mt-8">
          Learn more
        </Link>
      </div>
    </section>
  );
}
