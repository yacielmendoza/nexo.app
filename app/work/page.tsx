import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CtaSection } from "@/components/CtaSection";
import { WORK, SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "AI-generated, human-directed visual work by Nexoz Studio: product photography, ad creatives, remodel visualizations, virtual staging, and more.",
  alternates: { canonical: `${SITE.url}/work` },
};

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[24rem] w-[50rem] -translate-x-1/2 rounded-full bg-signal-500/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-20 text-center sm:px-6">
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Made by <span className="text-gradient">Nexoz Studio</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-200">
            Concept previews of the categories we produce. Want to judge the
            real thing? Request a free sample made for your business — that
            IS the portfolio piece that matters.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {WORK.map((w) => (
            <figure key={w.slug} className="card-surface overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3] bg-ink-800">
                <Image
                  src={w.image}
                  alt={w.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-signal-300">
                  {w.category}
                  <span className="ml-2 rounded-full border border-white/10 px-2 py-0.5 font-medium normal-case tracking-normal text-ink-400">
                    Concept preview
                  </span>
                </p>
                <h2 className="mt-2 text-lg font-bold text-white">{w.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-200">
                  {w.description}
                </p>
                <Link
                  href={`/services/${w.serviceSlug}`}
                  className="mt-4 inline-block text-sm font-semibold text-signal-300 hover:text-signal-400"
                >
                  Get this for your business →
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CtaSection
        title="Want to see this quality on your products?"
        body="Send us one photo — a product, a dish, a job site, a listing — and we'll send back a free sample so you can judge the quality on your own business."
        cta="Get my free sample"
      />
    </>
  );
}
