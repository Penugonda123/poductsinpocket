"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  Languages,
  UserRound,
  X
} from "lucide-react";
import { useMemo, useState } from "react";
import { categories, languages, products, siteConfig } from "@/lib/data";
import { cn, formatPrice } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTheme } from "@/store/uiSlice";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );
  const wishlistCount = useAppSelector((state) => state.cart.wishlist.length);
  const theme = useAppSelector((state) => state.ui.theme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("en");

  const results = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) {
      return products.slice(0, 6);
    }

    return products
      .filter(
        (product) =>
          product.name.toLowerCase().includes(clean) ||
          product.tags.some((tag) => tag.toLowerCase().includes(clean))
      )
      .slice(0, 8);
  }, [query]);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    dispatch(setTheme(nextTheme));
    window.localStorage.setItem("products-in-pocket-theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-xl dark:bg-[#0d160f]/90" style={{ borderColor: "var(--border)" }}>
        <div className="hidden border-b py-2 text-sm text-muted lg:block" style={{ borderColor: "var(--border)" }}>
          <div className="container-page flex items-center justify-between">
            <p>Free local delivery over Rs. 999. Smart shopping across groceries, books, fashion, home, and electronics.</p>
            <p>{siteConfig.phone} | {siteConfig.email}</p>
          </div>
        </div>
        <div className="container-page flex h-20 items-center gap-4">
          <Link href="/" className="focus-ring flex items-center gap-3 rounded-md" aria-label="products in pocket home">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-leaf-700 text-lg font-black text-white">
              PP
            </span>
            <span>
              <span className="block text-lg font-black leading-5">{siteConfig.name}</span>
              <span className="block text-xs font-medium text-muted">Smart Mart India</span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) =>
              item.label === "Products" ? (
                <div key={item.href} className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
                  <Link
                    href={item.href}
                    className={cn(
                      "focus-ring inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition hover:text-leaf-700 dark:hover:text-leaf-300",
                      pathname === item.href && "text-leaf-700 dark:text-leaf-300"
                    )}
                  >
                    Products
                    <ChevronDown className="h-4 w-4" />
                  </Link>
                  <AnimatePresence>
                    {megaOpen ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="surface absolute left-1/2 top-full w-[760px] -translate-x-1/2 rounded-md border p-5 shadow-soft"
                      >
                        <div className="grid grid-cols-3 gap-4">
                          {categories.map((category) => (
                            <Link
                              key={category.id}
                              href={`/products?category=${category.id}`}
                              className="group rounded-md p-3 transition hover:bg-leaf-50 dark:hover:bg-leaf-900/30"
                            >
                              <div className="relative h-24 overflow-hidden rounded-md">
                                <Image src={category.image} alt={`${category.name} category`} fill sizes="240px" className="object-cover transition duration-500 group-hover:scale-105" />
                              </div>
                              <p className="mt-3 font-bold">{category.name}</p>
                              <p className="mt-1 text-xs leading-5 text-muted">{category.description}</p>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "focus-ring rounded-md px-3 py-2 text-sm font-semibold transition hover:text-leaf-700 dark:hover:text-leaf-300",
                    pathname === item.href && "text-leaf-700 dark:text-leaf-300"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-3">
            <button type="button" aria-label="Search products" className="focus-ring rounded-md p-2 hover:bg-leaf-50 dark:hover:bg-leaf-900/30" onClick={() => setSearchOpen(true)}>
              <Search className="h-5 w-5" />
            </button>
            <button type="button" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} className="focus-ring rounded-md p-2 hover:bg-leaf-50 dark:hover:bg-leaf-900/30" onClick={toggleTheme}>
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <label className="focus-ring hidden items-center gap-1 rounded-md p-2 text-sm font-semibold hover:bg-leaf-50 dark:hover:bg-leaf-900/30 md:flex">
              <Languages className="h-5 w-5" />
              <span className="sr-only">Language</span>
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="bg-transparent text-xs outline-none"
                aria-label="Choose language"
              >
                {languages.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <Link href="/profile" aria-label="User profile" className="focus-ring hidden rounded-md p-2 hover:bg-leaf-50 dark:hover:bg-leaf-900/30 sm:inline-flex">
              <UserRound className="h-5 w-5" />
            </Link>
            <Link href="/wishlist" aria-label="Wishlist" className="focus-ring relative rounded-md p-2 hover:bg-leaf-50 dark:hover:bg-leaf-900/30">
              <Heart className="h-5 w-5" />
              {wishlistCount ? <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-limegold px-1 text-[11px] font-bold text-ink">{wishlistCount}</span> : null}
            </Link>
            <Link href="/cart" aria-label="Shopping cart" className="focus-ring relative rounded-md bg-leaf-700 p-2 text-white hover:bg-leaf-800">
              <ShoppingBag className="h-5 w-5" />
              {cartCount ? <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-limegold px-1 text-[11px] font-bold text-ink">{cartCount}</span> : null}
            </Link>
            <button type="button" aria-label="Open menu" className="focus-ring rounded-md p-2 hover:bg-leaf-50 dark:hover:bg-leaf-900/30 lg:hidden" onClick={() => setMenuOpen(true)}>
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div className="fixed inset-0 z-[80] bg-black/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 240 }} className="surface ml-auto h-full w-full max-w-sm border-l p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <p className="text-lg font-black">{siteConfig.name}</p>
                <button type="button" aria-label="Close menu" className="focus-ring rounded-md p-2" onClick={() => setMenuOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-8 grid gap-2" aria-label="Mobile navigation">
                {[...navItems, { href: "/cart", label: "Cart" }, { href: "/orders", label: "Orders" }, { href: "/wishlist", label: "Wishlist" }, { href: "/api-docs", label: "API Docs" }].map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="focus-ring rounded-md px-3 py-3 font-semibold hover:bg-leaf-50 dark:hover:bg-leaf-900/30">
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8">
                <p className="text-sm font-bold">Shop by category</p>
                <div className="mt-3 grid gap-2">
                  {categories.map((category) => (
                    <Link key={category.id} href={`/products?category=${category.id}`} onClick={() => setMenuOpen(false)} className="rounded-md border px-3 py-2 text-sm" style={{ borderColor: "var(--border)" }}>
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen ? (
          <motion.div className="fixed inset-0 z-[85] bg-black/50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} className="surface mx-auto mt-10 max-w-2xl rounded-md border p-4 shadow-soft">
              <div className="flex items-center gap-3">
                <Search className="h-5 w-5 text-muted" />
                <label className="sr-only" htmlFor="site-search">Search products</label>
                <input
                  id="site-search"
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search mobile, rice, shoes, books..."
                  className="focus-ring flex-1 rounded-md bg-transparent px-2 py-3 text-base outline-none"
                />
                <button type="button" aria-label="Close search" className="focus-ring rounded-md p-2" onClick={() => setSearchOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 max-h-[60vh] overflow-y-auto">
                {results.map((product) => (
                  <Link key={product.id} href={`/products/${product.slug}`} onClick={() => setSearchOpen(false)} className="flex items-center gap-3 rounded-md p-3 transition hover:bg-leaf-50 dark:hover:bg-leaf-900/30">
                    <div className="relative h-14 w-14 overflow-hidden rounded-md">
                      <Image src={product.image} alt={product.alt} fill sizes="56px" className="object-cover" />
                    </div>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{product.name}</span>
                      <span className="text-sm text-muted">{product.unit}</span>
                    </span>
                    <span className="font-bold text-leaf-700 dark:text-leaf-300">{formatPrice(product.price)}</span>
                  </Link>
                ))}
                {!results.length ? <p className="p-6 text-center text-muted">No matching products found.</p> : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
