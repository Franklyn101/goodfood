import Image from "next/image";
import { Product } from "@/lib/products";

// Tints per region so the type tiles still read as a set before real photos arrive.
const tints: Record<string, string> = {
  "Calabar & Akwa Ibom": "bg-leaf text-cream",
  Delta: "bg-gold text-cream",
  Edo: "bg-ink text-cream",
  "Rivers & Bayelsa": "bg-leaf-dark text-cream",
  "All regions": "bg-sand text-ink",
};

export default function ProductImage({ product, sizes = "(min-width: 1024px) 25vw, 50vw", priority = false }: { product: Product; sizes?: string; priority?: boolean }) {
  if (product.image) {
    return <Image src={product.image} alt={product.name} fill sizes={sizes} priority={priority} className="object-cover" />;
  }
  // PHOTO SLOT: add /public/images/<slug>.jpg and set `image` in lib/products.ts
  return (
    <div className={`absolute inset-0 flex flex-col justify-between p-5 ${tints[product.region]}`} role="img" aria-label={product.name}>
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] opacity-70">{product.region}</span>
      <span className="font-display text-3xl leading-[0.95] sm:text-4xl">{product.name}</span>
    </div>
  );
}
