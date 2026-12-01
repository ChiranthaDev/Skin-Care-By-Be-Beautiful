"use client";

import { useEffect, useRef } from "react";
import { calm, ScrollTrigger } from "@/lib/motion";

/** Words thicken from a thin line to a full bloom as they pass through the screen. */
export default function Statement({ text, className = "" }: { text: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = root.current!;
    const words = [...el.querySelectorAll<HTMLElement>(".bloom-live")];
    if (calm()) {
      words.forEach((w) => w.style.setProperty("--b", "1"));
      return;
    }
    const n = words.length;
    const t = ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      end: "bottom 48%",
      onUpdate: (s) => {
        const head = s.progress * (n + 6);
        for (let i = 0; i < n; i++) {
          const b = Math.min(1, Math.max(0, (head - i) / 6));
          words[i].style.setProperty("--b", b.toFixed(3));
        }
      },
    });
    return () => t.kill();
  }, []);

  return (
    <p ref={root} className={`bloom ${className}`}>
      {text.split(" ").map((w, i) => (
        <span className="bloom-word" key={i}>
          <span className="bloom-ghost" aria-hidden="true">
            {w}
          </span>
          <span className="bloom-live">{w}</span>{" "}
        </span>
      ))}
    </p>
  );
}
