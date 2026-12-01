"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories, categoryLabel, fromPrice, money, products } from "@/data/products";
import { ingredients } from "@/data/ingredients";
import { IconClose } from "./Icons";

export default function SearchPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current!;
    if (open && !d.open) {
      d.showModal();
      input.current?.focus();
      window.__lenis?.stop();
    }
    if (!open && d.open) d.close();
    if (!open) {
      setQ("");
      window.__lenis?.start();
    }
  }, [open]);

  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    const viaIngredient = new Set(ingredients.filter((g) => g.name.toLowerCase().includes(s)).flatMap((g) => g.found));
    return products
      .map((p) => {
        let score = 0;
        if (p.name.toLowerCase().includes(s)) score += 6;
        if (categoryLabel(p.category).toLowerCase().includes(s)) score += 4;
        if (viaIngredient.has(p.slug)) score += 3;
        if (p.blurb.toLowerCase().includes(s)) score += 2;
        if ((p.ingredients ?? "").toLowerCase().includes(s)) score += 2;
        if (p.description.join(" ").toLowerCase().includes(s)) score += 1;
        return { p, score };
      })
      .filter((h) => h.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((h) => h.p);
  }, [q]);

  return (
    <dialog ref={dlg} className="search" onClose={onClose} onClick={(e) => e.target === dlg.current && onClose()} aria-label="Search products">
      <div className="search-in" data-lenis-prevent>
        <div className="search-row">
          <label htmlFor="search-q" className="sr">
            Search products or ingredients
          </label>
          <input
            id="search-q"
            ref={input}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Serum, rose, niacinamide"
            autoComplete="off"
          />
          <button type="button" className="tool" onClick={onClose} aria-label="Close search">
            <IconClose />
          </button>
        </div>
        {!q.trim() && (
          <div className="chips">
            {categories.map((c) => (
              <Link key={c.id} className="chip" href={`/shop?category=${c.id}`} onClick={onClose}>
                {c.label}
              </Link>
            ))}
          </div>
        )}
        {q.trim() && hits.length === 0 && <p className="search-none">Nothing matches &ldquo;{q.trim()}&rdquo;. Try a product type or an ingredient.</p>}
        {hits.length > 0 && (
          <ul className="search-hits">
            {hits.map((p) => (
              <li key={p.slug}>
                <Link href={`/product/${p.slug}`} onClick={onClose}>
                  <span className="search-pic" style={{ background: p.ground }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/cut/${p.cut}.webp`} alt="" />
                  </span>
                  <b>{p.name}</b>
                  <span>
                    {p.options.length > 1 ? "from " : ""}
                    {money(fromPrice(p))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
