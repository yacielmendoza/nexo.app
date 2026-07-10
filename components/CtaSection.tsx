import Link from "next/link";

export function CtaSection({
  title = "Ready to look like the biggest brand in your market?",
  body = "Get a free visual audit: we review your current presence and send back sample creatives made for your business. No commitment, no charge.",
  cta = "Get your free visual audit",
}: {
  title?: string;
  body?: string;
  cta?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-signal-500/30 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 px-6 py-16 text-center sm:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-signal-500/20 blur-3xl"
        />
        <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-200">
          {body}
        </p>
        <Link
          href="/start"
          className="relative mt-8 inline-block rounded-lg bg-signal-500 px-8 py-3.5 text-base font-semibold text-white shadow-glow transition hover:bg-signal-400"
        >
          {cta}
        </Link>
        <p className="relative mt-4 text-sm text-ink-400">
          Free audit · Reply within 1 business day · No commitment
        </p>
      </div>
    </section>
  );
}
