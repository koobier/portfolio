"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { CASES, UI, type Case } from "@/lib/content";
import { useLang } from "@/lib/lang";
import SystemView from "./SystemView";
import { ArrowUR, EASE, FlapText, Label, Magnetic, Reveal, Rise, VarText } from "./ui";

/** Lo-fi under hi-fi, split by a draggable handle. Keyboard: arrow keys. */
function Compare({ lofi, hifi, label }: { lofi: string; hifi: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [drag, setDrag] = useState(false);
  const target = useMotionValue(50);
  const smooth = useSpring(target, { stiffness: 300, damping: 34 });
  const clip = useTransform(smooth, (v) => `inset(0 0 0 ${v}%)`);
  const left = useTransform(smooth, (v) => `${v}%`);

  const set = (v: number) => {
    const c = Math.max(0, Math.min(100, v));
    setPos(c);
    target.set(c);
  };
  const fromEvent = (x: number) => {
    const r = ref.current!.getBoundingClientRect();
    set(((x - r.left) / r.width) * 100);
  };

  return (
    <div
      ref={ref}
      className={`relative select-none overflow-hidden rounded-[6px] border border-rule bg-white ${drag ? "cursor-grabbing" : "cursor-ew-resize"}`}
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        setDrag(true);
        fromEvent(e.clientX);
      }}
      onPointerMove={(e) => drag && fromEvent(e.clientX)}
      onPointerUp={() => setDrag(false)}
      onPointerCancel={() => setDrag(false)}
      style={{ touchAction: "pan-y" }}
    >
      <img src={lofi} alt="Lo-fi" className="block h-auto w-full" draggable={false} />
      <motion.img src={hifi} alt="Hi-fi" className="absolute inset-0 block h-auto w-full" style={{ clipPath: clip }} draggable={false} />
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em]">Lo-fi</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-ink px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-paper">Hi-fi</span>
      <motion.div className="pointer-events-none absolute inset-y-0 w-px bg-orange" style={{ left }} aria-hidden>
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-orange shadow-[0_8px_20px_-6px_rgb(0_0_0/0.4)]">
          <svg viewBox="0 0 20 10" className="h-2.5 w-5" aria-hidden>
            <path d="M5 1L1 5l4 4M15 1l4 4-4 4" stroke="#0f0f0e" strokeWidth="1.5" fill="none" />
          </svg>
        </span>
      </motion.div>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => set(Number(e.target.value))}
        aria-label={label}
        className="absolute inset-x-0 bottom-0 h-full w-full cursor-ew-resize opacity-0"
        style={{ pointerEvents: "none" }}
        onFocus={(e) => e.currentTarget.parentElement?.classList.add("ring-2", "ring-orange")}
        onBlur={(e) => e.currentTarget.parentElement?.classList.remove("ring-2", "ring-orange")}
      />
    </div>
  );
}

function Section({ label, children, id }: { label: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="border-t border-rule">
      <div className="mx-auto grid max-w-[1600px] gap-6 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:py-24">
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-24">
            <Label>{label}</Label>
          </div>
        </div>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

export default function CaseView({ slug }: { slug: string }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const idx = CASES.findIndex((c) => c.slug === slug);
  const c: Case = CASES[idx];
  const next = CASES[(idx + 1) % CASES.length];

  const shotRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: shotRef, offset: ["start end", "end start"] });
  const shotScale = useTransform(scrollYProgress, [0, 0.45], [0.9, 1]);
  const phoneY = useTransform(scrollYProgress, [0, 1], ["14%", "-14%"]);

  return (
    <main id="main">
      {/* header */}
      <header className="mx-auto max-w-[1600px] px-5 pb-12 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        <div className="flex items-center justify-between gap-4">
          <Link href="/#prace" className="group inline-flex items-center gap-2 text-[14px]">
            <svg viewBox="0 0 14 12" className="h-3 w-3.5 transition-transform duration-500 group-hover:-translate-x-1" aria-hidden>
              <path d="M13 6H1.5M6 1.5L1.5 6 6 10.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
            <span className="ulink">{t(UI.back)}</span>
          </Link>
          <span className="dot text-[14px] text-orange">{t(c.kind)}</span>
        </div>

        <h1 className="display mt-10 text-[clamp(36px,11.2vw,52px)] sm:text-[clamp(52px,10.5vw,190px)] leading-[0.84] tracking-[-0.035em]">
          <Reveal>
            <VarText text={c.name} />
          </Reveal>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Rise className="lg:col-span-6">
            <p className="max-w-[48ch] text-[19px] leading-[1.5] text-ink-2 sm:text-[21px]">{t(c.summary)}</p>
          </Rise>
          <Rise className="lg:col-span-5 lg:col-start-8" delay={0.08}>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink pt-5 text-[14px]">
              <div>
                <dt className="text-gray-2">{t(UI.client)}</dt>
                <dd className="mt-1">{t(c.client)}</dd>
              </div>
              <div>
                <dt className="text-gray-2">{t(UI.role)}</dt>
                <dd className="mt-1">{t(c.role)}</dd>
              </div>
              {c.time && (
                <div>
                  <dt className="text-gray-2">{t(UI.time)}</dt>
                  <dd className="mt-1">{t(c.time)}</dd>
                </div>
              )}
              <div>
                <dt className="text-gray-2">{t(UI.stack)}</dt>
                <dd className="mt-1">{c.stack.join(", ")}</dd>
              </div>
            </dl>
            <div className="mt-7 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.2}>
              <a href={c.url} target="_blank" rel="noopener" className="group flex h-12 items-center gap-3 rounded-full bg-ink pl-5 pr-1.5 text-[14px] font-medium text-paper">
                {t(UI.live)}
                <span className="-ml-1.5 hidden text-paper/60 sm:inline">{c.urlLabel}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUR className="h-3 w-3" />
                </span>
              </a>
            </Magnetic>
            {c.figma && (
              <Magnetic strength={0.2}>
                <a href={c.figma} target="_blank" rel="noopener" className="group flex h-12 items-center gap-3 rounded-full border border-ink pl-5 pr-5 text-[14px] font-medium transition-colors duration-300 hover:border-orange hover:bg-orange">
                  {t(UI.figma)}
                  <ArrowUR className="h-3 w-3 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </Magnetic>
            )}
            </div>
            {c.codeNote && <p className="mt-3 text-[14px] text-gray-1">{t(c.codeNote)}</p>}
          </Rise>
        </div>
      </header>

      {/* screens */}
      <div ref={shotRef} className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <motion.div style={reduce ? undefined : { scale: shotScale }} className="relative origin-top">
          <div className="overflow-hidden rounded-[8px] border border-rule bg-white shadow-[0_40px_80px_-40px_rgb(0_0_0/0.35)]">
            <div className="flex items-center gap-1.5 border-b border-rule px-4 py-2.5">
              <i className="h-2.5 w-2.5 rounded-full bg-gray-3" />
              <i className="h-2.5 w-2.5 rounded-full bg-gray-3" />
              <i className="h-2.5 w-2.5 rounded-full bg-gray-3" />
              <span className="ml-3 font-mono text-[11px] text-gray-2">{c.urlLabel}</span>
            </div>
            <img src={c.shot} alt={`${c.name}: widok na komputerze`} className="block h-auto w-full" />
          </div>
          <motion.div
            style={reduce ? undefined : { y: phoneY }}
            className="relative mx-auto mt-8 w-[58%] max-w-[260px] overflow-hidden rounded-[22px] border-[5px] border-ink bg-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.5)] sm:absolute sm:-bottom-10 sm:right-10 sm:mx-0 sm:mt-0 sm:w-[24%]"
          >
            <img src={c.mobile} alt={`${c.name}: widok na telefonie`} className="block h-auto w-full rounded-[16px]" />
          </motion.div>
        </motion.div>
      </div>
      <div className="h-24" />

      <Section label={`${t(UI.problem)} / ${t(UI.goal)}`}>
        <div className="grid gap-10 md:grid-cols-2">
          <Rise>
            <h2 className="font-display text-[clamp(26px,2.6vw,40px)] uppercase leading-none tracking-[-0.02em] [font-variation-settings:'wdth'_100,'wght'_760]">{t(UI.problem)}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{t(c.problem)}</p>
          </Rise>
          <Rise delay={0.08}>
            <h2 className="font-display text-[clamp(26px,2.6vw,40px)] uppercase leading-none tracking-[-0.02em] text-orange [font-variation-settings:'wdth'_100,'wght'_760]">{t(UI.goal)}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{t(c.goal)}</p>
          </Rise>
        </div>
      </Section>

      {c.system && <SystemView sys={c.system} />}

      {c.process && (
        <Section label={t(UI.process)}>
          <Rise>
            <Compare lofi={c.process.lofiImg} hifi={c.process.hifiImg} label={t(UI.drag)} />
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-2">{t(UI.drag)}</p>
          </Rise>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <Rise>
              <p className="dot text-[15px] text-orange">01 · Lo-fi</p>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-2">{t(c.process.lofi)}</p>
            </Rise>
            <Rise delay={0.08}>
              <p className="dot text-[15px] text-orange">02 · Hi-fi</p>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-2">{t(c.process.hifi)}</p>
            </Rise>
          </div>
        </Section>
      )}

      {c.decision && (
        <section className="bg-ink text-paper">
          <div className="mx-auto grid max-w-[1600px] gap-6 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-28">
            <p className="dot text-[15px] text-orange lg:col-span-3">{t(UI.decision)}</p>
            <div className="lg:col-span-9">
              <h2 className="display text-[clamp(36px,5.4vw,92px)] leading-[0.9]">
                <Reveal>
                  <VarText text={t(c.decision.title)} max={136} />
                </Reveal>
              </h2>
              <Rise>
                <p className="mt-8 max-w-[60ch] text-[18px] leading-relaxed text-paper/80">{t(c.decision.body)}</p>
              </Rise>
            </div>
          </div>
        </section>
      )}

      <Section label={t(UI.solution)}>
        <ol className="grid gap-px overflow-hidden rounded-[6px] border border-rule bg-rule sm:grid-cols-2">
          {c.solution.map((s, i) => (
            <li key={s.title.pl} className="group bg-paper p-6 transition-colors duration-500 hover:bg-orange sm:p-8" data-cursor="ink">
              <p className="dot text-[22px] leading-none text-orange tabular transition-colors duration-500 group-hover:text-ink">0{i + 1}</p>
              <h3 className="mt-3 text-[20px] font-semibold leading-snug">{t(s.title)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-gray-1 transition-colors duration-500 group-hover:text-ink/80">{t(s.body)}</p>
            </li>
          ))}
        </ol>
      </Section>

      {c.results && (
        <Section label={t(UI.results)}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {c.results.map((r, i) => (
              <Rise key={r.value} delay={i * 0.06}>
                <dd className="dot whitespace-nowrap text-[clamp(32px,9vw,56px)] leading-none tracking-[-0.02em] text-orange lg:text-[clamp(36px,4vw,76px)]">
                  <FlapText text={r.value} delay={i * 0.12} />
                </dd>
                <dt className="mt-3 max-w-[20ch] text-[14px] text-gray-1">{t(r.label)}</dt>
              </Rise>
            ))}
          </dl>
          {c.resultsNote && <p className="mt-10 font-mono text-[12px] text-gray-2">{t(c.resultsNote)}</p>}
        </Section>
      )}

      {c.metricsInstead && (
        <Section label={t(UI.metrics)}>
          <ul className="border-t border-ink">
            {c.metricsInstead.map((m) => (
              <li key={m.name.pl} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[260px_1fr] sm:gap-6">
                <span className="text-[17px] font-semibold">{t(m.name)}</span>
                <span className="text-[16px] text-gray-1">{t(m.why)}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section label={t(c.techTitle ?? UI.tech)}>
        <ul className="space-y-4">
          {c.tech.map((x) => (
            <Rise key={x.pl}>
              <li className="flex gap-4 text-[17px] leading-relaxed text-ink-2">
                <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden />
                {t(x)}
              </li>
            </Rise>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Stack">
          {c.stack.map((s) => (
            <li key={s} className="rounded-full border border-rule px-3 py-1.5 font-mono text-[12px] text-gray-1 transition-colors duration-300 hover:border-orange hover:bg-orange hover:text-ink">{s}</li>
          ))}
        </ul>
      </Section>

      {/* next */}
      <Link href={`/case/${next.slug}/`} className="group block border-t border-ink bg-paper-2">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <Label>{t(UI.next)}</Label>
          <div className="mt-4 flex items-end justify-between gap-6">
            <span className="font-display text-[clamp(44px,8vw,140px)] uppercase leading-[0.86] tracking-[-0.035em] transition-[font-variation-settings,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [font-variation-settings:'wdth'_90,'wght'_800] group-hover:text-orange group-hover:[font-variation-settings:'wdth'_125,'wght'_820]">
              {next.name}
            </span>
            <span className="mb-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-orange group-hover:bg-orange">
              <ArrowUR className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
      <footer className="mx-auto flex max-w-[1600px] flex-col gap-2 px-5 py-6 text-[13px] text-gray-2 sm:flex-row sm:justify-between sm:px-8 lg:px-12">
        <p>© 2026 Łukasz Kobierecki</p>
        <p>{t(UI.footer)}</p>
      </footer>
    </main>
  );
}
