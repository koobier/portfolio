"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { HERO } from "@/lib/content";
import { useLang } from "@/lib/lang";
import { useProximityWidth } from "@/lib/proximity";
import DotField from "./DotField";
import { scrollToId } from "./SmoothScroll";
import { ArrowDown, EASE, Magnetic } from "./ui";

const BASE_W = 96;

function Word({ text, delay, accent = false }: { text: string; delay: number; accent?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <span className="flex" aria-hidden>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="block overflow-hidden pb-[0.04em]">
          <motion.span
            data-l
            className="block"
            style={{ fontVariationSettings: `"wdth" ${BASE_W}, "wght" 820` }}
            initial={reduce ? false : { y: "102%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.05, ease: EASE, delay: delay + i * 0.035 }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
      {accent && (
        <span className="block overflow-hidden pb-[0.04em]">
          <motion.span
            className="block text-orange"
            initial={reduce ? false : { y: "102%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.05, ease: EASE, delay: delay + text.length * 0.035 + 0.05 }}
          >
            .
          </motion.span>
        </span>
      )}
    </span>
  );
}

/** Warsaw local time in dot-matrix, Nothing-style. Rendered after mount to avoid a hydration mismatch. */
function Clock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const f = () =>
      setNow(new Intl.DateTimeFormat("pl-PL", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Warsaw" }).format(new Date()));
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="tabular" suppressHydrationWarning>
      {now ?? "--:--"}
    </span>
  );
}

export default function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const nameRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  useProximityWidth(nameRef, { base: BASE_W, min: 66, max: 146, radius: 260, weight: 820, mode: "swap", wave: true });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section ref={sectionRef} className="relative h-svh min-h-[620px] overflow-hidden bg-ink text-paper" aria-labelledby="hero-name">
      {/* photo, never edited: only cropped and covered by a gradient for legibility */}
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
      >
        <motion.img
          src="/img/lukasz-court.jpg"
          alt={t(HERO.photoAlt)}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[58%_35%] sm:object-[70%_40%]"
          style={reduce ? undefined : { scale: imgScale }}
        />
      </motion.div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgb(15 15 14 / 0.94) 0%, rgb(15 15 14 / 0.62) 38%, rgb(15 15 14 / 0.28) 70%, rgb(15 15 14 / 0.5) 100%), linear-gradient(to right, rgb(15 15 14 / 0.55), transparent 60%)",
        }}
      />
      <DotField className="absolute inset-0 h-full w-full" />

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: fade }}
        className="relative mx-auto flex h-full max-w-[1600px] flex-col px-5 pb-8 pt-24 sm:px-8 lg:px-12 lg:pb-10"
      >
        <motion.div
          className="dot flex items-center justify-between gap-4 text-[13px] sm:text-[15px]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="text-orange">{t(HERO.role)}</span>
          <span className="flex items-center gap-3 text-paper/70">
            {t(HERO.place)} <Clock />
          </span>
        </motion.div>

        <h1 id="hero-name" ref={nameRef} className="mt-auto font-display uppercase leading-[0.8] tracking-[-0.035em]">
          <span className="sr-only">Łukasz Kobierecki, UX/UI & Web Designer</span>
          <span className="block text-[clamp(60px,15vw,262px)]">
            <Word text={HERO.first} delay={0.25} />
          </span>
          <span className="block text-[clamp(60px,15vw,262px)]">
            <Word text={HERO.last} delay={0.37} accent />
          </span>
        </h1>

        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-6">
          <motion.p
            className="max-w-[52ch] text-[17px] leading-[1.5] text-paper/85 sm:text-[19px] lg:col-span-6"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
          >
            {t(HERO.statement)}
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
          >
            <Magnetic>
              <a
                href="#prace"
                onClick={(e) => {
                  if (scrollToId("prace")) e.preventDefault();
                }}
                className="group flex h-14 items-center gap-3 rounded-full bg-orange pl-6 pr-2 text-[15px] font-medium text-ink"
              >
                {t(HERO.ctaWork)}
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-[-45deg]">
                  <ArrowDown className="h-3.5 w-3" />
                </span>
              </a>
            </Magnetic>
            <a
              href="#kontakt"
              onClick={(e) => {
                if (scrollToId("kontakt")) e.preventDefault();
              }}
              className="ulink px-3 py-2 text-[15px]"
            >
              {t(HERO.ctaContact)}
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
