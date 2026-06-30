import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FeatureBand } from "@/components/home/FeatureBand";

export const metadata = {
  title: "Services",
  description: "products in pocket grocery services including delivery, pickup, and monthly ration plans."
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        eyebrow="Delivery, pickup, and monthly grocery support"
        description="Customer-friendly services for fresh daily orders and planned household grocery shopping."
      />
      <ServicesSection />
      <FeatureBand />
      <section className="container-page py-16 text-center">
        <h2 className="text-3xl font-black">Ready to build your grocery basket?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          Browse by category, search by product name, and save your favorite items.
        </p>
        <Link href="/products" className="btn-primary mt-8">
          Shop products <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
