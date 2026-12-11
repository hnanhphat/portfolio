"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/content";
import FooterSky from "./FooterSky";
import { useLang } from "./LangProvider";

/** Closing section and footer: a dark panel that bookends the page, echoing the hero. */
export default function Contact() {
  const { c } = useLang();
  const t = c.contact;
  const [paused, setPaused] = useState(false);

  // Một nút tạm dừng cho mọi nền chuyển động của trang (footer và Case study lắng nghe sự kiện này).
  useEffect(() => {
    (window as Window & { __bgPaused?: boolean }).__bgPaused = paused;
    window.dispatchEvent(new CustomEvent("bg-motion", { detail: { paused } }));
  }, [paused]);

  return (
    <section id="contact" className="footer-dark relative isolate overflow-hidden bg-[#0d1526] text-white">
      {/* Nền động (GSAP): sao lấp lánh, sao băng, logo watermark trôi theo cuộn. */}
      <FooterSky paused={paused} />

      <div className="wrap pb-16 pt-24 sm:pt-32">
        <p className="label !text-[#e8b866]">{t.label}</p>
        <h2 className="mt-5 max-w-5xl font-serif text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.04] tracking-[-0.02em]">
          {t.titleLead} <em className="gold-inline">{t.titleEm}</em>
        </h2>

        <p className="mt-10">
          <a
            href={`mailto:${profile.email}`}
            className="u break-all font-serif text-[clamp(1.6rem,4.4vw,3.25rem)] text-[#f4d98e]"
          >
            {profile.email}
          </a>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={profile.cvUrl} download className="btn btn-light">
            {t.download}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
            {t.linkedin}
          </a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              {t.github}
            </a>
          )}
        </div>
      </div>

      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-7 text-sm text-white/60">
          <p>
            © {new Date().getFullYear()} {c.person.first} {c.person.last}
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="u hover:text-white motion-reduce:hidden"
            >
              {paused ? t.playSky : t.pauseSky}
            </button>
            <a href="#top" className="u inline-flex items-center gap-2 hover:text-white">
              {t.backToTop}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
