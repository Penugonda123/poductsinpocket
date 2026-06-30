import { CartClient } from "@/components/cart/CartClient";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Shopping Cart",
  description: "Add, remove, update quantities, apply coupons, and calculate order totals."
};

export default function CartPage() {
  return (
    <>
      <PageHeader title="Shopping Cart" eyebrow="Cart features" description="Update quantity, remove products, apply coupon, taxes, delivery charges, and total calculation." />
      <CartClient />
    </>
  );
}
