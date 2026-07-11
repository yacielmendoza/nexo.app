import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/CtaSection";
import { FaqList } from "@/components/FaqList";
import { TIERS, SERVICES, SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Flat-rate creative subscriptions and fixed-scope project pricing. A full creative department from $497/month — no contracts, cancel anytime.",
  alternates: { canonical: `${SITE.url}/pricing` },
};

const PRICING_FAQS = [
  {
    q: "What does 'active request' mean?",
    a: "It's how many projects we work on for you simultaneously. Submit as many requests as you like — we work through your queue in order, at your plan's concurrency. Most clients find 1–2 active requests keeps a constant stream of deliverables flowing.",
  },
  {
    q: "Can I switch plans or pause?",
    a: "Yes — upgrade, downgrade, or pause anytime from one billing cycle to the next. Pausing banks your unused days.",
  },
  {
    q: "Is there a minimum commitment?",
    a: "No. All subscriptions are month-to-month. Fixed-scope projects are quoted upfront with 50% to start.",
  },
  {
    q: "What if I only need a one-time project?",
    a: "Every service is available as a fixed-scope project — see the project pricing table above or the individual service pages.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[24rem] w-[50rem] -translate-x-1/2 rounded-full bg-signal-500/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-20 text-center sm:px-6">
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Simple pricing. <span className="text-gradient">Serious output.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-200">
            A flat monthly rate for a full creative department — or fixed-scope
            projects when you need something specific. No contracts, no
            surprises.
          </p>
        </div>
      </section>

      {/* Subscription tiers */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`flex flex-col rounded-2xl p-7 ${
                t.highlighted
                  ? "border-2 border-signal-500 bg-ink-800 shadow-glow"
                  : "card-surface"
              }`}
            >
              {t.highlighted && (
                <p className="mb-3 self-start rounded-full bg-signal-500 px-3 py-1 text-xs font-bold text-white">
                  MOST POPULAR
                </p>
              )}
              <h2 className="text-xl font-bold text-white">{t.name}</h2>
              <p className="mt-3">
                <span className="text-4xl font-bold text-white">{t.price}</span>
                <span className="text-ink-300">{t.period}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-200">{t.description}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink-100">
                    <span aria-hidden="true" className="mt-0.5 text-signal-300">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/start"
                className={`mt-8 block rounded-lg px-4 py-3 text-center text-sm font-semibold transition ${
                  t.highlighted
                    ? "bg-signal-500 text-white hover:bg-signal-400"
                    : "border border-white/15 text-white hover:border-white/30"
                }`}
              >
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Project pricing */}
      <section className="border-y border-white/5 bg-ink-900/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Fixed-scope project pricing
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-200">
            Prefer one-time projects? Every service is available à la carte.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-white/10 text-sm text-ink-300">
                  <th className="py-3 pr-4 font-semibold">Service</th>
                  <th className="py-3 pr-4 font-semibold">Starting at</th>
                  <th className="py-3 font-semibold">Typical scope</th>
                </tr>
              </thead>
              <tbody>
                {SERVICES.map((s) => (
                  <tr key={s.slug} className="border-b border-white/5">
                    <td className="py-4 pr-4">
                      <Link
                        href={`/services/${s.slug}`}
                        className="font-semibold text-white hover:text-signal-300"
                      >
                        {s.emoji} {s.name}
                      </Link>
                    </td>
                    <td className="py-4 pr-4 text-signal-300">{s.pricing[0].price}</td>
                    <td className="py-4 text-sm text-ink-200">{s.pricing[0].detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white">
          Pricing questions
        </h2>
        <div className="mt-8">
          <FaqList faqs={PRICING_FAQS} />
        </div>
      </section>

      <CtaSection
        title="Not sure which plan fits?"
        body="Tell us about your business and we'll recommend the right starting point — plus send a free visual audit so you can judge the quality first."
      />
    </>
  );
}
