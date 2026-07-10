-- Nexo lead capture table.
-- ALREADY APPLIED to the live project "nexo-leads" (jyecpqoaseelwnnqrhne,
-- us-east-1). Kept here as the schema source of truth / for rebuilding.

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

alter table public.leads enable row level security;

-- The public site may INSERT leads (form submissions) but never read,
-- update, or delete them. Management happens via the dashboard.
create policy "public can submit leads"
  on public.leads for insert
  to anon
  with check (true);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);
