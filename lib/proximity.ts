"use client";

import { useEffect } from "react";

type Opts = {
  /** resting width (wdth axis) */
  base: number;
  /** narrowest width; used by "swap" for letters far from the pointer */
  min: number;
  /** widest width, right under the pointer */
  max: number;
  /** px around the pointer that still has an effect */
  radius: number;
  weight: number;
  /** "swap": near letters widen, the rest condense (line keeps its length). "grow": near letters widen only. */
  mode: "swap" | "grow";
  /** on touch screens, run one width wave when the text first comes into view */
  wave?: boolean;
  waveAmp?: number;
};

/**
 * Pointer-driven variable-font width for every [data-l] letter inside `ref`.
 * Runs a rAF loop only while something moves and only while the text is on screen.
 * `key` resets the effect when the text changes (language switch).
 */
export function useProximityWidth(ref: React.RefObject<HTMLElement | null>, o: Opts, key = "") {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-l]"));
    if (!letters.length) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const cur = letters.map(() => o.base);
    const tgt = cur.slice();
    let px = -1e4;
    let py = -1e4;
    let raf = 0;
    let visible = false;
    let waveStart = 0;
    let waveTimer = 0;
    const WAVE = 2.4;

    const frame = (now: number) => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const active =
        fine && px > r.left - o.radius && px < r.right + o.radius && py > r.top - o.radius && py < r.bottom + o.radius;
      const waveT = waveStart ? (now - waveStart) / 1000 : 99;

      if (active) {
        // read all rects first, then write: no layout thrash
        const rects = letters.map((l) => l.getBoundingClientRect());
        rects.forEach((b, i) => {
          const d = Math.hypot(b.left + b.width / 2 - px, (b.top + b.height / 2 - py) * 1.6);
          const f = Math.max(0, 1 - d / o.radius);
          const e = f * f * (3 - 2 * f);
          tgt[i] = o.mode === "swap" ? o.min + (o.max - o.min) * e : o.base + (o.max - o.base) * e;
        });
      } else if (waveT < WAVE) {
        const amp = (1 - waveT / WAVE) * (o.waveAmp ?? 34);
        letters.forEach((_, i) => (tgt[i] = o.base + amp * Math.sin(waveT * 5 - i * 0.55)));
      } else {
        tgt.fill(o.base);
      }

      let moving = false;
      letters.forEach((l, i) => {
        cur[i] += (tgt[i] - cur[i]) * 0.14;
        if (Math.abs(tgt[i] - cur[i]) > 0.15) moving = true;
        l.style.fontVariationSettings = `"wdth" ${cur[i].toFixed(1)}, "wght" ${o.weight}`;
      });
      if (moving || active || waveT < WAVE) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      kick();
    };

    const io = new IntersectionObserver(
      ([en]) => {
        visible = en.isIntersecting;
        if (!visible) return;
        kick();
        if (o.wave && !fine && !waveStart && !waveTimer) {
          waveTimer = window.setTimeout(() => {
            waveStart = performance.now();
            kick();
          }, 700);
        }
      },
      { rootMargin: "80px" },
    );
    io.observe(root);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", kick, { passive: true });

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(waveTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", kick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, key]);
}
