import type { Metadata } from "next";
import SavedList from "@/components/SavedList";

export const metadata: Metadata = { title: "Saved products", robots: { index: false } };

export default function Saved() {
  return (
    <div className="shop">
      <div className="shop-head">
        <h1>Saved</h1>
      </div>
      <SavedList />
    </div>
  );
}
