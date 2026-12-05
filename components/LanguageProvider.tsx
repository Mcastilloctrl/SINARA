"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Locale } from "@/types";
import { getCopy } from "@/lib/content";

interface LanguageValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: ReturnType<typeof getCopy>;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("sinara-language");
      if (saved === "es" || saved === "en") setLocaleState(saved);
    } catch {
      // The Spanish interface remains available if browser storage is disabled.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    try { window.localStorage.setItem("sinara-language", nextLocale); } catch { /* Locale still changes for this visit. */ }
  }, []);

  const value = useMemo(() => ({ locale, setLocale, t: getCopy(locale) }), [locale, setLocale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
