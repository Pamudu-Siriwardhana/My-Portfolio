"use client";

import { useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";

/** Big email address that copies itself on click, with a check-mark morph. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex max-w-full items-center gap-3 text-left text-[clamp(1.1rem,3.2vw,2rem)] font-medium tracking-[-0.03em] transition-transform active:scale-[0.98]"
      aria-label={`Copy email address ${email}`}
    >
      <span className="link-draw truncate">{email}</span>
      <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:bg-fg group-hover:text-bg">
        <LuCopy aria-hidden className={`absolute size-4 transition-all duration-300 ${copied ? "scale-0 opacity-0" : "scale-100 opacity-100"}`} />
        <LuCheck aria-hidden className={`absolute size-4 transition-all duration-300 ${copied ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
      </span>
      <span role="status" className={`text-sm font-normal text-muted transition-opacity duration-300 ${copied ? "opacity-100" : "opacity-0"}`}>
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
