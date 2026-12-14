# GoodFood — goodfood.com.ng

South South Nigerian foodstuff and soup kits, delivered across Nigeria and to the UK, US and Canada.

Next.js 15 (App Router) · Tailwind CSS 4 · TypeScript · lucide-react · Fraunces + DM Sans (self-hosted via Fontsource)

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before going live

1. **`lib/config.ts`** — set your real WhatsApp number (digits only, e.g. 2348012345678), email, socials and dispatch days.
2. **`lib/products.ts`** — prices are placeholders. Replace them with real prices from your vendors.
3. **Photos** — put product photos in `public/images/` (e.g. `banga-soup-kit.jpg`) and set `image: "/images/banga-soup-kit.jpg"` on the product. Until then, each product shows a coloured type tile. Search the code for `PHOTO SLOT` to find the hero and About page slots.
4. Deploy on Vercel and point goodfood.com.ng at it.

## Pages

- `/` home: hero, soup kits, the four regions, how it works, Nigeria vs abroad
- `/shop` filters by destination, region and type
- `/product/[slug]` product detail with "In the box" for kits
- `/cart` cart (saved in the browser) that sends the full order to WhatsApp; it blocks Nigeria-only items for overseas destinations
- `/delivery`, `/about`

## Next steps

- Paystack checkout in `app/cart/page.tsx` (marked in a comment)
- Prices in GBP/USD for diaspora visitors
- Admin page for orders

## Design notes

Built following the rules of taste-skill, ui-ux-pro-max and design-motion-principles: real photo slots instead of emoji, one idea per section, the hero enters once on load, cards lift 2px and photos zoom slightly on hover, buttons step and press, underlines draw, and everything rests under `prefers-reduced-motion`. No invented reviews or customer counts.
