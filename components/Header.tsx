"use client";

import Link from "next/link";
import { useState } from "react";
import { PiListBold, PiShoppingBagBold, PiXBold } from "react-icons/pi";
import { useCart } from "./CartProvider";
import { siteConfig } from "@/lib/config";

const links = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop?category=Soup%20kits", label: "Soup kits" },
  { href: "/request", label: "Request an item" },
  { href: "/delivery", label: "Delivery" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-cream/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <div className="bg-leaf-dark px-4 py-2 text-center text-xs text-cream sm:text-sm">
        Orders leave the South South every {siteConfig.dispatchDays}: Lagos, Abuja, UK, US and Canada
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link href="/" className="font-display text-[1.7rem] font-semibold leading-none" aria-label="GoodFood home">
          Good<span className="italic text-leaf">food</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="draw text-[15px] font-medium">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/cart" className="btn relative !min-h-11 bg-ink !px-4 text-sm text-paper hover:bg-palm" aria-label={`Cart, ${count} items`}>
            <PiShoppingBagBold size={18} aria-hidden />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gold-light px-1 text-[11px] font-bold text-ink">{count}</span>
            )}
          </Link>
          <button className="grid h-11 w-11 place-items-center md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <PiXBold aria-hidden /> : <PiListBold aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-sand bg-cream px-5 pb-6 pt-2 md:hidden" aria-label="Mobile">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-sand py-4 font-display text-2xl">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
