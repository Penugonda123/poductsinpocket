import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Settings",
  description: "products in pocket customer settings."
};

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" eyebrow="Preferences" description="Manage notifications, delivery preferences, and account privacy." />
      <section className="container-page py-16">
        <div className="surface mx-auto max-w-2xl rounded-md border p-6 shadow-line">
          {[
            ["Order status notifications", "Receive updates for packing, dispatch, and delivery."],
            ["Weekly offers newsletter", "Get category-wise offers and new arrivals."],
            ["Monthly ration reminders", "Remind me before my staple basket runs low."],
            ["Low-stock product alerts", "Alert me when saved items are almost out of stock."]
          ].map(([title, description]) => (
            <label key={title} className="flex items-start justify-between gap-4 border-b py-5 last:border-b-0" style={{ borderColor: "var(--border)" }}>
              <span>
                <span className="block font-bold">{title}</span>
                <span className="mt-1 block text-sm text-muted">{description}</span>
              </span>
              <input type="checkbox" defaultChecked className="mt-1 h-5 w-5 accent-leaf-700" />
            </label>
          ))}
        </div>
      </section>
    </>
  );
}
