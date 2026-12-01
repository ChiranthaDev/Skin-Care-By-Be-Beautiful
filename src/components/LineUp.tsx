"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { getOption, getProduct, money } from "@/data/products";
import { useBag } from "@/lib/bag";
import { calm, gsap, ScrollTrigger } from "@/lib/motion";
import { IconArrow } from "./Icons";

/** Product, the two halves of its name, how it leans, and how tall it stands (share of the stage). */
const ACTS: { slug: string; a: string; b: string; lean: number; tall: number; side: "mid" | "left" | "right" }[] = [
  { slug: "mirror-toner", a: "Mirror", b: "Toner", lean: -14, tall: 0.78, side: "mid" },
  { slug: "ishanio-dark-spot-serum", a: "Dark spot", b: "Serum", lean: 7, tall: 0.82, side: "right" },
  { slug: "ishanio-face-serum", a: "Face", b: "Serum", lean: -8, tall: 0.78, side: "mid" },
  { slug: "rose-glow-body-serum", a: "Rose glow", b: "Body serum", lean: -7, tall: 0.84, side: "left" },
  { slug: "batana-hair-mask", a: "Batana", b: "Hair mask", lean: 2, tall: 0.68, side: "right" },
  { slug: "collagen-gel", a: "Collagen", b: "Gel", lean: -2, tall: 0.72, side: "left" },
];

export default function LineUp() {
  const root = useRef<HTMLElement>(null);
  const trig = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [pick, setPick] = useState<Record<string, string>>({});
  const { add } = useBag();
  const acts = ACTS.map((a) => ({ ...a, p: getProduct(a.slug)! }));

  useEffect(() => {
    const el = root.current!;
    if (calm()) {
      el.classList.add("is-static");
      return;
    }
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".act");
      const tl = gsap.timeline({ defaults: { ease: "none" } });
      const IN = 1;
      const HOLD = 0.55;
      const STEP = IN + HOLD;

      panels.forEach((panel, i) => {
        const q = gsap.utils.selector(panel);
        const at = i * STEP;
        const lean = Number(panel.dataset.lean);
        const first = i === 0;
        const last = i === panels.length - 1;
        if (first) gsap.set(q(".act-cut"), { rotation: lean });

        if (!first) {
          gsap.set(q(".act-ground"), { clipPath: "circle(0% at 50% 108%)" });
          gsap.set(q(".act-cut"), { y: "118vh", rotation: lean + 46, scale: 0.72 });
          gsap.set(q(".act-a"), { x: "-104vw" });
          gsap.set(q(".act-b"), { x: "104vw" });
          gsap.set(q(".act-info"), { autoAlpha: 0, y: 44 });
          tl.fromTo(
            q(".act-ground"),
            { clipPath: "circle(0% at 50% 108%)" },
            { clipPath: "circle(180% at 50% 108%)", duration: IN * 0.82, ease: "power1.inOut" },
            at - IN * 0.88,
          );
          tl.fromTo(
            q(".act-cut"),
            { y: "118vh", rotation: lean + 46, scale: 0.72 },
            { y: "0vh", rotation: lean, scale: 1, duration: IN, ease: "power2.out" },
            at - IN * 0.8,
          );
          tl.fromTo(q(".act-a"), { x: "-104vw" }, { x: "0vw", duration: IN * 0.9, ease: "power2.out" }, at - IN * 0.72);
          tl.fromTo(q(".act-b"), { x: "104vw" }, { x: "0vw", duration: IN * 0.9, ease: "power2.out" }, at - IN * 0.72);
          tl.fromTo(q(".act-info"), { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: IN * 0.35 }, at - IN * 0.12);
        }
        // a slow breath while the product holds the stage
        tl.to(q(".act-cut"), { rotation: lean * 0.45, scale: 1.035, duration: HOLD }, at + 0.22);
        if (!last) {
          tl.to(q(".act-cut"), { y: "-118vh", rotation: lean - 38, scale: 0.86, duration: IN * 0.75, ease: "power2.in" }, at + HOLD - 0.02);
          tl.to(q(".act-a"), { x: "104vw", duration: IN * 0.75, ease: "power2.in" }, at + HOLD);
          tl.to(q(".act-b"), { x: "-104vw", duration: IN * 0.75, ease: "power2.in" }, at + HOLD);
          tl.to(q(".act-info"), { autoAlpha: 0, y: -30, duration: IN * 0.3 }, at + HOLD - 0.05);
        }
      });
      tl.to({}, { duration: 0.25 });

      trig.current = ScrollTrigger.create({
        animation: tl,
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (s) => {
          const i = Math.min(panels.length - 1, Math.max(0, Math.round((s.progress * tl.duration() - 0.1) / STEP)));
          setActive(i);
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const goTo = (i: number) => {
    const t = trig.current;
    if (!t) return;
    const total = t.animation!.duration();
    const y = t.start + ((i * 1.55 + 0.2) / total) * (t.end - t.start);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.6 });
    else window.scrollTo({ top: y });
  };

  return (
    <section ref={root} className="lineup" style={{ "--acts": acts.length } as CSSProperties} aria-label="Product line-up">
      <div className="lineup-stage">
        {acts.map(({ slug, a, b, lean, tall, side, p }, i) => {
          const id = pick[slug] ?? p.options[p.options.length - 1].id;
          const opt = getOption(p, id);
          return (
            <article
              key={slug}
              className={`act act-${side}`}
              data-lean={lean}
              data-on={active === i ? "1" : ""}
              style={{ "--ground": p.ground, "--ink": p.ink, "--tall": tall, "--ratio": p.ratio, "--lean": `${lean}deg` } as CSSProperties}
            >
              <div className="act-ground" />
              <h2 className="act-name" aria-label={p.name}>
                <span className="act-a" aria-hidden="true">{a}</span>
                <span className="act-b" aria-hidden="true">{b}</span>
              </h2>
              <div className="act-hold">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="act-cut" src={`/cut/${p.cut}.webp`} alt={p.name} loading="lazy" decoding="async" />
              </div>
              <div className="act-info">
                <p className="act-blurb">{p.blurb}</p>
                <div className="act-shop">
                  {p.options.length > 1 && (
                    <div className="chips" role="group" aria-label={p.optionName}>
                      {p.options.map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          className="chip"
                          aria-pressed={o.id === id}
                          onClick={() => setPick((s) => ({ ...s, [slug]: o.id }))}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  )}
                  <p className="price price-l">
                    <span>{money(opt.price)}</span>
                    {opt.was && <s>{money(opt.was)}</s>}
                  </p>
                  <div className="row">
                    <button type="button" className="btn btn-act" onClick={() => add(slug, id)}>
                      Add to bag
                    </button>
                    <Link href={`/product/${slug}`} className="link-arrow">
                      Details
                      <IconArrow />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
        <nav className="lineup-nav" aria-label="Jump to a product" style={{ color: acts[active].p.ink }}>
          {acts.map(({ slug, p }, i) => (
            <button key={slug} type="button" aria-current={active === i} onClick={() => goTo(i)}>
              <span>{p.name}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
