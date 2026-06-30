import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { blogPosts } from "@/lib/data";

export const metadata = {
  title: "Blog",
  description: "Grocery shopping tips, storage guides, and Indian household planning articles."
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Blog"
        eyebrow="Grocery guides"
        description="Helpful content for smarter Indian grocery shopping."
      />
      <section className="container-page grid gap-6 py-16 md:grid-cols-3">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group surface overflow-hidden rounded-md border shadow-line transition hover:-translate-y-1 hover:shadow-soft">
            <div className="relative h-56 overflow-hidden">
              <Image src={post.image} alt={post.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <p className="text-sm font-bold text-leaf-700 dark:text-leaf-300">{post.category}</p>
              <h2 className="mt-3 text-xl font-black leading-7">{post.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{post.excerpt}</p>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                <CalendarDays className="h-4 w-4" />
                {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {post.readTime}
              </p>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
