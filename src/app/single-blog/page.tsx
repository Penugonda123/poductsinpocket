import { redirect } from "next/navigation";
import { blogPosts } from "@/lib/data";

export default function SingleBlogAliasPage() {
  redirect(`/blog/${blogPosts[0].slug}`);
}
