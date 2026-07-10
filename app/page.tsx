import Link from "next/link";
import Image from "next/image";
import { CtaSection } from "@/components/CtaSection";
import { FaqList } from "@/components/FaqList";
import { SERVICES, NICHES, PROCESS, HOME_FAQS, TIERS, WORK, SITE } from "@/content/site";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/brand/nexo-mark.svg`,
  email: SITE.email,
  description: SITE.description,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-signal-500/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 text-center sm:px-6 sm:pt-28">
          <p className="mx-auto inline-block rounded-full border border-signal-500/40 bg-signal-500/10 px-4 py-1.5 text-sm font-medium text-signal-300">
            AI-powered visual studio for small businesses
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Visuals that win customers.{" "}
            <span className="text-gradient">Delivered in days.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-200">
            Ad creatives, product photography, branding, and social content —
            produced by an AI engine, directed by human creatives, priced for
            small business. The output of a $10k agency without the $10k.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/start"
              className="w-full rounded-lg bg-signal-500 px-8 py-3.5 text-base font-semibold text-white shadow-glow transition hover:bg-signal-400 sm:w-auto"
            >
              {SITE.cta}
            </Link>
            <Link
              href="/work"
              className="w-full rounded-lg border border-white/15 px-8 py-3.5 text-base font-semibold text-white transition hover:border-white/30 sm:w-auto"
            >
              See our work
            </Link>
          </div>
          <p className="mt-5 text-sm text-ink-400">
            First deliverables in 72 hours · Unlimited revisions · Cancel anytime
          </p>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-white/5 bg-ink-900/50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center sm:grid-cols-4 sm:px-6">
          {[
            ["72h", "average first delivery"],
            ["10×", "cheaper than a photoshoot"],
            ["∞", "revisions on every plan"],
            ["0", "long-term contracts"],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="text-3xl font-bold text-white">{stat}</p>
              <p className="mt-1 text-sm text-ink-300">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
          One studio. Every visual your business needs.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-ink-200">
          Five services, one production engine. Pick what you need now — add
          more as you grow.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="card-surface group rounded-2xl p-6 transition"
            >
              <p className="text-3xl">{s.emoji}</p>
              <h3 className="mt-4 text-lg font-bold text-white group-hover:text-signal-300">
                {s.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-200">
                {s.subheadline}
              </p>
              <p className="mt-4 text-sm font-semibold text-signal-300">
                From {s.pricing[0].price} →
              </p>
            </Link>
          ))}
          <div className="card-surface flex flex-col justify-center rounded-2xl border-dashed p-6">
            <h3 className="text-lg font-bold text-white">
              Need all of it, every month?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-200">
              Our creative subscription is a full design department for a flat
              monthly rate.
            </p>
            <Link
              href="/pricing"
              className="mt-4 text-sm font-semibold text-signal-300 hover:text-signal-400"
            >
              See subscription plans →
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-white/5 bg-ink-900/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How it works
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {PROCESS.map((p) => (
              <div key={p.step} className="relative">
                <p className="text-5xl font-bold text-signal-500/30">{p.step}</p>
                <h3 className="mt-3 text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-200">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work preview */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Made by Nexo
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-200">
              Concept previews of the work we produce — from product scenes to
              ad creatives. Ask us for full-resolution samples in your
              industry.
            </p>
          </div>
          <Link
            href="/work"
            className="shrink-0 text-sm font-semibold text-signal-300 hover:text-signal-400"
          >
            View all work →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WORK.slice(0, 6).map((w) => (
            <figure key={w.slug} className="card-surface overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3] bg-ink-800">
                <Image
                  src={w.image}
                  alt={w.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-signal-300">
                  {w.category}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white">{w.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Niches */}
      <section className="border-y border-white/5 bg-ink-900/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built for your industry
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-ink-200">
            We specialize in the industries where visuals directly drive
            revenue.
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {NICHES.map((n) => (
              <Link
                key={n.slug}
                href={`/for/${n.slug}`}
                className="card-surface group rounded-2xl p-5 text-center transition"
              >
                <p className="text-3xl">{n.emoji}</p>
                <p className="mt-3 text-sm font-bold text-white group-hover:text-signal-300">
                  {n.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
          A creative department for a flat monthly rate
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`rounded-2xl p-6 ${
                t.highlighted
                  ? "border-2 border-signal-500 bg-ink-800 shadow-glow"
                  : "card-surface"
              }`}
            >
              {t.highlighted && (
                <p className="mb-3 inline-block rounded-full bg-signal-500 px-3 py-1 text-xs font-bold text-white">
                  MOST POPULAR
                </p>
              )}
              <h3 className="text-lg font-bold text-white">{t.name}</h3>
              <p className="mt-2">
                <span className="text-4xl font-bold text-white">{t.price}</span>
                <span className="text-ink-300">{t.period}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-200">
                {t.description}
              </p>
              <Link
                href="/start"
                className={`mt-6 block rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition ${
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
        <p className="mt-8 text-center">
          <Link
            href="/pricing"
            className="text-sm font-semibold text-signal-300 hover:text-signal-400"
          >
            Compare all plans and project pricing →
          </Link>
        </p>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/5 bg-ink-900/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Questions, answered
          </h2>
          <div className="mt-10">
            <FaqList faqs={HOME_FAQS} />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
