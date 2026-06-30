"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, ShieldCheck, Truck } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1800&q=85"
        alt="Fresh grocery produce arranged at products in pocket"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071108]/90 via-[#071108]/68 to-[#071108]/28" />
      <div className="container-page relative z-10 flex min-h-[calc(100vh-5rem)] items-center py-20">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl text-white">
          <p className="inline-flex rounded-full bg-white/12 px-4 py-2 text-sm font-bold text-limegold ring-1 ring-white/18">
            Modern ecommerce store for Indian customers
          </p>
          <h1 className="mt-6 text-4xl font-black leading-tight sm:text-6xl">
            {siteConfig.name}: groceries, electronics, fashion, books, and home essentials in one fast store.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
            Shop category-wise products with advanced search, cart, checkout, order tracking,
            wishlist, reviews, notifications, admin tools, and API-ready backend routes.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/products" className="btn-primary">
              Start Shopping <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center rounded-md border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Explore Services
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              [Leaf, "Category-wise products"],
              [Truck, "Same-day delivery"],
              [ShieldCheck, "Secure checkout ready"]
            ].map(([Icon, label]) => (
              <div key={String(label)} className="rounded-md border border-white/12 bg-white/10 p-4 backdrop-blur">
                <Icon className="h-5 w-5 text-limegold" />
                <p className="mt-3 text-sm font-bold">{String(label)}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
