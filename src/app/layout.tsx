import "@fontsource-variable/kalnia/wdth.css";
import "@fontsource-variable/sofia-sans/wght.css";
import "@fontsource-variable/sofia-sans-extra-condensed/wght.css";
import "./base.css";
import "./home.css";
import "./shop.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import BagDrawer from "@/components/BagDrawer";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/data/site";
import { BagProvider } from "@/lib/bag";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, skincare from Sri Lanka`, template: `%s, ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: "/photos/range.webp", width: 831, height: 1163, alt: "The Be Beautiful by Ishanio range" }],
  },
};

export const viewport: Viewport = { themeColor: "#fbc3c9", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <BagProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <SmoothScroll />
          <Header />
          {children}
          <Footer />
          <BagDrawer />
        </BagProvider>
      </body>
    </html>
  );
}
