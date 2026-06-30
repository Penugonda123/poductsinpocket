import { PageHeader } from "@/components/shared/PageHeader";
import { faqs } from "@/lib/data";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about products in pocket online grocery shopping."
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        title="FAQ"
        eyebrow="Customer support"
        description="Answers for delivery, prices, accounts, payments, and store operations."
      />
      <section className="container-page grid gap-4 py-16">
        {faqs.map((faq) => (
          <details key={faq.question} className="surface rounded-md border p-5 shadow-line">
            <summary className="cursor-pointer text-lg font-black">{faq.question}</summary>
            <p className="mt-3 leading-7 text-muted">{faq.answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
