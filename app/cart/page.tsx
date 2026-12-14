"use client";

import Link from "next/link";
import { useState } from "react";
import { PiMinusBold, PiPlusBold, PiTrashBold, PiWarningDuotone } from "react-icons/pi";
import { FaWhatsapp } from "react-icons/fa6";
import { useCart } from "@/components/CartProvider";
import { getProduct } from "@/lib/products";
import { formatNaira, whatsappLink } from "@/lib/config";

const destinations = ["Lagos", "Abuja", "Port Harcourt", "Other Nigerian city", "United Kingdom", "United States", "Canada"];
const abroad = (d: string) => ["United Kingdom", "United States", "Canada"].includes(d);

export default function CartPage() {
  const { items, setQty, remove, clear } = useCart();
  const [destination, setDestination] = useState("Lagos");
  const [name, setName] = useState("");

  const lines = items
    .map((i) => ({ ...i, product: getProduct(i.slug) }))
    .filter((l): l is typeof l & { product: NonNullable<typeof l.product> } => !!l.product);

  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const blocked = abroad(destination) ? lines.filter((l) => l.product.availability === "nigeria") : [];

  const message = [
    `Hello GoodFood, I'd like to place an order${name ? ` (name: ${name})` : ""}.`,
    "",
    ...lines.map((l) => `• ${l.qty} x ${l.product.name} (${l.product.size}) = ${formatNaira(l.product.price * l.qty)}`),
    "",
    `Subtotal: ${formatNaira(subtotal)}`,
    `Deliver to: ${destination}`,
    "Please confirm the delivery cost and how to pay.",
  ].join("\n");

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1]">Your cart is empty</h1>
        <p className="mt-4 text-muted">Start with a soup kit. Each one has everything dry for one pot.</p>
        <Link href="/shop?category=Soup%20kits" className="btn btn-primary mt-8">Shop soup kits</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1]">Your order</h1>
        <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {lines.map((l) => (
            <li key={l.slug} className="flex flex-wrap items-center gap-4 py-5">
              <div className="min-w-0 flex-1">
                <Link href={`/product/${l.slug}`} className="draw font-semibold">{l.product.name}</Link>
                <p className="text-sm text-muted">{l.product.size} · {formatNaira(l.product.price)}</p>
              </div>
              <div className="flex items-center rounded-full border border-ink/20">
                <button className="grid h-11 w-11 place-items-center" aria-label={`One less ${l.product.name}`} onClick={() => setQty(l.slug, l.qty - 1)}><PiMinusBold size={16} aria-hidden /></button>
                <span className="w-8 text-center font-semibold" aria-live="polite">{l.qty}</span>
                <button className="grid h-11 w-11 place-items-center" aria-label={`One more ${l.product.name}`} onClick={() => setQty(l.slug, l.qty + 1)}><PiPlusBold size={16} aria-hidden /></button>
              </div>
              <p className="w-28 text-right font-bold">{formatNaira(l.product.price * l.qty)}</p>
              <button className="grid h-11 w-11 place-items-center text-muted hover:text-error" aria-label={`Remove ${l.product.name}`} onClick={() => remove(l.slug)}><PiTrashBold size={18} aria-hidden /></button>
            </li>
          ))}
        </ul>
        <button className="draw mt-4 text-sm text-muted" onClick={clear}>Empty the cart</button>
      </div>

      <aside className="h-fit rounded-[2rem] bg-paper p-6 sm:p-8 lg:sticky lg:top-32">
        <h2 className="text-2xl">Send your order</h2>

        <label className="mt-6 block text-sm font-semibold" htmlFor="name">Your name</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-ink/20 bg-cream px-4" autoComplete="name" />

        <label className="mt-5 block text-sm font-semibold" htmlFor="dest">Deliver to</label>
        <select id="dest" value={destination} onChange={(e) => setDestination(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-ink/20 bg-cream px-4">
          {destinations.map((d) => <option key={d}>{d}</option>)}
        </select>

        {blocked.length > 0 && (
          <p className="mt-4 flex gap-2 rounded-xl bg-gold/15 p-4 text-sm" role="alert">
            <PiWarningDuotone size={18} className="shrink-0" aria-hidden />
            <span>{blocked.map((b) => b.product.name).join(", ")} can only be delivered in Nigeria. Remove {blocked.length === 1 ? "it" : "them"} to ship abroad.</span>
          </p>
        )}

        <div className="mt-6 flex justify-between border-t border-ink/10 pt-5">
          <span>Subtotal</span>
          <span className="text-xl font-bold">{formatNaira(subtotal)}</span>
        </div>
        <p className="mt-1 text-sm text-muted">Delivery is quoted on WhatsApp from the weight of your order.</p>

        <a
          href={blocked.length ? undefined : whatsappLink(message)}
          target="_blank"
          rel="noreferrer"
          aria-disabled={blocked.length > 0}
          className={`btn mt-6 w-full ${blocked.length ? "pointer-events-none bg-sand text-muted" : "btn-primary"}`}
        >
          <FaWhatsapp size={18} aria-hidden /> Send order on WhatsApp
        </a>
        {/* Next step: add Paystack checkout here for card and bank transfer payments. */}
      </aside>
    </div>
  );
}
