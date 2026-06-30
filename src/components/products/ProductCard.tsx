"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice, getDiscount } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart, toggleWishlist } from "@/store/cartSlice";
import { addToast } from "@/store/uiSlice";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector((state) => state.cart.wishlist.includes(product.id));
  const discount = getDiscount(product.price, product.mrp);
  const isLocalPackageImage = product.image.startsWith("/products/");

  function addProduct() {
    dispatch(addToCart({ productId: product.id }));
    dispatch(addToast({ title: "Added to cart", description: product.name, type: "success" }));
  }

  function wishlistProduct() {
    dispatch(toggleWishlist(product.id));
    dispatch(addToast({ title: isWishlisted ? "Removed from wishlist" : "Saved to wishlist", description: product.name, type: "info" }));
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35 }}
      className="group surface overflow-hidden rounded-md border shadow-line transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white dark:bg-leaf-950">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className={`${isLocalPackageImage ? "object-contain p-3" : "object-cover"} transition duration-500 group-hover:scale-105`}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {product.badge ? <span className="rounded-full bg-leaf-700 px-2.5 py-1 text-xs font-bold text-white">{product.badge}</span> : null}
          {discount ? <span className="rounded-full bg-limegold px-2.5 py-1 text-xs font-bold text-ink">{discount}% off</span> : null}
        </div>
        <button
          type="button"
          aria-label={`${isWishlisted ? "Remove" : "Add"} ${product.name} from wishlist`}
          className="focus-ring absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-md bg-white/90 text-ink shadow-soft transition hover:bg-white"
          onClick={wishlistProduct}
        >
          <Heart className={isWishlisted ? "h-5 w-5 fill-red-500 text-red-500" : "h-5 w-5"} />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-muted">{product.brand} - {product.unit}</span>
          <span className="flex items-center gap-1 font-semibold text-yellow-600">
            <Star className="h-4 w-4 fill-yellow-500" />
            {product.rating}
          </span>
        </div>
        <Link href={`/products/${product.slug}`} className="focus-ring rounded-md">
          <h3 className="mt-2 min-h-12 text-base font-black leading-6 transition hover:text-leaf-700 dark:hover:text-leaf-300">{product.name}</h3>
        </Link>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-muted">{product.description}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xl font-black text-leaf-700 dark:text-leaf-300">{formatPrice(product.price)}</p>
            {product.mrp ? <p className="text-sm text-muted line-through">{formatPrice(product.mrp)}</p> : null}
          </div>
          <p className="text-xs text-muted">{product.stock} in stock</p>
        </div>
        <button type="button" className="btn-primary mt-4 w-full" onClick={addProduct}>
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
        <Link href={`/products/${product.slug}`} className="btn-secondary mt-3 w-full">
          <Eye className="h-4 w-4" />
          View Details
        </Link>
      </div>
    </motion.article>
  );
}
