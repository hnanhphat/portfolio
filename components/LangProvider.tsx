"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { content, type Content, type Lang } from "@/data/content";

type Ctx = { lang: Lang; c: Content; setLang: (l: Lang) => void };

const LangContext = createContext<Ctx>({ lang: "en", c: content.en, setLang: () => {} });

/**
 * Holds the chosen language (English by default, remembered in localStorage).
 * The page is rendered in English first, then switches after load if the visitor chose Vietnamese earlier.
 */
export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "vi" || saved === "en") setLangState(saved);
    } catch {
      /* storage can be unavailable; English stays */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const { title, description } = content[lang].meta;
    // Next có thể ghi đè <title> sau khi hydrate, nên giữ lại tiêu đề đúng ngôn ngữ nếu bị đổi.
    const applyTitle = () => {
      if (document.title !== title) document.title = title;
    };
    applyTitle();
    const titleEl = document.querySelector("title");
    const observer = new MutationObserver(applyTitle);
    if (titleEl) observer.observe(titleEl, { childList: true, characterData: true, subtree: true });
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    return () => observer.disconnect();
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* the choice just won't be remembered */
    }
  }, []);

  const value = useMemo(() => ({ lang, c: content[lang], setLang }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
