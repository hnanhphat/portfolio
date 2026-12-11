"use client";

import Link from "next/link";
import { profile } from "@/data/content";
import { useLang } from "./LangProvider";
import LangSwitch from "./LangSwitch";
import ScrollProgress from "./ScrollProgress";

export default function Header() {
  const { c } = useLang();
  const links = [
    { href: "/#work", label: c.ui.nav.work },
    { href: "/#case-study", label: c.ui.nav.caseStudy },
    { href: "/#about", label: c.ui.nav.about },
    { href: "/#contact", label: c.ui.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <ScrollProgress />
      <div className="wrap flex h-14 items-center justify-between">
        <Link
          href="/"
          aria-label={`${c.person.first} ${c.person.last}`}
          className="shrink-0 font-serif text-[1.7rem] leading-none tracking-[-0.01em] text-ink"
        >
          {c.person.first} <em className="text-[#b8791f]">{c.person.last}</em>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 text-sm text-muted sm:gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`u hover:text-ink ${l.href === "/#contact" ? "" : "hidden md:inline"}`}
            >
              {l.label}
            </Link>
          ))}
          <a href={profile.cvUrl} download className="u text-ink">
            {c.ui.nav.cv}
          </a>
          <LangSwitch />
        </nav>
      </div>
    </header>
  );
}
