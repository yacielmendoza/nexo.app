# Nexoz Studio — AI-Powered Visual Studio

**studio.nexozdigital.com** — the AI visual studio by [Nexoz Digital](https://nexozdigital.com) · Agency-quality ad creatives, product photography, branding, social content, and remodel visualizations for US small businesses — AI-produced, human-directed, delivered in days.

This repository contains the entire operating company: the production website AND the business operating system (strategy, marketing, sales, operations, legal).

## The site

Next.js 15 (App Router, TypeScript) + Tailwind CSS 4, deployable on Vercel.

```bash
npm install
npm run dev    # local dev
npm run build  # production build
```

- All page copy lives in `content/site.ts` — edit services, niches, pricing, FAQs in one place.
- Lead capture: forms post to `app/api/lead/route.ts` → Supabase `leads` table (schema: `supabase/migrations/001_create_leads.sql`). Until env vars are set, submissions return a graceful email fallback.
- Env template: `.env.example`.
- **Admin backend at `/admin`** (HTTP Basic Auth): leads pipeline with status + notes, KPI tiles, and quick links to every operations tool. Requires env vars `ADMIN_PASSWORD` (login) and `SUPABASE_SERVICE_ROLE_KEY` (data access — Supabase dashboard → Project Settings → API keys).
- Showcase imagery is AI-generated (prompt log: `business/brand/image-prompts.md`) and served from the generation platform's CDN via `content/images.ts`; download + localize into `public/` for full independence from that CDN when convenient. `scripts/generate-work-images.mjs` is a local SVG-illustration fallback generator (not run automatically) in case the CDN is ever unavailable.

## The operating manual (`business/`)

| Area | File | What's inside |
|---|---|---|
| Strategy | `strategy/market-research.md` | TAM/SAM/SOM, demand signals, competition, risks |
| | `strategy/positioning-and-model.md` | Mission, UVP, offer ladder, unit economics, growth phases |
| Brand | `brand/brand-guide.md` | Story, voice, logo, color, type, imagery rules |
| Marketing | `marketing/meta-ads-copy.md` | 25+ ready ad variants across 5 niches |
| | `marketing/email-sequences.md` | Lead follow-up (5 emails) + client lifecycle (4 emails) |
| | `marketing/seo-and-content-plan.md` | Keyword map, content roadmap, link plan |
| | `marketing/lead-magnet.md` | Free-sample system + PDF playbook outline |
| | `marketing/social-calendar-template.md` | Reusable 30-day calendar |
| Sales | `sales/outreach-scripts.md` | 3-touch cold email + DM scripts, per-niche blocks |
| | `sales/proposal-and-objections.md` | Discovery script, 1-page proposal, objection matrix |
| Operations | `operations/sops.md` | SOP per service + universal QA gate + weekly cadence |
| | `operations/onboarding-and-kpis.md` | Client onboarding, KPI definitions/targets, capacity model |
| | `operations/automations.md` | What's automated, what to wire, CRM queries |
| Legal | `legal/flags.md` | Trademark, AI licensing, ad law, formation — review items |

## 🚦 Launch runbook — human steps (in order)

Everything below requires the owner's accounts/identity; all other systems are built and operational.

1. **Deploy** — ✅ done. Repo connected to Vercel (project `nexo-app`); merge the PR and set Production Branch to `main` so future pushes auto-promote (see task history — a manual redeploy briefly pinned production to a stale build).
2. **Domain** — add `studio.nexozdigital.com` in the Vercel project → Domains → CNAME `studio` → `cname.vercel-dns.com.` at the DNS provider of `nexozdigital.com`. DNS is being migrated off SiteGround to Namecheap BasicDNS; see the DNS migration table shared with the owner (preserves Google Workspace mail + adds Resend + Vercel apex/www/studio records).
3. **Lead storage** — ✅ done. Live Supabase project `nexo-leads` (`jyecpqoaseelwnnqrhne`, us-east-1), `leads` table migrated with insert-only RLS for the public form. Set `SUPABASE_SERVICE_ROLE_KEY` in Vercel env vars to unlock `/admin`.
4. **Email** — Resend domain `nexozdigital.com` created; DNS records (DKIM/SPF/MX for the `send` subdomain) are part of the same DNS migration as step 2. Booking link (Calendly) already wired into the site and email templates.
5. **Payments** — ✅ done in Stripe test mode: 3 subscription products + payment links created. Switch the Stripe connector to live mode and re-run to get production payment links before taking real payments.
6. **Analytics (optional)** — Vercel Analytics is already live; add a GA4 property ID as `NEXT_PUBLIC_GA_ID` if wanted. Submit `sitemap.xml` in Google Search Console after DNS.
7. **Portfolio** — ✅ done. 10 AI-generated showcase images live via `content/images.ts` (prompt log: `business/brand/image-prompts.md`). Localize into `public/` when convenient.
8. **Ads (when ready)** — Meta Business account → campaigns per `business/marketing/meta-ads-copy.md`, pointed at `/for/*` pages.
9. **Legal** — LLC + EIN + bank, attorney pass on ToS/privacy, trademark search (`business/legal/flags.md`).
10. **Start selling today (no dependencies)** — the outreach playbook (`business/sales/outreach-scripts.md`) works with just an email address: 20 touches/day, free samples, close by email.
11. **Parent agency site** — ✅ done. `nexozdigital.com` main site deployed to a separate Vercel project (`nexozdigital`); add the domain there once DNS points to Vercel.
