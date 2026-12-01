"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { categories, products } from "@/data/products";
import { calm, gsap } from "@/lib/motion";

export default function PhotoWall() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (calm()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".wall-tile").forEach((tile) => {
        const img = tile.querySelector("img");
        gsap.fromTo(
          img,
          { yPercent: -7 },
          { yPercent: 7, ease: "none", scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.fromTo(
          tile,
          { clipPath: "inset(14% 10% 14% 10% round 46px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 26px)",
            ease: "none",
            scrollTrigger: { trigger: tile, start: "top 98%", end: "top 55%", scrub: true },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="wall" aria-labelledby="wall-h">
      <div className="wall-head">
        <h2 id="wall-h">Let us take care of you</h2>
        <Link className="btn btn-ink" href="/shop">
          All {products.length} products
        </Link>
      </div>
      <div className="wall-grid">
        {categories.map((c) => (
          <Link key={c.id} href={`/shop?category=${c.id}`} className={`wall-tile wt-${c.id}`}>
            <Image src={`/photos/${c.photo}.webp`} alt="" fill sizes="(max-width: 700px) 92vw, 46vw" />
            <span className="wall-label">
              <b>{c.label}</b>
              <span>{c.line}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
