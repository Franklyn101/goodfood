import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, whatsappLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "Delivery and customs | GoodFood",
  description: "How GoodFood delivers South South foodstuff across Nigeria and to the UK, US and Canada.",
};

const blocks = [
  {
    title: "Across Nigeria",
    points: [
      "Lagos, Abuja, Port Harcourt and other cities by interstate cargo.",
      "Frozen and fresh items travel in ice boxes on overnight routes only.",
      "You get the waybill number and a photo of your packed order on WhatsApp.",
    ],
  },
  {
    title: "UK, US and Canada",
    points: [
      "Only dry, sealed and labelled goods: soup kits, leaves, spices, garri, starch, palm oil and snacks.",
      "We never send meat abroad. Fish and crayfish go to the US and Canada; the UK depends on current rules, so ask us first.",
      "Shipping is quoted by weight before you pay.",
    ],
  },
];

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1]">Delivery and customs</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">Orders leave the South South every {siteConfig.dispatchDays}. Here is what goes where.</p>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {blocks.map((b) => (
          <section key={b.title} className="rounded-[2rem] bg-paper p-8">
            <h2 className="text-3xl">{b.title}</h2>
            <ul className="mt-6 space-y-4">
              {b.points.map((p) => (
                <li key={p} className="border-l-2 border-palm pl-4">{p}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-14 flex flex-wrap gap-3">
        <Link href="/shop" className="btn btn-primary">Browse the shop</Link>
        <a href={whatsappLink("Hello GoodFood, I have a delivery question.")} target="_blank" rel="noreferrer" className="btn btn-ghost">Ask about delivery</a>
      </div>
    </div>
  );
}
