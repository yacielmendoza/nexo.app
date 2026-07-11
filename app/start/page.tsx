import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Get Started — Free Visual Audit",
  description:
    "Tell us about your business and get a free visual audit: we review your current presence and send back sample creatives made for you. Reply within 1 business day.",
  alternates: { canonical: `${SITE.url}/start` },
};

const STEPS = [
  {
    title: "You fill out this form",
    body: "Two minutes. Tell us who you are and what you need.",
  },
  {
    title: "We audit your visuals — free",
    body: "We review your website, social, ads, or listings and identify the highest-impact improvements.",
  },
  {
    title: "You get samples, not a sales pitch",
    body: "Within one business day you receive the audit plus sample creatives made for your business, with a recommended plan. Love it? We start. Don't? Keep the samples.",
  },
];

export default function StartPage() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[24rem] w-[50rem] -translate-x-1/2 rounded-full bg-signal-500/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Get your free <span className="text-gradient">visual audit</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-200">
              See exactly what we&apos;d do for your business — with real
              samples — before you spend a dollar.
            </p>
            <ol className="mt-10 space-y-7">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-signal-500/50 bg-signal-500/10 text-sm font-bold text-signal-300">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-white">{s.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-ink-200">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card-surface mt-10 rounded-2xl p-5">
              <p className="text-sm leading-relaxed text-ink-200">
                Prefer to talk it through?{" "}
                <a
                  href={SITE.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-signal-300 hover:text-signal-400"
                >
                  Book a free 30-minute call
                </a>
                . Or email{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-semibold text-signal-300 hover:text-signal-400"
                >
                  {SITE.email}
                </a>{" "}
                with a link to your business and what you need.
              </p>
            </div>
          </div>

          <div className="card-surface h-fit rounded-2xl p-6 sm:p-8">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
