"use client";

import { useEffect, useRef } from "react";
import { calm, ScrollTrigger } from "@/lib/motion";

/**
 * The brand portrait drawn as comic-book dots. Scrolling makes the dots finer until the
 * photo appears; the pointer swells the dots around it.
 */
export default function PopArt({ src, alt }: { src: string; alt: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const still = calm();
    const img = new Image();
    const tiny = document.createElement("canvas");
    const tctx = tiny.getContext("2d", { willReadFrequently: true })!;
    let progress = still ? 0.5 : 0;
    let mx = -9;
    let my = -9;
    let dirty = true;
    let raf = 0;
    let seen = false;
    let size = 0;
    let lastCols = 0;
    let data: Uint8ClampedArray | null = null;

    const resize = () => {
      const r = box.getBoundingClientRect();
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      size = Math.max(1, Math.round(r.width * dpr));
      cv.width = size;
      cv.height = size;
      dirty = true;
    };

    const draw = () => {
      raf = 0;
      if (!dirty || !img.complete || !img.naturalWidth) return;
      dirty = false;
      const p = Math.min(1, Math.max(0, progress));
      const cols = Math.round(24 + p * 66);
      if (cols !== lastCols) {
        tiny.width = cols;
        tiny.height = cols;
        tctx.drawImage(img, 0, 0, cols, cols);
        data = tctx.getImageData(0, 0, cols, cols).data;
        lastCols = cols;
      }
      if (!data) return;
      ctx.fillStyle = "#ffd9de";
      ctx.fillRect(0, 0, size, size);
      const cell = size / cols;
      for (let y = 0; y < cols; y++)
        for (let x = 0; x < cols; x++) {
          const i = 4 * (y * cols + x);
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = (0.3 * r + 0.59 * g + 0.11 * b) / 255;
          const cx = (x + 0.5) * cell;
          const cy = (y + 0.5) * cell;
          const d = Math.hypot(cx / size - mx, cy / size - my);
          const swell = d < 0.2 ? (1 - d / 0.2) * 0.4 : 0;
          const rad = cell * (0.2 + (1 - lum) * 0.5 + swell);
          ctx.fillStyle = `rgb(${r},${g},${b})`;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, 6.2832);
          ctx.fill();
        }
      box.style.setProperty("--photo", String(Math.min(1, Math.max(0, (p - 0.72) / 0.22))));
    };
    const ask = () => {
      dirty = true;
      if (!raf && seen) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) ask();
    });
    io.observe(box);
    img.onload = ask;
    img.src = src;
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      ask();
    });
    ro.observe(box);
    const move = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width;
      my = (e.clientY - r.top) / r.height;
      ask();
    };
    const leave = () => {
      mx = -9;
      ask();
    };
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", leave);
    const t = still
      ? null
      : ScrollTrigger.create({
          trigger: box,
          start: "top 95%",
          end: "bottom 45%",
          onUpdate: (s) => {
            progress = s.progress;
            ask();
          },
        });
    return () => {
      io.disconnect();
      ro.disconnect();
      t?.kill();
      cancelAnimationFrame(raf);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
    };
  }, [src]);

  return (
    <div ref={wrap} className="popart">
      <canvas ref={canvas} aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}
