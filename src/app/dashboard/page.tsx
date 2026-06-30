import { ShoppingBag, Truck, WalletCards } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { products } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export const metadata = {
  title: "Dashboard",
  description: "products in pocket customer dashboard."
};

export default function DashboardPage() {
  const recentItems = products.slice(0, 5);

  return (
    <>
      <PageHeader title="Dashboard" eyebrow="Customer dashboard" description="Order summary, saved baskets, delivery status, and rewards overview." />
      <section className="container-page py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [ShoppingBag, "Active Orders", "3"],
            [Truck, "Next Delivery", "Today 6 PM"],
            [WalletCards, "Monthly Savings", "Rs. 420"]
          ].map(([Icon, label, value]) => (
            <article key={String(label)} className="surface rounded-md border p-5 shadow-line">
              <Icon className="h-6 w-6 text-leaf-700 dark:text-leaf-300" />
              <p className="mt-4 text-sm text-muted">{String(label)}</p>
              <p className="mt-1 text-2xl font-black">{String(value)}</p>
            </article>
          ))}
        </div>
        <div className="surface mt-8 rounded-md border p-5 shadow-line">
          <h2 className="text-xl font-black">Repeat Basket</h2>
          <div className="mt-4 divide-y" style={{ borderColor: "var(--border)" }}>
            {recentItems.map((product) => (
              <div key={product.id} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-bold">{product.name}</p>
                  <p className="text-sm text-muted">{product.unit}</p>
                </div>
                <p className="font-black text-leaf-700 dark:text-leaf-300">{formatPrice(product.price)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
