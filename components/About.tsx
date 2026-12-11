"use client";

import { useLang } from "./LangProvider";

export default function About() {
  const { c } = useLang();
  const { story } = c.about;
  return (
    <section id="about" className="border-t border-rule py-24">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <p className="label">{c.about.label}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{c.about.title}</h2>
        </div>
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          {story.map((para, i) => (
            <p key={i} className={i === 0 ? "" : "text-muted"}>
              {para}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
