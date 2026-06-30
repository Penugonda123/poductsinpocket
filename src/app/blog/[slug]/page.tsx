import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/PageHeader";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  return {
    title: post?.title ?? "Blog Post",
    description: post?.excerpt
  };
}

export default async function SingleBlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <PageHeader
        title={post.title}
        eyebrow={post.category}
        description={post.excerpt}
        image={post.image}
      />
      <article className="container-page py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold text-muted">
            {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {post.readTime}
          </p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-md">
            <Image src={post.image} alt={post.title} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
          <div className="prose prose-lg mt-8 max-w-none dark:prose-invert prose-p:text-muted">
            {post.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
