"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { categoryLabel, getOption, getProduct, money, type Product } from "@/data/products";
import { site, whatsappLink } from "@/data/site";
import { useBag } from "@/lib/bag";
import { calm, gsap } from "@/lib/motion";
import { IconHeart, IconMinus, IconPlus, IconWhatsApp } from "./Icons";

export default function ProductView({ p }: { p: Product }) {
  const root = useRef<HTMLDivElement>(null);
  const [id, setId] = useState(p.options[0].id);
  const [qty, setQty] = useState(1);
  const { add, saved, toggleSaved, ready } = useBag();
  const opt = getOption(p, id);
  const on = ready && saved.includes(p.slug);
  const cut = opt.cut ?? p.cut;

  useEffect(() => {
    if (calm()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pv-lean",
        { rotation: 0, yPercent: 0, scale: 1 },
        {
          rotation: -9,
          yPercent: 16,
          scale: 0.9,
          ease: "none",
          scrollTrigger: { trigger: ".pv-stage", start: "top top", end: "bottom top", scrub: true },
        },
      );
      gsap.fromTo(
        ".pv-giant span",
        { xPercent: 4 },
        { xPercent: -22, ease: "none", scrollTrigger: { trigger: ".pv-stage", start: "top top", end: "bottom top", scrub: true } },
      );
      gsap.utils.toArray<HTMLElement>(".pv-photo").forEach((el) => {
        gsap.fromTo(
          el.querySelector("img"),
          { yPercent: -6, scale: 1.14 },
          { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    }, root);
    return () => ctx.revert();
  }, [p.slug]);

  return (
    <div ref={root} className="pv" style={{ "--ground": p.ground, "--ink": p.ink, "--ratio": p.ratio } as CSSProperties}>
      <div className="pv-stage">
        <div className="pv-show">
          <p className="pv-giant" aria-hidden="true">
            <span>{p.name}</span>
          </p>
          <div className="pv-lean">
          <div className="pv-hold" key={cut}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/cut/${cut}.webp`} alt={`${p.name} ${opt.label}`} />
          </div>
          </div>
        </div>

        <div className="pv-buy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/shop">Shop</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/shop?category=${p.category}`}>{categoryLabel(p.category)}</Link>
          </nav>
          <h1>{p.name}</h1>
          <p className="pv-blurb">{p.blurb}</p>

          {p.options.length > 1 ? (
            <fieldset className="pv-options">
              <legend>{p.optionName}</legend>
              <div className="chips">
                {p.options.map((o) => (
                  <button key={o.id} type="button" className="chip" aria-pressed={o.id === id} onClick={() => setId(o.id)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : (
            p.size && <p className="pv-size">{p.size}</p>
          )}

          <p className="price price-xl" aria-live="polite">
            <span>{money(opt.price)}</span>
            {opt.was && <s>{money(opt.was)}</s>}
          </p>
          {site.mintpay && <p className="pv-mint">or 3 payments of {money(Math.round((opt.price / 3) * 100) / 100)} with Mintpay</p>}

          <div className="pv-actions">
            <div className="qty qty-l">
              <button type="button" aria-label="One less" onClick={() => setQty((n) => Math.max(1, n - 1))}>
                <IconMinus />
              </button>
              <span aria-live="polite">{qty}</span>
              <button type="button" aria-label="One more" onClick={() => setQty((n) => Math.min(20, n + 1))}>
                <IconPlus />
              </button>
            </div>
            <button type="button" className="btn btn-act" onClick={() => add(p.slug, id, qty)}>
              Add to bag
            </button>
            <button type="button" className="pv-heart" aria-pressed={on} aria-label={on ? "Remove from saved" : "Save for later"} onClick={() => toggleSaved(p.slug)}>
              <IconHeart on={on} />
            </button>
          </div>
          <a
            className="pv-ask"
            href={whatsappLink(`Hello, I have a question about ${p.name} (${opt.label}).`)}
            target="_blank"
            rel="noreferrer"
          >
            <IconWhatsApp />
            Ask about this product on WhatsApp
          </a>
          <p className="pv-ship">
            {opt.price * qty >= site.freeDeliveryFrom
              ? "Free islandwide delivery on this order."
              : `Free islandwide delivery over ${money(site.freeDeliveryFrom)}.`}
          </p>
        </div>
      </div>

      <div className="pv-body">
        <div className="pv-about">
          <h2>About it</h2>
          {p.description.map((d) => (
            <p key={d}>{d}</p>
          ))}
          {p.includes && (
            <ul className="pv-includes">
              {p.includes.map((x) => {
                const q = getProduct(x.slug)!;
                return (
                  <li key={x.slug}>
                    <Link href={`/product/${x.slug}`}>
                      <span className="search-pic" style={{ background: q.ground }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/cut/${q.options[0].cut ?? q.cut}.webp`} alt="" loading="lazy" />
                      </span>
                      <b>{q.name}</b>
                      <span>{x.text}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <div className="pv-facts">
          {p.how && (
            <details open>
              <summary>How to use</summary>
              <p>{p.how}</p>
            </details>
          )}
          {p.ingredients && (
            <details>
              <summary>Ingredients</summary>
              <p>{p.ingredients}</p>
            </details>
          )}
          {p.care && (
            <details>
              <summary>Care</summary>
              <p>{p.care}</p>
            </details>
          )}
          <details>
            <summary>Delivery</summary>
            <p>
              We deliver islandwide. Delivery is free on orders over {money(site.freeDeliveryFrom)}. For smaller orders the delivery charge is confirmed on WhatsApp before you pay.
            </p>
          </details>
        </div>
      </div>

      <div className="pv-photos" data-n={p.photos.length}>
        {p.photos.map((ph) => (
          <div className="pv-photo" key={ph}>
            <Image src={`/photos/${ph}.webp`} alt={`${p.name} in the studio`} fill sizes="(max-width: 700px) 92vw, 45vw" />
          </div>
        ))}
      </div>

      <div className="pv-sticky">
        <span>
          <b>{p.name}</b>
          {money(opt.price)}
        </span>
        <button type="button" className="btn btn-rose" onClick={() => add(p.slug, id, qty)}>
          Add to bag
        </button>
      </div>
    </div>
  );
}
