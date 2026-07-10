import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center px-4 py-32 text-center sm:px-6">
      <p className="text-6xl font-bold text-signal-500/40">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-3 max-w-md text-base text-ink-200">
        The page you&apos;re looking for was moved or never existed. Let&apos;s
        get you back to something useful.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-signal-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-signal-400"
      >
        Back to home
      </Link>
    </section>
  );
}
