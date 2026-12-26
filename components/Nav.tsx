"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT, LINKS, NAV, UI } from "@/lib/content";
import type { Lang } from "@/lib/content";
import { useLang } from "@/lib/lang";
import { scrollToId } from "./SmoothScroll";
import { EASE } from "./ui";

function Avatar({ size = 36 }: { size?: number }) {
  return (
    <span className="relative block shrink-0 rounded-full ring-2 ring-orange ring-offset-0" style={{ width: size, height: size }}>
      <img src="/img/lukasz-portrait.jpg" alt="" className="block h-full w-full rounded-full object-cover object-[50%_28%]" />
    </span>
  );
}

/** Segmented PL / EN switch with a sliding orange thumb. */
function LangSwitch({ dark }: { dark: boolean }) {
  const { lang, setLang } = useLang();
  const opts: Lang[] = ["pl", "en"];
  return (
    <div
      role="radiogroup"
      aria-label="Język / Language"
      className={`relative flex h-9 items-center rounded-full border p-0.5 ${dark ? "border-white/25" : "border-rule"}`}
    >
      {opts.map((o) => (
        <button
          key={o}
          role="radio"
          aria-checked={lang === o}
          onClick={() => setLang(o)}
          className={`dot relative z-10 h-full w-10 rounded-full text-[13px] transition-colors duration-300 ${
            lang === o ? "text-ink" : dark ? "text-paper/70 hover:text-paper" : "text-gray-1 hover:text-ink"
          }`}
        >
          {lang === o && (
            <motion.span layoutId="lang-thumb" className="absolute inset-0 -z-10 rounded-full bg-orange" transition={{ type: "spring", stiffness: 500, damping: 36 }} />
          )}
          {o.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function Nav() {
  const { t } = useLang();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [overHero, setOverHero] = useState(pathname === "/");
  const [open, setOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });

  const sync = (y: number) => {
    setSolid(y > 24);
    setOverHero(pathname === "/" && y < window.innerHeight - 64);
  };

  // Hide on the way down, come back on the way up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    sync(y);
    if (open) return;
    setHidden(y > 160 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });

  useEffect(() => {
    sync(window.scrollY);
    setOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const onAnchor = (e: React.MouseEvent, href: string) => {
    const id = href.split("#")[1];
    if (pathname === "/" && id) {
      e.preventDefault();
      setOpen(false);
      requestAnimationFrame(() => scrollToId(id));
      history.replaceState(null, "", `#${id}`);
    }
  };

  const dark = overHero;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:bg-orange focus:px-3 focus:py-2">
        {t(UI.skip)}
      </a>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          dark ? "bg-transparent text-paper" : solid ? "bg-paper/95 text-ink shadow-[0_1px_0_var(--color-rule)]" : "bg-transparent text-ink"
        }`}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link href="/" className="group flex items-center gap-3" aria-label="Łukasz Kobierecki, strona główna">
            <span className="transition-transform duration-500 group-hover:scale-110">
              <Avatar />
            </span>
            <span className="hidden text-[14px] font-medium leading-tight sm:block">Łukasz Kobierecki</span>
          </Link>

          <nav aria-label="Główna" className="hidden md:block">
            <ul className="flex items-center gap-8 text-[14px]">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} onClick={(e) => onAnchor(e, n.href)} className="ulink pb-0.5">
                    {t(n.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LangSwitch dark={dark} />
            <Link
              href="/#kontakt"
              onClick={(e) => onAnchor(e, "/#kontakt")}
              className={`group hidden h-9 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors duration-300 sm:flex ${
                dark ? "bg-orange text-ink hover:bg-paper" : "bg-ink text-paper hover:bg-orange hover:text-ink"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full transition-colors ${dark ? "bg-ink" : "bg-orange group-hover:bg-ink"}`} />
              {t(UI.navCta)}
            </Link>
            <button
              onClick={() => setOpen(true)}
              className={`flex h-9 items-center gap-2 rounded-full border px-4 text-[13px] md:hidden ${dark ? "border-white/25" : "border-rule"}`}
              aria-expanded={open}
              aria-controls="menu"
            >
              {t(UI.menu)}
            </button>
          </div>
        </div>
        <motion.div className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-orange" style={{ scaleX: progress }} aria-hidden />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            role="dialog"
            aria-modal="true"
            aria-label={t(UI.menu)}
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-paper"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex h-16 items-center justify-between gap-3 px-5 sm:px-8">
              <span className="flex items-center gap-3">
                <Avatar />
                <span className="text-[14px] font-medium">Łukasz Kobierecki</span>
              </span>
              <button onClick={() => setOpen(false)} className="h-9 rounded-full border border-white/20 px-4 text-[13px]" autoFocus>
                {t(UI.close)}
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-5 pt-8 sm:px-8" aria-label="Główna">
              <ul>
                {NAV.map((n, i) => (
                  <li key={n.href} className="overflow-hidden border-b border-white/10">
                    <motion.div initial={{ y: "100%" }} animate={{ y: "0%" }} transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.05 }}>
                      <Link
                        href={n.href}
                        onClick={(e) => onAnchor(e, n.href)}
                        className="flex items-baseline gap-4 py-4 transition-colors hover:text-orange"
                      >
                        <span className="dot text-[14px] text-orange">0{i + 1}</span>
                        <span className="display text-[clamp(40px,12vw,64px)]">{t(n.label)}</span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <div className="mt-12 pb-10">
                <p className="dot text-[13px] text-white/50">{t(UI.contactLabel)}</p>
                <a href={`mailto:${LINKS.email}`} className="mt-3 block text-[20px] underline decoration-white/30 underline-offset-4">
                  {LINKS.email}
                </a>
                <div className="mt-5 flex flex-wrap gap-2 text-[13px]">
                  <a href={LINKS.linkedin} target="_blank" rel="noopener" className="rounded-full border border-white/20 px-4 py-2">LinkedIn</a>
                  <a href={LINKS.github} target="_blank" rel="noopener" className="rounded-full border border-white/20 px-4 py-2">GitHub</a>
                  <a href={`mailto:${LINKS.email}`} className="rounded-full bg-orange px-4 py-2 font-medium text-ink">{t(CONTACT.mail)}</a>
                </div>
                <div className="mt-8">
                  <LangSwitch dark />
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
