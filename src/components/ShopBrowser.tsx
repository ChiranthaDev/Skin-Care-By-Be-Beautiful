"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { categories, fromPrice, products, type Category } from "@/data/products";
import ProductCard from "./ProductCard";

const sorts = {
  featured: "Featured",
  low: "Price, low to high",
  high: "Price, high to low",
  name: "Name",
} as const;

export default function ShopBrowser() {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const raw = params.get("category");
  const cat = categories.find((c) => c.id === raw)?.id ?? null;
  const [sort, setSort] = useState<keyof typeof sorts>("featured");

  const list = useMemo(() => {
    const l = products.filter((p) => !cat || p.category === cat);
    if (sort === "low") l.sort((a, b) => fromPrice(a) - fromPrice(b));
    if (sort === "high") l.sort((a, b) => fromPrice(b) - fromPrice(a));
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [cat, sort]);

  const pick = (c: Category | null) => router.replace(c ? `${path}?category=${c}` : path, { scroll: false });
  const title = categories.find((c) => c.id === cat)?.label ?? "All products";

  return (
    <>
      <div className="shop-head">
        <h1>{title}</h1>
        <div className="shop-tools">
          <div className="chips" role="group" aria-label="Category">
            <button type="button" className="chip" aria-pressed={!cat} onClick={() => pick(null)}>
              All
            </button>
            {categories.map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => pick(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
          <label className="sort">
            <span>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof sorts)}>
              {Object.entries(sorts).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <p className="sr" role="status">
        {list.length} {list.length === 1 ? "product" : "products"}
      </p>
      <div className={!cat && sort === "featured" ? "grid grid-all" : "grid"} key={`${cat}-${sort}`}>
        {list.map((p, i) => (
          <ProductCard key={p.slug} p={p} eager={i < 4} />
        ))}
      </div>
    </>
  );
}
