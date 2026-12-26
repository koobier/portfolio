"use client";

import { useEffect, useRef } from "react";

/**
 * Dot-matrix layer over the hero photo. Dots sweep in on load; near the mouse they swell and turn orange.
 * Canvas, one batched path for resting dots, rAF only while something changes.
 */
export default function DotField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let gap = 22;
    let dpr = 1;
    let px = -1e4;
    let py = -1e4;
    let energy = 0;
    let target = 0;
    let raf = 0;
    let visible = true;
    // touch: expanding rings of orange dots (tap, plus one on load)
    const ripples: { x: number; y: number; t0: number }[] = [];
    const RING_SPEED = 520; // px per second
    const RING_LIFE = 1.3; // s
    const start = performance.now();
    const R = 170;

    const size = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      gap = w < 640 ? 16 : 22;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      kick();
    };

    const draw = (now: number) => {
      raf = 0;
      const reveal = reduce ? 1 : Math.min(1, (now - start) / 1400);
      energy += (target - energy) * 0.12;
      ctx.clearRect(0, 0, w, h);

      ctx.beginPath();
      ctx.fillStyle = "rgba(236,235,231,0.2)";
      const hot: [number, number, number][] = [];
      const ox = (w % gap) / 2;
      const oy = (h % gap) / 2;
      for (let y = oy; y < h; y += gap) {
        for (let x = ox; x < w; x += gap) {
          const sweep = Math.max(0, Math.min(1, (reveal * 1.5 - x / w) * 3));
          if (sweep <= 0) continue;
          const d = Math.hypot(x - px, y - py);
          let f = energy > 0.01 && d < R ? 1 - d / R : 0;
          for (const rp of ripples) {
            const age = (now - rp.t0) / 1000;
            const band = 1 - Math.abs(Math.hypot(x - rp.x, y - rp.y) - age * RING_SPEED) / 46;
            if (band > 0) f = Math.max(f, band * (1 - age / RING_LIFE));
          }
          if (f > 0.02) {
            hot.push([x, y, f * f * (3 - 2 * f) * Math.max(energy, ripples.length ? 1 : 0)]);
          } else {
            const r = 0.9 * sweep;
            ctx.moveTo(x + r, y);
            ctx.arc(x, y, r, 0, Math.PI * 2);
          }
        }
      }
      ctx.fill();

      for (const [x, y, e] of hot) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,79,0,${0.25 + 0.75 * e})`;
        ctx.arc(x, y, 0.9 + 2.8 * e, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) if ((now - ripples[i].t0) / 1000 > RING_LIFE) ripples.splice(i, 1);
      if (visible && (reveal < 1 || ripples.length || Math.abs(target - energy) > 0.005)) raf = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = cv.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      target = px >= 0 && py >= 0 && px <= r.width && py <= r.height ? 1 : 0;
      kick();
    };

    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      kick();
    });
    io.observe(cv);
    const tap = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || reduce) return;
      const r = cv.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return;
      if (ripples.length > 2) ripples.shift();
      ripples.push({ x, y, t0: performance.now() });
      kick();
    };
    let intro = 0;
    if (fine) window.addEventListener("pointermove", move, { passive: true });
    else {
      window.addEventListener("pointerdown", tap, { passive: true });
      if (!reduce)
        intro = window.setTimeout(() => {
          ripples.push({ x: w * 0.15, y: h * 0.72, t0: performance.now() });
          kick();
        }, 1500);
    }
    size();

    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", tap);
      clearTimeout(intro);
    };
  }, []);

  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden />;
}
