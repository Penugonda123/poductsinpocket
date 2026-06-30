import { ContactSection } from "@/components/home/ContactSection";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Contact",
  description: "Contact products in pocket for grocery orders and support."
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        eyebrow="We are here to help"
        description="Send a message for product availability, delivery zones, monthly ration plans, or bulk grocery orders."
        image="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1600&q=85"
      />
      <ContactSection />
    </>
  );
}
