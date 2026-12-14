import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${siteConfig.domain}`),
  title: "GoodFood | South South Nigerian foodstuff, delivered",
  description:
    "Banga, afang, black soup kits, kpokpo garri and more from Calabar, Akwa Ibom, Delta, Edo, Rivers and Bayelsa. Delivered across Nigeria and to the UK, US and Canada.",
  openGraph: {
    title: "GoodFood | Taste of the South South, delivered",
    description: "South South Nigerian foodstuff and soup kits, delivered across Nigeria and abroad.",
    url: `https://${siteConfig.domain}`,
    siteName: "GoodFood",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
