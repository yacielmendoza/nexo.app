-- Nexo lead capture table.
-- Run this in the Supabase SQL editor (or via `supabase db push`) after
-- creating your project, then set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
-- in Vercel env vars.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  business text not null,
  niche text,
  service text,
  budget text,
  message text,
  source_path text,
  -- Pipeline management (simple CRM)
  status text not null default 'new'
    check (status in ('new', 'contacted', 'audit_sent', 'call_booked', 'proposal_sent', 'won', 'lost')),
  notes text
);

-- The site writes with the service-role key (bypasses RLS). Lock the table
-- down for anonymous/authenticated API access.
alter table public.leads enable row level security;

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);
