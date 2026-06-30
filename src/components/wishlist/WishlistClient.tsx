"use client";

import { Heart } from "lucide-react";
import { products } from "@/lib/data";
import { addToCart, toggleWishlist } from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToast } from "@/store/uiSlice";
import { ProductCard } from "@/components/products/ProductCard";

export function WishlistClient() {
  const dispatch = useAppDispatch();
  const wishlist = useAppSelector((state) => state.cart.wishlist);
  const items = products.filter((product) => wishlist.includes(product.id));

  if (!items.length) {
    return (
      <section className="container-page py-16 text-center">
        <Heart className="mx-auto h-12 w-12 text-leaf-700 dark:text-leaf-300" />
        <h2 className="mt-4 text-3xl font-black">No wishlist products yet</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">Tap the heart icon on products to save favorites here.</p>
      </section>
    );
  }

  return (
    <section className="container-page py-16">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">{items.length} saved favorite products</p>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            items.forEach((product) => dispatch(addToCart({ productId: product.id })));
            dispatch(addToast({ title: "Wishlist moved to cart", type: "success" }));
          }}
        >
          Move All to Cart
        </button>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product) => (
          <div key={product.id}>
            <ProductCard product={product} />
            <button type="button" className="btn-secondary mt-3 w-full text-red-600" onClick={() => dispatch(toggleWishlist(product.id))}>
              Remove Product
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
