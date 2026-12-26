"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Lang, T } from "./content";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (x: T) => string };

const LangContext = createContext<Ctx>({ lang: "pl", setLang: () => {}, t: (x) => x.pl });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pl");

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "pl") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;

  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  }, []);

  const t = useCallback((x: T) => x[lang], [lang]);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
