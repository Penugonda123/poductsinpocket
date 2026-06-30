import { PageHeader } from "@/components/shared/PageHeader";
import { ProductsClient } from "@/components/products/ProductsClient";

export const metadata = {
  title: "Products",
  description: "Shop products in pocket products by grocery category with rupee pricing."
};

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <PageHeader
        title="Products"
        eyebrow="Category-wise grocery catalog"
        description="Fresh produce, staples, dairy, snacks, beverages, and household essentials with smart filters."
        image="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1600&q=85"
      />
      <ProductsClient initialCategory={params.category} />
    </>
  );
}
