"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import type { SystemInfo, SystemModule } from "@/lib/content";
import { useLang } from "@/lib/lang";
import { EASE, FlapText, Reveal, Rise, VarText } from "./ui";

/** Screenshot reveal: a clip wipe, cheap on phones (one property, once). */
function Shot({ src, alt, ratio, frame, label }: { src: string; alt: string; ratio: number; frame: SystemModule["frame"]; label?: string }) {
  const reduce = useReducedMotion();
  const img = (
    <img src={src} alt={alt} loading="lazy" width={1600} height={Math.round(1600 / ratio)} className="block h-auto w-full" />
  );
  return (
    <motion.figure
      initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1, ease: EASE }}
    >
      {frame === "tablet" ? (
        <div className="rounded-[22px] border-[9px] border-ink bg-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.45)] sm:rounded-[30px] sm:border-[14px]">
          <div className="overflow-hidden rounded-[12px] sm:rounded-[16px]">{img}</div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[8px] border border-rule bg-white shadow-[0_30px_60px_-36px_rgb(0_0_0/0.35)]">
          <div className="flex items-center gap-1.5 border-b border-rule px-3 py-2">
            <i className="h-2 w-2 rounded-full bg-gray-3" />
            <i className="h-2 w-2 rounded-full bg-gray-3" />
            <i className="h-2 w-2 rounded-full bg-gray-3" />
            {label && <span className="ml-2 truncate font-mono text-[10px] text-gray-2">{label}</span>}
          </div>
          {img}
        </div>
      )}
    </motion.figure>
  );
}

/** Clickable tour of the admin panel: a sidebar of sections, one screenshot at a time. */
function Explorer({ items, label }: { items: NonNullable<SystemModule["explorer"]>; label?: string }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (n: number) => {
    const k = (n + items.length) % items.length;
    setI(k);
    tabs.current[k]?.focus();
  };
  return (
    <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
      <div
        role="tablist"
        aria-label="Panel"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-ink lg:px-0"
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowRight") (e.preventDefault(), go(i + 1));
          if (e.key === "ArrowUp" || e.key === "ArrowLeft") (e.preventDefault(), go(i - 1));
        }}
      >
        {items.map((it, k) => (
          <button
            key={it.img}
            ref={(el) => {
              tabs.current[k] = el;
            }}
            role="tab"
            aria-selected={i === k}
            tabIndex={i === k ? 0 : -1}
            onClick={() => setI(k)}
            className={`relative flex shrink-0 items-center gap-3 rounded-full border px-4 py-2 text-left text-[14px] transition-colors duration-300 lg:rounded-none lg:border-0 lg:border-b lg:border-rule lg:px-0 lg:py-3 ${
              i === k ? "border-ink bg-ink text-paper lg:bg-transparent lg:text-ink" : "border-rule text-gray-1 hover:text-ink"
            }`}
          >
            <span className={`dot hidden text-[12px] tabular lg:inline ${i === k ? "text-orange" : "text-gray-3"}`}>0{k + 1}</span>
            <span className={i === k ? "font-semibold" : ""}>{t(it.label)}</span>
            {i === k && (
              <motion.span layoutId="explorer-bar" className="absolute -left-3 top-1/2 hidden h-5 w-[3px] -translate-y-1/2 bg-orange lg:block" transition={{ duration: 0.4, ease: EASE }} />
            )}
          </button>
        ))}
      </div>

      <div role="tabpanel" aria-label={t(items[i].label)}>
        <div className="overflow-hidden rounded-[8px] border border-rule bg-white shadow-[0_30px_60px_-36px_rgb(0_0_0/0.35)]">
          <div className="flex items-center gap-1.5 border-b border-rule px-3 py-2">
            <i className="h-2 w-2 rounded-full bg-gray-3" />
            <i className="h-2 w-2 rounded-full bg-gray-3" />
            <i className="h-2 w-2 rounded-full bg-gray-3" />
            {label && <span className="ml-2 truncate font-mono text-[10px] text-gray-2">{label}</span>}
          </div>
          <div className="grid">
            {items.map((it, k) => (
              <img
                key={it.img}
                src={it.img}
                alt={k === i ? t(it.label) : ""}
                aria-hidden={k !== i}
                loading="lazy"
                width={1280}
                height={800}
                className="col-start-1 row-start-1 block h-auto w-full transition-opacity duration-500"
                style={{ opacity: k === i ? 1 : 0 }}
              />
            ))}
          </div>
        </div>
        <div className="mt-5 min-h-[96px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex gap-4"
            >
              <span className="dot shrink-0 text-[15px] text-orange tabular">
                0{i + 1}/0{items.length}
              </span>
              <p className="max-w-[60ch] text-[15px] leading-relaxed text-ink-2">{t(items[i].body)}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Module({ m, i, total }: { m: SystemModule; i: number; total: number }) {
  const { t } = useLang();
  const grid = m.imgs.length > 2;
  const wide = !!m.explorer;
  return (
    <article className="border-t border-rule">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:py-24">
        <div className={wide ? "lg:col-span-12" : "lg:col-span-4"}>
          <div className={wide ? "lg:grid lg:grid-cols-12 lg:gap-6" : "lg:sticky lg:top-24"}>
            <div className={wide ? "lg:col-span-6" : ""}>
            <p className="dot text-[15px] text-orange tabular">
              <FlapText text={`0${i + 1}/0${total}`} />
            </p>
            <h3 className="display mt-4 text-[clamp(32px,4.6vw,76px)] leading-[0.88]">
              <Reveal>
                <VarText text={t(m.title)} max={136} />
              </Reveal>
            </h3>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.12em] text-gray-2">{t(m.who)}</p>
            </div>
            <div className={wide ? "lg:col-span-6 lg:pt-10" : ""}>
            <Rise>
              <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-ink-2">{t(m.body)}</p>
            </Rise>
            <ul className="mt-6 space-y-3 border-t border-ink pt-5">
              {m.points.map((p) => (
                <li key={p.pl} className="flex gap-3 text-[15px] leading-snug text-ink-2">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden />
                  {t(p)}
                </li>
              ))}
            </ul>
            </div>
          </div>
        </div>
        {m.explorer ? (
          <div className="lg:col-span-12">
            <Explorer items={m.explorer} label={m.imgs[0]?.label} />
          </div>
        ) : (
          <div className={`lg:col-span-8 ${grid ? "grid gap-5 sm:grid-cols-2" : "space-y-6"}`}>
            {m.imgs.map((im) => (
              <Shot key={im.src} src={im.src} alt={t(im.alt)} ratio={im.ratio} frame={m.frame} label={im.label} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function SystemView({ sys }: { sys: SystemInfo }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const flowRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: flowRef, offset: ["start 85%", "end 55%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <p className="dot text-[15px] text-orange">{t({ pl: "System ligowy", en: "League system" })}</p>
          <h2 className="display mt-6 max-w-[14ch] text-[clamp(44px,7.4vw,132px)] leading-[0.86]">
            <Reveal>
              <VarText text={t(sys.title)} max={138} />
            </Reveal>
          </h2>
          <Rise>
            <p className="mt-8 max-w-[58ch] text-[18px] leading-relaxed text-paper/75 sm:text-[20px]">{t(sys.intro)}</p>
          </Rise>

          <ol ref={flowRef} className="relative mt-16 grid gap-10 pl-8 md:grid-cols-4 md:gap-6 md:pl-0">
            {/* track: vertical on phones, horizontal from md */}
            <span className="absolute bottom-0 left-[7px] top-0 w-px bg-paper/20 md:bottom-auto md:left-0 md:right-0 md:top-[7px] md:h-px md:w-auto" aria-hidden />
            <motion.span
              className="absolute bottom-0 left-[6px] top-0 w-[2px] origin-top bg-orange md:hidden"
              style={{ scaleY: reduce ? 1 : line }}
              aria-hidden
            />
            <motion.span
              className="absolute left-0 right-0 top-[6px] hidden h-[2px] origin-left bg-orange md:block"
              style={{ scaleX: reduce ? 1 : line }}
              aria-hidden
            />
            {sys.flow.map((f, i) => (
              <li key={f.title.pl} className="relative">
                <span className="absolute -left-8 top-0 block h-[15px] w-[15px] rounded-full border-2 border-orange bg-ink md:relative md:left-0" aria-hidden />
                <p className="dot mt-0 text-[32px] leading-none text-orange tabular md:mt-6">
                  <FlapText text={`0${i + 1}`} delay={0.15 + i * 0.15} />
                </p>
                <h3 className="mt-3 text-[20px] font-semibold">{t(f.title)}</h3>
                <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-paper/70">{t(f.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {sys.modules.map((m, i) => (
        <Module key={m.title.pl} m={m} i={i} total={sys.modules.length} />
      ))}
    </>
  );
}
