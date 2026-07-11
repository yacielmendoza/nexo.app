import Link from "next/link";
import { Logo } from "./Logo";
import { SERVICES, NICHES, SITE } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link href="/" aria-label="Nexoz Studio home">
              <Logo />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
              The AI-powered visual studio for small businesses. Agency-quality
              creative, delivered in days.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 inline-block text-sm text-signal-300 hover:text-signal-400"
            >
              {SITE.email}
            </a>
          </div>

          <nav aria-label="Services">
            <p className="text-sm font-semibold text-white">Services</p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-ink-300 transition hover:text-white"
                  >
                    {s.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Industries">
            <p className="text-sm font-semibold text-white">Industries</p>
            <ul className="mt-4 space-y-2.5">
              {NICHES.map((n) => (
                <li key={n.slug}>
                  <Link
                    href={`/for/${n.slug}`}
                    className="text-sm text-ink-300 transition hover:text-white"
                  >
                    {n.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="text-sm font-semibold text-white">Company</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/work" className="text-sm text-ink-300 transition hover:text-white">
                  Our work
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-ink-300 transition hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-ink-300 transition hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/start" className="text-sm text-ink-300 transition hover:text-white">
                  Get started
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-ink-300 transition hover:text-white">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-ink-300 transition hover:text-white">
                  Terms of service
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/5 pt-6 text-sm text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </span>
          <span>
            Nexoz Studio is the AI visual production team of{" "}
            <a
              href="https://nexozdigital.com"
              className="text-ink-300 transition hover:text-white"
            >
              {SITE.parentBrand}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
