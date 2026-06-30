import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Terms & Conditions",
  description: "products in pocket terms and conditions."
};

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms & Conditions" eyebrow="Store policy" description="Demo legal terms for grocery ordering, delivery, and customer accounts." />
      <section className="container-page py-16">
        <div className="surface mx-auto max-w-3xl rounded-md border p-6 leading-7 shadow-line">
          {[
            ["Orders", "Orders are accepted subject to product availability, delivery zone, and store operating hours."],
            ["Pricing", "Prices are shown in Indian rupees and may change for fresh produce or market-linked staples."],
            ["Delivery", "Delivery times are estimates. Customers should provide accurate address and contact details."],
            ["Returns", "Damaged or incorrect items should be reported on the same day with order details."],
            ["Accounts", "Customers are responsible for maintaining accurate account and profile information."]
          ].map(([title, body]) => (
            <section key={title} className="mb-6 last:mb-0">
              <h2 className="text-xl font-black">{title}</h2>
              <p className="mt-2 text-muted">{body}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
