import { Check, Sparkles } from "lucide-react";
import { features } from "@/lib/data";

export function FeatureBand() {
  return (
    <section className="bg-leaf-800 py-16 text-white">
      <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-limegold">
            <Sparkles className="h-4 w-4" />
            Modern ecommerce stack
          </p>
          <h2 className="mt-5 text-3xl font-black sm:text-4xl">Fast, responsive, animated, and ready to grow.</h2>
          <p className="mt-4 leading-7 text-white/72">
            The interface now covers a full ecommerce workflow: authentication, products, detail pages,
            cart, checkout, orders, reviews, notifications, support, and admin APIs.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature} className="rounded-md border border-white/12 bg-white/10 p-4">
              <Check className="h-5 w-5 text-limegold" />
              <p className="mt-3 text-sm font-bold">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
