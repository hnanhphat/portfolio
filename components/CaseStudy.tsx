"use client";

import { useEffect, useRef } from "react";
import ApprovalFlow from "./ApprovalFlow";
import ParticleNet from "./ParticleNet";
import PermissionMatrix from "./PermissionMatrix";
import { useLang } from "./LangProvider";

/**
 * Case study: một khối nền navy giữa hai phần sáng, để trang có nhịp sáng / tối.
 * Hiệu ứng GSAP (import động, tự tắt khi bật "giảm chuyển động"):
 *  - tiêu đề và đoạn mở đầu hiện lần lượt khi cuộn tới
 *  - đường dọc bên trái đầy dần theo cuộn; mục đang đọc sáng lên, đốm vàng nháy theo
 *  - hai demo trồi lên lần lượt, nằm trên quầng sáng vàng
 *  - nền: lưới kỹ thuật trôi chậm cùng mạng hạt
 */
export default function CaseStudy() {
  const { c, lang } = useLang();
  const caseStudy = c.caseStudy;
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const q = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel);
        const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, root);

        // 1) Phần đầu: label, tiêu đề, đoạn mở đầu hiện lần lượt
        gsap.from(all(".cs-head > *"), {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".cs-head", start: "top 85%", once: true },
        });

        // 2) Đường dọc đầy dần + mục đang đọc sáng lên
        const fill = q(".cs-fill");
        if (fill) {
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".cs-list", start: "top 65%", end: "bottom 70%", scrub: 0.5 } },
          );
        }
        all(".cs-item").forEach((it) => {
          gsap.set(it, { opacity: 0.5 });
          // Ba trạng thái: chưa tới (mờ) / đang đọc (sáng mạnh) / đã đọc qua (vẫn sáng, dịu hơn)
          const apply = (self: ScrollTrigger) => {
            const state = self.isActive ? "active" : self.progress >= 1 ? "done" : "todo";
            if (it.dataset.state === state) return; // chỉ đổi khi trạng thái thật sự khác
            it.dataset.state = state;
            it.classList.toggle("is-active", state === "active");
            it.classList.toggle("is-done", state === "done");
            gsap.to(it, { opacity: state === "active" ? 1 : state === "done" ? 0.85 : 0.5, duration: 0.4, overwrite: "auto" });
          };
          ScrollTrigger.create({
            trigger: it,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: apply,
            onUpdate: apply, // cuộn nhanh có thể bỏ qua cả mục mà không "toggle": tính lại mỗi lần cuộn
            onRefresh: apply, // tải lại trang khi đã cuộn qua: vẫn đúng trạng thái
          });
        });

        // 3) Hai demo trồi lên lần lượt
        gsap.from(all(".cs-demo"), {
          y: 70,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.18,
          scrollTrigger: { trigger: ".cs-demos", start: "top 88%", once: true },
        });

        // 4) Nền: lưới trôi theo cuộn
        const grid = q(".cs-grid");
        if (grid) {
          gsap.fromTo(grid, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        }

      }, root);

      cleanup = () => {
        ctx.revert();
      };
      if (cancelled) cleanup();
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  // Đổi ngôn ngữ làm độ dài chữ thay đổi: tính lại vị trí các điểm kích hoạt cuộn.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => {
      import("gsap/ScrollTrigger").then((m) => m.ScrollTrigger.refresh());
    }, 150);
    return () => window.clearTimeout(t);
  }, [lang]);

  return (
    <section
      id="case-study"
      ref={rootRef}
      className="case-dark relative isolate overflow-hidden bg-[#0a0f1d] py-24 text-white sm:py-32"
    >
      {/* Nền trang trí */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="cs-grid absolute -inset-y-[8%] inset-x-0 will-change-transform"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 85% 70% at 50% 42%, #000 28%, transparent 76%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 70% at 50% 42%, #000 28%, transparent 76%)",
          }}
        />
        {/* Mạng hệ thống: SSO, MasterData, Report, CPD nối nhau, cùng các nút nhỏ trôi xung quanh */}
        <ParticleNet variant="network" />
      </div>

      <div className="wrap">
        <div className="cs-head">
          <p className="label !text-[#e8b866]">{caseStudy.label}</p>
          <h2 className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{caseStudy.title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{caseStudy.blurb}</p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="cs-list relative pl-10">
            <div aria-hidden="true" className="absolute bottom-1 left-[7px] top-1 w-px bg-white/15" />
            <div
              aria-hidden="true"
              className="cs-fill absolute bottom-1 left-[6.5px] top-1 w-[2px] origin-top bg-gradient-to-b from-[#f4d98e] to-[#d4a24c]"
            />
            <dl className="space-y-10">
              {caseStudy.sections.map((s, i) => (
                <div key={s.heading} className="cs-item relative">
                  <span
                    aria-hidden="true"
                    className="cs-dot absolute -left-10 top-[0.3rem] h-[15px] w-[15px] rounded-full border border-white/30 bg-[#0a0f1d]"
                  />
                  <dt className="flex items-baseline gap-3 text-sm font-semibold text-white">
                    <span aria-hidden="true" className="font-serif text-lg font-normal text-[#e8b866]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.heading}
                  </dt>
                  <dd className="mt-2 leading-relaxed text-white/75">{s.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="cs-demos relative isolate space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="cs-demo">
              <PermissionMatrix />
            </div>
            <div className="cs-demo">
              <ApprovalFlow />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
