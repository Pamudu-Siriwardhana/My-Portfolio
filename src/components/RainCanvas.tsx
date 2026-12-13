"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background: a continuous starfield. Stars drift slowly downward and
 * twinkle, and every few seconds a shooting star streaks across with a
 * fading tail. `calm` (hovering "About me") slows everything down and holds
 * the shooting stars. Colour follows the --fg token; pauses off-screen and
 * draws one still frame for reduced-motion users.
 */
export default function RainCanvas({ calm = false, className = "" }: { calm?: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const calmRef = useRef(calm);
  calmRef.current = calm;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0,
      h = 0,
      raf = 0,
      visible = true,
      frame = 0,
      speed = 1;
    type Star = { x: number; y: number; r: number; vy: number; vx: number; a: number; tw: number };
    type Meteor = { x: number; y: number; vx: number; vy: number; life: number; max: number; len: number };
    let stars: Star[] = [];
    const meteors: Meteor[] = [];
    let nextMeteor = 60;

    const star = (anywhere: boolean): Star => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -4,
      r: Math.random() * 1.2 + 0.25,
      vy: Math.random() * 0.35 + 0.08,
      vx: (Math.random() - 0.5) * 0.06,
      a: Math.random() * 0.6 + 0.25,
      tw: Math.random() * Math.PI * 2,
    });

    const meteor = (): Meteor => {
      const fromLeft = Math.random() < 0.5;
      const ang = ((fromLeft ? 30 : 150) + (Math.random() - 0.5) * 16) * (Math.PI / 180);
      const v = 9 + Math.random() * 6;
      return {
        x: fromLeft ? Math.random() * w * 0.6 : w * 0.4 + Math.random() * w * 0.6,
        y: Math.random() * h * 0.35,
        vx: Math.cos(ang) * v,
        vy: Math.sin(ang) * v,
        life: 0,
        max: 45 + Math.random() * 25,
        len: 90 + Math.random() * 80,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round((w * h) / 5200) }, () => star(true));
    };

    const draw = () => {
      frame++;
      speed += ((calmRef.current ? 0.25 : 1) - speed) * 0.05;
      const fg = getComputedStyle(document.documentElement).getPropertyValue("--fg").trim() || "#fafafa";
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = fg;

      for (const s of stars) {
        ctx.globalAlpha = s.a * (0.55 + 0.45 * Math.sin(s.tw + frame * 0.04));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (!reduced) {
          s.y += s.vy * speed;
          s.x += s.vx * speed;
          if (s.y > h + 4) Object.assign(s, star(false));
        }
      }

      if (!reduced) {
        if (--nextMeteor <= 0 && !calmRef.current) {
          meteors.push(meteor());
          nextMeteor = 90 + Math.random() * 150; // every ~1.5–4s
        }
        ctx.strokeStyle = fg;
        ctx.lineCap = "round";
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.life += speed;
          m.x += m.vx * speed;
          m.y += m.vy * speed;
          const t = m.life / m.max;
          const fade = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
          const nv = Math.hypot(m.vx, m.vy);
          const tx = m.x - (m.vx / nv) * m.len;
          const ty = m.y - (m.vy / nv) * m.len;
          const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
          grad.addColorStop(0, fg);
          grad.addColorStop(1, "transparent");
          ctx.globalAlpha = Math.max(0, fade);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(m.x, m.y, 1.6, 0, Math.PI * 2);
          ctx.fill();
          if (m.life >= m.max) meteors.splice(i, 1);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduced) draw();
    else loop();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) loop();
    });
    io.observe(canvas);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && visible && !reduced) loop();
    };
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
