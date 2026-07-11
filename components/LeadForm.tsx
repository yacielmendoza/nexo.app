"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";
import { NICHES, SERVICES, SITE } from "@/content/site";

type Status = "idle" | "submitting" | "success" | "error";

const BUDGETS = [
  "Under $500/mo",
  "$500–$1,000/mo",
  "$1,000–$2,500/mo",
  "$2,500+/mo",
  "One-time project",
];

export function LeadForm({ defaultNiche }: { defaultNiche?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("success");
      track("lead_submitted", { niche: String(data.niche || "unknown") });
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-signal-500/30 bg-ink-800 p-8 text-center">
        <p className="text-2xl">🎉</p>
        <h3 className="mt-3 text-xl font-bold text-white">You&apos;re in.</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-200">
          We received your request and will reply within one business day with
          your free visual audit. Check your inbox for a confirmation.
        </p>
        <a
          href={SITE.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block rounded-lg border border-signal-500/50 px-5 py-2.5 text-sm font-semibold text-signal-300 transition hover:bg-signal-500/10"
        >
          Prefer to talk? Book a free 30-min call →
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Honeypot field — real users never see or fill this */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className="block text-sm font-medium text-ink-100">
            Your name *
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            required
            maxLength={120}
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-ink-900 px-3.5 py-2.5 text-sm text-white placeholder-ink-400 outline-none transition focus:border-signal-400"
            placeholder="Jane Smith"
          />
        </div>
        <div>
          <label htmlFor="lead-email" className="block text-sm font-medium text-ink-100">
            Work email *
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            required
            maxLength={200}
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-ink-900 px-3.5 py-2.5 text-sm text-white placeholder-ink-400 outline-none transition focus:border-signal-400"
            placeholder="jane@yourbusiness.com"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-business" className="block text-sm font-medium text-ink-100">
            Business name *
          </label>
          <input
            id="lead-business"
            name="business"
            type="text"
            required
            maxLength={200}
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-ink-900 px-3.5 py-2.5 text-sm text-white placeholder-ink-400 outline-none transition focus:border-signal-400"
            placeholder="Smith Roofing Co."
          />
        </div>
        <div>
          <label htmlFor="lead-niche" className="block text-sm font-medium text-ink-100">
            Industry *
          </label>
          <select
            id="lead-niche"
            name="niche"
            required
            defaultValue={defaultNiche ?? ""}
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-ink-900 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-signal-400"
          >
            <option value="" disabled>
              Select your industry
            </option>
            {NICHES.map((n) => (
              <option key={n.slug} value={n.slug}>
                {n.name}
              </option>
            ))}
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-service" className="block text-sm font-medium text-ink-100">
            What do you need most? *
          </label>
          <select
            id="lead-service"
            name="service"
            required
            defaultValue=""
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-ink-900 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-signal-400"
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
            <option value="subscription">Monthly creative subscription</option>
            <option value="not-sure">Not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor="lead-budget" className="block text-sm font-medium text-ink-100">
            Monthly budget
          </label>
          <select
            id="lead-budget"
            name="budget"
            defaultValue=""
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-ink-900 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-signal-400"
          >
            <option value="">Select a range (optional)</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="lead-message" className="block text-sm font-medium text-ink-100">
          Tell us about your project
        </label>
        <textarea
          id="lead-message"
          name="message"
          rows={4}
          maxLength={2000}
          className="mt-1.5 w-full rounded-lg border border-white/10 bg-ink-900 px-3.5 py-2.5 text-sm text-white placeholder-ink-400 outline-none transition focus:border-signal-400"
          placeholder="What are you selling, who's your customer, and what visuals do you need?"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-lg bg-signal-500 px-6 py-3.5 text-base font-semibold text-white shadow-glow transition hover:bg-signal-400 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Get my free visual audit"}
      </button>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-400">
          Something went wrong sending your request. Please try again, or email
          us directly at{" "}
          <a href={`mailto:${SITE.email}`} className="underline">
            {SITE.email}
          </a>
          .
        </p>
      )}

      <p className="text-xs leading-relaxed text-ink-400">
        By submitting, you agree to our privacy policy. We&apos;ll only use your
        info to respond to your request — no spam, ever.
      </p>
    </form>
  );
}
