import Image from "next/image";
import { PageHeader } from "@/components/shared/PageHeader";
import { services, siteConfig } from "@/lib/data";

export const metadata = {
  title: "About Us",
  description: "Learn about products in pocket, a modern Indian grocery store website."
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        eyebrow={siteConfig.name}
        description="A neighborhood kirana store experience rebuilt as a fast, friendly online grocery website."
        image="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1600&q=85"
      />
      <section className="container-page grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-black">Freshness, value, and trust in one basket.</h2>
          <p className="mt-5 leading-7 text-muted">
            products in pocket serves Indian households with daily essentials, fresh produce, and
            carefully organized categories. This website gives customers a familiar store
            experience with faster search, mobile-first browsing, and clear rupee pricing.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["30+", "Demo products"],
              ["6", "Core categories"],
              ["24 hr", "Order support"]
            ].map(([value, label]) => (
              <div key={label} className="surface rounded-md border p-4 text-center">
                <p className="text-2xl font-black text-leaf-700 dark:text-leaf-300">{value}</p>
                <p className="mt-1 text-sm text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-md">
          <Image src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1100&q=85" alt="Customer shopping in a grocery store aisle" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
      <section className="surface-soft py-16">
        <div className="container-page grid gap-5 md:grid-cols-4">
          {services.map((service) => (
            <article key={service.title} className="surface rounded-md border p-5">
              <h3 className="text-lg font-black">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
