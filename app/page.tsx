import Link from "next/link";
import { ArrowRight, MessageCircle, Package, ShoppingBag, Truck, Plane, MapPin } from "lucide-react";
import { products } from "@/lib/products";
import { siteConfig, whatsappLink, formatNaira } from "@/lib/config";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";

const kits = products.filter((p) => p.category === "Soup kits");
const cheapestKit = Math.min(...kits.map((k) => k.price));
const heroKit = kits[0];

const regions = [
  { name: "Calabar & Akwa Ibom", dishes: "Afang, edikang ikong, atama, periwinkle" },
  { name: "Delta", dishes: "Banga, owo soup, Urhobo starch, ukodo" },
  { name: "Edo", dishes: "Black soup, ogbono, bush mango" },
  { name: "Rivers & Bayelsa", dishes: "Kpokpo garri, fisherman soup, crayfish" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="mx-auto grid min-h-[calc(100svh-7rem)] max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="enter text-sm font-semibold uppercase tracking-[0.2em] text-palm">South South Nigerian foodstuff</p>
          <h1 className="enter enter-2 mt-5 text-[clamp(2.75rem,6.5vw,5.75rem)] font-medium leading-[0.95]">
            Banga, afang and black soup, sent from home to <span className="italic text-leaf">wherever you are.</span>
          </h1>
          <p className="enter enter-3 mt-6 max-w-xl text-lg text-muted">
            We buy from the markets in Calabar, Warri, Benin and Yenagoa, clean and seal everything, and ship it to Lagos, Abuja, the UK, US and Canada. Soup kits from {formatNaira(cheapestKit)}.
          </p>
          <div className="enter enter-4 mt-9 flex flex-wrap gap-3">
            <Link href="/shop?category=Soup%20kits" className="btn btn-primary">
              Shop soup kits <ArrowRight size={18} aria-hidden />
            </Link>
            <a href={whatsappLink("Hello GoodFood, I'd like to order.")} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <MessageCircle size={18} aria-hidden /> Order on WhatsApp
            </a>
          </div>
        </div>

        {/* HERO PHOTO SLOT: replace with /public/images/hero.jpg (market stall or an open soup kit) */}
        <Link href={`/product/${heroKit.slug}`} className="enter enter-3 lift relative block aspect-[4/5] overflow-hidden rounded-[2rem] lg:aspect-[5/6]">
          <div className="zoom-frame absolute inset-0"><div className="absolute inset-0"><ProductImage product={heroKit} sizes="(min-width: 1024px) 45vw, 100vw" priority /></div></div>
          <div className="absolute inset-x-4 top-4 flex items-center justify-between rounded-2xl bg-paper/95 p-4 backdrop-blur">
            <div>
              <p className="font-semibold">{heroKit.name}</p>
              <p className="text-sm text-muted">{heroKit.size}</p>
            </div>
            <p className="text-lg font-bold">{formatNaira(heroKit.price)}</p>
          </div>
        </Link>
      </section>

      {/* SOUP KITS */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1]">
              Soup kits: one box, one pot, <span className="italic text-palm">the right spices.</span>
            </h2>
            <Link href="/shop?category=Soup%20kits" className="draw inline-flex items-center gap-2 font-semibold">
              See all {kits.length} kits <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <p className="mt-5 max-w-2xl text-muted">
            Beletete and oburunbebe stick are hard to find in London. Each kit has every dry ingredient for one big pot and a recipe card. You add the fish or meat.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {kits.slice(0, 4).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* REGIONS — type moment */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1]">Four kitchens of the South South</h2>
          <ul className="mt-12 border-t border-ink/15">
            {regions.map((r) => (
              <li key={r.name} className="border-b border-ink/15">
                <Link
                  href={`/shop?region=${encodeURIComponent(r.name)}`}
                  className="group flex flex-col gap-2 py-7 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <span className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-none transition-colors duration-300 group-hover:text-palm">
                    {r.name}
                  </span>
                  <span className="flex items-center gap-3 text-muted sm:text-right">
                    {r.dishes}
                    <ArrowRight size={20} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-leaf py-20 text-cream sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="max-w-2xl text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1]">How your order gets from the market to you</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              { icon: ShoppingBag, title: "You order", text: "Pay on the site or send your list on WhatsApp. We confirm prices before anything is bought." },
              { icon: Package, title: "We source and pack", text: "Our buyers pick from trusted market sellers. Everything is cleaned, vacuum-sealed and photographed for you before it leaves." },
              { icon: Truck, title: "It ships", text: `Orders leave every ${siteConfig.dispatchDays}. You get a tracking number on WhatsApp the day it goes.` },
            ].map((s, i) => (
              <li key={s.title}>
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-leaf"><s.icon size={22} aria-hidden /></span>
                  <span className="font-display text-5xl text-gold">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-2xl">{s.title}</h3>
                <p className="mt-2 text-cream/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* DELIVERY SPLIT */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2">
          <Link href="/shop?market=nigeria" className="lift group rounded-[2rem] bg-gold p-8 text-ink sm:p-12">
            <MapPin size={28} aria-hidden />
            <h2 className="mt-8 text-[clamp(2rem,3.5vw,3rem)] leading-[1]">In Nigeria</h2>
            <p className="mt-4 max-w-md">Everything in the shop, plus frozen periwinkle, smoked catfish, snails and ready-cooked soups sent in ice boxes by overnight cargo.</p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold">Shop for Nigeria delivery <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
          </Link>
          <Link href="/shop?market=diaspora" className="lift group rounded-[2rem] bg-ink p-8 text-cream sm:p-12">
            <Plane size={28} aria-hidden />
            <h2 className="mt-8 text-[clamp(2rem,3.5vw,3rem)] leading-[1]">UK, US and Canada</h2>
            <p className="mt-4 max-w-md text-cream/80">Dry, sealed and labelled goods that clear customs: soup kits, leaves, spices, garri, starch and snacks. No meat, ever.</p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-gold">Shop what ships abroad <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
          </Link>
        </div>
      </section>
    </>
  );
}
