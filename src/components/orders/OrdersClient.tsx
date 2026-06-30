"use client";

import Link from "next/link";
import { Download, PackageCheck, Truck, XCircle } from "lucide-react";
import { useState } from "react";
import { products, sampleOrders } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { useAppDispatch } from "@/store/hooks";
import { addToast } from "@/store/uiSlice";

export function OrdersClient() {
  const dispatch = useAppDispatch();
  const [cancelled, setCancelled] = useState<string[]>([]);

  function cancelOrder(id: string) {
    setCancelled((current) => [...current, id]);
    dispatch(addToast({ title: "Order cancelled", description: `${id} moved to Cancelled status.`, type: "success" }));
  }

  function invoice(id: string) {
    dispatch(addToast({ title: "Invoice ready", description: `Invoice download endpoint for ${id} is ready.`, type: "info" }));
  }

  return (
    <section className="container-page grid gap-6 py-16">
      {sampleOrders.map((order) => {
        const status = cancelled.includes(order.id) ? "Cancelled" : order.status;
        return (
          <article key={order.id} className="surface rounded-md border p-5 shadow-line">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm text-muted">{order.date}</p>
                <h2 className="mt-1 text-2xl font-black">{order.id}</h2>
                <p className="mt-2 inline-flex rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold text-leaf-800 dark:bg-leaf-900 dark:text-leaf-100">{status}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn-secondary" onClick={() => invoice(order.id)}><Download className="h-4 w-4" /> Download Invoice</button>
                {status !== "Delivered" && status !== "Cancelled" ? (
                  <button type="button" className="btn-secondary text-red-600" onClick={() => cancelOrder(order.id)}><XCircle className="h-4 w-4" /> Cancel Order</button>
                ) : null}
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {order.items.map((item) => {
                const product = products.find((entry) => entry.id === item.productId);
                if (!product) return null;
                return (
                  <Link key={item.productId} href={`/products/${product.slug}`} className="rounded-md border p-3 text-sm hover:border-leaf-500" style={{ borderColor: "var(--border)" }}>
                    <span className="block font-bold">{product.name}</span>
                    <span className="mt-1 block text-muted">Qty {item.quantity} · {formatPrice(product.price)}</span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-6">
              <p className="mb-3 flex items-center gap-2 font-bold"><Truck className="h-5 w-5 text-leaf-700 dark:text-leaf-300" /> Track Order</p>
              <div className="grid gap-3 md:grid-cols-5">
                {order.tracking.map((step) => (
                  <div key={step.label} className={`rounded-md border p-3 ${step.complete && status !== "Cancelled" ? "bg-leaf-50 dark:bg-leaf-900/30" : ""}`} style={{ borderColor: "var(--border)" }}>
                    <PackageCheck className={`h-5 w-5 ${step.complete && status !== "Cancelled" ? "text-leaf-700 dark:text-leaf-300" : "text-muted"}`} />
                    <p className="mt-2 text-sm font-bold">{step.label}</p>
                    <p className="mt-1 text-xs text-muted">{step.date ?? "Pending"}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-5 text-right text-lg font-black text-leaf-700 dark:text-leaf-300">{formatPrice(order.amount)}</p>
          </article>
        );
      })}
    </section>
  );
}
