"use client";

import Link from "next/link";
import type { CSSProperties, PointerEvent } from "react";
import { fromPrice, money, type Product } from "@/data/products";
import { useBag } from "@/lib/bag";
import { IconHeart } from "./Icons";

export default function ProductCard({ p, eager = false }: { p: Product; eager?: boolean }) {
  const { add, saved, toggleSaved, ready } = useBag();
  const on = ready && saved.includes(p.slug);
  const single = p.options.length === 1;
  const was = single ? p.options[0].was : undefined;

  const tilt = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--tx", String((e.clientX - r.left) / r.width - 0.5));
    e.currentTarget.style.setProperty("--ty", String((e.clientY - r.top) / r.height - 0.5));
  };
  const rest = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--tx", "0");
    e.currentTarget.style.setProperty("--ty", "0");
  };

  return (
    <article className="card" style={{ "--ground": p.ground, "--ink": p.ink, "--ratio": p.ratio } as CSSProperties}>
      <div className="card-pic" onPointerMove={tilt} onPointerLeave={rest}>
        <Link href={`/product/${p.slug}`} aria-label={p.name} tabIndex={-1}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/cut/${p.cut}.webp`} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
        </Link>
        {p.isNew && <span className="card-new">New</span>}
        <button type="button" className="card-heart" aria-pressed={on} aria-label={on ? `Remove ${p.name} from saved` : `Save ${p.name}`} onClick={() => toggleSaved(p.slug)}>
          <IconHeart on={on} />
        </button>
        {single ? (
          <button type="button" className="card-add" onClick={() => add(p.slug)}>
            Add to bag
          </button>
        ) : (
          <Link className="card-add" href={`/product/${p.slug}`}>
            Choose an option
          </Link>
        )}
      </div>
      <div className="card-text">
        <h3>
          <Link href={`/product/${p.slug}`}>{p.name}</Link>
        </h3>
        <p className="price">
          <span>
            {!single && "from "}
            {money(fromPrice(p))}
          </span>
          {was && <s>{money(was)}</s>}
        </p>
        <p className="card-blurb">{p.blurb}</p>
      </div>
    </article>
  );
}
