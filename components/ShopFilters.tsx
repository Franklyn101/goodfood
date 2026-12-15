"use client";

import { useMemo, useState } from "react";
import { products, categories, regions } from "@/lib/products";
import ProductCard from "./ProductCard";

type Market = "all" | "diaspora" | "nigeria";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors duration-200 ${
        active ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}

export default function ShopFilters({ initialCategory, initialRegion, initialMarket, initialRaw }: { initialCategory?: string; initialRegion?: string; initialMarket?: string; initialRaw?: boolean }) {
  const [category, setCategory] = useState<string>(initialRaw ? "raw" : initialCategory ?? "all");
  const [region, setRegion] = useState<string>(initialRegion ?? "all");
  const [market, setMarket] = useState<Market>((initialMarket as Market) ?? "all");

  const list = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === "all" || (category === "raw" ? !!p.raw : p.category === category)) &&
          (region === "all" || p.region === region) &&
          // "diaspora" means it can go abroad; "nigeria" shows everything deliverable in Nigeria (all products)
          (market === "all" || market === "nigeria" || p.availability === "diaspora")
      ),
    [category, region, market]
  );

  return (
    <>
      <div className="mt-10 space-y-4 border-y border-ink/10 py-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-24 text-sm font-semibold">Deliver to</span>
          <Chip active={market === "all"} onClick={() => setMarket("all")}>Anywhere</Chip>
          <Chip active={market === "nigeria"} onClick={() => setMarket("nigeria")}>Nigeria</Chip>
          <Chip active={market === "diaspora"} onClick={() => setMarket("diaspora")}>UK, US, Canada</Chip>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-24 text-sm font-semibold">Region</span>
          <Chip active={region === "all"} onClick={() => setRegion("all")}>All</Chip>
          {regions.map((r) => (
            <Chip key={r} active={region === r} onClick={() => setRegion(r)}>{r}</Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-24 text-sm font-semibold">Type</span>
          <Chip active={category === "all"} onClick={() => setCategory("all")}>All</Chip>
          <Chip active={category === "raw"} onClick={() => setCategory("raw")}>Raw foodstuff</Chip>
          {categories.map((c) => (
            <Chip key={c} active={category === c} onClick={() => setCategory(c)}>{c}</Chip>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">{list.length} products</p>
      {list.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-paper p-10 text-center">
          <p className="font-display text-2xl">Nothing matches those filters.</p>
          <button className="btn btn-ghost mt-6" onClick={() => { setCategory("all"); setRegion("all"); setMarket("all"); }}>Clear filters</button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
