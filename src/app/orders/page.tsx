import { OrdersClient } from "@/components/orders/OrdersClient";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Orders",
  description: "View orders, track orders, cancel orders, and download invoices."
};

export default function OrdersPage() {
  return (
    <>
      <PageHeader title="Order Management" eyebrow="User orders" description="View orders, track orders, cancel orders, download invoices, and see order status." />
      <OrdersClient />
    </>
  );
}
