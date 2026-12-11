"use client";

import { profile } from "@/data/content";
import HeroScene from "./HeroScene";
import { useLang } from "./LangProvider";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Hero() {
  const { c } = useLang();
  const h = c.hero;
  return (
    <section id="top" className="bg-[#090909] text-white">
      {/* Stage: the night-studio scene with the copy on the dark wall.
          On phones the scene sits under the copy, so the stage gets bottom padding the height of the picture. */}
      <div className="relative isolate flex min-h-[calc(100svh-3.5rem-7.5rem)] flex-col justify-start overflow-hidden pb-[calc(100vw*900/780-30px)] pt-12 min-[701px]:justify-center min-[701px]:pb-16 min-[701px]:pt-16">
        <HeroScene />

        <div className="wrap w-full">
          <div className="hero-copy min-[701px]:max-w-[46%]">
            <p className="enter label !text-white/90" style={delay(0)}>
              {h.eyebrow}
            </p>

            <h1 className="mt-5 font-serif text-[clamp(3.5rem,min(8.6vw,17svh),9.5rem)] font-normal leading-[0.9] tracking-[-0.03em] max-[700px]:text-[17vw]">
              <span className="word" style={{ "--w": 0 } as React.CSSProperties}>
                {c.person.first}
              </span>{" "}
              <span className="word" style={{ "--w": 2 } as React.CSSProperties}>
                <em className="gold">{c.person.last}</em>
              </span>
            </h1>

            <p
              className="enter mt-6 max-w-xl text-lg font-medium leading-snug text-white sm:text-xl lg:text-2xl"
              style={delay(6)}
            >
              {h.headline}
            </p>
            <p
              className="enter mt-4 hidden max-w-md text-pretty text-[1.0625rem] leading-relaxed text-white/90 min-[701px]:block"
              style={delay(7)}
            >
              {h.summary}
            </p>
            <div className="enter mt-7 flex flex-wrap gap-3" style={delay(8)}>
              <a href={profile.cvUrl} download className="btn btn-light">
                {h.downloadCv}
              </a>
              <a href="#work" className="btn btn-ghost">
                {h.seeWork}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="enter border-t border-white/15" style={delay(10)}>
        <dl className="wrap grid grid-cols-2 gap-y-6 py-7 md:grid-cols-4">
          {h.facts.map((f) => (
            <div key={f.label} className="flex flex-col">
              <dt className="order-2 mt-1 text-sm text-white/85">{f.label}</dt>
              <dd className="order-1 font-serif text-4xl tracking-tight">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
