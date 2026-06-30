import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Privacy Policy",
  description: "products in pocket privacy policy."
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" eyebrow="Customer privacy" description="How customer information can be handled for orders and support." />
      <section className="container-page py-16">
        <div className="surface mx-auto max-w-3xl rounded-md border p-6 leading-7 shadow-line">
          {[
            ["Information collected", "The website may collect name, email, phone, address, cart details, and order preferences."],
            ["Use of data", "Customer information is used for order processing, support, delivery updates, and newsletter communication."],
            ["Data protection", "Production deployment should connect secure authentication, HTTPS, and trusted payment providers."],
            ["Marketing", "Customers can unsubscribe from newsletters and promotional updates."],
            ["Contact", "Privacy questions can be sent to the store email listed in the footer."]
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
