"use client";

import { useEffect, useRef } from "react";

/**
 * Line-art portrait of Pamudu, drawn from a photo: thick wavy black hair swept up and
 * to one side with short sides, wide rectangular glasses, black collared shirt. The eyes follow the
 * cursor, the head leans toward it, the hair lags a little behind, and
 * the avatar blinks now and then. Hovering it raises the eyebrows.
 */
const HEAD = {
  earL: "M112 186 C96 172 84 184 90 206 C94 224 104 232 116 230",
  earR: "M288 186 C304 172 316 184 310 206 C306 224 296 232 284 230",
  face: "M114 172 C112 118 150 104 200 104 C252 104 288 118 288 172 C291 248 270 310 200 312 C130 310 109 248 114 172 Z",
  hair: "M109 180 Q102.6 167.8 102 154 Q97.5 140.3 105 128 Q103.0 114.3 114 106 Q116.0 91.7 130 88 Q137.0 74.5 152 77 Q160.3 63.3 176 66 Q188.1 51.9 206 57 Q221.7 46.5 238 56 Q255.4 51.6 266 66 Q282.4 69.6 286 86 Q299.4 95.8 296 112 Q303.0 128.6 298 146 Q297.4 163.6 291 180 L283 178 Q283.5 164.8 280 152 Q278.4 141.3 273 132 Q259.5 135.2 250 125 Q234.1 129.3 222 118 Q208.9 127.5 194 121 Q180.4 128.0 168 119 Q158.5 130.1 144 128 Q138.2 139.3 126 143 Q119 160 118 178 Z",
};
const SHIRT = "M14 450 C22 372 52 344 104 330 L160 314 L240 314 L296 330 C348 344 378 372 386 450 Z";
const INK = "#0a0a0a";
const SKIN = "#f7f7f5";
const CLOTH = "#1c1c1e";

export default function Avatar({ name, className = "" }: { name: string; className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const hairRef = useRef<SVGGElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const browsRef = useRef<SVGGElement>(null);
  const bodyRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const target = { x: 0, y: 0 }; // pointer offset from the face, in px
    const cur = { x: 0, y: 0, brow: 0, browT: 0, blink: 1 };
    let lastMove = performance.now();
    let raf = 0;
    let nextBlink = performance.now() + 2500;

    const onMove = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      // the face centre sits ~45% down the drawing
      target.x = e.clientX - (r.left + r.width / 2);
      target.y = e.clientY - (r.top + r.height * 0.45);
      lastMove = performance.now();
    };
    const onEnter = () => (cur.browT = 1);
    const onLeave = () => (cur.browT = 0);

    const tick = (now: number) => {
      // idle: after a while with no pointer, glance around slowly
      let tx = target.x,
        ty = target.y;
      if (now - lastMove > 4000) {
        tx = Math.sin(now / 1400) * 160;
        ty = Math.sin(now / 2300) * 50;
      }
      cur.x += (tx - cur.x) * 0.09;
      cur.y += (ty - cur.y) * 0.09;
      cur.brow += (cur.browT - cur.brow) * 0.15;

      // blink
      if (now > nextBlink) {
        cur.blink = 0.08;
        nextBlink = now + 2600 + Math.random() * 3500;
      } else cur.blink += (1 - cur.blink) * 0.28;

      const dist = Math.hypot(cur.x, cur.y) || 1;
      const reach = Math.min(dist / 260, 1);
      const px = (cur.x / dist) * reach * 9;
      const py = (cur.y / dist) * reach * 6;
      const tilt = Math.max(-6, Math.min(6, cur.x / 70));
      const hx = Math.max(-6, Math.min(6, cur.x / 60));
      const hy = Math.max(-4, Math.min(4, cur.y / 80));

      headRef.current?.setAttribute("transform", `translate(${hx.toFixed(2)} ${hy.toFixed(2)}) rotate(${tilt.toFixed(2)} 200 300)`);
      hairRef.current?.setAttribute("transform", `translate(${(-hx * 0.25).toFixed(2)} ${(-hy * 0.35).toFixed(2)})`);
      bodyRef.current?.setAttribute("transform", `translate(${(hx * 0.3).toFixed(2)} 0)`);
      pupilsRef.current?.setAttribute(
        "transform",
        `translate(${px.toFixed(2)} ${py.toFixed(2)}) translate(0 190) scale(1 ${cur.blink.toFixed(3)}) translate(0 -190)`,
      );
      browsRef.current?.setAttribute("transform", `translate(0 ${(-cur.brow * 6 + py * 0.3).toFixed(2)})`);
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    svg.addEventListener("pointerenter", onEnter);
    svg.addEventListener("pointerleave", onLeave);
    if (!reduced) raf = requestAnimationFrame(tick);

    // stop the loop while off-screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !reduced) raf = requestAnimationFrame(tick);
    });
    io.observe(svg);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerenter", onEnter);
      svg.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <svg ref={svgRef} viewBox="-12 -14 424 434" role="img" aria-label={`Illustrated portrait of ${name}`} className={className}>
      <defs>
        <clipPath id="av-lens-l">
          <rect x="122" y="164" width="72" height="42" rx="9" />
        </clipPath>
        <clipPath id="av-lens-r">
          <rect x="206" y="164" width="72" height="42" rx="9" />
        </clipPath>
      </defs>
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* body */}
        <g ref={bodyRef}>
          <path d={SHIRT} fill="#fafafa" stroke="#fafafa" strokeWidth="16" />
          <path d={SHIRT} fill={CLOTH} stroke={INK} strokeWidth="6" />
          <path d="M160 270 L160 320 L200 364 L240 320 L240 270 Z" fill={SKIN} stroke={INK} strokeWidth="6" />
          <path d="M162 308 C182 326 218 326 238 308" fill="none" stroke={INK} strokeWidth="4" opacity=".3" />
          <path d="M156 306 L138 332 L176 368 L200 366 Z" fill="#2a2a2d" stroke={INK} strokeWidth="6" />
          <path d="M244 306 L262 332 L224 368 L200 366 Z" fill="#2a2a2d" stroke={INK} strokeWidth="6" />
          <path d="M159 312 L146 332 L174 360" fill="none" stroke="#fafafa" strokeWidth="2" opacity=".45" />
          <path d="M241 312 L254 332 L226 360" fill="none" stroke="#fafafa" strokeWidth="2" opacity=".45" />
          <path d="M200 366 L200 430" stroke="#3a3a3e" strokeWidth="3" />
          <circle cx="207" cy="390" r="3.2" fill="#555" />
          <circle cx="207" cy="414" r="3.2" fill="#555" />
          <path d="M86 380 C96 396 100 408 102 420" fill="none" stroke="#3a3a3e" strokeWidth="3" />
          <path d="M314 380 C304 396 300 408 298 420" fill="none" stroke="#3a3a3e" strokeWidth="3" />
        </g>

        {/* head */}
        <g ref={headRef}>
          {/* white sticker outline around the head silhouette */}
          <g fill="#fafafa" stroke="#fafafa" strokeWidth="16">
            <path d={HEAD.earL} />
            <path d={HEAD.earR} />
            <path d={HEAD.face} />
            <path d={HEAD.hair} />
          </g>

          <path d={HEAD.earL} fill={SKIN} stroke={INK} strokeWidth="6" />
          <path d="M106 197 C100 202 102 214 110 218" fill="none" stroke={INK} strokeWidth="3.5" />
          <path d={HEAD.earR} fill={SKIN} stroke={INK} strokeWidth="6" />
          <path d="M294 197 C300 202 298 214 290 218" fill="none" stroke={INK} strokeWidth="3.5" />
          <path d={HEAD.face} fill={SKIN} stroke={INK} strokeWidth="6" />

          <g ref={hairRef}>
            <path d={HEAD.hair} fill={CLOTH} stroke={INK} strokeWidth="6" />
            <g fill="none" stroke="#55555c" strokeWidth="3.5">
              <path d="M126 134 C128 109 150 92 178 88 C200 86 214 80 222 70" />
              <path d="M152 118 C160 103 184 98 204 98 C228 97 244 88 250 74" />
              <path d="M184 113 C198 107 222 110 240 104 C256 99 266 91 269 82" />
              <path d="M228 112 C244 115 264 112 276 100" />
              <path d="M262 122 C273 123 283 119 287 110" />
              <path d="M112 138 C112 124 118 112 126 104" />
            </g>
          </g>

          <g ref={browsRef} fill="none" stroke={INK} strokeWidth="8.5">
            <path d="M130 159 C146 153 166 152 186 156" />
            <path d="M214 156 C234 152 254 153 270 159" />
          </g>

          <g ref={pupilsRef}>
            <g clipPath="url(#av-lens-l)">
              <circle cx="160" cy="190" r="8" fill={INK} />
              <circle cx="163" cy="187" r="2.4" fill="#fafafa" />
            </g>
            <g clipPath="url(#av-lens-r)">
              <circle cx="240" cy="190" r="8" fill={INK} />
              <circle cx="243" cy="187" r="2.4" fill="#fafafa" />
            </g>
          </g>

          {/* glasses */}
          <g fill="none" stroke={INK}>
            <rect x="122" y="164" width="72" height="42" rx="9" strokeWidth="6" />
            <rect x="206" y="164" width="72" height="42" rx="9" strokeWidth="6" />
            <path d="M126 166 L190 166" strokeWidth="10" />
            <path d="M210 166 L274 166" strokeWidth="10" />
            <path d="M194 178 C197 173 203 173 206 178" strokeWidth="5" />
            <path d="M122 174 L110 178" strokeWidth="5" />
            <path d="M278 174 L290 178" strokeWidth="5" />
          </g>

          {/* broad, rounded nose */}
          <path d="M194 214 C192 222 190 226 189 229" fill="none" stroke={INK} strokeWidth="3" opacity=".45" />
          <path d="M186 232 C188 240 212 240 214 232" fill="none" stroke={INK} strokeWidth="5" />
          <path d="M184 229 C182 233 184 236 187 236" fill="none" stroke={INK} strokeWidth="3.5" />
          <path d="M216 229 C218 233 216 236 213 236" fill="none" stroke={INK} strokeWidth="3.5" />
          {/* calm closed smile with a hint of lower lip */}
          <path d="M180 262 C193 271 209 271 222 262" fill="none" stroke={INK} strokeWidth="6" />
          <path d="M191 277 C197 280 205 280 211 277" fill="none" stroke={INK} strokeWidth="3.5" opacity=".55" />
        </g>
      </g>
    </svg>
  );
}
