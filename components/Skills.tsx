"use client";

import { useLang } from "./LangProvider";

export default function Skills() {
  const { c } = useLang();
  const skills = c.skills;
  return (
    <section id="skills" className="border-t border-rule py-24">
      <div className="wrap">
        <p className="label">{skills.label}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{skills.title}</h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((g) => (
            <div key={g.group}>
              <h3 className="text-sm font-semibold">{g.group}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{g.note}</p>
              <ul className="mt-3 space-y-1.5 text-muted">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
