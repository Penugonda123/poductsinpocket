import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function BlogPreview() {
  return (
    <section className="container-page py-16">
      <SectionHeading
        align="center"
        eyebrow="Blog"
        title="Helpful grocery tips for everyday homes"
        description="SEO-friendly content previews for search traffic and customer education."
      />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group surface overflow-hidden rounded-md border shadow-line transition hover:-translate-y-1 hover:shadow-soft">
            <div className="relative h-52 overflow-hidden">
              <Image src={post.image} alt={post.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <p className="flex items-center gap-2 text-sm text-muted">
                <CalendarDays className="h-4 w-4" />
                {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </p>
              <h3 className="mt-3 text-lg font-black leading-6">{post.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
