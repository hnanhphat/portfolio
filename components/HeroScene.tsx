"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";

/**
 * Hero background: an illustrated night studio drawn on a <canvas>.
 * Layers (all drawn here, nothing is a video):
 *   room picture → rain inside the window → blinking city lights → seated character (sprite sheet) → steam.
 * It runs at 24 fps, stops when scrolled out of view or the tab is hidden, and shows one still frame
 * when the visitor prefers reduced motion or presses "Pause scene".
 *
 * Image slots: /public/scene/night-studio.webp (16:9 room) and /public/scene/coffee-sprites.webp
 * (4 x 2 frames of the same character, transparent background).
 */

const ROOM = { w: 1600, h: 900 };
const WINDOW = { x: 835, y: 45, w: 450, h: 375 }; // where the rain falls, in room coordinates
const CYCLE = 9; // seconds for one coffee break
// Frame holds: the cup rises, one sip, comes back down, then rests for a long beat.
const POSES = [
  { end: 1.2, frame: 0 },
  { end: 1.42, frame: 1 },
  { end: 1.64, frame: 2 },
  { end: 1.88, frame: 3 },
  { end: 2.8, frame: 4 },
  { end: 3.02, frame: 5 },
  { end: 3.24, frame: 6 },
  { end: CYCLE, frame: 7 },
];
const MUG_HEIGHT = [0.35, 0.26, 0.23, 0.21, 0.2, 0.29, 0.35, 0.35]; // cup height per frame, 0 = top of the sprite
const ACTOR = { size: 560, right: 1500, top: 270 };

export default function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const wakeRef = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);
  const { c } = useLang();

  const toggle = useCallback(() => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    wakeRef.current(); // restart the loop, or draw the still frame
  }, []);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const ctx = el.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const room = new Image();
    const actor = new Image();
    let loaded = 0;
    let disposed = false;
    let visible = true;
    let raf = 0;
    let last = 0;
    let time = 0;
    let width = 1;
    let height = 1;

    const still = () => pausedRef.current || reduced.matches;

    function render() {
      if (!ctx || loaded !== 2) return;
      const phone = el!.clientWidth <= 700;
      const squarish = !phone && width / height < 1.2;
      // One scale for room and character, so the desk and chair keep their proportions.
      const scale = phone
        ? width / 780
        : squarish
          ? width / 1200
          : Math.max(width / ROOM.w, height / ROOM.h);
      const offsetX = width - ROOM.w * scale;
      const offsetY = height - ROOM.h * scale;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = "#090909";
      ctx.fillRect(0, 0, width, height);
      ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
      ctx.drawImage(room, 0, 0, ROOM.w, ROOM.h);

      // When the room is shorter than the stage, fade its top edge into the page colour.
      if (offsetY > 0) {
        const fadeH = phone ? 70 : 140;
        const fade = ctx.createLinearGradient(0, 0, 0, fadeH);
        fade.addColorStop(0, "#090909");
        fade.addColorStop(1, "rgba(9,9,9,0)");
        ctx.fillStyle = fade;
        ctx.fillRect(0, 0, ROOM.w, fadeH);
      }

      // Rain, clipped to the window pane.
      ctx.save();
      ctx.beginPath();
      ctx.rect(WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h);
      ctx.clip();
      ctx.strokeStyle = "rgba(157,196,230,.18)";
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 45; i++) {
        const x = WINDOW.x + 5 + ((i * 137.3) % (WINDOW.w - 10));
        const y = WINDOW.y + ((i * 73.7 + time * (45 + (i % 5) * 9)) % (WINDOW.h - 5));
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 5, y + 20);
        ctx.stroke();
      }
      ctx.restore();

      // City lights breathe a little.
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = `rgba(255,211,120,${0.1 + 0.08 * Math.sin(time * 0.8 + i)})`;
        ctx.beginPath();
        ctx.arc(930 + i * 41, 275 + (i % 3) * 25, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Character: pick the sprite frame from the 9 s timeline.
      const cycle = time % CYCLE;
      const frame = reduced.matches ? 0 : (POSES.find((p) => cycle < p.end)?.frame ?? 0);
      const fw = actor.width / 4;
      const fh = actor.height / 2;
      const bob = reduced.matches ? 0 : Math.sin(time * 1.8) * 1.5;

      ctx.fillStyle = "rgba(7,10,20,.35)"; // soft floor shadow
      ctx.beginPath();
      ctx.ellipse(
        ACTOR.right - ACTOR.size * 0.52,
        ACTOR.top + ACTOR.size * 0.97,
        ACTOR.size * 0.24,
        22,
        0,
        0,
        Math.PI * 2,
      );
      ctx.fill();

      ctx.save();
      ctx.translate(ACTOR.right, ACTOR.top + bob);
      ctx.scale(-1, 1); // the sprites face left; mirrored so he looks at the window
      ctx.drawImage(actor, (frame % 4) * fw, Math.floor(frame / 4) * fh, fw, fh, 0, 0, ACTOR.size, ACTOR.size);
      ctx.restore();

      // Steam follows the cup.
      const mugY = ACTOR.top + MUG_HEIGHT[frame] * ACTOR.size + bob;
      ctx.strokeStyle = "rgba(235,225,199,.4)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const rise = (time * 17 + i * 12) % 42;
        const x = ACTOR.right - ACTOR.size * 0.42 + i * 6;
        ctx.globalAlpha = (1 - rise / 42) * 0.8;
        ctx.beginPath();
        ctx.moveTo(x, mugY - rise);
        ctx.bezierCurveTo(x - 8, mugY - rise - 10, x + 8, mugY - rise - 15, x + Math.sin(time + i) * 5, mugY - rise - 24);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      el!.dataset.motion = still() ? "paused" : "playing";
      el!.dataset.pose = String(frame);
    }

    function tick(now: number) {
      raf = 0;
      if (disposed || loaded !== 2 || !visible || document.hidden) return;
      if (now - last >= 1000 / 24 || still()) {
        const dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        if (!still()) time += dt;
        render();
      }
      if (!still()) raf = requestAnimationFrame(tick);
    }

    function start() {
      if (raf || loaded !== 2 || !visible || document.hidden || disposed) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }

    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    function resize() {
      const r = el!.getBoundingClientRect();
      if (r.width === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5, ROOM.w / r.width);
      width = el!.width = Math.round(r.width * dpr);
      height = el!.height = Math.round(r.height * dpr);
      render();
      start();
    }

    function onLoad() {
      if (disposed) return;
      loaded++;
      if (loaded === 2) {
        resize();
        el!.classList.add("ready");
        start();
      }
    }

    const wake = () => {
      stop();
      render();
      start();
    };
    wakeRef.current = wake;

    room.onload = onLoad;
    actor.onload = onLoad;
    room.src = "/scene/night-studio.webp";
    actor.src = "/scene/coffee-sprites.webp";

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(el);
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", wake);

    return () => {
      disposed = true;
      room.onload = null;
      actor.onload = null;
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", wake);
    };
  }, []);

  return (
    <>
      <div className="scene" aria-hidden="true">
        {/* Shown until the canvas has both pictures; it is the same room, so nothing jumps. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/scene/night-studio.webp" width={1600} height={900} alt="" fetchPriority="high" />
        <canvas ref={canvasRef} />
        <div className="hero-shade" />
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={paused}
        className="absolute bottom-4 right-4 z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-black/60 px-4 text-xs text-white/90 transition-colors hover:bg-black/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:hidden"
      >
        <span aria-hidden="true">{paused ? "▷" : "❚❚"}</span>
        {paused ? c.ui.playScene : c.ui.pauseScene}
      </button>
    </>
  );
}
