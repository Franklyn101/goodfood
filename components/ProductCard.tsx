import Link from "next/link";
import { PiAirplaneTiltBold, PiMapPinBold } from "react-icons/pi";
import { Product } from "@/lib/products";
import { formatNaira } from "@/lib/config";
import AddToCartButton from "./AddToCartButton";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }: { product: Product }) {
  const abroad = product.availability === "diaspora";
  return (
    <article className="lift flex flex-col overflow-hidden rounded-2xl border border-sand bg-paper">
      <Link href={`/product/${product.slug}`} className="zoom-frame relative block aspect-[4/3] sm:aspect-[4/5]">
        <ProductImage product={product} />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
          {abroad ? <PiAirplaneTiltBold size={14} aria-hidden /> : <PiMapPinBold size={14} aria-hidden />}
          {abroad ? "Ships abroad and in Nigeria" : "Nigeria delivery only"}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug">
          <Link href={`/product/${product.slug}`} className="draw">{product.name}</Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{product.size}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
          <p className="text-lg font-bold">{formatNaira(product.price)}</p>
          <AddToCartButton slug={product.slug} name={product.name} compact />
        </div>
      </div>
    </article>
  );
}
