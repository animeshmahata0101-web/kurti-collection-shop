import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { asset } from "@/lib/base";
import { ShopProvider } from "@/context/ShopContext";
import { StoreChrome } from "@/components/StoreChrome";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} (${site.handle}) — Lucknowi Chikankari Online Store`,
  description: site.description,
  openGraph: {
    title: `${site.name} · Online Boutique`,
    description: site.description,
    type: "website",
    images: [asset("/images/kurtis/crimson-sequin-front.jpg")],
  },
  icons: { icon: asset("/favicon.svg") },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#8b1e3f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <body>
        <ShopProvider>
          <StoreChrome>{children}</StoreChrome>
        </ShopProvider>
      </body>
    </html>
  );
}
