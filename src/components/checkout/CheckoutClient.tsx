"use client";

import Link from "next/link";
import { CreditCard, MapPin, PackageCheck } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { paymentMethods, products } from "@/lib/data";
import { calculateOrderTotals, formatPrice } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearCart } from "@/store/cartSlice";
import { addToast } from "@/store/uiSlice";

export function CheckoutClient() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const [method, setMethod] = useState("UPI");
  const rows = items
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) }))
    .filter((row): row is { productId: string; quantity: number; product: (typeof products)[number] } => Boolean(row.product));
  const totals = useMemo(() => calculateOrderTotals(rows.map((row) => ({ price: row.product.price, quantity: row.quantity }))), [rows]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch(clearCart());
    dispatch(addToast({ title: "Order placed", description: "POST /api/orders is ready for backend connection.", type: "success" }));
  }

  return (
    <section className="container-page grid gap-8 py-16 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={submit} className="surface rounded-md border p-6 shadow-soft">
        <h2 className="flex items-center gap-2 text-2xl font-black"><MapPin className="h-6 w-6 text-leaf-700 dark:text-leaf-300" /> Shipping Details</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {["Name", "Phone Number"].map((label) => (
            <label key={label} className="text-sm font-semibold">
              {label}
              <input required className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
            </label>
          ))}
          <label className="text-sm font-semibold sm:col-span-2">
            Address
            <textarea required rows={4} className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
          </label>
        </div>
        <h2 className="mt-8 flex items-center gap-2 text-2xl font-black"><CreditCard className="h-6 w-6 text-leaf-700 dark:text-leaf-300" /> Payment Method</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {paymentMethods.map((item) => (
            <label key={item} className={`rounded-md border p-4 text-sm font-bold ${method === item ? "border-leaf-600 bg-leaf-50 text-leaf-900 dark:bg-leaf-900/40 dark:text-leaf-100" : ""}`} style={{ borderColor: method === item ? undefined : "var(--border)" }}>
              <input type="radio" name="paymentMethod" value={item} checked={method === item} onChange={() => setMethod(item)} className="mr-2 accent-leaf-700" />
              {item}
            </label>
          ))}
        </div>
        <button type="submit" className="btn-primary mt-8 w-full">Place Order</button>
      </form>
      <aside className="surface h-fit rounded-md border p-6 shadow-line">
        <h2 className="flex items-center gap-2 text-2xl font-black"><PackageCheck className="h-6 w-6 text-leaf-700 dark:text-leaf-300" /> Order Summary</h2>
        {!rows.length ? (
          <div className="mt-5 rounded-md border p-5 text-center" style={{ borderColor: "var(--border)" }}>
            <p className="font-bold">Cart is empty</p>
            <Link href="/products" className="btn-secondary mt-4">Add Products</Link>
          </div>
        ) : (
          <>
            <div className="mt-5 grid gap-4">
              {rows.map((row) => (
                <p key={row.productId} className="flex justify-between gap-4 text-sm">
                  <span>{row.product.name} × {row.quantity}</span>
                  <span className="font-bold">{formatPrice(row.product.price * row.quantity)}</span>
                </p>
              ))}
            </div>
            <div className="mt-6 grid gap-3 border-t pt-5 text-sm" style={{ borderColor: "var(--border)" }}>
              <p className="flex justify-between"><span className="text-muted">Taxes</span><strong>{formatPrice(totals.taxes)}</strong></p>
              <p className="flex justify-between"><span className="text-muted">Delivery Charges</span><strong>{formatPrice(totals.delivery)}</strong></p>
              <p className="flex justify-between text-lg"><span className="font-black">Final Amount</span><strong className="text-leaf-700 dark:text-leaf-300">{formatPrice(totals.total)}</strong></p>
            </div>
          </>
        )}
      </aside>
    </section>
  );
}
