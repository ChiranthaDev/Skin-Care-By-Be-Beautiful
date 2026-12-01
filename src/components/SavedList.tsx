"use client";

import Link from "next/link";
import { getProduct } from "@/data/products";
import { useBag } from "@/lib/bag";
import ProductCard from "./ProductCard";

export default function SavedList() {
  const { saved, ready } = useBag();
  if (!ready) return null;
  if (!saved.length)
    return (
      <div className="empty">
        <p>Tap the heart on any product to keep it here.</p>
        <Link className="btn btn-rose" href="/shop">
          Shop all products
        </Link>
      </div>
    );
  return (
    <div className="grid">
      {saved.map((s) => {
        const p = getProduct(s);
        return p ? <ProductCard key={s} p={p} /> : null;
      })}
    </div>
  );
}
