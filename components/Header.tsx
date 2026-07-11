"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { SERVICES } from "@/content/site";

const NAV = [
  { href: "/services/meta-ads", label: "Services", menu: true },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Nexoz Studio home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          <div className="group relative">
            <Link
              href="/#services"
              className="text-sm font-medium text-ink-200 transition hover:text-white"
            >
              Services
            </Link>
            <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="w-64 rounded-xl border border-white/10 bg-ink-900 p-2 shadow-xl">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block rounded-lg px-3 py-2 text-sm text-ink-200 transition hover:bg-white/5 hover:text-white"
                  >
                    <span className="mr-2">{s.emoji}</span>
                    {s.navLabel}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {NAV.filter((n) => !n.menu).map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-ink-200 transition hover:text-white"
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/start"
            className="rounded-lg bg-signal-500 px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-signal-400"
          >
            Get started
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-200 md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/5 bg-ink-950 px-4 pb-6 pt-2 md:hidden" aria-label="Mobile">
          <p className="px-1 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-ink-400">
            Services
          </p>
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-1 py-2.5 text-base text-ink-100"
            >
              <span className="mr-2">{s.emoji}</span>
              {s.navLabel}
            </Link>
          ))}
          <div className="mt-2 border-t border-white/5 pt-2">
            {NAV.filter((n) => !n.menu).map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-1 py-2.5 text-base text-ink-100"
              >
                {n.label}
              </Link>
            ))}
          </div>
          <Link
            href="/start"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-lg bg-signal-500 px-4 py-3 text-center text-base font-semibold text-white"
          >
            Get started
          </Link>
        </nav>
      )}
    </header>
  );
}
