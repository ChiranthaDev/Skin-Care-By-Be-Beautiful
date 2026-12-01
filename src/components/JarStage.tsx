"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { getProduct, money } from "@/data/products";
import { useBag } from "@/lib/bag";
import { calm, gsap, ramp, ScrollTrigger, win } from "@/lib/motion";
import type { JarScene } from "@/lib/jarScene";
import { IconArrow } from "./Icons";
import Link from "next/link";

const SLUG = "be-beautiful-by-ishanio-face-night-cream-50-g";

/** background colour at each point of the scroll */
const SKY = gsap.utils.interpolate(["#fbc3c9", "#fbc3c9", "#e51f62", "#e51f62", "#ffdfe2", "#ffdfe2", "#ffd0d6", "#fbc3c9"]);

export default function JarStage() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"wait" | "on" | "flat">("wait");
  const { add } = useBag();
  const p = getProduct(SLUG)!;
  const opt = p.options[0];

  useEffect(() => {
    const el = root.current!;
    const st = stage.current!;
    const still = calm();
    let scene: JarScene | null = null;
    let dead = false;
    let visible = true;
    let progress = 0;

    const paint = (v: number) => {
      progress = v;
      st.style.setProperty("--sky", SKY(v));
      st.style.setProperty("--hero", String(1 - ramp(v, 0.04, 0.13)));
      st.style.setProperty("--heroShift", String(ramp(v, 0, 0.16)));
      st.style.setProperty("--ob", String(win(v, 0.16, 0.24, 0.34, 0.4)));
      st.style.setProperty("--obShift", String(ramp(v, 0.14, 0.42)));
      st.style.setProperty("--n1", String(win(v, 0.55, 0.6, 0.8, 0.84)));
      st.style.setProperty("--n2", String(win(v, 0.61, 0.66, 0.8, 0.84)));
      st.style.setProperty("--n3", String(win(v, 0.67, 0.72, 0.8, 0.84)));
      st.style.setProperty("--buy", String(ramp(v, 0.89, 0.95)));
      st.dataset.hot = v > 0.19 && v < 0.44 ? "1" : "";
      st.dataset.buy = v > 0.9 ? "1" : "";
      st.dataset.hero = v < 0.1 ? "1" : "";
      scene?.setProgress(v);
    };

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => paint(s.progress),
      onRefresh: (s) => paint(s.progress),
    });
    paint(0);

    const onMove = (e: PointerEvent) =>
      scene?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    const onResize = () => scene?.resize();
    const run = () => {
      if (!scene) return;
      if (visible && !document.hidden) scene.start();
      else scene.stop();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        run();
      },
      { rootMargin: "100px" },
    );
    io.observe(st);
    document.addEventListener("visibilitychange", run);
    window.addEventListener("resize", onResize);
    if (!still) window.addEventListener("pointermove", onMove, { passive: true });

    import("@/lib/jarScene")
      .then(({ createJarScene }) => createJarScene(canvas.current!, { still }))
      .then((s) => {
        if (dead) return s.dispose();
        scene = s;
        s.setProgress(progress);
        run();
        setState("on");
      })
      .catch(() => {
        if (!dead) setState("flat");
      });

    return () => {
      dead = true;
      trigger.kill();
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      scene?.dispose();
    };
  }, []);

  return (
    <section ref={root} className="jar" aria-label="Face Night Cream">
      <div ref={stage} className={`jar-stage is-${state}`} style={{ "--sky": "#fbc3c9" } as CSSProperties}>
        <div className="jar-back">
          <h1 className="jar-title">
            <span>Soft as</span> <span>a rose</span> <span>petal</span>
          </h1>
          <p className="jar-obsession" aria-hidden="true">
            <span>Your skin&rsquo;s</span>
            <span>new</span>
            <span>obsession</span>
          </p>
        </div>

        <canvas ref={canvas} className="jar-canvas" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="jar-flat" src="/cut/night50.webp" alt="Face Night Cream 50 g jar" width={721} height={853} />

        <div className="jar-front">
          <div className="jar-title jar-title-line" aria-hidden="true">
            <span>Soft as</span>
            <span>a rose</span>
            <span>petal</span>
          </div>

          <div className="jar-hero-left">
            <p>Premium, island-crafted skincare. Blending natural ingredients with modern formulas.</p>
          </div>
          <div className="jar-hero-right">
            <Link className="btn btn-ink" href="/shop">
              Shop all products
            </Link>
            <button
              className="link-arrow"
              type="button"
              onClick={() => {
                const el = root.current!;
                const y = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.66;
                if (window.__lenis) window.__lenis.scrollTo(y, { duration: 3.4 });
                else window.scrollTo({ top: y });
              }}
            >
              Open the jar
              <IconArrow className="turn" />
            </button>
          </div>

          <ol className="jar-notes" aria-label="How to use the Face Night Cream">
            <li style={{ "--o": "var(--n1)" } as CSSProperties}>
              <b>A small amount</b>
              <span>Take a little from the jar.</span>
            </li>
            <li style={{ "--o": "var(--n2)" } as CSSProperties}>
              <b>Clean, dry skin</b>
              <span>Apply at night.</span>
            </li>
            <li style={{ "--o": "var(--n3)" } as CSSProperties}>
              <b>Avoid the eye area</b>
              <span>Patch test before first use.</span>
            </li>
          </ol>

          <div className="jar-buy">
            <p className="jar-buy-tag">New, 50 g</p>
            <h2>Face Night Cream</h2>
            <p>A little self-care to end your day, at home or on the go.</p>
            <p className="price price-l">
              <span>{money(opt.price)}</span>
              {opt.was && <s>{money(opt.was)}</s>}
            </p>
            <div className="row">
              <button className="btn btn-rose" type="button" onClick={() => add(SLUG, opt.id)}>
                Add to bag
              </button>
              <Link className="link-arrow" href={`/product/${SLUG}`}>
                See details
                <IconArrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
