import { Clock3, PackageCheck, Repeat2, Truck } from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "@/components/shared/SectionHeading";

const icons = [Truck, PackageCheck, Repeat2, Clock3];

export function ServicesSection() {
  return (
    <section className="container-page py-16">
      <SectionHeading
        align="center"
        eyebrow="Services"
        title="Built for the way Indian families shop"
        description="From quick milk orders to monthly ration baskets, every flow is made easy."
      />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = icons[index];
          return (
            <article key={service.title} className="surface rounded-md border p-5 shadow-line transition hover:-translate-y-1 hover:shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-md bg-leaf-100 text-leaf-800 dark:bg-leaf-900 dark:text-leaf-100">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-black">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
