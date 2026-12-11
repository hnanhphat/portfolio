"use client";

import { useEffect, useRef } from "react";
import ParticleNet from "./ParticleNet";

/**
 * Nền động cho footer (GSAP), một bầu trời đêm nhiều lớp:
 *  - chòm sao canvas (ParticleNet): sao nối nhau bằng đường mảnh, phản ứng với con trỏ
 *  - lớp sao 4 cánh lấp lánh ở gần, trôi theo cuộn trang và con trỏ để có chiều sâu
 *  - mặt trăng lưỡi liềm có quầng sáng, nhẹ nhàng nhấp nhô
 *  - 3 vệt sáng mờ (vàng / xanh / ấm) trôi chậm phía sau
 *  - đom đóm vàng bay lang thang, nhịp sáng tối riêng
 *  - sao băng, thỉnh thoảng bay hai vệt liền nhau
 * Tự dừng khi footer ngoài màn hình hoặc khi người dùng bấm "Tạm dừng".
 * Bật "giảm chuyển động" ở hệ điều hành: mọi thứ đứng yên, không tween, không scrub, không đom đóm.
 * GSAP được import động nên không làm nặng bundle đầu trang.
 */

// Bộ sinh số giả ngẫu nhiên có seed: server và client ra cùng vị trí, tránh lỗi hydration.
function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Dot = { x: string; y: string; size: string; gold: boolean; base: string };

function makeDots(seed: number, n: number, size: [number, number], base: [number, number], goldRatio: number, yMax = 88): Dot[] {
  const r = mulberry32(seed);
  return Array.from({ length: n }, () => ({
    x: (r() * 100).toFixed(2),
    y: (r() * yMax).toFixed(2),
    size: (size[0] + r() * (size[1] - size[0])).toFixed(1),
    gold: r() < goldRatio,
    base: (base[0] + r() * (base[1] - base[0])).toFixed(2),
  }));
}

const NEAR = makeDots(37, 9, [10, 18], [0.5, 0.85], 0.6, 80);
const FLIES = makeDots(41, 14, [3, 5], [0.35, 0.7], 1, 100).map((d, i) => ({ ...d, y: (40 + ((i * 37) % 58)).toFixed(2) }));

const SPARKLE = "M12 0 Q13.4 10.6 24 12 Q13.4 13.4 12 24 Q10.6 13.4 0 12 Q10.6 10.6 12 0Z";

export default function FooterSky({ paused = false }: { paused?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ctrl = useRef<{ setPaused: (p: boolean) => void } | null>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    const root = rootRef.current;
    const section = root?.parentElement;
    if (!root || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      let inView = false;
      let shootCall: gsap.core.Tween | null = null;
      const shootTls = new Set<gsap.core.Timeline>();
      const running = () => inView && !pausedRef.current;
      let removePointer = () => {};

      const ctx = gsap.context(() => {
        const q = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel);
        const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, root);
        const scrub = { trigger: section, start: "top bottom", end: "bottom bottom", scrub: 0.6 };

        // ---- Một timeline giữ mọi tween lặp để tạm dừng / chạy lại một lần ----
        const loop = gsap.timeline({ paused: true });

        // Sao lấp lánh (3 lớp)
        all(".sky-star").forEach((el, i) => {
          const base = parseFloat(el.dataset.base || "0.3");
          loop.fromTo(
            el,
            { opacity: base, scale: 1 },
            { opacity: Math.min(1, base + 0.45), scale: 1.7, duration: gsap.utils.random(1.1, 3.2), ease: "sine.inOut", repeat: -1, yoyo: true, delay: gsap.utils.random(0, 3) + (i % 3) * 0.2 },
            0,
          );
        });
        // Sao 4 cánh: nháy mạnh hơn và xoay nhẹ
        all(".sky-spark").forEach((el) => {
          const base = parseFloat(el.dataset.base || "0.6");
          loop.fromTo(
            el,
            { opacity: base * 0.5, scale: 0.7, rotation: -10 },
            { opacity: base, scale: 1.15, rotation: 10, duration: gsap.utils.random(1.8, 3.4), ease: "sine.inOut", repeat: -1, yoyo: true, delay: gsap.utils.random(0, 2.5) },
            0,
          );
        });
        // Đom đóm: bay lang thang + nhịp sáng tối
        all(".sky-fly").forEach((el) => {
          const base = parseFloat(el.dataset.base || "0.5");
          loop.to(el, { x: "random(-70, 70)", y: "random(-60, 40)", duration: "random(5, 9)", ease: "sine.inOut", repeat: -1, yoyo: true, repeatRefresh: true }, 0);
          loop.fromTo(el, { opacity: base * 0.25 }, { opacity: base, duration: gsap.utils.random(1.2, 2.6), ease: "sine.inOut", repeat: -1, yoyo: true, delay: gsap.utils.random(0, 2) }, 0);
        });
        // Mặt trăng nhấp nhô
        const moon = q(".sky-moon");
        if (moon) loop.to(moon, { y: 10, rotation: 4, duration: 6, ease: "sine.inOut", repeat: -1, yoyo: true }, 0);

        // ---- Parallax theo cuộn: mỗi lớp một tốc độ ----
        const par: [string, number][] = [[".sky-near", 9]];
        par.forEach(([sel, k]) => {
          const el = q(sel);
          if (el) gsap.fromTo(el, { yPercent: k }, { yPercent: -k, ease: "none", scrollTrigger: scrub });
        });
        const moonP = q(".sky-moon-p");
        if (moonP) gsap.fromTo(moonP, { yPercent: -45 }, { yPercent: 45, ease: "none", scrollTrigger: scrub });

        // ---- Parallax theo con trỏ (chỉ trên thiết bị có hover) ----
        if (window.matchMedia("(hover: hover)").matches) {
          const layers: [string, number][] = [[".sky-near", 20], [".sky-moon-pp", 16]];
          const setters = layers
            .map(([sel, k]) => {
              const el = q(sel);
              return el
                ? { k, x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }), y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }) }
                : null;
            })
            .filter(Boolean) as { k: number; x: (v: number) => void; y: (v: number) => void }[];
          const onMove = (e: PointerEvent) => {
            if (!running()) return;
            const r = section.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            setters.forEach((s) => {
              s.x(-nx * s.k * 2);
              s.y(-ny * s.k * 2);
            });
          };
          section.addEventListener("pointermove", onMove);
          removePointer = () => section.removeEventListener("pointermove", onMove);
        }

        // ---- Sao băng: nhiều vệt, hẹn giờ ngẫu nhiên, đôi khi bay thành chùm 2–3 vệt ----
        const shoots = all(".sky-shoot");
        let next = 0;
        const fire = () => {
          if (!shoots.length) return;
          shootCall = null;
          const w = root.clientWidth;
          const h = root.clientHeight;
          const n = gsap.utils.random([1, 1, 2, 2, 3]);
          const tl = gsap.timeline({ onComplete: () => shootTls.delete(tl) });
          for (let i = 0; i < n; i++) {
            const el = shoots[next++ % shoots.length];
            const ang = gsap.utils.random(20, 36);
            const len = gsap.utils.random(200, 380);
            const dx = -Math.cos((ang * Math.PI) / 180) * len;
            const dy = Math.sin((ang * Math.PI) / 180) * len;
            const x0 = gsap.utils.random(w * 0.3, w * 1.0);
            const y0 = gsap.utils.random(-h * 0.02, h * 0.55);
            const t = i * gsap.utils.random(0.2, 0.5);
            tl.set(el, { x: x0, y: y0, rotation: -ang, opacity: 0 }, t)
              .to(el, { opacity: 1, duration: 0.12 }, t)
              .to(el, { x: x0 + dx, y: y0 + dy, duration: gsap.utils.random(0.8, 1.2), ease: "power1.in" }, t)
              .to(el, { opacity: 0, duration: 0.3 }, t + 0.6);
          }
          shootTls.add(tl);
          schedule();
        };
        const schedule = () => {
          shootCall = gsap.delayedCall(gsap.utils.random(0.9, 2.6), fire);
        };

        const update = () => {
          if (running()) {
            loop.play();
            shootTls.forEach((t) => t.play());
            if (shootCall) shootCall.resume();
            else schedule();
          } else {
            loop.pause();
            shootTls.forEach((t) => t.pause());
            shootCall?.pause();
          }
        };

        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            inView = self.isActive;
            update();
          },
        });

        ctrl.current = {
          setPaused: (p) => {
            pausedRef.current = p;
            update();
          },
        };
      }, root);

      cleanup = () => {
        removePointer();
        shootCall?.kill();
        shootTls.forEach((t) => t.kill());
        ctrl.current = null;
        ctx.revert();
      };
      if (cancelled) cleanup();
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    ctrl.current?.setPaused(paused);
  }, [paused]);

  const dotStyle = (s: Dot) => ({
    left: `${s.x}%`,
    top: `${s.y}%`,
    width: `${s.size}px`,
    height: `${s.size}px`,
    opacity: Number(s.base),
  });

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Chòm sao: các sao nối nhau bằng đường mảnh, phản ứng với con trỏ (canvas) */}
      <ParticleNet variant="stars" paused={paused} />

      {/* Sao 4 cánh lấp lánh (lớp gần) */}
      <div className="sky-near absolute -inset-y-[6%] inset-x-0 will-change-transform">
        {NEAR.map((s, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className="sky-spark absolute"
            data-base={s.base}
            style={{ ...dotStyle(s), fill: s.gold ? "#f4d98e" : "#f1e8d4" }}
          >
            <path d={SPARKLE} />
          </svg>
        ))}
      </div>

      {/* Mặt trăng */}
      <div className="sky-moon-pp absolute right-[6%] top-[7%] sm:right-[9%] sm:top-[10%]">
        <div className="sky-moon-p">
          <div className="relative h-14 w-14 sm:h-24 sm:w-24 lg:h-28 lg:w-28">
            <svg viewBox="0 0 100 100" className="sky-moon absolute inset-0 h-full w-full">
              <defs>
                <mask id="sky-moon-mask">
                  <rect width="100" height="100" fill="#fff" />
                  <circle cx="64" cy="38" r="38" fill="#000" />
                </mask>
              </defs>
              <circle cx="46" cy="54" r="38" fill="#f4d98e" mask="url(#sky-moon-mask)" />
            </svg>
          </div>
        </div>
      </div>

      {/* Đom đóm */}
      <div className="absolute inset-0 motion-reduce:hidden">
        {FLIES.map((s, i) => (
          <span
            key={i}
            className="sky-fly absolute rounded-full"
            data-base={s.base}
            style={{ ...dotStyle(s), background: "#f4d98e" }}
          />
        ))}
      </div>

      {/* Sao băng: đầu sáng bên trái, đuôi mờ dần bên phải */}
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="sky-shoot absolute left-0 top-0 h-px w-28 opacity-0 [transform-origin:0%_50%]"
          style={{ background: "linear-gradient(90deg,#f4d98e,rgba(244,217,142,0))" }}
        />
      ))}
    </div>
  );
}
