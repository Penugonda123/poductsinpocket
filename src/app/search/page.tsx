import { SearchClient } from "@/components/search/SearchClient";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Advanced Search",
  description: "Search products, categories, auto suggestions, and recent searches."
};

export default function SearchPage() {
  return (
    <>
      <PageHeader title="Advanced Search" eyebrow="Search system" description="Search products, categories, brands, auto suggestions, and recent searches." />
      <SearchClient />
    </>
  );
}
