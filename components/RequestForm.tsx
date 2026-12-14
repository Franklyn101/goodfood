"use client";

import { useState } from "react";
import { PiEnvelopeSimpleBold } from "react-icons/pi";
import { FaWhatsapp } from "react-icons/fa6";
import { siteConfig, whatsappLink } from "@/lib/config";

const destinations = ["Lagos", "Abuja", "Port Harcourt", "Other Nigerian city", "United Kingdom", "United States", "Canada", "Somewhere else"];

export default function RequestForm({ compact = false }: { compact?: boolean }) {
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState("");
  const [destination, setDestination] = useState("Lagos");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const message = () =>
    [
      "Hello GoodFood, I'm looking for something that isn't in the shop.",
      "",
      `What I need: ${item.trim()}`,
      quantity.trim() ? `How much: ${quantity.trim()}` : "",
      `Deliver to: ${destination}`,
      name.trim() ? `My name: ${name.trim()}` : "",
      "",
      "Can you get it, and what would it cost?",
    ]
      .filter((l, i, arr) => l !== "" || (arr[i - 1] ?? "") !== "")
      .join("\n");

  const send = (channel: "whatsapp" | "email") => {
    if (!item.trim()) {
      setError("Tell us what you are looking for.");
      return;
    }
    setError("");
    const url =
      channel === "whatsapp"
        ? whatsappLink(message())
        : `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Item request: ${item.trim().slice(0, 60)}`)}&body=${encodeURIComponent(message())}`;
    window.open(url, channel === "whatsapp" ? "_blank" : "_self", "noopener");
  };

  const field = "mt-2 w-full rounded-xl border border-ink/20 bg-cream px-4 text-ink";

  return (
    <form onSubmit={(e) => { e.preventDefault(); send("whatsapp"); }} noValidate className="grid gap-5">
      <div>
        <label htmlFor="req-item" className="text-sm font-semibold">What are you looking for?</label>
        <textarea
          id="req-item"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          rows={compact ? 3 : 4}
          placeholder="e.g. fresh bitter leaf, 2 tubers of Abakaliki yam, dried ukazi from Calabar"
          aria-invalid={!!error}
          aria-describedby={error ? "req-error" : undefined}
          className={`${field} py-3`}
        />
        {error && <p id="req-error" className="mt-2 text-sm font-medium text-error">{error}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="req-qty" className="text-sm font-semibold">How much (optional)</label>
          <input id="req-qty" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="e.g. 2kg, 1 paint bucket" className={`${field} h-12`} />
        </div>
        <div>
          <label htmlFor="req-dest" className="text-sm font-semibold">Deliver to</label>
          <select id="req-dest" value={destination} onChange={(e) => setDestination(e.target.value)} className={`${field} h-12`}>
            {destinations.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="req-name" className="text-sm font-semibold">Your name (optional)</label>
        <input id="req-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${field} h-12`} />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn btn-primary sm:flex-1">
          <FaWhatsapp size={18} aria-hidden /> Send on WhatsApp
        </button>
        <button type="button" onClick={() => send("email")} className="btn btn-ghost sm:flex-1">
          <PiEnvelopeSimpleBold size={18} aria-hidden /> Send by email
        </button>
      </div>
      <p className="text-sm text-muted">Your request opens in WhatsApp or your email app, ready to send. We reply with a price, usually the same day.</p>
    </form>
  );
}
