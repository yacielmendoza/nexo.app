import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { NICHES, SITE } from "@/content/site";
import { NICHE_IMAGES } from "@/content/images";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return NICHES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const niche = NICHES.find((n) => n.slug === slug);
  if (!niche) return {};
  return {
    title: `AI Visuals for ${niche.name}`,
    description: niche.subheadline,
    alternates: { canonical: `${SITE.url}/for/${niche.slug}` },
    openGraph: {
      title: `AI Visuals for ${niche.name} | ${SITE.name}`,
      description: niche.subheadline,
    },
  };
}

export default async function NichePage({ params }: Props) {
  const { slug } = await params;
  const niche = NICHES.find((n) => n.slug === slug);
  if (!niche) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <Image
          src={NICHE_IMAGES[niche.slug]}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/80 to-ink-950"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 text-center sm:px-6">
          <p className="text-4xl">{niche.emoji}</p>
          <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-signal-300">
            For {niche.audience}
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {niche.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-100">
            {niche.subheadline}
          </p>
          <a
            href="#get-started"
            className="mt-8 inline-block rounded-lg bg-signal-500 px-8 py-3.5 text-base font-semibold text-white shadow-glow transition hover:bg-signal-400"
          >
            Claim the free offer below ↓
          </a>
        </div>
      </section>

      {/* Pains */}
      <section className="border-y border-white/5 bg-ink-900/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white">
            Sound familiar?
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {niche.pains.map((p) => (
              <div key={p.title} className="card-surface rounded-2xl p-6">
                <h3 className="text-base font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-200">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-base leading-relaxed text-ink-100">
            {niche.proofPoint}
          </p>
        </div>
      </section>

      {/* Solutions */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white">
          What we do for {niche.name.toLowerCase()}
        </h2>
        <div className="mt-10 space-y-5">
          {niche.solutions.map((s, i) => (
            <div
              key={s.service}
              className="card-surface flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
            >
              <p className="text-3xl font-bold text-signal-500/40">{i + 1}</p>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">{s.service}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-200">{s.pitch}</p>
              </div>
              <Link
                href={`/services/${s.serviceSlug}`}
                className="shrink-0 text-sm font-semibold text-signal-300 hover:text-signal-400"
              >
                Learn more →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Offer + form */}
      <section id="get-started" className="scroll-mt-20 border-t border-white/5 bg-ink-900/50">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div className="rounded-2xl border border-signal-500/40 bg-signal-500/10 p-6 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-signal-300">
              Free — no strings attached
            </p>
            <p className="mt-3 text-lg font-semibold leading-relaxed text-white">
              {niche.offer}
            </p>
          </div>
          <h2 className="mt-12 text-center text-3xl font-bold tracking-tight text-white">
            Claim your free sample
          </h2>
          <p className="mt-3 text-center text-base text-ink-200">
            Fill this out and we&apos;ll reply within one business day.
          </p>
          <div className="mt-8">
            <LeadForm defaultNiche={niche.slug} />
          </div>
        </div>
      </section>
    </>
  );
}
