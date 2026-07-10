# Automation Blueprints

Philosophy: automate the pipeline's plumbing, never the taste. Everything below is implementable with the shipped stack (site + Supabase) plus one email tool; blueprints marked ⚡ are live in the codebase already, 🔧 need one credential/tool connection (see README checklist).

## ⚡ A1 — Lead capture → CRM
Form (`/start`, every `/for/*` page) → `/api/lead` (validation + honeypot) → Supabase `leads` table with pipeline `status` field. Live once SUPABASE_* env vars are set. The table IS the starter CRM — work it directly from the Supabase dashboard (filter by status, sort by created_at).

## 🔧 A2 — Instant lead alert
Supabase Database Webhook on `leads` INSERT → email/Slack/SMS notification. Config: Supabase dashboard → Database → Webhooks → POST to a Zapier/Make/n8n webhook or a simple Vercel function that emails via Resend. Target: respond to hot leads < 1 hour.

## 🔧 A3 — Email sequences
Sequences live in `business/marketing/email-sequences.md`. Wire options (pick one):
- **Lightest:** MailerLite/Brevo free tier — add lead by API from a Supabase webhook, enroll in automation.
- **Owned:** Resend + Vercel cron route reading `leads` where `status='new'` and elapsed-day rules. (Build only when volume justifies it.)

## 🔧 A4 — Booking
Calendly/Cal.com free link in audit emails + proposal. Add the URL to email templates; no code needed.

## 🔧 A5 — Payments
Stripe Payment Links per tier + per project type. Paste into proposal template and pricing follow-ups. Webhook → status `won` (manual is fine below 20 clients/mo).

## ⚡ A6 — Analytics events
`lead_submitted` tracked via Vercel Analytics on form success (see `components/LeadForm.tsx`); page analytics zero-config; GA4 activates by setting `NEXT_PUBLIC_GA_ID`.

## 🔧 A7 — Delivery workspace
One Google Drive/Dropbox template folder cloned per client (`{Client}/{YYYY-MM}/{ads|social|product|renders}/`). Zapier "new row in leads with status=won → create folder tree" once volume warrants.

## Useful CRM queries (Supabase SQL editor)

```sql
-- This week's new leads by niche
select niche, count(*) from leads
where created_at > now() - interval '7 days'
group by niche order by count desc;

-- Pipeline snapshot
select status, count(*) from leads group by status;

-- Stale hot leads (contacted but no movement in 5+ days)
select name, business, email, created_at from leads
where status in ('contacted','audit_sent')
and created_at < now() - interval '5 days'
order by created_at;
```

## Deliberately NOT automated

- Creative direction, QA gate, audit writing (the product is taste)
- First 100 outreach touches per niche (learning what resonates is founder work)
- Client value reviews (retention lives here)
