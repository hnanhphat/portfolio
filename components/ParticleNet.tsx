"use client";

import { useEffect, useRef } from "react";

/**
 * Nền hạt nối đường (canvas 2D, không dùng thư viện), lấy cảm hứng từ particles.js nhưng theo gu của trang:
 *  - variant "stars": các ngôi sao vàng / kem trôi chậm, hai sao gần nhau nối bằng đường mảnh như chòm sao
 *  - variant "network": mạng hệ thống; 4 nút lớn SSO / MasterData / Report / CPD nối với nhau
 *    (SSO ở trung tâm, nét đứt chạy như luồng dữ liệu) cùng các nút nhỏ trôi xung quanh
 * Con trỏ chuột: các nút gần con trỏ được nối vào nó ("grab") và bị đẩy nhẹ ra ("repulse").
 * Tự dừng khi ngoài màn hình, khi tab bị ẩn, hoặc khi người dùng bấm nút "Tạm dừng nền" (sự kiện "bg-motion").
 * "Giảm chuyển động": chỉ vẽ một khung tĩnh. Ít nút hơn trên màn hình nhỏ để nhẹ máy.
 */

type Variant = "stars" | "network";
type Pt = { x: number; y: number; vx: number; vy: number; bvx: number; bvy: number; r: number; a: number; ph: number; gold: boolean };

const HUBS = [
  { label: "SSO", ax: 0.9, ay: 0.17, rx: 22, ry: 16, sp: 0.00011, ph: 0.4 },
  { label: "MasterData", ax: 0.07, ay: 0.3, rx: 18, ry: 22, sp: 0.00009, ph: 2.1 },
  { label: "Report", ax: 0.09, ay: 0.86, rx: 24, ry: 14, sp: 0.00012, ph: 4.0 },
  { label: "CPD", ax: 0.93, ay: 0.88, rx: 16, ry: 20, sp: 0.0001, ph: 5.3 },
];

type BgWindow = Window & { __bgPaused?: boolean };

export default function ParticleNet({ variant, paused = false }: { variant: Variant; paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propPaused = useRef(paused);
  const kick = useRef<() => void>(() => {});

  useEffect(() => {
    propPaused.current = paused;
    kick.current();
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const section = (canvas?.closest("section") as HTMLElement | null) ?? host;
    if (!canvas || !host || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hover = window.matchMedia("(hover: hover)").matches;
    const isNet = variant === "network";

    let W = 0;
    let H = 0;
    let dpr = 1;
    let pts: Pt[] = [];
    let px = -9999;
    let py = -9999;
    let raf = 0;
    let last = 0;
    let t = 0;
    let visible = false;
    let evPaused = !!(window as BgWindow).__bgPaused;

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const makePt = (): Pt => {
      const sp = rnd(5, 15); // px / giây
      const ang = Math.random() * Math.PI * 2;
      const vx = Math.cos(ang) * sp;
      const vy = Math.sin(ang) * sp;
      return { x: rnd(0, W), y: rnd(0, H), vx, vy, bvx: vx, bvy: vy, r: rnd(0.8, isNet ? 2 : 1.9), a: rnd(0.35, 0.75), ph: rnd(0, 6.28), gold: Math.random() < (isNet ? 0.35 : 0.45) };
    };
    const linkDist = () => (W < 700 ? (isNet ? 105 : 95) : isNet ? 155 : 135);
    const targetCount = () => {
      const small = W < 700;
      const n = (W * H) / (isNet ? (small ? 15000 : 16000) : small ? 13000 : 19000);
      return Math.round(Math.max(small ? 12 : 18, Math.min(isNet ? (small ? 44 : 95) : 72, n)));
    };

    const resize = () => {
      const r = host.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = targetCount();
      while (pts.length < n) pts.push(makePt());
      pts.length = n;
      if (!running()) draw();
    };

    // Màn hình nhỏ: bốn nút lớn dồn sang mép phải, không hiện nhãn, để không đè lên chữ và đường dọc của Case study.
    const hubPos = () => {
      const small = W < 700;
      const smallY = [0.1, 0.32, 0.62, 0.9];
      return HUBS.map((h, i) => ({
        label: small ? "" : h.label,
        right: h.ax > 0.5,
        x: (small ? 0.955 : h.ax) * W + (reduced ? 0 : Math.sin(t * h.sp + h.ph) * h.rx * (small ? 0.3 : 1)),
        y: (small ? smallY[i] : h.ay) * H + (reduced ? 0 : Math.cos(t * h.sp * 1.3 + h.ph) * h.ry),
      }));
    };

    const step = (dt: number) => {
      const m = 24;
      for (const p of pts) {
        if (hover && px > -999) {
          const dx = p.x - px;
          const dy = p.y - py;
          const d = Math.hypot(dx, dy);
          if (d < 110 && d > 0.1) {
            const f = (1 - d / 110) * 220 * dt;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        const k = Math.min(1, dt * 1.4); // quay về vận tốc trôi bình thường
        p.vx += (p.bvx - p.vx) * k;
        p.vy += (p.bvy - p.vy) * k;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < -m) p.x = W + m;
        else if (p.x > W + m) p.x = -m;
        if (p.y < -m) p.y = H + m;
        else if (p.y > H + m) p.y = -m;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const L = linkDist();
      const L2 = L * L;
      const lineRGB = isNet ? "150,182,245" : "244,217,142";

      // đường nối giữa các nút nhỏ
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < L2) {
            const al = (1 - Math.sqrt(d2) / L) * (isNet ? 0.27 : 0.26);
            ctx.strokeStyle = `rgba(${lineRGB},${al.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // nối vào con trỏ ("grab")
      if (hover && px > -999) {
        const G = 170;
        for (const p of pts) {
          const d = Math.hypot(p.x - px, p.y - py);
          if (d < G) {
            ctx.strokeStyle = `rgba(244,217,142,${((1 - d / G) * 0.42).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(px, py);
            ctx.stroke();
          }
        }
      }

      // nút nhỏ
      for (const p of pts) {
        const tw = reduced ? 1 : 0.72 + 0.28 * Math.sin(t * 0.0021 + p.ph);
        ctx.fillStyle = p.gold ? `rgba(244,217,142,${(p.a * tw).toFixed(3)})` : `rgba(241,232,212,${(p.a * tw * 0.9).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fill();
      }

      if (!isNet) return;

      // mạng hệ thống: 4 nút lớn
      const hubs = hubPos();
      const flow = reduced ? 0 : -(t * 0.012);
      // SSO nối với 3 hệ thống còn lại, nét đứt chạy
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 7]);
      ctx.lineDashOffset = flow;
      ctx.strokeStyle = "rgba(244,217,142,0.2)";
      for (let i = 1; i < hubs.length; i++) {
        ctx.beginPath();
        ctx.moveTo(hubs[0].x, hubs[0].y);
        ctx.lineTo(hubs[i].x, hubs[i].y);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // các nút nhỏ ở gần nút lớn thì nối vào
      const HL = 230;
      for (const h of hubs) {
        for (const p of pts) {
          const d = Math.hypot(p.x - h.x, p.y - h.y);
          if (d < HL) {
            ctx.strokeStyle = `rgba(244,217,142,${((1 - d / HL) * 0.22).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(h.x, h.y);
            ctx.stroke();
          }
        }
      }

      ctx.font = '500 11px "Inter Variable", Inter, system-ui, sans-serif';
      ctx.textBaseline = "middle";
      for (const h of hubs) {
        const g = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, 40);
        g.addColorStop(0, "rgba(244,217,142,0.34)");
        g.addColorStop(1, "rgba(244,217,142,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(h.x, h.y, 40, 0, 6.2832);
        ctx.fill();
        ctx.fillStyle = "#f4d98e";
        ctx.beginPath();
        ctx.arc(h.x, h.y, 4.5, 0, 6.2832);
        ctx.fill();
        ctx.strokeStyle = "rgba(244,217,142,0.5)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(h.x, h.y, 9, 0, 6.2832);
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.62)";
        ctx.textAlign = h.right ? "right" : "left";
        if (h.label) ctx.fillText(h.label, h.x + (h.right ? -16 : 16), h.y);
      }
    };

    const running = () => visible && !reduced && !document.hidden && !propPaused.current && !evPaused;

    const frame = (now: number) => {
      raf = 0;
      if (!running()) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt * 1000;
      step(dt);
      draw();
      raf = requestAnimationFrame(frame);
    };
    const update = () => {
      if (running() && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!running() && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    kick.current = update;

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
    };
    const onLeave = () => {
      px = -9999;
      py = -9999;
    };
    const onBg = (e: Event) => {
      evPaused = !!(e as CustomEvent<{ paused: boolean }>).detail?.paused;
      update();
    };

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0 },
    );
    io.observe(section);
    document.addEventListener("visibilitychange", update);
    window.addEventListener("bg-motion", onBg);
    if (hover && !reduced) {
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      kick.current = () => {};
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("bg-motion", onBg);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [variant]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
