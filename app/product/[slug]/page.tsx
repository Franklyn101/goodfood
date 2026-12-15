import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { PiAirplaneTiltDuotone, PiArrowLeftBold, PiCheckCircleFill, PiMapPinDuotone } from "react-icons/pi";
import { FaWhatsapp } from "react-icons/fa6";
import { products, getProduct } from "@/lib/products";
import { formatNaira, whatsappLink, siteConfig } from "@/lib/config";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: `${p.name} | GoodFood`, description: p.short };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const abroad = product.availability === "diaspora";
  const related = products.filter((p) => p.slug !== product.slug && (p.region === product.region || p.category === product.category)).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/shop" className="draw inline-flex items-center gap-2 text-sm font-medium">
        <PiArrowLeftBold size={16} aria-hidden /> Back to the shop
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-square overflow-hidden rounded-[2rem]">
          <ProductImage product={product} sizes="(min-width: 1024px) 50vw, 100vw" priority />
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">{product.region}</p>
          <h1 className="mt-3 text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1]">{product.name}</h1>
          <p className="mt-4 text-lg text-muted">{product.short}</p>

          <div className="mt-8 flex items-baseline gap-3">
            <p className="text-3xl font-bold">{formatNaira(product.price)}</p>
            <p className="text-muted">{product.size}</p>
          </div>

          <p className={`mt-5 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${abroad ? "bg-leaf text-cream" : "bg-gold text-cream"}`}>
            {abroad ? <PiAirplaneTiltDuotone size={16} aria-hidden /> : <PiMapPinDuotone size={16} aria-hidden />}
            {abroad ? "Ships to Nigeria, UK, US and Canada" : "Nigeria delivery only"}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <div className="sm:flex-1"><AddToCartButton slug={product.slug} name={product.name} /></div>
            <a
              href={whatsappLink(`Hello GoodFood, I'd like to order: ${product.name} (${product.size}).`)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost sm:flex-1"
            >
              <FaWhatsapp size={18} aria-hidden /> Ask on WhatsApp
            </a>
          </div>

          <p className="mt-10 leading-relaxed">{product.description}</p>

          {product.contents && (
            <div className="mt-8 rounded-2xl bg-paper p-6">
              <h2 className="text-xl">In the box</h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {product.contents.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm">
                    <PiCheckCircleFill size={16} className="mt-0.5 shrink-0 text-leaf" aria-hidden /> {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-8 text-sm text-muted">Orders leave every {siteConfig.dispatchDays}. <Link href="/delivery" className="draw font-medium text-ink">Delivery and customs details</Link></p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)]">Cook it with</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
