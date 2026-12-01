"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getOption, getProduct, type Option, type Product } from "@/data/products";

export type Line = { slug: string; option: string; qty: number };
export type FullLine = Line & { product: Product; opt: Option; total: number };

type Bag = {
  ready: boolean;
  lines: FullLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, option?: string, qty?: number) => void;
  setQty: (slug: string, option: string, qty: number) => void;
  clear: () => void;
  saved: string[];
  toggleSaved: (slug: string) => void;
};

const Ctx = createContext<Bag | null>(null);
const BAG = "bb-bag";
const SAVED = "bb-saved";

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export function BagProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [raw, setRaw] = useState<Line[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const lines = read<Line[]>(BAG, []);
    const list = read<string[]>(SAVED, []);
    setRaw(Array.isArray(lines) ? lines.filter((l) => l && getProduct(l.slug) && l.qty > 0) : []);
    setSaved(Array.isArray(list) ? list.filter((s) => getProduct(s)) : []);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(BAG, JSON.stringify(raw));
      localStorage.setItem(SAVED, JSON.stringify(saved));
    } catch {
      /* private browsing: the bag still works until the tab closes */
    }
  }, [raw, saved, ready]);

  const add = useCallback((slug: string, option?: string, qty = 1) => {
    const p = getProduct(slug);
    if (!p) return;
    const id = getOption(p, option).id;
    setRaw((prev) => {
      const hit = prev.find((l) => l.slug === slug && l.option === id);
      if (hit) return prev.map((l) => (l === hit ? { ...l, qty: Math.min(20, l.qty + qty) } : l));
      return [...prev, { slug, option: id, qty }];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((slug: string, option: string, qty: number) => {
    setRaw((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.slug === slug && l.option === option))
        : prev.map((l) => (l.slug === slug && l.option === option ? { ...l, qty: Math.min(20, qty) } : l)),
    );
  }, []);

  const clear = useCallback(() => setRaw([]), []);
  const toggleSaved = useCallback(
    (slug: string) => setSaved((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug])),
    [],
  );

  const lines = useMemo<FullLine[]>(
    () =>
      raw.flatMap((l) => {
        const product = getProduct(l.slug);
        if (!product) return [];
        const opt = getOption(product, l.option);
        return [{ ...l, product, opt, total: opt.price * l.qty }];
      }),
    [raw],
  );

  const value: Bag = {
    ready,
    lines,
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal: lines.reduce((n, l) => n + l.total, 0),
    open,
    setOpen,
    add,
    setQty,
    clear,
    saved,
    toggleSaved,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBag() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useBag must be used inside BagProvider");
  return v;
}
