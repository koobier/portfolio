"use client";

import { AnimatePresence, motion, MotionValue, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { ABOUT, CAREER, CASES, CERTS, CONTACT, LINKS, MANIFESTO, PROCESS, SKILLS, UI, WORK } from "@/lib/content";
import { useLang } from "@/lib/lang";
import { ArrowUR, EASE, FlapText, Magnetic, Reveal, Rise, VarText } from "./ui";

/* ---------------- Manifesto: one sentence, lit by the scroll ---------------- */

function Word({ w, i, n, p, accent }: { w: string; i: number; n: number; p: MotionValue<number>; accent: boolean }) {
  const o = useTransform(p, [i / n, (i + 2) / n], [0.14, 1]);
  return (
    <motion.span style={{ opacity: o }} className={accent ? "text-orange" : undefined}>
      {w}{" "}
    </motion.span>
  );
}

export function Manifesto() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const text = t(MANIFESTO);
  const accent = t(MANIFESTO.accent);
  const cut = text.indexOf(accent);
  const words = text.split(" ");
  let pos = 0;

  return (
    <section aria-label="Manifest" className="border-t border-rule">
      <div ref={ref} className="mx-auto max-w-[1600px] px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-48">
        <p className="max-w-[26ch] font-display text-[clamp(32px,4.9vw,84px)] leading-[1.02] tracking-[-0.03em] [font-variation-settings:'wdth'_78,'wght'_560]">
          {words.map((w, i) => {
            const start = pos;
            pos += w.length + 1;
            const isAccent = cut >= 0 && start >= cut && start < cut + accent.length;
            return reduce ? (
              <span key={i} className={isAccent ? "text-orange" : undefined}>{w} </span>
            ) : (
              <Word key={`${text}-${i}`} w={w} i={i} n={words.length} p={scrollYProgress} accent={isAccent} />
            );
          })}
        </p>
      </div>
    </section>
  );
}

/* ---------------- Work index with a cursor-following preview ---------------- */

export function Work() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  // over "Visit site" the preview steps aside; the row stays highlighted
  const [onLive, setOnLive] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 22, mass: 0.5 });
  const y = useSpring(my, { stiffness: 180, damping: 22, mass: 0.5 });

  return (
    <section id="prace" className="relative border-t border-rule" onPointerMove={(e) => { mx.set(e.clientX); my.set(e.clientY); }}>
      <div className="mx-auto max-w-[1600px] px-5 pt-24 sm:px-8 lg:px-12 lg:pt-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(52px,9vw,150px)] lg:col-span-8">
            <Reveal>
            <VarText text={t(WORK.title)} />
          </Reveal>
          </h2>
          <Rise className="lg:col-span-4 lg:pb-3">
            <p className="max-w-[40ch] text-[17px] leading-relaxed text-gray-1">{t(WORK.lead)}</p>
          </Rise>
        </div>

        <ul className="mt-14 border-t border-ink lg:mt-20" onPointerLeave={() => setHover(null)}>
          {CASES.map((c, i) => (
            <li key={c.slug} onPointerEnter={() => setHover(i)} className="group relative border-b-2 border-dotted border-gray-3">
              <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-[2px] h-[2px] origin-left scale-x-0 bg-orange transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
              <Link
                href={`/case/${c.slug}/`}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 py-6 sm:gap-x-8 lg:grid-cols-[48px_minmax(0,1fr)_170px_200px_48px] lg:py-9"
              >
                <span className="dot text-[16px] text-orange tabular">0{i + 1}</span>
                <span
                  className="font-display text-[clamp(30px,4.3vw,76px)] xl:text-[clamp(36px,3.5vw,76px)] uppercase leading-[0.9] tracking-[-0.03em] transition-[font-variation-settings,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [font-variation-settings:'wdth'_88,'wght'_760] group-hover:text-orange xl:whitespace-nowrap xl:group-hover:[font-variation-settings:'wdth'_96,'wght'_820]"
                >
                  {c.name}
                </span>
                <span className="col-start-3 row-start-1 flex h-11 w-11 items-center justify-center rounded-full border border-rule transition-all duration-500 group-hover:rotate-45 group-hover:border-orange group-hover:bg-orange lg:col-start-5">
                  <ArrowUR className="h-3 w-3" />
                </span>
                <span className="col-span-3 col-start-2 dot text-[13px] text-gray-1 lg:col-span-1 lg:col-start-3 lg:row-start-1">
                  {t(c.kind)}
                </span>
                <span className="col-span-3 col-start-2 text-[13px] text-gray-2 lg:col-span-1 lg:col-start-4 lg:row-start-1">
                  {c.stack.slice(0, 4).join(" · ")}
                </span>
                <motion.span
                  className="col-span-3 col-start-2 block overflow-hidden rounded-[4px] lg:hidden"
                  initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                  whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  <img src={c.shot} alt="" loading="lazy" className="block h-auto w-full" />
                </motion.span>
                <span className="sr-only">{t(WORK.open)}</span>
              </Link>
              {/* outside the row link: an anchor can't sit inside another anchor */}
              <div className="-mt-1 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 pb-7 sm:gap-x-8 lg:-mt-4 lg:grid-cols-[48px_minmax(0,1fr)] lg:pb-9">
                <span className="dot invisible text-[16px] tabular" aria-hidden>0{i + 1}</span>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={c.url}
                  onPointerEnter={() => setOnLive(true)}
                  onPointerLeave={() => setOnLive(false)}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${t(UI.live)}: ${c.name}`}
                  className="group/live inline-flex h-11 items-center gap-3 justify-self-start rounded-full bg-ink pl-5 pr-1.5 text-[14px] font-medium text-paper transition-transform duration-200 active:scale-[0.98]"
                >
                  {t(UI.live)}
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange text-ink transition-transform duration-500 group-hover/live:rotate-45">
                    <ArrowUR className="h-3 w-3" />
                  </span>
                </a>
                {c.codeNote && <span className="text-[13px] text-gray-1">{t(c.codeNote)}</span>}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* floating preview, desktop pointer only */}
      {!reduce && (
        <motion.div className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block" style={{ x, y }} aria-hidden>
          <AnimatePresence>
            {hover !== null && !onLive && (
              <motion.div
                key="pv"
                className="-translate-x-1/2 -translate-y-[115%] overflow-hidden rounded-[6px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)]"
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <motion.div
                  className="relative w-[400px] bg-ink"
                  animate={{ height: 400 / CASES[hover].shotRatio }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  {CASES.map((c, i) => (
                    <motion.img
                      key={c.slug}
                      src={c.shot}
                      alt=""
                      className="absolute left-0 top-0 block h-auto w-full"
                      animate={{ opacity: hover === i ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
      <div className="h-24 lg:h-32" />
    </section>
  );
}

/* ---------------- Process: three steps, a line drawn by the scroll ---------------- */

export function Process() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="proces" data-cursor="ink" className="bg-orange text-ink selection:bg-ink selection:text-paper">
      <div ref={ref} className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <h2 className="display text-[clamp(44px,7vw,120px)]">
          <Reveal>
            <VarText text={t(PROCESS.title)} />
          </Reveal>
        </h2>
        <div className="relative mt-14 lg:mt-20">
          <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-ink/25 lg:block" />
          <motion.div className="absolute left-0 right-0 top-[7px] hidden h-[2px] origin-left bg-ink lg:block" style={{ scaleX: reduce ? 1 : line }} />
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-ink/25 lg:hidden" />
          <motion.div className="absolute bottom-0 left-[6px] top-0 w-[2px] origin-top bg-ink lg:hidden" style={{ scaleY: reduce ? 1 : line }} />
          <ol className="grid gap-12 pl-8 lg:grid-cols-3 lg:gap-10 lg:pl-0">
            {PROCESS.steps.map((s, i) => (
              <Rise key={s.n} delay={i * 0.08}>
                <li className="relative">
                  <span className="absolute -left-8 top-0 z-10 block h-[15px] w-[15px] rounded-full border-2 border-ink bg-orange lg:relative lg:left-0" />
                  <p className="dot text-[40px] leading-none tabular lg:mt-6">
                    <FlapText text={s.n} delay={0.2 + i * 0.15} />
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(28px,2.6vw,40px)] uppercase leading-none tracking-[-0.02em] [font-variation-settings:'wdth'_100,'wght'_760]">
                    {t(s.title)}
                  </h3>
                  <p className="mt-4 max-w-[42ch] text-[16px] leading-relaxed text-ink/80">{t(s.body)}</p>
                </li>
              </Rise>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About: dark band ---------------- */

/** Portrait (unedited) with an orange frame that drifts with the scroll and a dot-matrix patch behind it. */
function AboutPhoto({ alt }: { alt: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const fx = useTransform(scrollYProgress, [0, 1], [26, -14]);
  const fy = useTransform(scrollYProgress, [0, 1], [26, -14]);
  const rot = useTransform(scrollYProgress, [0, 1], [4, -3]);
  const dotsY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <figure ref={ref} className="relative mt-14 w-[min(78%,340px)] lg:mt-16">
      <motion.span
        aria-hidden
        className="absolute -left-3 bottom-4 h-28 w-28 sm:-left-8 sm:h-32 sm:w-32 bg-[radial-gradient(var(--color-orange)_1.7px,transparent_2px)] [background-size:11px_11px] opacity-90"
        style={reduce ? undefined : { y: dotsY }}
      />
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-[10px] border-2 border-orange"
        style={reduce ? { x: 16, y: 16 } : { x: fx, y: fy, rotate: rot }}
      />
      <motion.div
        className="relative overflow-hidden rounded-[10px] bg-white"
        initial={reduce ? false : { clipPath: "inset(100% 0 0 0 round 10px)" }}
        whileInView={{ clipPath: "inset(0% 0 0 0 round 10px)" }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        <img src="/img/lukasz-portrait.jpg" alt={alt} loading="lazy" className="block aspect-square w-full object-cover" />
      </motion.div>
      <figcaption className="dot relative mt-7 text-right text-[13px] text-orange">ŁK · WAW · 2026</figcaption>
    </figure>
  );
}

export function About() {
  const { t } = useLang();
  return (
    <section id="o-mnie" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(44px,7vw,120px)]">
              <Reveal>
            <VarText text={t(ABOUT.title)} />
          </Reveal>
            </h2>
            <Rise>
              <p className="mt-8 max-w-[48ch] text-[18px] leading-relaxed text-paper/90">{t(ABOUT.p1)}</p>
              <p className="mt-4 max-w-[48ch] text-[18px] leading-relaxed text-paper/70">{t(ABOUT.p2)}</p>
            </Rise>
            <AboutPhoto alt={t(ABOUT.photoAlt)} />
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50">{t(ABOUT.career)}</p>
            <ol className="mt-4 border-t border-white/15">
              {CAREER.map((c, i) => (
                <Rise key={c.when} delay={i * 0.04}>
                  <li className="grid gap-1 border-b border-white/15 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <span className={`dot text-[14px] tabular ${i === 0 ? "text-orange" : "text-paper/50"}`}>{c.when}</span>
                    <span>
                      <span className="block text-[17px] font-medium">{t(c.role)}</span>
                      <span className="block text-[14px] text-paper/60">{t(c.where)}</span>
                    </span>
                  </li>
                </Rise>
              ))}
            </ol>

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50">{t(ABOUT.stack)}</p>
                <dl className="mt-4 space-y-3">
                  {SKILLS.map((g) => (
                    <div key={g.group.pl}>
                      <dt className="text-[13px] text-paper/50">{t(g.group)}</dt>
                      <dd className="text-[15px] leading-snug">{g.items.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50">{t(ABOUT.certs)}</p>
                <ul className="mt-4 space-y-2 text-[15px]">
                  {CERTS.map((c) => (
                    <li key={c} className="font-mono text-[13px] text-paper/85">{c}</li>
                  ))}
                </ul>
              </div>
            </div>

            <Rise>
              <div className="mt-12 border-t border-white/15 pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50">{t(ABOUT.brandLabel)}</p>
                <p className="mt-4 font-display text-[clamp(28px,3vw,44px)] leading-none tracking-[-0.03em] [font-variation-settings:'wdth'_78,'wght'_560]">CROSSLAB</p>
                <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-paper/70">{t(ABOUT.brandBody)}</p>
                <a href={LINKS.crosslab} target="_blank" rel="noopener" className="ulink mt-5 inline-flex items-center gap-1.5 text-[15px] text-orange">
                  {t(ABOUT.brandCta)} <ArrowUR className="h-2.5 w-2.5" />
                </a>
              </div>
            </Rise>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */

export function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <section id="kontakt" data-cursor="ink" className="relative overflow-hidden bg-orange text-ink selection:bg-ink selection:text-paper">
      <div className="mx-auto max-w-[1600px] px-5 pb-8 pt-24 sm:px-8 lg:px-12 lg:pt-32">
        <h2 className="display text-[clamp(56px,17vw,320px)] leading-[0.78] tracking-[-0.05em]">
          <Reveal>
            <span className="flex items-end">
              <VarText text={t(CONTACT.title).replace(".", "")} max={128} />
              <span className="text-paper">.</span>
            </span>
          </Reveal>
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Rise className="lg:col-span-5">
            <p className="max-w-[44ch] text-[18px] leading-relaxed text-ink-2">{t(CONTACT.lead)}</p>
          </Rise>
          <Rise className="lg:col-span-7" delay={0.1}>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${LINKS.email}`}
                  className="flex h-14 items-center rounded-full bg-ink px-5 text-[clamp(15px,1.6vw,22px)] sm:h-16 sm:px-7 font-medium text-paper transition-colors duration-300 hover:bg-paper hover:text-ink"
                >
                  {LINKS.email}
                </a>
              </Magnetic>
              <button
                onClick={copy}
                className="dot relative h-14 w-[104px] overflow-hidden rounded-full border-2 border-ink text-[13px] sm:h-16 sm:w-[130px] sm:text-[14px] transition-colors hover:bg-ink hover:text-orange"
                aria-live="polite"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={copied ? "y" : "n"}
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    {copied ? t(CONTACT.copied) : t(CONTACT.copy)}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[15px] lg:justify-end">
              <li><a href={LINKS.linkedin} target="_blank" rel="noopener" className="ulink inline-flex items-center gap-1.5">LinkedIn <ArrowUR className="h-2.5 w-2.5" /></a></li>
              <li><a href={LINKS.github} target="_blank" rel="noopener" className="ulink inline-flex items-center gap-1.5">GitHub <ArrowUR className="h-2.5 w-2.5" /></a></li>
              <li><a href={LINKS.crosslab} target="_blank" rel="noopener" className="ulink inline-flex items-center gap-1.5">CROSSLAB <ArrowUR className="h-2.5 w-2.5" /></a></li>
            </ul>
          </Rise>
        </div>

        <footer className="mt-24 flex flex-col gap-2 border-t border-ink/20 pt-6 text-[13px] text-ink/70 sm:flex-row sm:justify-between">
          <p>© 2026 Łukasz Kobierecki · CROSSLAB</p>
          <p>{t(UI.footer)}</p>
        </footer>
      </div>
    </section>
  );
}
