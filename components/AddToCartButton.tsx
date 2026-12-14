"use client";

import { useState } from "react";
import { PiCheckBold, PiPlusBold } from "react-icons/pi";
import { useCart } from "./CartProvider";

export default function AddToCartButton({ slug, name, compact = false }: { slug: string; name: string; compact?: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const onClick = () => {
    add(slug);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <button
      onClick={onClick}
      aria-label={compact ? `Add ${name} to cart` : undefined}
      className={`btn ${added ? "bg-leaf text-paper" : "btn-primary"} ${compact ? "!min-h-11 !px-4 text-sm" : "w-full text-base"}`}
    >
      {added ? <PiCheckBold size={18} aria-hidden /> : <PiPlusBold size={18} aria-hidden />}
      <span aria-live="polite">{added ? "Added" : compact ? "Add" : "Add to cart"}</span>
    </button>
  );
}
