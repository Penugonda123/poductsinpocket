import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ChatbotWidget } from "@/components/shared/ChatbotWidget";
import { PwaRegister } from "@/components/shared/PwaRegister";
import { Providers } from "@/components/shared/Providers";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL("https://productsinpocket.in"),
  title: {
    default: `${siteConfig.name} | Online Grocery Store India`,
    template: `%s | ${siteConfig.name}`
  },
  description:
    "products in pocket is a modern online grocery store for Indian customers with fresh produce, staples, dairy, snacks, beverages, and household essentials.",
  keywords: [
    "products in pocket",
    "online grocery India",
    "kirana store",
    "fresh vegetables",
    "Indian grocery delivery"
  ],
  openGraph: {
    title: `${siteConfig.name} | Online Grocery Store India`,
    description: "Fresh groceries, rupee pricing, local delivery, and category-wise shopping.",
    images: [
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80"
    ]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: siteConfig.name,
    address: siteConfig.address,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "Rs.",
    servesCuisine: "Indian groceries"
  };

  return (
    <html lang="en-IN" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Providers>
          <PwaRegister />
          <a href="#main-content" className="skip-link">Skip to content</a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <ChatbotWidget />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
