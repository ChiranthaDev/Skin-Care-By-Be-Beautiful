"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ingredients } from "@/data/ingredients";
import { fromPrice, getProduct, money } from "@/data/products";

export default function IngredientFinder() {
  const [on, setOn] = useState(0);
  const item = ingredients[on];

  return (
    <section className="ing" id="ingredients" style={{ "--tint": item.color } as CSSProperties}>
      <div className="ing-head">
        <h2>What&rsquo;s inside</h2>
        <p>Choose an ingredient to see every product that lists it.</p>
      </div>
      <div className="ing-grid">
        <ul className="ing-list">
          {ingredients.map((g, i) => (
            <li key={g.name} style={{ "--c": g.color } as CSSProperties}>
              <button
                type="button"
                aria-pressed={i === on}
                onClick={() => setOn(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}
                onFocus={() => setOn(i)}
              >
                <span>{g.name}</span>
                <em>{g.found.length === 1 ? "1 product" : `${g.found.length} products`}</em>
              </button>
            </li>
          ))}
        </ul>
        <div className="ing-show" aria-live="polite">
          <div className="ing-disc" aria-hidden="true" />
          <div className="ing-fan" key={item.name} data-n={item.found.length}>
            {item.found.map((slug, i) => {
              const p = getProduct(slug)!;
              return (
                <Link
                  key={slug}
                  href={`/product/${slug}`}
                  className="ing-prod"
                  style={{ "--i": i, "--ratio": p.ratio } as CSSProperties}
                >
                  <span className="ing-pic">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/cut/${p.cut}.webp`} alt="" loading="lazy" decoding="async" />
                  </span>
                  <b>{p.name}</b>
                  <span>
                    {p.options.length > 1 ? "from " : ""}
                    {money(fromPrice(p))}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
