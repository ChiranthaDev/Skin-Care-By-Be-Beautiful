"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const calm = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 0..1 ramp between two points. */
export const ramp = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));

/** Rises between a and b, falls between c and d. */
export const win = (v: number, a: number, b: number, c: number, d: number) => ramp(v, a, b) * (1 - ramp(v, c, d));

export { gsap, ScrollTrigger };
