// Product catalog. Prices are PLACEHOLDERS — replace with your real prices
// once you have wholesale quotes from your vendors.

export type Region = "Calabar & Akwa Ibom" | "Delta" | "Edo" | "Rivers & Bayelsa" | "All regions";
export type Category = "Soup kits" | "Leaves & spices" | "Swallow & staples" | "Seafood" | "Snacks" | "Frozen & fresh";
// "diaspora" = ships abroad and within Nigeria; "nigeria" = Nigeria delivery only (perishable or restricted abroad)
export type Availability = "diaspora" | "nigeria";

export type Product = {
  slug: string;
  name: string;
  region: Region;
  category: Category;
  availability: Availability;
  price: number; // NGN
  size: string;
  short: string;
  description: string;
  // Optional photo in /public/images, e.g. "/images/banga-soup-kit.jpg". Without one, a styled type tile shows.
  image?: string;
  featured?: boolean;
  // Raw foodstuff shown in the "Raw from the market" section
  raw?: boolean;
  // Credit for stand-in stock photos (shown once in the footer)
  credit?: string;
  contents?: string[];
};

export const products: Product[] = [
  // ---------- Soup kits ----------
  {
    slug: "banga-soup-kit",
    name: "Banga Soup Kit",
    region: "Delta",
    category: "Soup kits",
    availability: "diaspora",
    price: 18500,
    size: "Makes 1 big pot (6–8 servings)",
    short: "Everything for a proper Delta banga, minus the fish.",
    description:
      "Our Banga Soup Kit brings the real Urhobo/Isoko taste home. Banga concentrate, the full banga spice set and dried leaves, packed with a step-by-step recipe card.",
    featured: true,
    contents: ["Banga (palm fruit) concentrate", "Beletete leaves", "Oburunbebe stick", "Irugeje", "Banga spice mix", "Ground crayfish", "Recipe card"],
  },
  {
    slug: "afang-soup-kit",
    name: "Afang Soup Kit",
    region: "Calabar & Akwa Ibom",
    category: "Soup kits",
    availability: "diaspora",
    price: 17000,
    size: "Makes 1 big pot (6–8 servings)",
    short: "Calabar's favourite soup, packed for your kitchen.",
    description:
      "Shredded dried afang (okazi) leaves, ground crayfish, palm oil and pepper — just add waterleaf or spinach and your protein.",
    featured: true,
    contents: ["Dried afang (okazi) leaves", "Ground crayfish", "Palm oil", "Dried pepper", "Seasoning", "Recipe card"],
  },
  {
    slug: "black-soup-kit",
    name: "Edo Black Soup Kit",
    region: "Edo",
    category: "Soup kits",
    availability: "diaspora",
    price: 16500,
    size: "Makes 1 big pot (6–8 servings)",
    short: "Omoebe — the Benin classic, ready to blend and cook.",
    description:
      "Dried scent leaf, bitter leaf and uziza leaves in the right ratio, plus crayfish, pepper and spices for an authentic Edo black soup.",
    featured: true,
    contents: ["Dried scent leaf", "Dried bitter leaf", "Dried uziza leaves", "Ground crayfish", "Dried pepper", "Recipe card"],
  },
  {
    slug: "owo-soup-kit",
    name: "Owo Soup & Starch Kit",
    region: "Delta",
    category: "Soup kits",
    availability: "diaspora",
    price: 15000,
    size: "Serves 4–6",
    short: "Urhobo owo soup with real starch.",
    description: "Owo soup spice pack, potash, palm oil and Urhobo starch — a complete Delta meal in one box.",
    contents: ["Urhobo starch", "Owo soup spice pack", "Palm oil", "Potash", "Recipe card"],
  },
  {
    slug: "fisherman-soup-kit",
    name: "Fisherman Soup Spice Kit",
    region: "Rivers & Bayelsa",
    category: "Soup kits",
    availability: "diaspora",
    price: 12500,
    size: "Makes 1 pot",
    short: "Ijaw-style fisherman soup — add your fresh seafood.",
    description: "Native pepper soup spices, dried uziza, crayfish and seasoning for the famous Riverine fisherman soup.",
    contents: ["Native pepper soup spice", "Dried uziza leaves", "Ground crayfish", "Dried pepper", "Recipe card"],
  },

  // ---------- Leaves & spices ----------
  {
    slug: "dried-afang-leaves",
    name: "Dried Afang (Okazi) Leaves",
    region: "Calabar & Akwa Ibom",
    category: "Leaves & spices",
    availability: "diaspora",
    price: 4500,
    size: "200g pack",
    short: "Finely shredded, sun-dried and sealed.",
    description: "Clean, finely shredded afang leaves from Akwa Ibom markets. Soak briefly before cooking.",
  },
  {
    slug: "banga-spice-pack",
    name: "Banga Spice Pack",
    region: "Delta",
    category: "Leaves & spices",
    availability: "diaspora",
    price: 5000,
    size: "Full set",
    short: "Beletete, oburunbebe stick and irugeje.",
    description: "The hard-to-find spices that make banga taste like home.",
    featured: true,
  },
  {
    slug: "pepper-soup-spice",
    name: "Native Pepper Soup Spice",
    region: "All regions",
    category: "Leaves & spices",
    availability: "diaspora",
    price: 3500,
    size: "150g",
    short: "Ground ehuru, uda, uziza and more.",
    description: "A rich, aromatic South South pepper soup blend for fish, goat or chicken pepper soup.",
  },
  {
    slug: "ogbono",
    raw: true,
    name: "Ground Ogbono",
    region: "Edo",
    category: "Leaves & spices",
    availability: "diaspora",
    price: 6000,
    size: "500g",
    short: "Draws well, no bitterness.",
    description: "Carefully selected bush mango seeds, ground fine and vacuum sealed.",
  },
  {
    slug: "ground-crayfish",
    raw: true,
    image: "https://images.unsplash.com/photo-1674066625481-8cffd7cf5aac?auto=format&fit=crop&w=1200&q=70",
    credit: "Anthony Camp / Unsplash",
    name: "Ground Crayfish",
    region: "Rivers & Bayelsa",
    category: "Seafood",
    availability: "diaspora",
    price: 7000,
    size: "500g",
    short: "Clean, sand-free, strong aroma.",
    description:
      "Sun-dried Riverine crayfish, cleaned and ground. Available to Nigeria, US and Canada. UK delivery depends on current import rules — ask us on WhatsApp.",
  },

  // ---------- Swallow & staples ----------
  {
    slug: "kpokpo-garri",
    raw: true,
    name: "Kpokpo Garri",
    region: "Rivers & Bayelsa",
    category: "Swallow & staples",
    availability: "diaspora",
    price: 5500,
    size: "2kg",
    short: "The crunchy Ijaw garri everyone asks for.",
    description: "Coarse, extra-crispy kpokpo garri — perfect for drinking or with fisherman soup.",
    featured: true,
  },
  {
    slug: "urhobo-starch",
    raw: true,
    image: "https://cdn.pixabay.com/photo/2019/12/09/14/31/cassava-4683608_1280.jpg",
    credit: "TOMCHIPONGE / Pixabay",
    name: "Urhobo Starch",
    region: "Delta",
    category: "Swallow & staples",
    availability: "diaspora",
    price: 4500,
    size: "1kg",
    short: "For banga and owo soup.",
    description: "Pure cassava starch, made the Urhobo way.",
  },
  {
    slug: "palm-oil",
    raw: true,
    image: "https://images.unsplash.com/photo-1552710218-bd32b0c98626?auto=format&fit=crop&w=1200&q=70",
    credit: "Eva Blue / Unsplash",
    name: "Red Palm Oil",
    region: "All regions",
    category: "Swallow & staples",
    availability: "diaspora",
    price: 6500,
    size: "1 litre",
    short: "Fresh, thick, locally pressed.",
    description: "Locally pressed red palm oil, packed in leak-proof bottles.",
  },

  // ---------- Snacks ----------
  {
    slug: "plantain-chips",
    name: "Plantain Chips",
    region: "All regions",
    category: "Snacks",
    availability: "diaspora",
    price: 3000,
    size: "Pack of 6",
    short: "Sweet & spicy options.",
    description: "Crunchy ripe and unripe plantain chips.",
  },
  {
    slug: "kpekere",
    name: "Kpekere",
    region: "Rivers & Bayelsa",
    category: "Snacks",
    availability: "diaspora",
    price: 3000,
    size: "Pack of 6",
    short: "The South South plantain crisp.",
    description: "Thin, crisp plantain slices — a Port Harcourt favourite.",
  },

  // ---------- Nigeria only ----------
  {
    slug: "unripe-plantain",
    name: "Unripe Plantain",
    image: "https://images.unsplash.com/photo-1742048940204-e1abe2c6d8bf?auto=format&fit=crop&w=1200&q=70",
    credit: "Jacky Watt / Unsplash",
    raw: true,
    region: "Delta",
    category: "Frozen & fresh",
    availability: "nigeria",
    price: 8000,
    size: "Medium bunch",
    short: "Firm green plantain for boiling, porridge and chips. Nigeria only.",
    description: "Big, firm unripe plantain from Delta farms, cut fresh before dispatch and sent by overnight cargo within Nigeria.",
  },
  {
    slug: "frozen-periwinkle",
    raw: true,
    name: "Frozen Periwinkle (Shelled)",
    region: "Calabar & Akwa Ibom",
    category: "Frozen & fresh",
    availability: "nigeria",
    price: 9500,
    size: "1kg",
    short: "Cleaned, shelled and frozen. Nigeria delivery only.",
    description: "Fresh periwinkle, washed and shelled, shipped frozen in an ice box by overnight cargo to major Nigerian cities.",
    featured: true,
  },
  {
    slug: "smoked-catfish",
    raw: true,
    image: "https://pd.w.org/2026/06/5876a26f7a447c729.31353203.jpeg",
    credit: "Manjil Aryal / WordPress Photos (CC0)",
    name: "Smoked Catfish",
    region: "Rivers & Bayelsa",
    category: "Seafood",
    availability: "nigeria",
    price: 12000,
    size: "Pack of 4 medium",
    short: "Riverine smoked catfish. Nigeria only for now.",
    description: "Well-dried, properly smoked catfish from Bayelsa — perfect for banga, owo and pepper soup.",
  },
  {
    slug: "frozen-afang-soup",
    name: "Ready-Cooked Afang Soup",
    region: "Calabar & Akwa Ibom",
    category: "Frozen & fresh",
    availability: "nigeria",
    price: 22000,
    size: "3 litres, frozen",
    short: "Cooked by Calabar cooks, delivered frozen.",
    description: "Rich afang soup with assorted meat and periwinkle, cooked fresh and frozen for delivery within Nigeria.",
  },
  {
    slug: "giant-snails",
    raw: true,
    name: "Giant Snails (Cleaned)",
    region: "Edo",
    category: "Frozen & fresh",
    availability: "nigeria",
    price: 15000,
    size: "Pack of 6",
    short: "Cleaned, frozen, Nigeria delivery only.",
    description: "Large snails, cleaned and frozen.",
  },
];

export const regions: Region[] = ["Calabar & Akwa Ibom", "Delta", "Edo", "Rivers & Bayelsa"];
export const categories: Category[] = ["Soup kits", "Leaves & spices", "Swallow & staples", "Seafood", "Snacks", "Frozen & fresh"];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
