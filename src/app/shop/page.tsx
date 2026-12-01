import type { Metadata } from "next";
import { Suspense } from "react";
import ShopBrowser from "@/components/ShopBrowser";

export const metadata: Metadata = { title: "Shop", description: "Every product by Ishanio: creams, serums, toner, soap, hair mask, slim tea and sets." };

export default function ShopPage() {
  return (
    <div className="shop">
      <Suspense>
        <ShopBrowser />
      </Suspense>
    </div>
  );
}
