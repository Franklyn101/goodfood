import type { Metadata } from "next";
import ShopFilters from "@/components/ShopFilters";

export const metadata: Metadata = {
  title: "Shop South South foodstuff | GoodFood",
  description: "Soup kits, leaves, spices, garri, seafood and snacks from Calabar, Delta, Edo, Rivers and Bayelsa.",
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1]">The South South pantry</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Filter by where it ships, the region it comes from, or what you are cooking. Prices are per pack, before delivery.
      </p>
      <ShopFilters key={JSON.stringify(params)} initialCategory={params.category} initialRegion={params.region} initialMarket={params.market} initialRaw={params.raw === "1"} />
    </div>
  );
}
