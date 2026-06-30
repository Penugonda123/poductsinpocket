import { WishlistClient } from "@/components/wishlist/WishlistClient";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = {
  title: "Wishlist",
  description: "Save favorite products, move to cart, and remove wishlist products."
};

export default function WishlistPage() {
  return (
    <>
      <PageHeader title="Wishlist" eyebrow="Favorite products" description="Save favorites, move products to cart, and remove products." />
      <WishlistClient />
    </>
  );
}
