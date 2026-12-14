import Link from "next/link";
import { siteConfig, whatsappLink } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-leaf-dark text-cream">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <p className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.9]">
          From the creeks<br />
          <span className="italic text-gold">to your kitchen.</span>
        </p>
        <div className="mt-14 grid gap-10 border-t border-cream/15 pt-10 sm:grid-cols-3">
          <div>
            <p className="font-semibold">Shop</p>
            <ul className="mt-3 space-y-2.5 text-cream/75">
              <li><Link className="draw" href="/shop?category=Soup%20kits">Soup kits</Link></li>
              <li><Link className="draw" href="/shop?market=diaspora">Ships abroad</Link></li>
              <li><Link className="draw" href="/shop?market=nigeria">Nigeria only</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Help</p>
            <ul className="mt-3 space-y-2.5 text-cream/75">
              <li><Link className="draw" href="/delivery">Delivery and customs</Link></li>
              <li><Link className="draw" href="/about">Where our food comes from</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Talk to us</p>
            <ul className="mt-3 space-y-2.5 text-cream/75">
              <li><a className="draw" href={whatsappLink("Hello GoodFood!")} target="_blank" rel="noreferrer">WhatsApp</a></li>
              <li><a className="draw" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
              <li><a className="draw" href={`https://instagram.com/${siteConfig.instagram}`} target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a className="draw" href={`https://tiktok.com/@${siteConfig.tiktok}`} target="_blank" rel="noreferrer">TikTok</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-12 text-xs text-cream/50">© {new Date().getFullYear()} GoodFood · {siteConfig.domain}</p>
      </div>
    </footer>
  );
}
