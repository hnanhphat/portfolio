"use client";

import { useEffect, useState } from "react";
import { useLang } from "./LangProvider";

const DURATION = 2400; // ms for the counter to reach 100
const HOLD = 350; // ms to rest on 100 before the curtain lifts
const LIFT = 900; // ms, must match the transition in globals.css

/**
 * Opening curtain: a word and a counter from 000 to 100, then the screen slides up.
 * It only runs on the first visit of a session and never with reduced motion.
 * The inline script in layout.tsx decides that and sets data-preload on <html>;
 * hero animations wait for it to be removed.
 */
export default function Preloader() {
  const { c } = useLang();
  const WORDS = c.ui.preloaderWords;
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.preload !== "1") {
      setGone(true);
      return;
    }

    let raf = 0;
    let start = 0;
    const timers: number[] = [];

    const release = () => {
      setOut(true);
      delete root.dataset.preload;
      try {
        sessionStorage.setItem("pre", "1");
      } catch {
        /* storage can be unavailable; the curtain just plays again next time */
      }
      timers.push(window.setTimeout(() => setGone(true), LIFT + 50));
    };

    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 2.2);
      setN(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timers.push(window.setTimeout(release, HOLD));
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;

  const word = WORDS[Math.min(WORDS.length - 1, Math.floor((n / 100) * WORDS.length))];

  return (
    <div className={`preloader${out ? " preloader--out" : ""}`} aria-hidden="true">
      <p className="preloader-label">{c.ui.preloaderLabel}</p>
      <p key={word} className="preloader-word">
        {word}
      </p>
      <div className="preloader-foot">
        <span className="preloader-count">{String(n).padStart(3, "0")}</span>
        <span className="preloader-bar" style={{ transform: `scaleX(${n / 100})` }} />
      </div>
    </div>
  );
}
