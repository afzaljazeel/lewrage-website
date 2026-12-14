-- 3P Self-Audit lead page (3paudit.lewrage.com)
-- Run once in the Lewrage Supabase project (SQL editor, or as a migration).
-- Both tables have Row Level Security ON and NO policies: the public anon key can't read or write them.
-- Only the website's server routes (service-role key) touch them.

create table if not exists public.audit_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  email text not null,
  offer_type text not null check (offer_type in ('coaching','digital','service_product','other')),
  newsletter_opt_in boolean not null default false,
  revenue_band text check (revenue_band in ('under_5k','5k_10k','under_10k','10k_25k','25k_50k','50k_100k','100k_plus')),
  posting_status text check (posting_status in ('consistent_no_clients','sometimes','planning','not_yet')),
  weakest_p text check (weakest_p in ('person','proof','promise','not_sure')), -- no longer asked
  instagram text,
  phone text check (phone is null or phone ~ '^\+?[0-9]{7,15}$'),
  qualified boolean not null default false,
  completed_at timestamptz,
  email_sent_at timestamptz,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  referrer text,
  visit_id text,
  edit_token uuid not null
);

create index if not exists audit_leads_created_at_idx on public.audit_leads (created_at desc);
create index if not exists audit_leads_email_idx on public.audit_leads (email);

create table if not exists public.audit_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  visit_id text,
  event text not null,
  step int,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text
);

create index if not exists audit_events_created_at_idx on public.audit_events (created_at desc);

alter table public.audit_leads enable row level security;
alter table public.audit_events enable row level security;
revoke all on public.audit_leads from anon, authenticated;
revoke all on public.audit_events from anon, authenticated;

-- Weekly view per reel: visits, form opens, leads, qualified, completed.
create or replace view public.audit_funnel_by_reel
with (security_invoker = true) as
select
  coalesce(e.utm_content, '(none)') as reel,
  count(distinct e.visit_id) filter (where e.event = 'page_view') as visits,
  count(distinct e.visit_id) filter (where e.event = 'form_open') as form_opens,
  count(distinct e.visit_id) filter (where e.event = 'lead_saved') as leads,
  count(distinct e.visit_id) filter (where e.event = 'completed') as completed,
  count(distinct e.visit_id) filter (where e.event = 'booking_click') as booking_clicks
from public.audit_events e
where e.created_at > now() - interval '7 days'
group by 1
order by visits desc;

revoke all on public.audit_funnel_by_reel from anon, authenticated;

-- Added 2026-12-14: optional WhatsApp number (run once on an existing database).
alter table public.audit_leads add column if not exists phone text check (phone is null or phone ~ '^\+?[0-9]{7,15}$');

-- Added 2026-12-14: revenue split into $0-5k and $5k-10k (under_10k kept for older rows).
alter table public.audit_leads drop constraint audit_leads_revenue_band_check;
alter table public.audit_leads add constraint audit_leads_revenue_band_check
  check (revenue_band in ('under_5k','5k_10k','under_10k','10k_25k','25k_50k','50k_100k','100k_plus'));
