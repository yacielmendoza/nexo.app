import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/CtaSection";
import { FaqList } from "@/components/FaqList";
import { SERVICES, SITE } from "@/content/site";
import { SERVICE_IMAGES } from "@/content/images";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.subheadline,
    alternates: { canonical: `${SITE.url}/services/${service.slug}` },
    openGraph: { title: `${service.name} | ${SITE.name}`, description: service.subheadline },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    provider: { "@type": "Organization", name: SITE.legalName, url: SITE.url },
    description: service.subheadline,
    areaServed: "US",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[24rem] w-[50rem] -translate-x-1/2 rounded-full bg-signal-500/15 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-20 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-4xl">{service.emoji}</p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {service.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-200">
              {service.subheadline}
            </p>
            <Link
              href="/start"
              className="mt-8 inline-block rounded-lg bg-signal-500 px-8 py-3.5 text-base font-semibold text-white shadow-glow transition hover:bg-signal-400"
            >
              {SITE.cta}
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-glow">
            <Image
              src={SERVICE_IMAGES[service.slug]}
              alt={service.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Problem / Outcome */}
      <section className="border-y border-white/5 bg-ink-900/50">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-red-400">
              The problem
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-100">
              {service.problem}
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-signal-300">
              With Nexoz Studio
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-100">
              {service.outcome}
            </p>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          What you get
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {service.deliverables.map((d) => (
            <li key={d} className="card-surface flex items-start gap-3 rounded-xl p-4">
              <span aria-hidden="true" className="mt-0.5 text-signal-300">✓</span>
              <span className="text-sm leading-relaxed text-ink-100">{d}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="border-y border-white/5 bg-ink-900/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-white">Pricing</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {service.pricing.map((p) => (
              <div key={p.label} className="card-surface rounded-2xl p-6">
                <p className="text-sm font-semibold text-signal-300">{p.label}</p>
                <p className="mt-2 text-3xl font-bold text-white">{p.price}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-200">{p.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-300">
            Need this plus other services every month? The{" "}
            <Link href="/pricing" className="font-semibold text-signal-300 hover:text-signal-400">
              creative subscription
            </Link>{" "}
            bundles everything at a flat rate.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white">
          Common questions
        </h2>
        <div className="mt-8">
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      <CtaSection
        title={`Ready for ${service.name.toLowerCase()} that pays for itself?`}
      />
    </>
  );
}
