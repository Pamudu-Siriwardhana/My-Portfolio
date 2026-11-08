"use client";

import { useState, type FormEvent } from "react";
import { FaCircleCheck, FaPaperPlane, FaTriangleExclamation } from "react-icons/fa6";
import { profile } from "@/data/profile";

/**
 * Contact form powered by Web3Forms (free). Messages are emailed to the
 * address you registered the access key with. It works on any host
 * (Vercel, Netlify, GitHub Pages) because it needs no server code.
 *
 * Setup: put NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local (and in your
 * host's environment variables when you deploy). See README.md.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-fg placeholder:text-dim transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Spam trap: real people never tick this hidden box
    if (data.get("botcheck")) return;

    if (!ACCESS_KEY) {
      setStatus("error");
      setError(`The contact form isn't set up yet. Please email me at ${profile.email}.`);
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio: ${data.get("subject") || "New message"}`,
          from_name: "Portfolio contact form",
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(
        `${err instanceof Error ? err.message : "Something went wrong."} You can also email me at ${profile.email}.`,
      );
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/5 px-6 py-16 text-center">
        <FaCircleCheck aria-hidden className="size-10 text-emerald-400" />
        <p className="mt-4 font-display text-xl font-semibold text-white">Message sent!</p>
        <p className="mt-2 text-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm text-accent-soft hover:text-white">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm text-muted">Name</span>
          <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={inputClass} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-muted">Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={150}
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Subject</span>
        <input name="subject" maxLength={150} placeholder="Internship opportunity, collaboration…" className={inputClass} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-muted">Message</span>
        <textarea
          name="message"
          required
          rows={6}
          maxLength={5000}
          placeholder="Write your message…"
          className={`${inputClass} resize-y`}
        />
      </label>

      {status === "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-300">
          <FaTriangleExclamation aria-hidden className="mt-0.5 shrink-0" /> {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-white shadow-[0_8px_30px_-8px_rgb(59_108_246/0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#4d7bff] disabled:cursor-wait disabled:opacity-60 sm:w-auto"
      >
        <FaPaperPlane aria-hidden className="size-3.5" />
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
