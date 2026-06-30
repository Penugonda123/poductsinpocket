"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Share2, ShoppingBag, ShoppingCart, Star, ThumbsUp } from "lucide-react";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { products, sampleReviews } from "@/lib/data";
import { formatPrice, getDiscount } from "@/lib/utils";
import { addToCart, toggleWishlist } from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToast } from "@/store/uiSlice";
import { ProductCard } from "@/components/products/ProductCard";

export function ProductDetailClient({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector((state) => state.cart.wishlist.includes(product.id));
  const [activeImage, setActiveImage] = useState(product.images[0] ?? product.image);
  const [reviewRating, setReviewRating] = useState(5);
  const discount = getDiscount(product.price, product.mrp);
  const activeImageIsLocalPackage = activeImage.startsWith("/products/");
  const reviews = sampleReviews.filter((review) => review.productSlug === product.slug);
  const recommendations = useMemo(
    () => products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4),
    [product]
  );

  function addProduct() {
    dispatch(addToCart({ productId: product.id }));
    dispatch(addToast({ title: "Added to cart", description: product.name, type: "success" }));
  }

  function buyNow() {
    dispatch(addToCart({ productId: product.id }));
    dispatch(addToast({ title: "Ready for checkout", description: "Product added and checkout is ready.", type: "success" }));
  }

  function shareProduct() {
    navigator.clipboard?.writeText(window.location.href);
    dispatch(addToast({ title: "Product link copied", type: "success" }));
  }

  return (
    <>
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-md border bg-white" style={{ borderColor: "var(--border)" }}>
            <Image
              src={activeImage}
              alt={product.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={activeImageIsLocalPackage ? "object-contain p-4" : "object-cover"}
            />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {product.images.map((image) => (
              <button key={image} type="button" className="relative aspect-square overflow-hidden rounded-md border" style={{ borderColor: activeImage === image ? "#16a34a" : "var(--border)" }} onClick={() => setActiveImage(image)}>
                <Image
                  src={image}
                  alt={`${product.name} gallery image`}
                  fill
                  sizes="120px"
                  className={image.startsWith("/products/") ? "object-contain p-2" : "object-cover"}
                />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase text-leaf-700 dark:text-leaf-300">{product.brand}</p>
          <h1 className="mt-3 text-4xl font-black">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-sm font-bold text-yellow-900">
              <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
              {product.rating} ({product.reviews} ratings)
            </span>
            <span className="chip">{product.stock > 0 ? "In Stock" : "Out of Stock"}</span>
            {discount ? <span className="chip bg-limegold text-ink">{discount}% off</span> : null}
          </div>
          <p className="mt-6 text-4xl font-black text-leaf-700 dark:text-leaf-300">{formatPrice(product.price)}</p>
          {product.mrp ? <p className="mt-1 text-lg text-muted line-through">{formatPrice(product.mrp)}</p> : null}
          <p className="mt-6 leading-7 text-muted">{product.description}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button type="button" className="btn-primary" onClick={addProduct}><ShoppingCart className="h-4 w-4" /> Add to Cart</button>
            <Link href="/checkout" className="btn-primary" onClick={buyNow}><ShoppingBag className="h-4 w-4" /> Buy Now</Link>
            <button type="button" className="btn-secondary" onClick={() => dispatch(toggleWishlist(product.id))}><Heart className={isWishlisted ? "h-4 w-4 fill-red-500 text-red-500" : "h-4 w-4"} /> Add to Wishlist</button>
            <button type="button" className="btn-secondary" onClick={shareProduct}><Share2 className="h-4 w-4" /> Share Product</button>
          </div>
          <div className="mt-8">
            <h2 className="text-2xl font-black">Specifications</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {Object.entries(product.specifications).map(([key, value]) => (
                <p key={key} className="rounded-md border p-3 text-sm" style={{ borderColor: "var(--border)" }}>
                  <span className="block text-muted">{key}</span>
                  <span className="font-bold">{value}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="surface-soft py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <h2 className="text-2xl font-black">Reviews & Ratings</h2>
            <div className="mt-5 grid gap-4">
              {(reviews.length ? reviews : sampleReviews.slice(0, 2)).map((review) => (
                <article key={review.id} className="surface rounded-md border p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-black">{review.title}</p>
                      <p className="mt-1 text-sm text-muted">By {review.user} - {review.date}</p>
                    </div>
                    <span className="flex items-center gap-1 font-bold text-yellow-600"><Star className="h-4 w-4 fill-yellow-500" /> {review.rating}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">{review.comment}</p>
                  <button type="button" className="mt-3 flex items-center gap-2 text-sm font-bold text-leaf-700 dark:text-leaf-300"><ThumbsUp className="h-4 w-4" /> Helpful ({review.helpful})</button>
                </article>
              ))}
            </div>
          </div>
          <form className="surface h-fit rounded-md border p-5 shadow-line" onSubmit={(event) => { event.preventDefault(); dispatch(addToast({ title: "Review submitted", description: "POST /api/reviews is ready.", type: "success" })); }}>
            <h3 className="text-xl font-black">Write Review</h3>
            <div className="mt-4 flex gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button key={rating} type="button" aria-label={`${rating} star rating`} onClick={() => setReviewRating(rating)}>
                  <Star className={`h-6 w-6 ${rating <= reviewRating ? "fill-yellow-500 text-yellow-500" : "text-muted"}`} />
                </button>
              ))}
            </div>
            <input required placeholder="Review title" className="focus-ring mt-4 w-full rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
            <textarea required placeholder="Write your review" rows={5} className="focus-ring mt-3 w-full rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
            <input type="file" accept="image/*" className="mt-3 text-sm" />
            <button type="submit" className="btn-primary mt-5 w-full">Submit Review</button>
          </form>
        </div>
      </section>
      <section className="container-page py-16">
        <h2 className="text-2xl font-black">AI Product Recommendations</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {recommendations.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </>
  );
}
