import { CheckoutClient } from "@/components/checkout/CheckoutClient";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Checkout",
  description: "Checkout with shipping details, payment methods, taxes, delivery charges, and final order summary."
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader title="Checkout" eyebrow="Secure checkout" description="Shipping details, UPI, cards, net banking, cash on delivery, taxes, delivery, and final amount." />
      <CheckoutClient />
    </>
  );
}
