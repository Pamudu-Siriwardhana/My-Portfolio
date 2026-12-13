"use client";

import { useState } from "react";
import { LuArrowUpRight, LuMapPin } from "react-icons/lu";
import { profile } from "@/data/profile";
import Avatar from "../Avatar";
import HoldButton from "../HoldButton";
import MorphText from "../MorphText";
import RainCanvas from "../RainCanvas";

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  // hovering "About me" slows the starfield, holds the shooting stars and softens the headline
  const [calm, setCalm] = useState(false);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pt-24">
      <RainCanvas calm={calm} className="-z-10" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--bg)_80%)]" />
      <div
        aria-hidden
        className={`pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.06),transparent_60%)] transition-opacity duration-1000 ${
          calm ? "opacity-100" : "opacity-40"
        }`}
      />

      <div className="frame frame-pad grid items-center gap-12 border-none md:grid-cols-[1fr_auto_1fr] md:gap-10">
        {/* Left: the rotating role is the visual headline */}
        <div className="order-2 md:order-1">
          <p
            className={`intro flex min-h-[3.1em] items-end text-[clamp(2.2rem,4.2vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.045em] transition-[filter,opacity] duration-700 ${
              calm ? "opacity-50 blur-[6px]" : ""
            }`}
            style={d(350)}
          >
            <span>
              <MorphText items={profile.roles} paused={calm} />
            </span>
          </p>
          <div className="intro mt-7 flex flex-wrap gap-3" style={d(550)}>
            <HoldButton
              className="btn-hold"
              onHoverChange={setCalm}
              onComplete={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            >
              About me
            </HoldButton>
            <a href="#work" className="btn btn-metal" data-magnetic>
              See my work
              <LuArrowUpRight aria-hidden className="btn-arrow size-4" />
            </a>
          </div>
        </div>

        {/* Center: illustrated portrait whose eyes follow the cursor */}
        <div className="intro order-1 mx-auto md:order-2" style={d(150)}>
          <Avatar name={profile.name} className="w-[min(72vw,300px)] drop-shadow-[0_40px_60px_rgb(0_0_0/0.6)] lg:w-[360px]" />
        </div>

        {/* Right: who + what, in quiet text */}
        <div className="order-3 max-w-sm text-lg leading-relaxed md:justify-self-end">
          <h1 id="hero-title" className="intro text-muted" style={d(700)}>
            Hi, I&apos;m {profile.name}
          </h1>
          <p className="intro mt-4 font-medium text-fg" style={d(800)}>
            I build full-stack applications
          </p>
          <p className="intro mt-1 text-muted" style={d(900)}>
            and I&apos;m learning to turn data into decisions with machine learning.
          </p>
          <p className="intro mt-5 text-muted" style={d(1000)}>
            AI &amp; Data Science at {profile.university.split(" · ")[0]}
          </p>
          <p className="intro mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-dim" style={d(1100)}>
            <span className="inline-flex items-center gap-1.5">
              <LuMapPin aria-hidden className="size-3.5" /> {profile.location}
            </span>
          </p>
        </div>
      </div>

      <a
        href="#work"
        aria-label="Scroll to work"
        className="intro absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-dim md:flex"
        style={d(1400)}
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-fg" />
        </span>
      </a>
    </section>
  );
}
