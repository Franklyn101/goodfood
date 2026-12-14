import Link from "next/link";
import { PiAirplaneTiltDuotone, PiArrowRightBold, PiMapPinDuotone, PiPackageDuotone, PiShoppingBagDuotone, PiTruckDuotone } from "react-icons/pi";
import { products } from "@/lib/products";
import { siteConfig, formatNaira } from "@/lib/config";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";
import RequestForm from "@/components/RequestForm";
import Image from "next/image";

const kits = products.filter((p) => p.category === "Soup kits");
const cheapestKit = Math.min(...kits.map((k) => k.price));
const rawItems = products.filter((p) => p.raw);
const heroPhotos = ["palm-oil", "unripe-plantain", "smoked-catfish", "urhobo-starch"]
  .map((slug) => products.find((p) => p.slug === slug))
  .filter((p): p is (typeof products)[number] => !!p && !!p.image);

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
      <section className="mx-auto grid min-h-[calc(100svh-7rem)] max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="enter text-sm font-semibold uppercase tracking-[0.2em] text-gold">South South Nigerian foodstuff</p>
          <h1 className="enter enter-2 mt-5 text-[clamp(2.75rem,6.5vw,5.75rem)] font-medium leading-[0.95]">
            The South South market, <span className="italic text-gold">delivered to your door.</span>
          </h1>
          <p className="enter enter-3 mt-6 max-w-xl text-lg text-muted">
            Garri, plantain, palm oil, crayfish, snails and ready-to-cook soup kits, bought in Calabar, Warri, Benin and Yenagoa and sent to Lagos, Abuja, the UK, US and Canada. Soup kits from {formatNaira(cheapestKit)}.
          </p>
          <div className="enter enter-4 mt-9 flex flex-wrap gap-3">
            <Link href="/shop?raw=1" className="btn btn-primary">
              Shop raw foodstuff <PiArrowRightBold size={18} aria-hidden />
            </Link>
            <Link href="/shop?category=Soup%20kits" className="btn btn-ghost">Shop soup kits</Link>
          </div>
        </div>

        <div className="enter enter-3 grid aspect-square grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
          {heroPhotos.map((p, i) => (
            <Link
              key={p.slug}
              href={`/product/${p.slug}`}
              aria-label={p.name}
              className={`lift zoom-frame relative block overflow-hidden rounded-[1.5rem] ${i === 0 ? "rounded-tl-[2.5rem]" : ""} ${i === 3 ? "rounded-br-[2.5rem]" : ""}`}
            >
              <Image src={p.image!} alt={p.name} fill sizes="(min-width: 1024px) 22vw, 50vw" priority={i < 2} className="object-cover" />
            </Link>
          ))}
        </div>
      </section>

      {/* RAW FOODSTUFF */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1]">
              Raw from the market, <span className="italic text-gold">cleaned and packed.</span>
            </h2>
            <Link href="/shop?raw=1" className="draw inline-flex items-center gap-2 font-semibold">
              See all {rawItems.length} items <PiArrowRightBold size={18} aria-hidden />
            </Link>
          </div>
          <p className="mt-5 max-w-2xl text-muted">
            Kpokpo garri, plantain, palm oil, crayfish, smoked fish, snails and periwinkle. Fresh and frozen items go out in ice boxes within Nigeria; dry goods ship abroad too.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {rawItems.slice(0, 8).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* SOUP KITS */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1]">
              Soup kits: one box, one pot, <span className="italic text-gold">the right spices.</span>
            </h2>
            <Link href="/shop?category=Soup%20kits" className="draw inline-flex items-center gap-2 font-semibold">
              See all {kits.length} kits <PiArrowRightBold size={18} aria-hidden />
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
      <section className="bg-paper py-20 sm:py-28">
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
                    <PiArrowRightBold size={20} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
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
              { icon: PiShoppingBagDuotone, title: "You order", text: "Pay on the site or send your list on WhatsApp. We confirm prices before anything is bought." },
              { icon: PiPackageDuotone, title: "We source and pack", text: "Our buyers pick from trusted market sellers. Everything is cleaned, vacuum-sealed and photographed for you before it leaves." },
              { icon: PiTruckDuotone, title: "It ships", text: `Orders leave every ${siteConfig.dispatchDays}. You get a tracking number on WhatsApp the day it goes.` },
            ].map((s, i) => (
              <li key={s.title}>
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-leaf"><s.icon size={22} aria-hidden /></span>
                  <span className="font-display text-5xl text-gold-light">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-2xl">{s.title}</h3>
                <p className="mt-2 text-cream/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* REQUEST AN ITEM */}
      <section className="py-20 sm:py-28" id="request">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1]">
              Can&apos;t find it? <span className="italic text-gold">Tell us what you need.</span>
            </h2>
            <p className="mt-5 max-w-md text-muted">
              Fresh bitter leaf, a particular fish, a special spice for a family recipe. If it is sold in a South South market, our buyers can find it. Send your request and we reply with a price.
            </p>
          </div>
          <div className="rounded-[2rem] bg-paper p-6 sm:p-10">
            <RequestForm compact />
          </div>
        </div>
      </section>

      {/* DELIVERY SPLIT */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2">
          <Link href="/shop?market=nigeria" className="lift group rounded-[2rem] bg-gold p-8 text-cream sm:p-12">
            <PiMapPinDuotone size={28} aria-hidden />
            <h2 className="mt-8 text-[clamp(2rem,3.5vw,3rem)] leading-[1]">In Nigeria</h2>
            <p className="mt-4 max-w-md">Everything in the shop, plus frozen periwinkle, smoked catfish, snails and ready-cooked soups sent in ice boxes by overnight cargo.</p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold">Shop for Nigeria delivery <PiArrowRightBold size={18} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
          </Link>
          <Link href="/shop?market=diaspora" className="lift group rounded-[2rem] bg-ink p-8 text-cream sm:p-12">
            <PiAirplaneTiltDuotone size={28} aria-hidden />
            <h2 className="mt-8 text-[clamp(2rem,3.5vw,3rem)] leading-[1]">UK, US and Canada</h2>
            <p className="mt-4 max-w-md text-cream/80">Dry, sealed and labelled goods that clear customs: soup kits, leaves, spices, garri, starch and snacks. No meat, ever.</p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-gold-light">Shop what ships abroad <PiArrowRightBold size={18} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
          </Link>
        </div>
      </section>
    </>
  );
}
