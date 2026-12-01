"use client";

import { useMemo, useState } from "react";
import { money, products, type Goal, type Product } from "@/data/products";
import { useBag } from "@/lib/bag";
import ProductCard from "./ProductCard";

const goals: { id: Goal; label: string }[] = [
  { id: "glow", label: "More glow" },
  { id: "spots", label: "Dark spots and uneven tone" },
  { id: "hydrate", label: "Dry skin" },
  { id: "firm", label: "Firmness and fine lines" },
  { id: "pores", label: "Pores and texture" },
  { id: "sun", label: "Sun protection" },
  { id: "cleanse", label: "A fresh cleanse" },
  { id: "hair", label: "Fuller hair" },
];
const times = [
  { id: 1, label: "Just one product" },
  { id: 3, label: "A short ritual, three steps" },
  { id: 5, label: "The full ritual" },
];
const areas = [
  { id: "face", label: "Face" },
  { id: "body", label: "Body" },
  { id: "both", label: "Both" },
] as const;

/** order in which products are used */
const ORDER: Record<string, number> = {
  "bebeautiful-by-ishani-beauty-soap": 1,
  "mirror-toner": 2,
  "ishanio-face-serum": 3,
  "ishanio-dark-spot-serum": 3,
  "ishanio-collagen-serum": 3,
  "rose-glow-body-serum": 3,
  "collagen-gel": 4,
  "rose-gel-cream": 4,
  "be-beautiful-by-ishanio-face-night-cream-50-g": 5,
  "face-body-night-cream": 5,
  "shanio-sunscreem-spf-50": 6,
};

export default function RitualFinder() {
  const [goal, setGoal] = useState<Goal[]>([]);
  const [area, setArea] = useState<"face" | "body" | "both" | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const { add } = useBag();
  const hairOnly = goal.length === 1 && goal[0] === "hair";

  const result = useMemo<Product[]>(() => {
    const max = time ?? 3;
    const scored = products
      .filter((p) => p.category !== "sets" && p.category !== "slim-tea")
      .map((p) => {
        const match = p.goals.reduce((n, g) => n + (goal.includes(g) ? (p.goals[0] === g ? 3 : 2) : 0), 0);
        const areaOk = p.area.includes("hair") ? goal.includes("hair") : area === "both" || !area || p.area.includes(area);
        return { p, score: areaOk ? match : 0 };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    const taken = new Set<number>();
    const out: Product[] = [];
    for (const { p } of scored) {
      const slot = ORDER[p.slug] ?? 9;
      if (taken.has(slot)) continue;
      taken.add(slot);
      out.push(p);
      if (out.length >= max) break;
    }
    if (max >= 3 && !hairOnly && out.length < max) {
      for (const slug of ["bebeautiful-by-ishani-beauty-soap", "mirror-toner", "ishanio-face-serum", "face-body-night-cream"]) {
        const p = products.find((x) => x.slug === slug)!;
        const slot = ORDER[slug];
        if (out.length >= max || taken.has(slot)) continue;
        if (area === "body" && !p.area.includes("body")) continue;
        taken.add(slot);
        out.push(p);
      }
    }
    return out.sort((a, b) => (ORDER[a.slug] ?? 9) - (ORDER[b.slug] ?? 9));
  }, [goal, area, time, hairOnly]);

  const total = result.reduce((n, p) => n + p.options[0].price, 0);
  const toggle = (g: Goal) => setGoal((s) => (s.includes(g) ? s.filter((x) => x !== g) : [...s, g].slice(-3)));
  const restart = () => {
    setGoal([]);
    setArea(null);
    setTime(null);
    setStep(0);
  };

  return (
    <div className="quiz" data-step={step}>
      <div className="quiz-bar" aria-hidden="true">
        <i style={{ transform: `scaleX(${(step + 1) / 4})` }} />
      </div>

      {step === 0 && (
        <section className="quiz-q">
          <h1>What would you like to work on?</h1>
          <p>Choose up to three.</p>
          <div className="quiz-opts">
            {goals.map((g) => (
              <button key={g.id} type="button" aria-pressed={goal.includes(g.id)} onClick={() => toggle(g.id)}>
                {g.label}
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-ink" disabled={!goal.length} onClick={() => setStep(hairOnly ? 3 : 1)}>
            Continue
          </button>
        </section>
      )}

      {step === 1 && (
        <section className="quiz-q">
          <h1>Where?</h1>
          <div className="quiz-opts">
            {areas.map((a) => (
              <button
                key={a.id}
                type="button"
                aria-pressed={area === a.id}
                onClick={() => {
                  setArea(a.id);
                  setStep(2);
                }}
              >
                {a.label}
              </button>
            ))}
          </div>
          <button type="button" className="link-arrow" onClick={() => setStep(0)}>
            Back
          </button>
        </section>
      )}

      {step === 2 && (
        <section className="quiz-q">
          <h1>How much time do you have?</h1>
          <div className="quiz-opts">
            {times.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={time === t.id}
                onClick={() => {
                  setTime(t.id);
                  setStep(3);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button type="button" className="link-arrow" onClick={() => setStep(1)}>
            Back
          </button>
        </section>
      )}

      {step === 3 && (
        <section className="quiz-a">
          <div className="quiz-a-head">
            <h1>{result.length === 1 ? "Your match" : result.length ? "Your ritual, in order" : "Nothing fits that exactly"}</h1>
            <div className="row">
              {result.length > 1 && (
                <button type="button" className="btn btn-rose" onClick={() => result.forEach((p) => add(p.slug))}>
                  Add all, {money(total)}
                </button>
              )}
              <button type="button" className="btn btn-ghost-ink" onClick={restart}>
                Start again
              </button>
            </div>
          </div>
          {result.length ? (
            <div className="grid">
              {result.map((p) => (
                <ProductCard key={p.slug} p={p} eager />
              ))}
            </div>
          ) : (
            <p>Try choosing face and body together, or a different goal.</p>
          )}
          <p className="quiz-note">Matched from each product&rsquo;s own description. Patch test anything new before use.</p>
        </section>
      )}
    </div>
  );
}
