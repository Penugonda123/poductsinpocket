import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqs } from "@/lib/data";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function FaqPreview() {
  return (
    <section className="surface-soft py-16">
      <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions before customers order"
            description="Clear answers reduce friction for first-time shoppers."
          />
          <Link href="/faq" className="btn-secondary mt-8">
            View all FAQ <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4">
          {faqs.slice(0, 4).map((faq) => (
            <details key={faq.question} className="surface rounded-md border p-5 shadow-line">
              <summary className="cursor-pointer font-bold">{faq.question}</summary>
              <p className="mt-3 text-sm leading-6 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
