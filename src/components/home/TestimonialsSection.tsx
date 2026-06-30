import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function TestimonialsSection() {
  return (
    <section className="container-page py-16">
      <SectionHeading
        align="center"
        eyebrow="Testimonials"
        title="Customers want fresh, fast, and familiar"
        description="Short, trust-building review cards for conversion on the homepage."
      />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="surface rounded-md border p-6 shadow-line">
            <div className="flex gap-1 text-yellow-500">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-5 leading-7 text-muted">"{testimonial.quote}"</p>
            <div className="mt-6">
              <p className="font-black">{testimonial.name}</p>
              <p className="text-sm text-muted">{testimonial.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
