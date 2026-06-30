import { Bell, Mail, PackageCheck, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { notifications } from "@/lib/data";

export const metadata = {
  title: "Notifications",
  description: "Order updates, offers, new product alerts, and email notifications."
};

const icons = {
  order: PackageCheck,
  offer: Sparkles,
  product: Bell,
  email: Mail
};

export default function NotificationsPage() {
  return (
    <>
      <PageHeader title="Notifications" eyebrow="Real-time ready" description="Order updates, offers, new product alerts, registration success, order confirmation, and password reset emails." />
      <section className="container-page grid gap-4 py-16">
        {notifications.map((item) => {
          const Icon = icons[item.type];
          return (
            <article key={item.id} className="surface flex gap-4 rounded-md border p-5 shadow-line">
              <div className="grid h-11 w-11 place-items-center rounded-md bg-leaf-100 text-leaf-800 dark:bg-leaf-900 dark:text-leaf-100">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-black">{item.title} {item.unread ? <span className="ml-2 rounded-full bg-limegold px-2 py-0.5 text-[10px] text-ink">NEW</span> : null}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{item.message}</p>
                <p className="mt-2 text-xs font-semibold text-muted">{item.date}</p>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
