"use client";

import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useProximityWidth } from "@/lib/proximity";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Text that rises out of a mask when it enters the viewport.
 *  The observer sits on the visible wrapper: the moving child is clipped, so it would never intersect. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={`block overflow-hidden pb-[0.06em] ${className}`}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      <motion.span
        className="block"
        variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
        transition={{ duration: 1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/** Fades and lifts a block once. */
export function Rise({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Pulls toward the pointer a little, springs back on leave. */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function ArrowUR({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden>
      <path d="M2 10L10 2M4 2h6v6" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function ArrowDown({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 14" className={className} aria-hidden>
      <path d="M6 1v11M1.5 7.5L6 12l4.5-4.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-mono text-[11px] uppercase tracking-[0.14em] text-gray-2 ${className}`}>{children}</p>;
}

/** Heading text whose letters widen near the pointer (same effect as the hero name). */
export function VarText({
  text,
  base = 112,
  max = 140,
  weight = 800,
  radius = 220,
}: {
  text: string;
  base?: number;
  max?: number;
  weight?: number;
  radius?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useProximityWidth(ref, { base, min: base, max, radius, weight, mode: "grow", wave: true, waveAmp: 18 }, text);
  const words = text.split(" ");
  return (
    <span ref={ref} className="block">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, wi) => (
          <span key={`${text}-${wi}`} className="inline-block whitespace-nowrap">
            {Array.from(w).map((ch, i) => (
              <span key={i} data-l className="inline-block" style={{ fontVariationSettings: `"wdth" ${base}, "wght" ${weight}` }}>
                {ch}
              </span>
            ))}
            {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        ))}
      </span>
    </span>
  );
}

const DIGITS = "0123456789";
const LETTERS = "ABCDEFGHIJKLMNOPRSTUWYZ";

/**
 * Split-flap text: when it scrolls into view every character flips through a few random glyphs
 * and lands left to right. Doto is monospaced, so the width never jumps. One line, always.
 */
export function FlapText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const final = Array.from(text.toUpperCase());
  const [chars, setChars] = useState(final);

  useEffect(() => {
    setChars(Array.from(text.toUpperCase()));
  }, [text]);

  useEffect(() => {
    if (!inView || reduce) return;
    const target = Array.from(text.toUpperCase());
    const pool = (c: string) => (/[0-9]/.test(c) ? DIGITS : /\p{L}/u.test(c) ? LETTERS : "");
    const flips = target.map((c, i) => (pool(c) ? 5 + i * 2 : 0));
    const last = Math.max(0, ...flips);
    let step = 0;
    let id = 0;
    const t = window.setTimeout(() => {
      id = window.setInterval(() => {
        step++;
        setChars(
          target.map((c, i) => {
            const p = pool(c);
            return step >= flips[i] || !p ? c : p[Math.floor(Math.random() * p.length)];
          }),
        );
        if (step >= last) clearInterval(id);
      }, 60);
    }, delay * 1000);
    return () => {
      clearTimeout(t);
      clearInterval(id);
    };
  }, [inView, reduce, text, delay]);

  return (
    <span ref={ref} className={`inline-flex whitespace-nowrap [perspective:400px] ${className}`}>
      <span className="sr-only">{text}</span>
      {chars.map((c, i) => (
        <motion.span
          key={`${i}-${c}`}
          aria-hidden
          className="inline-block origin-[50%_60%]"
          initial={reduce ? false : { rotateX: -80, opacity: 0.4 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.09, ease: "easeOut" }}
        >
          {c === " " ? <span className="inline-block w-[0.28em]" /> : c}
        </motion.span>
      ))}
    </span>
  );
}
