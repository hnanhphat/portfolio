"use client";

import Image from "next/image";
import Link from "next/link";
import { projectBase } from "@/data/content";
import { useLang } from "./LangProvider";

export default function Work() {
  const { c } = useLang();
  return (
    <section id="work" className="border-t border-rule py-24">
      <div className="wrap">
        <p className="label">{c.work.label}</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {c.work.title}
        </h2>
        <ol className="mt-12 border-t border-rule">
          {projectBase.map((p, i) => (
            <li
              key={p.title}
              className="lift group -mx-4 grid gap-4 rounded-lg border-b border-rule px-4 py-8 md:grid-cols-[4rem_1fr_1.6fr] md:gap-8"
            >
              <span className="text-sm text-muted transition-colors duration-300 group-hover:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="lift-title">
                <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{c.ui.status[p.status]}</p>
              </div>
              <div>
                <Image
                  src={p.image}
                  alt={c.work.alts[p.id]}
                  width={1280}
                  height={800}
                  sizes="(min-width: 768px) 640px, 100vw"
                  loading="lazy"
                  className="mb-5 h-auto w-full rounded-md border border-rule"
                />
                <p className="leading-relaxed text-muted">{c.work.projects[p.id]}</p>
                <p className="mt-3 text-sm leading-relaxed">{c.work.tries[p.id]}</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {(p.demoUrl || p.codeUrl) && (
                  <p className="mt-4 flex gap-5 text-sm font-medium">
                    {p.demoUrl &&
                      (p.demoUrl.startsWith("/") ? (
                        <Link href={p.demoUrl} className="u text-accent">
                          {c.ui.links.tryDemo}
                        </Link>
                      ) : (
                        <a href={p.demoUrl} target="_blank" rel="noreferrer" className="u text-accent">
                          {c.ui.links.liveDemo}
                        </a>
                      ))}
                    {p.codeUrl && (
                      <a href={p.codeUrl} target="_blank" rel="noreferrer" className="u text-accent">
                        {c.ui.links.source}
                      </a>
                    )}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
