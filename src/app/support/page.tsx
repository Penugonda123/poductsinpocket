import { Headphones, Mail, Phone } from "lucide-react";
import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/shared/PageHeader";
import { faqs, siteConfig } from "@/lib/data";

export const metadata = {
  title: "Contact & Support",
  description: "Contact form, email support, phone support, FAQ, and help center."
};

export default function SupportPage() {
  return (
    <>
      <PageHeader title="Contact & Support" eyebrow="Help center" description="Contact form, email support, phone support, common questions, and chatbot support." />
      <section className="container-page grid gap-5 py-12 md:grid-cols-3">
        {[
          [Headphones, "Help Center", "Chatbot support is available from the floating chat button."],
          [Mail, "Email Support", siteConfig.email],
          [Phone, "Phone Support", siteConfig.phone]
        ].map(([Icon, title, text]) => (
          <article key={String(title)} className="surface rounded-md border p-5 shadow-line">
            <Icon className="h-6 w-6 text-leaf-700 dark:text-leaf-300" />
            <h2 className="mt-4 text-xl font-black">{String(title)}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{String(text)}</p>
          </article>
        ))}
      </section>
      <ContactSection />
      <section className="surface-soft py-16">
        <div className="container-page">
          <h2 className="text-2xl font-black">Common Questions</h2>
          <div className="mt-5 grid gap-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="surface rounded-md border p-5">
                <summary className="cursor-pointer font-bold">{faq.question}</summary>
                <p className="mt-3 text-sm leading-6 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
