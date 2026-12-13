"use client";

import { useState, type FormEvent } from "react";
import { LuCircleCheck, LuLoader, LuSend, LuTriangleAlert } from "react-icons/lu";
import { profile } from "@/data/profile";

/**
 * Contact form powered by Web3Forms (free, no server code). Messages are
 * emailed to the address the access key was registered with.
 * Setup: NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local (see README.md).
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "peer w-full panel rounded-2xl px-4 pb-2.5 pt-6 text-fg outline-none transition-[border-color,background-color] duration-300 placeholder:text-transparent hover:border-line-strong focus:border-fg focus:bg-elev-2";
const label =
  "pointer-events-none absolute left-4 top-4 origin-left text-sm text-dim transition-all duration-300 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:text-muted peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:scale-[0.8]";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // spam trap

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
      setError(`${err instanceof Error ? err.message : "Something went wrong."} You can also email me at ${profile.email}.`);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="intro flex flex-col items-center justify-center panel rounded-3xl px-6 py-16 text-center">
        <LuCircleCheck aria-hidden className="size-10" />
        <p className="mt-4 text-xl font-semibold tracking-[-0.02em]">Message sent</p>
        <p className="mt-2 text-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-sm mt-6">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate={false}>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="relative">
          <input id="cf-name" name="name" required maxLength={100} autoComplete="name" placeholder="Name" className={field} />
          <label htmlFor="cf-name" className={label}>
            Name
          </label>
        </div>
        <div className="relative">
          <input id="cf-email" name="email" type="email" required maxLength={150} autoComplete="email" placeholder="Email" className={field} />
          <label htmlFor="cf-email" className={label}>
            Email
          </label>
        </div>
      </div>
      <div className="relative">
        <input id="cf-subject" name="subject" maxLength={150} placeholder="Subject" className={field} />
        <label htmlFor="cf-subject" className={label}>
          Subject (internship, collaboration…)
        </label>
      </div>
      <div className="relative">
        <textarea id="cf-message" name="message" required rows={5} maxLength={5000} placeholder="Message" className={`${field} resize-y`} />
        <label htmlFor="cf-message" className={label}>
          Message
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-2xl border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-400">
          <LuTriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" /> {error}
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn btn-solid w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto" data-magnetic>
        {status === "sending" ? <LuLoader aria-hidden className="size-4 animate-spin" /> : <LuSend aria-hidden className="btn-arrow-r size-4" />}
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
