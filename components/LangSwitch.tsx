"use client";

import { LANGS, type Lang } from "@/data/content";
import { useLang } from "./LangProvider";

const names: Record<Lang, string> = { en: "English", vi: "Tiếng Việt" };

export default function LangSwitch() {
  const { lang, setLang, c } = useLang();
  return (
    <div
      role="group"
      aria-label={c.ui.language}
      className="inline-flex rounded border border-rule p-0.5 text-xs font-medium"
    >
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          title={names[l]}
          aria-label={names[l]}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-8 min-w-9 rounded-sm px-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent ${
            lang === l ? "bg-ink text-paper" : "text-muted hover:text-ink"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
