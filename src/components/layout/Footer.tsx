import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { categories, siteConfig } from "@/lib/data";
import { LeadForm } from "@/components/shared/LeadForm";

export function Footer() {
  return (
    <footer className="border-t bg-[#101a12] text-white" style={{ borderColor: "var(--border)" }}>
      <section className="container-page grid gap-8 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase text-limegold">products in pocket newsletter</p>
          <h2 className="mt-3 text-3xl font-black">Get fresh deals before your next grocery run.</h2>
          <p className="mt-3 max-w-2xl text-white/70">
            Weekly offers, fresh arrivals, and monthly ration reminders straight to your inbox.
          </p>
        </div>
        <LeadForm source="newsletter" compact />
      </section>
      <div className="border-t border-white/10">
        <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-md bg-leaf-600 text-lg font-black">
                PP
              </span>
              <span>
                <span className="block text-lg font-black">{siteConfig.name}</span>
                <span className="block text-xs text-white/60">Fresh Indian groceries</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-white/70">{siteConfig.tagline}</p>
            <div className="mt-5 flex gap-2">
              {[Facebook, Instagram, Twitter].map((Icon, index) => (
                <a key={index} href="#" aria-label="Social profile" className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-white/80 transition hover:bg-white/10">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-bold">Shop Categories</p>
            <div className="mt-4 grid gap-3 text-sm text-white/70">
              {categories.map((category) => (
                <Link key={category.id} href={`/products?category=${category.id}`} className="hover:text-white">
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="font-bold">Pages</p>
            <div className="mt-4 grid gap-3 text-sm text-white/70">
              {[
                ["About Us", "/about"],
                ["Services", "/services"],
                ["Search", "/search"],
                ["Orders", "/orders"],
                ["Wishlist", "/wishlist"],
                ["API Docs", "/api-docs"],
                ["FAQ", "/faq"],
                ["Blog", "/blog"],
                ["Terms & Conditions", "/terms"],
                ["Privacy Policy", "/privacy"]
              ].map(([label, href]) => (
                <Link key={href} href={href} className="hover:text-white">
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="font-bold">Contact</p>
            <div className="mt-4 grid gap-4 text-sm text-white/70">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-limegold" />
                {siteConfig.address}
              </p>
              <p className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-limegold" />
                {siteConfig.phone}
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-limegold" />
                {siteConfig.email}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container-page flex flex-col gap-3 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Axios, and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
