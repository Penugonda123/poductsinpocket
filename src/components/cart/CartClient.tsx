"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { products } from "@/lib/data";
import { calculateOrderTotals, formatPrice } from "@/lib/utils";
import { removeFromCart, updateQuantity } from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToast } from "@/store/uiSlice";

export function CartClient() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const [coupon, setCoupon] = useState("");
  const rows = items
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) }))
    .filter((row): row is { productId: string; quantity: number; product: (typeof products)[number] } => Boolean(row.product));
  const totals = useMemo(() => calculateOrderTotals(rows.map((row) => ({ price: row.product.price, quantity: row.quantity })), coupon), [coupon, rows]);

  function applyCoupon() {
    dispatch(addToast({ title: coupon.trim().toUpperCase() === "KIRANA10" ? "Coupon applied" : "Invalid coupon", description: "Try KIRANA10 for demo discount.", type: coupon.trim().toUpperCase() === "KIRANA10" ? "success" : "error" }));
  }

  if (!rows.length) {
    return (
      <section className="container-page py-16 text-center">
        <ShoppingCart className="mx-auto h-12 w-12 text-leaf-700 dark:text-leaf-300" />
        <h2 className="mt-4 text-3xl font-black">Your cart is empty</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">Add products from the catalog, then return here for coupon, tax, delivery, and checkout totals.</p>
        <Link href="/products" className="btn-primary mt-8">Shop Products</Link>
      </section>
    );
  }

  return (
    <section className="container-page grid gap-8 py-16 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="surface rounded-md border shadow-line">
        {rows.map((row) => (
          <div key={row.productId} className="grid gap-4 border-b p-5 last:border-b-0 sm:grid-cols-[96px_1fr_auto]" style={{ borderColor: "var(--border)" }}>
            <div className="relative h-24 overflow-hidden rounded-md">
              <Image src={row.product.image} alt={row.product.alt} fill sizes="96px" className="object-cover" />
            </div>
            <div>
              <Link href={`/products/${row.product.slug}`} className="font-black hover:text-leaf-700 dark:hover:text-leaf-300">{row.product.name}</Link>
              <p className="mt-1 text-sm text-muted">{row.product.brand} · {row.product.unit}</p>
              <p className="mt-3 text-lg font-black text-leaf-700 dark:text-leaf-300">{formatPrice(row.product.price)}</p>
            </div>
            <div className="flex items-center gap-2 sm:flex-col sm:items-end">
              <div className="flex items-center rounded-md border" style={{ borderColor: "var(--border)" }}>
                <button type="button" className="focus-ring p-2" onClick={() => dispatch(updateQuantity({ productId: row.productId, quantity: row.quantity - 1 }))}><Minus className="h-4 w-4" /></button>
                <span className="min-w-10 text-center font-bold">{row.quantity}</span>
                <button type="button" className="focus-ring p-2" onClick={() => dispatch(updateQuantity({ productId: row.productId, quantity: row.quantity + 1 }))}><Plus className="h-4 w-4" /></button>
              </div>
              <button type="button" className="focus-ring rounded-md p-2 text-red-600" aria-label={`Remove ${row.product.name}`} onClick={() => dispatch(removeFromCart(row.productId))}>
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
      <aside className="surface h-fit rounded-md border p-6 shadow-soft">
        <h2 className="text-2xl font-black">Order Summary</h2>
        <div className="mt-5 flex gap-2">
          <input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Coupon: KIRANA10" className="focus-ring min-w-0 flex-1 rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
          <button type="button" className="btn-secondary" onClick={applyCoupon}>Apply</button>
        </div>
        <div className="mt-6 grid gap-3 text-sm">
          {[
            ["Subtotal", totals.subtotal],
            ["Coupon Discount", -totals.couponDiscount],
            ["Taxes (5%)", totals.taxes],
            ["Delivery Charges", totals.delivery],
            ["Final Amount", totals.total]
          ].map(([label, value]) => (
            <p key={String(label)} className="flex justify-between gap-4">
              <span className={label === "Final Amount" ? "font-black" : "text-muted"}>{String(label)}</span>
              <span className={label === "Final Amount" ? "text-lg font-black text-leaf-700 dark:text-leaf-300" : "font-bold"}>{formatPrice(Number(value))}</span>
            </p>
          ))}
        </div>
        <Link href="/checkout" className="btn-primary mt-6 w-full">Proceed to Checkout</Link>
      </aside>
    </section>
  );
}
