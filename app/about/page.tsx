import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Where our food comes from | GoodFood",
  description: "GoodFood sources foodstuff from markets across Calabar, Akwa Ibom, Delta, Edo, Rivers and Bayelsa.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1]">
        Food from the South South, <span className="italic text-palm">bought the way your mother would.</span>
      </h1>
      {/* PHOTO SLOT: a market stall photo from one of your vendors goes here */}
      <div className="mt-14 space-y-6 text-lg leading-relaxed">
        <p>
          GoodFood started with one problem: you can buy &quot;Nigerian foodstuff&quot; almost anywhere, but try finding real beletete for banga in Manchester, or kpokpo garri in Houston.
        </p>
        <p>
          We work with sellers we trust in Calabar, Uyo, Warri, Benin, Port Harcourt and Yenagoa. Every order is checked, cleaned, sealed and photographed before it leaves, so what you open is what you saw.
        </p>
        <p>Questions about an item or a recipe? Message us. A real person answers.</p>
      </div>
      <Link href="/shop" className="btn btn-primary mt-12">Shop the pantry</Link>
    </div>
  );
}
