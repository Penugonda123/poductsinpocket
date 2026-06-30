import { Check } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { pricingPlans } from "@/lib/data";

export const metadata = {
  title: "Pricing",
  description: "products in pocket delivery and monthly ration pricing plans."
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        title="Pricing"
        eyebrow="Transparent store fees"
        description="Simple pickup, delivery, and monthly grocery support plans in rupees."
      />
      <section className="container-page grid gap-5 py-16 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <article key={plan.name} className={`surface rounded-md border p-6 shadow-line ${plan.highlighted ? "ring-2 ring-leaf-600" : ""}`}>
            {plan.highlighted ? <p className="mb-4 inline-flex rounded-full bg-leaf-700 px-3 py-1 text-xs font-bold text-white">Most popular</p> : null}
            <h2 className="text-2xl font-black">{plan.name}</h2>
            <p className="mt-4 text-4xl font-black text-leaf-700 dark:text-leaf-300">{plan.price}</p>
            <p className="mt-3 text-sm leading-6 text-muted">{plan.description}</p>
            <div className="mt-6 grid gap-3">
              {plan.features.map((feature) => (
                <p key={feature} className="flex gap-3 text-sm font-semibold">
                  <Check className="h-5 w-5 text-leaf-700 dark:text-leaf-300" />
                  {feature}
                </p>
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
