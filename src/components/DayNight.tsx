"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { getProduct, money } from "@/data/products";
import { useBag } from "@/lib/bag";
import { calm, gsap, ramp, ScrollTrigger } from "@/lib/motion";

type Step = { slug: string; text: string };

const MORNING: Step[] = [
  { slug: "bebeautiful-by-ishani-beauty-soap", text: "Massage gently into the skin, then rinse with water." },
  { slug: "ishanio-face-serum", text: "A few pumps on the cleansed face and neck." },
  { slug: "shanio-sunscreem-spf-50", text: "Last step, 15 to 20 minutes before the sun." },
];
const NIGHT: Step[] = [
  { slug: "bebeautiful-by-ishani-beauty-soap", text: "Wash the day away." },
  { slug: "mirror-toner", text: "Spray with eyes closed, spread with fingertips." },
  { slug: "face-body-night-cream", text: "Face, neck and whole body before sleep." },
];

const TOP = gsap.utils.interpolate(["#ffc27a", "#ffa7a6", "#b0498f", "#3a0f4e", "#1c0626"]);
const LOW = gsap.utils.interpolate(["#ffe9d2", "#ffd2cf", "#ff8fa9", "#8a2e7f", "#4a1350"]);

export default function DayNight() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const trig = useRef<ScrollTrigger | null>(null);
  const [night, setNight] = useState(false);
  const { add } = useBag();
  const set = getProduct("all-in-one-skincare-ritual")!;

  useEffect(() => {
    const st = stage.current!;
    const paint = (v: number) => {
      const n = ramp(v, 0.22, 0.78);
      st.style.setProperty("--top", TOP(n));
      st.style.setProperty("--low", LOW(n));
      st.style.setProperty("--n", n.toFixed(3));
      setNight(n > 0.5);
    };
    paint(0);
    if (calm()) return;
    trig.current = ScrollTrigger.create({
      trigger: root.current!,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => paint(s.progress),
      onRefresh: (s) => paint(s.progress),
    });
    return () => trig.current?.kill();
  }, []);

  const jump = (toNight: boolean) => {
    const t = trig.current;
    if (!t) {
      setNight(toNight);
      stage.current!.style.setProperty("--top", TOP(toNight ? 1 : 0));
      stage.current!.style.setProperty("--low", LOW(toNight ? 1 : 0));
      stage.current!.style.setProperty("--n", toNight ? "1" : "0");
      return;
    }
    const y = t.start + (t.end - t.start) * (toNight ? 0.92 : 0.06);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.8 });
    else window.scrollTo({ top: y });
  };

  const list = (steps: Step[], on: boolean, label: string) => (
    <ol className="dn-steps" data-on={on ? "1" : ""} aria-label={label} inert={!on}>
      {steps.map((s, i) => {
        const p = getProduct(s.slug)!;
        return (
          <li key={s.slug} style={{ "--i": i, "--ratio": p.ratio } as CSSProperties}>
            <Link href={`/product/${s.slug}`}>
              <span className="dn-pic">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/cut/${p.cut}.webp`} alt="" loading="lazy" decoding="async" />
              </span>
              <b>{p.name}</b>
              <span>{s.text}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );

  return (
    <section ref={root} className="daynight" id="ritual" aria-label="Morning and night ritual">
      <div ref={stage} className="dn-stage" data-night={night ? "1" : ""} style={{ "--n": 0 } as CSSProperties}>
        <div className="dn-stars" aria-hidden="true" />
        <div className="dn-orb" aria-hidden="true" />
        <div className="dn-head">
          <h2>
            <span className="dn-word" data-on={night ? "" : "1"} aria-hidden={night}>
              Morning
            </span>
            <span className="dn-word" data-on={night ? "1" : ""} aria-hidden={!night}>
              Night
            </span>
          </h2>
          <div className="dn-switch" role="group" aria-label="Time of day">
            <button type="button" aria-pressed={!night} onClick={() => jump(false)}>
              Morning
            </button>
            <button type="button" aria-pressed={night} onClick={() => jump(true)}>
              Night
            </button>
          </div>
        </div>
        <div className="dn-lists">
          {list(MORNING, !night, "Morning ritual")}
          {list(NIGHT, night, "Night ritual")}
        </div>
        <div className="dn-set">
          <p>
            <b>{set.name}</b>
            <span>Soap, toner, face serum and night cream together.</span>
          </p>
          <button type="button" className="btn btn-white" onClick={() => add(set.slug)}>
            Add the set, {money(set.options[0].price)}
          </button>
          <Link className="btn btn-ghost" href="/ritual">
            Find my ritual
          </Link>
        </div>
      </div>
    </section>
  );
}
