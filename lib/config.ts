// Edit these before going live.
export const siteConfig = {
  name: "GoodFood",
  domain: "goodfood.com.ng",
  tagline: "Taste of the South South, delivered.",
  // WhatsApp number in international format, digits only (e.g. 2348012345678)
  whatsappNumber: "2340000000000",
  email: "hello@goodfood.com.ng",
  instagram: "goodfood.ng",
  tiktok: "goodfood.ng",
  // Days you send out orders
  dispatchDays: "Tuesdays & Fridays",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatNaira(amount: number) {
  return "₦" + amount.toLocaleString("en-NG");
}
