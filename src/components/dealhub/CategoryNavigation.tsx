"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/data/products";
import { useEffect, useState } from "react";
import { GlobalSearch } from "./Phase3";
import { ThemeToggle } from "./Phase4";

const navItems = [
  { label: "Best Of", href: "/#/best-of" },
  { label: "Deals", href: "/#/deals" },
  { label: "Watchlist", href: "/#/watchlist" },
  { label: "Smartwatches", href: "/smartwatches" },
  { label: "Gaming", href: "/gaming-peripherals" },
  { label: "Desk Setup", href: "/desk-setup" },
  { label: "Power Banks", href: "/powerbanks" },
  { label: "Grooming", href: "/grooming" },
  { label: "About", href: "/#/about" },
];

export function CategoryHeader() {
  return (
    <header className="border-b-2 border-[var(--text-primary)]">
      <div className="container-editorial pt-6 pb-3">
        {/* Top meta row */}
        <div className="flex items-center justify-between text-eyebrow mb-4 gap-3">
          <span>Vol. III &middot; Issue 47</span>
          <span className="hidden sm:inline">Tested in India &middot; No paid placements</span>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">{new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
            <ThemeToggle />
          </div>
        </div>

        {/* Masthead */}
        <Link
          href="/"
          className="text-left w-full block group"
          aria-label="DealHub India home"
        >
          <h1 className="text-masthead leading-none group-hover:opacity-80 transition-opacity">
            DealHub <span className="italic font-normal">India</span>
          </h1>
        </Link>

        {/* Sub-masthead tagline + search */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-[var(--text-muted)]">
            <span className="font-serif italic">Budget gadgets, properly tested.</span>
            <span className="hidden sm:inline text-[var(--border)]">|</span>
            <span className="font-mono text-xs">5 categories &middot; 121 products tested &middot; 4 editors</span>
          </div>
          <div className="hidden md:block"><GlobalSearch /></div>
        </div>
      </div>

      {/* Nav row */}
      <nav className="border-t border-[var(--border)] bg-[var(--bg-primary)]">
        <div className="container-editorial">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 py-2.5">
            <li>
              <Link
                href="/"
                className="nav-link"
                aria-label="DealHub India home"
              >
                Front Page
              </Link>
            </li>
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="nav-link"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="md:hidden ml-auto w-full sm:w-auto">
              <GlobalSearch />
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export function CategoryStickyNav() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Extract category name from pathname
  const categorySlug = pathname?.split("/")[1] || "";
  const category = categories.find((c) => c.slug === categorySlug);
  const label = category?.name || "Category";

  return (
    <div className={`sticky-mini ${visible ? "visible" : ""}`}>
      <div className="container-editorial flex items-center justify-between py-2.5 gap-3">
        <Link
          href="/"
          className="font-serif text-base font-semibold tracking-tight shrink-0"
        >
          DealHub <span className="italic font-normal">India</span>
        </Link>
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-eyebrow opacity-70 hidden lg:inline shrink-0">You are in</span>
          <span className="font-mono text-xs uppercase tracking-wider opacity-90 shrink-0">{label}</span>
          <div className="hidden md:block ml-auto" style={{ maxWidth: 280 }}><GlobalSearch /></div>
        </div>
      </div>
    </div>
  );
}

export function CategoryTicker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        <span>Fire-Boltt Phoenix Pro · ₹1,799 <span className="dot">●</span></span>
        <span>Ambrane 10000mAh Stylo · ₹799 <span className="dot">●</span></span>
        <span>Philips BT1232 Trimmer · ₹899 <span className="dot">●</span></span>
        <span>Redragon Kumara Combo · ₹1,399 <span className="dot">●</span></span>
        <span>Philips Air 5W Lamp · ₹1,299 <span className="dot">●</span></span>
        <span>Mi Power Bank 3i 20K · ₹1,449 <span className="dot">●</span></span>
        <span>Fire-Boltt Phoenix Pro · ₹1,799 <span className="dot">●</span></span>
        <span>Ambrane 10000mAh Stylo · ₹799 <span className="dot">●</span></span>
        <span>Philips BT1232 Trimmer · ₹899 <span className="dot">●</span></span>
        <span>Redragon Kumara Combo · ₹1,399 <span className="dot">●</span></span>
        <span>Philips Air 5W Lamp · ₹1,299 <span className="dot">●</span></span>
        <span>Mi Power Bank 3i 20K · ₹1,449 <span className="dot">●</span></span>
      </div>
    </div>
  );
}
